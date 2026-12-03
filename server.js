import express from 'express'
import Stripe from 'stripe'
import cors from 'cors'
import dotenv from 'dotenv'
import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { erpnextEnabled, getInventory, syncSaleToERPNext } from './erpnext.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const STOCK_FILE = join(__dirname, 'stock.json')

function readStock() {
  try { return JSON.parse(readFileSync(STOCK_FILE, 'utf8')) } catch { return {} }
}
function writeStock(data) {
  writeFileSync(STOCK_FILE, JSON.stringify(data, null, 2))
}

// Tracks which integrations already handled each Stripe session, so a webhook
// retry (e.g. after an ERPNext outage) doesn't duplicate the Flowlu invoice.
const PROCESSED_FILE = join(__dirname, 'processed-orders.json')
function readProcessed() {
  try { return JSON.parse(readFileSync(PROCESSED_FILE, 'utf8')) } catch { return {} }
}
function markProcessed(sessionId, target) {
  const all = readProcessed()
  all[sessionId] = { ...(all[sessionId] || {}), [target]: new Date().toISOString() }
  writeFileSync(PROCESSED_FILE, JSON.stringify(all, null, 2))
}

dotenv.config()

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder')
const app = express()
const PORT = process.env.PORT || 3001
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173'

const FLOWLU_KEY = process.env.FLOWLU_API_KEY
const FLOWLU_BASE = `https://${process.env.FLOWLU_SUBDOMAIN}.flowlu.com/api/v1`

// ── Stripe webhooks need raw body ──────────────────────────────────────────
app.use('/api/webhooks/stripe', express.raw({ type: 'application/json' }))
app.use(cors({ origin: CLIENT_URL }))
app.use(express.json())

// ── Flowlu helpers ─────────────────────────────────────────────────────────
async function flowluGet(path, params = {}) {
  const url = new URL(`${FLOWLU_BASE}${path}`)
  url.searchParams.set('api_key', FLOWLU_KEY)
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v)
  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`Flowlu GET ${path} → ${res.status}`)
  return res.json()
}

async function flowluPost(path, body = {}) {
  const url = `${FLOWLU_BASE}${path}?api_key=${FLOWLU_KEY}`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const json = await res.json()
  if (!res.ok) throw new Error(`Flowlu POST ${path} → ${res.status}: ${JSON.stringify(json)}`)
  if (json.error_code) throw new Error(`Flowlu POST ${path} → error_code ${json.error_code}: ${JSON.stringify(json)}`)
  return json
}

// ── GET /api/inventory ─────────────────────────────────────────────────────
// If ERPNext is configured, stock comes live from the ERPNext warehouse.
// Otherwise falls back to stock.json (null = unlimited, e.g. memberships).
app.get('/api/inventory', async (req, res) => {
  if (erpnextEnabled()) {
    try {
      return res.json({ items: await getInventory(), source: 'erpnext' })
    } catch (err) {
      console.error('ERPNext inventory error (falling back to stock.json):', err.message)
    }
  }
  const stock = readStock()
  const items = Object.entries(stock).map(([name, qty]) => ({
    name,
    stock: qty,
  }))
  res.json({ items })
})

