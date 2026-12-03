// One-time setup: creates the shop's products as Items in ERPNext and loads
// the opening stock from stock.json into the configured warehouse.
//
//   npm run erpnext:setup              → check connection + create missing Items
//   npm run erpnext:setup -- --stock   → also load opening stock (only for items with 0 qty)
//
// Safe to run more than once: existing Items are left untouched.

import dotenv from 'dotenv'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

dotenv.config()
const { ITEM_MAP, erpnextEnabled, erpApi } = await import('../erpnext.js')
const { erp, list, insert, cfg } = erpApi

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const withStock = process.argv.includes('--stock')

if (!erpnextEnabled()) {
  console.error('Falta configurar ERPNEXT_URL, ERPNEXT_API_KEY, ERPNEXT_API_SECRET, ERPNEXT_COMPANY y ERPNEXT_WAREHOUSE en .env')
  process.exit(1)
}
const c = cfg()

// 1. Connection + company/warehouse check
const me = await erp('GET', '/api/method/frappe.auth.get_logged_user')
console.log(`✔ Conectado a ${c.url} como ${me.message}`)
await erp('GET', `/api/resource/Company/${encodeURIComponent(c.company)}`)
  .catch(() => { throw new Error(`La compañía "${c.company}" no existe en ERPNext`) })
await erp('GET', `/api/resource/Warehouse/${encodeURIComponent(c.warehouse)}`)
  .catch(() => { throw new Error(`El almacén "${c.warehouse}" no existe (usa el nombre completo, ej. "Stores - LG")`) })
console.log(`✔ Compañía "${c.company}" y almacén "${c.warehouse}" OK`)

// 2. Items
const itemGroup = process.env.ERPNEXT_ITEM_GROUP || 'Products'
const uom = process.env.ERPNEXT_UOM || 'Nos'
const existing = new Set((await list('Item', { fields: ['name'], filters: [['name', 'like', 'LG-%']] })).map(i => i.name))

for (const [name, item] of Object.entries(ITEM_MAP)) {
  if (existing.has(item.item_code)) {
    console.log(`  · ${item.item_code} ya existe`)
    continue
  }
  await insert('Item', {
    item_code: item.item_code,
    item_name: name,
    item_group: itemGroup,
    stock_uom: uom,
    is_stock_item: item.stock_item ? 1 : 0,
    include_item_in_manufacturing: 0,
    standard_rate: item.price,
    description: name,
  })
  console.log(`  + ${item.item_code} creado (${name})`)
}
console.log('✔ Items listos')

// 3. Opening stock
if (!withStock) {
  console.log('\nPara cargar el stock inicial desde stock.json ejecuta: npm run erpnext:setup -- --stock')
  process.exit(0)
}

const stock = JSON.parse(readFileSync(join(root, 'stock.json'), 'utf8'))
const bins = await list('Bin', { filters: [['warehouse', '=', c.warehouse]], fields: ['item_code', 'actual_qty'] })
const current = Object.fromEntries(bins.map(b => [b.item_code, b.actual_qty]))

const rows = Object.entries(ITEM_MAP)
  .filter(([name, item]) => item.stock_item && typeof stock[name] === 'number' && !(current[item.item_code] > 0))
  .map(([name, item]) => ({
    item_code: item.item_code,
    warehouse: c.warehouse,
    qty: stock[name],
    // Valuation = cost per unit. Defaults to sale price; adjust in ERPNext if you know real cost.
    valuation_rate: item.cost ?? item.price,
  }))

if (!rows.length) {
  console.log('✔ Todos los artículos ya tienen stock en ERPNext — no se cargó nada')
  process.exit(0)
}

// Opening stock must post against an Asset/Liability account → use "Temporary Opening"
let openingAccount = process.env.ERPNEXT_OPENING_ACCOUNT
if (!openingAccount) {
  const acc = await list('Account', {
    filters: [['company', '=', c.company], ['account_type', '=', 'Temporary'], ['is_group', '=', 0]],
    fields: ['name'],
    limit_page_length: 1,
  })
  openingAccount = acc[0]?.name
}

const recon = await insert('Stock Reconciliation', {
  company: c.company,
  purpose: 'Opening Stock',
  ...(openingAccount ? { expense_account: openingAccount } : {}),
  items: rows,
  docstatus: 1,
})
console.log(`✔ Stock inicial cargado (${recon.name}):`)
for (const r of rows) console.log(`    ${r.item_code}: ${r.qty}`)
