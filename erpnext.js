// ── ERPNext integration ─────────────────────────────────────────────────────
// Every paid Stripe checkout becomes a submitted Sales Invoice with
// "Update Stock" enabled, so ERPNext deducts the items from the warehouse.
// The shop reads live stock back from ERPNext (Bin table) via getInventory().
//
// Product ↔ Item mapping lives in erpnext-items.json (keyed by product name,
// which is what Stripe returns as the line item description).

import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
export const ITEM_MAP = JSON.parse(readFileSync(join(__dirname, 'erpnext-items.json'), 'utf8'))

const cfg = () => ({
  url: (process.env.ERPNEXT_URL || '').replace(/\/+$/, ''),
  key: process.env.ERPNEXT_API_KEY,
  secret: process.env.ERPNEXT_API_SECRET,
  company: process.env.ERPNEXT_COMPANY,
  warehouse: process.env.ERPNEXT_WAREHOUSE,
  currency: process.env.ERPNEXT_CURRENCY || 'MXN',
  customerGroup: process.env.ERPNEXT_CUSTOMER_GROUP,
  territory: process.env.ERPNEXT_TERRITORY,
  modeOfPayment: process.env.ERPNEXT_MODE_OF_PAYMENT, // optional → creates Payment Entry
  taxAccount: process.env.ERPNEXT_TAX_ACCOUNT, // optional, e.g. "IVA - LG"
  taxRate: Number(process.env.ERPNEXT_TAX_RATE || 16),
})

export function erpnextEnabled() {
  const c = cfg()
  return Boolean(c.url && c.key && c.secret && c.company && c.warehouse)
}