// ── POST /api/create-checkout-session ──────────────────────────────────────
app.post('/api/create-checkout-session', async (req, res) => {
  try {
    const { items } = req.body

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'No items provided' })
    }

    const lineItems = items.map((item) => ({
      price_data: {
        currency: 'mxn',
        product_data: {
          name: item.name,
          ...(item.description ? { description: item.description } : {}),
          images: item.image ? [item.image] : [],
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }))

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      locale: 'es-419',
      success_url: `${CLIENT_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${CLIENT_URL}/shop`,
      billing_address_collection: 'auto',
      shipping_address_collection: {
        allowed_countries: [
          'AC','AD','AE','AF','AG','AI','AL','AM','AO','AQ','AR','AT','AU','AW','AX','AZ',
          'BA','BB','BD','BE','BF','BG','BH','BI','BJ','BL','BM','BN','BO','BQ','BR','BS',
          'BT','BV','BW','BY','BZ','CA','CD','CF','CG','CH','CI','CK','CL','CM','CN','CO',
          'CR','CV','CW','CY','CZ','DE','DJ','DK','DM','DO','DZ','EC','EE','EG','EH','ER',
          'ES','ET','FI','FJ','FK','FO','FR','GA','GB','GD','GE','GF','GG','GH','GI','GL',
          'GM','GN','GP','GQ','GR','GS','GT','GU','GW','GY','HK','HN','HR','HT','HU','ID',
          'IE','IL','IM','IN','IO','IQ','IS','IT','JE','JM','JO','JP','KE','KG','KH','KI',
          'KM','KN','KR','KW','KY','KZ','LA','LB','LC','LI','LK','LR','LS','LT','LU','LV',
          'LY','MA','MC','MD','ME','MF','MG','MK','ML','MM','MN','MO','MQ','MR','MS','MT',
          'MU','MV','MW','MX','MY','MZ','NA','NC','NE','NG','NI','NL','NO','NP','NR','NU',
          'NZ','OM','PA','PE','PF','PG','PH','PK','PL','PM','PN','PR','PS','PT','PY',
          'QA','RE','RO','RS','RU','RW','SA','SB','SC','SE','SG','SH','SI','SJ','SK','SL',
          'SM','SN','SO','SR','SS','ST','SV','SX','SZ','TA','TC','TD','TF','TG','TH','TJ',
          'TK','TL','TM','TN','TO','TR','TT','TV','TW','TZ','UA','UG','US','UY','UZ',
          'VA','VC','VE','VG','VN','VU','WF','WS','XK','YE','YT','ZA','ZM','ZW',
        ],
      },
      custom_text: {
        submit: { message: '¡Desata la bestia — tu pedido está casi listo!' },
      },
    })

    res.json({ url: session.url })
  } catch (err) {
    console.error('Stripe error:', err)
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/checkout-session/:id ──────────────────────────────────────────
app.get('/api/checkout-session/:id', async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(req.params.id, {
      expand: ['line_items', 'customer_details'],
    })
    res.json(session)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── POST /api/webhooks/stripe ───────────────────────────────────────────────
// Triggered by Stripe when a payment is completed.
// Creates an invoice + contact in Flowlu automatically.
app.post('/api/webhooks/stripe', async (req, res) => {
  const sig = req.headers['stripe-signature']
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

  let event
  const isTestMode = !webhookSecret || webhookSecret === 'whsec_placeholder'

  if (isTestMode) {
    // No webhook secret configured — parse body directly (test/dev only)
    event = req.body
  } else {
    try {
      event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret)
    } catch (err) {
      console.error('Webhook signature error:', err.message)
      return res.status(400).send(`Webhook Error: ${err.message}`)
    }
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    const failed = await processPaidOrder(session)
    // If ERPNext failed, return 500 so Stripe retries later (the sync is idempotent).
    if (failed.includes('erpnext')) return res.status(500).json({ received: true, failed })
  }

  res.json({ received: true })
})

// ── POST /api/confirm-order/:id ── called by the /success page ────────────
// In local dev Stripe can't reach the webhook on localhost, so the success page
// asks the server to verify the session with Stripe and process it. Safe to
// call alongside the webhook: processing is de-duplicated per session.
app.post('/api/confirm-order/:id', async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(req.params.id)
    if (session.payment_status !== 'paid') {
      return res.status(400).json({ ok: false, error: 'Payment not completed' })
    }
    const failed = await processPaidOrder(session)
    res.json({ ok: failed.length === 0, failed })
  } catch (err) {
    console.error('confirm-order error:', err.message)
    res.status(500).json({ ok: false, error: err.message })
  }
})