// ── HTTP helpers ────────────────────────────────────────────────────────────
async function erp(method, path, { params, body } = {}) {
  const c = cfg()
  const url = new URL(`${c.url}${path}`)
  for (const [k, v] of Object.entries(params || {})) {
    url.searchParams.set(k, typeof v === 'string' ? v : JSON.stringify(v))
  }
  const res = await fetch(url, {
    method,
    headers: {
      Authorization: `token ${c.key}:${c.secret}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  const text = await res.text()
  let json
  try { json = JSON.parse(text) } catch { json = { raw: text } }
  if (!res.ok) {
    const msg = extractError(json) || text.slice(0, 300)
    throw new Error(`ERPNext ${method} ${path} → ${res.status}: ${msg}`)
  }
  return json
}

function extractError(json) {
  if (json?._server_messages) {
    try {
      return JSON.parse(json._server_messages)
        .map(m => JSON.parse(m).message)
        .join(' | ')
        .replace(/<[^>]+>/g, '')
    } catch { /* ignore */ }
  }
  return json?.exception || json?.message
}

const list = (doctype, params) =>
  erp('GET', `/api/resource/${encodeURIComponent(doctype)}`, { params: { limit_page_length: 0, ...params } })
    .then(r => r.data || [])
const insert = (doctype, doc) =>
  erp('POST', `/api/resource/${encodeURIComponent(doctype)}`, { body: doc }).then(r => r.data)

export const erpApi = { erp, list, insert, cfg }

// ── Inventory (read) ────────────────────────────────────────────────────────
let invCache = { at: 0, data: null }
const INV_TTL_MS = 30_000

// Returns [{ name, stock }] — stock is null for non-stock items (memberships).
export async function getInventory({ fresh = false } = {}) {
  if (!fresh && invCache.data && Date.now() - invCache.at < INV_TTL_MS) return invCache.data

  const { warehouse } = cfg()
  const bins = await list('Bin', {
    filters: [['warehouse', '=', warehouse]],
    fields: ['item_code', 'actual_qty'],
  })
  const qtyByCode = Object.fromEntries(bins.map(b => [b.item_code, b.actual_qty]))

  const data = Object.entries(ITEM_MAP).map(([name, item]) => ({
    name,
    stock: item.stock_item ? Math.max(0, Math.floor(qtyByCode[item.item_code] ?? 0)) : null,
  }))
  invCache = { at: Date.now(), data }
  return data
}

export function invalidateInventoryCache() {
  invCache = { at: 0, data: null }
}

// ── Customer ────────────────────────────────────────────────────────────────
async function findOrCreateCustomer(details) {
  const email = (details?.email || '').trim().toLowerCase()
  const name = (details?.name || email || 'Cliente Web').trim()

  if (email) {
    const found = await list('Customer', {
      filters: [['email_id', '=', email]],
      fields: ['name'],
      limit_page_length: 1,
    })
    if (found.length) return found[0].name
  }

  const c = cfg()
  const created = await insert('Customer', {
    customer_name: name,
    customer_type: 'Individual',
    ...(c.customerGroup ? { customer_group: c.customerGroup } : {}),
    ...(c.territory ? { territory: c.territory } : {}),
    // Quick-entry fields: ERPNext creates the primary Contact automatically
    ...(email ? { email_id: email } : {}),
    ...(details?.phone ? { mobile_no: details.phone } : {}),
  })
  return created.name
}

// ── Shipping address ────────────────────────────────────────────────────────
// Saves the Stripe shipping address as an Address linked to the Customer
// (reuses it if the same street + postal code already exists).
async function findOrCreateAddress(customer, shipping) {
  const a = shipping?.address
  if (!a?.line1) return null

  const existing = await list('Address', {
    filters: [
      ['Dynamic Link', 'link_doctype', '=', 'Customer'],
      ['Dynamic Link', 'link_name', '=', customer],
      ['address_line1', '=', a.line1],
      ['pincode', '=', a.postal_code || ''],
    ],
    fields: ['name'],
    limit_page_length: 1,
  })
  if (existing.length) return existing[0].name

  const countries = a.country
    ? await list('Country', { filters: [['code', '=', a.country.toLowerCase()]], fields: ['name'], limit_page_length: 1 })
    : []

  const created = await insert('Address', {
    address_title: shipping.name || customer,
    address_type: 'Shipping',
    address_line1: a.line1,
    address_line2: a.line2 || '',
    city: a.city || a.state || '-',
    state: a.state || '',
    pincode: a.postal_code || '',
    country: countries[0]?.name || 'Mexico',
    is_shipping_address: 1,
    links: [{ link_doctype: 'Customer', link_name: customer }],
  })
  return created.name
}

// ── Sales (write) ───────────────────────────────────────────────────────────
// session: Stripe checkout session; lineItems: Stripe line items
export async function syncSaleToERPNext(session, lineItems) {
  if (!erpnextEnabled()) return null
  const c = cfg()

  // Idempotency: Stripe may retry webhooks. Stripe session id is stored in po_no.
  const existing = await list('Sales Invoice', {
    filters: [['po_no', '=', session.id], ['docstatus', '!=', 2]],
    fields: ['name'],
    limit_page_length: 1,
  })
  if (existing.length) {
    console.log(`ERPNext: session ${session.id} already synced (${existing[0].name})`)
    return existing[0].name
  }

  const items = []
  for (const li of lineItems) {
    const mapped = ITEM_MAP[li.description] ||
      Object.entries(ITEM_MAP).find(([k]) => k.toLowerCase().trim() === li.description.toLowerCase().trim())?.[1]
    if (!mapped) {
      console.warn(`ERPNext: no item mapping for "${li.description}" — add it to erpnext-items.json`)
      continue
    }
    items.push({
      item_code: mapped.item_code,
      qty: li.quantity,
      rate: Number((li.amount_total / li.quantity / 100).toFixed(2)),
      ...(mapped.stock_item ? { warehouse: c.warehouse } : {}),
    })
  }
  if (!items.length) throw new Error('No line items could be mapped to ERPNext items')

  const customer = await findOrCreateCustomer(session.customer_details)
  const today = new Date().toISOString().slice(0, 10)
  const shippingDetails = session.shipping_details || session.collected_information?.shipping_details
  const addr = shippingDetails?.address
  const shipping = addr ? [addr.line1, addr.line2, addr.city, addr.state, addr.postal_code, addr.country].filter(Boolean).join(', ') : ''

  let shippingAddressName = null
  try {
    shippingAddressName = await findOrCreateAddress(customer, shippingDetails)
  } catch (err) {
    console.warn(`ERPNext: could not save shipping address (non-fatal) → ${err.message}`)
  }

  const doc = {
    customer,
    company: c.company,
    currency: c.currency,
    posting_date: today,
    due_date: today,
    update_stock: 1, // ← this is what deducts stock from the warehouse
    set_warehouse: c.warehouse,
    po_no: session.id,
    po_date: today,
    remarks: [
      `Pedido web (Stripe) — ${session.customer_details?.email || ''}`,
      session.payment_intent ? `PaymentIntent: ${session.payment_intent}` : '',
      shipping ? `Envío: ${shipping}` : '',
    ].filter(Boolean).join('\n'),
    items,
    ...(shippingAddressName ? { shipping_address_name: shippingAddressName, customer_address: shippingAddressName } : {}),
    // Stripe charged the shop price, which already includes IVA → mark tax as
    // "included in print rate" so ERPNext splits it out without changing the total.
    ...(c.taxAccount ? {
      taxes: [{
        charge_type: 'On Net Total',
        account_head: c.taxAccount,
        rate: c.taxRate,
        included_in_print_rate: 1,
        description: `IVA ${c.taxRate}% (incluido)`,
      }],
    } : {}),
  }

  let invoice
  try {
    invoice = await insert('Sales Invoice', { ...doc, docstatus: 1 }) // insert + submit
  } catch (err) {
    // Typical cause: not enough stock in ERPNext. Keep the sale as a Draft
    // so nothing is lost — someone can fix the stock and submit it manually.
    console.error(`ERPNext: submit failed, saving as Draft → ${err.message}`)
    invoice = await insert('Sales Invoice', doc)
    console.warn(`ERPNext: Sales Invoice ${invoice.name} saved as DRAFT — review it in ERPNext`)
    invalidateInventoryCache()
    return invoice.name
  }

  invalidateInventoryCache()
  console.log(`ERPNext: Sales Invoice ${invoice.name} submitted (stock updated) for ${customer}`)

  if (c.modeOfPayment) {
    try {
      await createPaymentEntry(invoice.name, session)
    } catch (err) {
      console.warn(`ERPNext: Payment Entry failed (invoice stays unpaid) → ${err.message}`)
    }
  }
  return invoice.name
}

async function createPaymentEntry(invoiceName, session) {
  const c = cfg()
  const r = await erp('GET', '/api/method/erpnext.accounts.doctype.payment_entry.payment_entry.get_payment_entry', {
    params: { dt: 'Sales Invoice', dn: invoiceName },
  })
  const pe = r.message
  pe.mode_of_payment = c.modeOfPayment
  pe.reference_no = session.payment_intent || session.id
  pe.reference_date = new Date().toISOString().slice(0, 10)
  pe.docstatus = 1
  const created = await insert('Payment Entry', pe)
  console.log(`ERPNext: Payment Entry ${created.name} → ${invoiceName} marked as paid`)
}