// ── Order processing: ERPNext + Flowlu + local stock ───────────────────────
// One in-flight run per session, so webhook + success page can't race.
const inFlight = new Map()
function processPaidOrder(session, prefetchedLineItems = null) {
  if (!inFlight.has(session.id)) {
    inFlight.set(session.id, runPaidOrder(session, prefetchedLineItems)
      .finally(() => inFlight.delete(session.id)))
  }
  return inFlight.get(session.id)
}

async function runPaidOrder(session, prefetchedLineItems = null) {
  let lineItems = prefetchedLineItems
  if (!lineItems) {
    const fullSession = await stripe.checkout.sessions.retrieve(session.id, {
      expand: ['line_items'],
    })
    lineItems = fullSession.line_items?.data || []
  }

  const failed = []
  const done = readProcessed()[session.id] || {}

  if (erpnextEnabled()) {
    try {
      await syncSaleToERPNext(session, lineItems) // idempotent on ERPNext side (po_no)
      markProcessed(session.id, 'erpnext')
    } catch (err) {
      console.error('ERPNext sync error:', err.message)
      failed.push('erpnext')
    }
  } else if (!done.stock) {
    deductLocalStock(lineItems)
    markProcessed(session.id, 'stock')
  }

  if (!done.flowlu) {
    try {
      await syncToFlowlu(session, lineItems)
      markProcessed(session.id, 'flowlu')
    } catch (err) {
      console.error('Flowlu sync error:', err.message)
      failed.push('flowlu')
    }
  }

  return failed
}

// Fallback when ERPNext isn't configured: deduct from stock.json
function deductLocalStock(lineItems) {
  try {
    const stock = readStock()
    for (const li of lineItems) {
      const key = Object.keys(stock).find(
        k => k.toLowerCase().trim() === li.description.toLowerCase().trim()
      )
      if (key && typeof stock[key] === 'number') {
        stock[key] = Math.max(0, stock[key] - li.quantity)
      }
    }
    writeStock(stock)
  } catch (err) {
    console.warn(`Stock deduction failed (non-fatal): ${err.message}`)
  }
}

// ── Flowlu sync logic ──────────────────────────────────────────────────────
async function syncToFlowlu(session, prefetchedLineItems = null) {
  if (!FLOWLU_KEY || FLOWLU_KEY === 'tu_api_key_aqui') return

  const customer = session.customer_details
  const shipping = session.shipping_details

  // 1. Find or create account in Flowlu CRM (filter client-side — FILTER param ignored by API)
  let contactId = null
  try {
    const all = await flowluGet('/module/crm/account/list', { per_page: 200 })
    const found = (all.response?.items || []).find(
      a => a.email?.toLowerCase() === customer.email.toLowerCase()
    )
    if (found) {
      contactId = found.id
    } else {
      const nameParts = (customer.name || customer.email).trim().split(' ')
      const created = await flowluPost('/module/crm/account/create', {
        first_name: nameParts[0],
        last_name: nameParts.slice(1).join(' ') || '',
        email: customer.email,
        phone: customer.phone || '',
        type: 2, // individual
      })
      contactId = created.response?.id
    }
  } catch (err) {
    console.warn('Could not create Flowlu account:', err.message)
  }

  // 2. Get line items
  let lineItems = prefetchedLineItems
  if (!lineItems) {
    const fullSession = await stripe.checkout.sessions.retrieve(session.id, {
      expand: ['line_items'],
    })
    lineItems = fullSession.line_items?.data || []
  }

  const shippingAddress = shipping?.address
    ? `${shipping.address.line1}, ${shipping.address.city}, ${shipping.address.country}`
    : ''

  // Calculate totals upfront
  const grandTotal = lineItems.reduce((sum, li) => sum + li.amount_total / 100, 0)
  const itemsSummary = lineItems
    .map(li => `${li.description} x${li.quantity} = $${(li.amount_total / 100).toFixed(2)}`)
    .join('\n')

  // 3. Create invoice header (totals set directly — line items below may also set them)
  const today = new Date()
  const invoiceNumber = `WEB-${today.getFullYear()}${String(today.getMonth()+1).padStart(2,'0')}${String(today.getDate()).padStart(2,'0')}-${Date.now().toString().slice(-4)}`
  const invoiceRes = await flowluPost('/module/fin/invoice/create', {
    ...(contactId ? { customer_id: contactId } : {}),
    currency_code: 'MXN',
    invoice_date: today.toISOString().split('T')[0],
    invoice_number_print: invoiceNumber,
    status_id: 10, // New
    sub_total: parseFloat(grandTotal.toFixed(2)),
    total: parseFloat(grandTotal.toFixed(2)),
    note: [
      `Pedido web — ${customer.email}`,
      shippingAddress ? `Envío: ${shippingAddress}` : '',
      '',
      itemsSummary,
    ].filter(s => s !== undefined).join('\n'),
  })
  const invoiceId = invoiceRes.response?.id
  if (!invoiceId) throw new Error('Invoice not created — no ID returned')

  // 4. Add line items via separate endpoint
  for (const li of lineItems) {
    try {
      await flowluPost('/module/fin/invoice_item/create', {
        invoice_id: invoiceId,
        name: li.description,
        unit_price: parseFloat((li.amount_total / li.quantity / 100).toFixed(2)),
        quantity: li.quantity,
        type: 10,
      })
    } catch (err) {
      console.warn(`Invoice item add failed (non-fatal): ${err.message}`)
    }
  }

  console.log(`Flowlu: invoice #${invoiceId} ($${grandTotal.toFixed(2)} MXN) created for ${customer.email}`)
}

// ── POST /api/test-flowlu ── dev-only: simulate a completed checkout ────────
app.post('/api/test-flowlu', async (req, res) => {
  const fakeSession = {
    id: `cs_test_fake_${Date.now()}`,
    customer_details: {
      name: req.body.name || 'Test Usuario',
      email: req.body.email || 'test@example.com',
      phone: null,
    },
    shipping_details: {
      address: { line1: 'Av. Siempre Viva 123', city: 'CDMX', country: 'MX' },
    },
  }
  const fakeLineItems = [
    { description: 'Membresía Básica', amount_total: 36000, quantity: 1 },
    { description: "Lion's Whey Proteína", amount_total: 179800, quantity: 2 },
  ]
  try {
    const failed = await processPaidOrder(fakeSession, fakeLineItems)
    res.json({ ok: failed.length === 0, failed, message: `Order processed for ${fakeSession.customer_details.email}` })
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message })
  }
})

// ── GET /api/test-products ── check if Flowlu Products API is accessible ───
app.get('/api/test-products', async (req, res) => {
  try {
    const r = await flowluGet('/products/product/list', { per_page: 5 })
    res.json({ ok: true, data: r })
  } catch (err) {
    res.json({ ok: false, error: err.message })
  }
})

// ── GET /api/erpnext/status ── check ERPNext connection + live stock ───────
app.get('/api/erpnext/status', async (req, res) => {
  if (!erpnextEnabled()) return res.json({ ok: false, error: 'ERPNext not configured (.env)' })
  try {
    res.json({ ok: true, items: await getInventory({ fresh: true }) })
  } catch (err) {
    res.json({ ok: false, error: err.message })
  }
})

// ── Health check ───────────────────────────────────────────────────────────
app.get('/api/health', (_, res) => res.json({ status: 'ok' }))

app.listen(PORT, () => {
  console.log(`\nLion's Gym server running on http://localhost:${PORT}`)
  if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY === 'sk_test_placeholder') {
    console.warn('STRIPE_SECRET_KEY not set')
  }
  if (!FLOWLU_KEY || FLOWLU_KEY === 'tu_api_key_aqui') {
    console.warn('FLOWLU_API_KEY not configured — Flowlu sync disabled')
  }
  console.log(erpnextEnabled()
    ? `ERPNext sync enabled → ${process.env.ERPNEXT_URL} (warehouse: ${process.env.ERPNEXT_WAREHOUSE})`
    : 'ERPNext not configured — using stock.json for inventory')
})
