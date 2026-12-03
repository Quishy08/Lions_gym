// Keeps the published shop and the ERPNext on this computer in sync.
//
//   npm run erpnext:online -- https://your-shop.onrender.com
//
// Every 10 seconds:
//   1. asks Stripe for the paid orders of that shop and registers the new ones in ERPNext
//   2. sends the current ERPNext stock to the shop
// This computer makes all the requests, so ERPNext is never exposed to the internet.
// Orders paid while this is not running are registered the next time it runs.

import dotenv from 'dotenv'
import Stripe from 'stripe'
import { createHmac } from 'crypto'

dotenv.config()
const { erpnextEnabled, erpApi, getInventory, syncSaleToERPNext } = await import('../erpnext.js')

const SHOP = (process.argv[2] || '').replace(/\/+$/, '')
const KEY = process.env.STRIPE_SECRET_KEY

if (!/^https?:\/\//.test(SHOP) || !KEY || !erpnextEnabled()) {
  console.error('Uso: npm run erpnext:online -- https://tu-tienda.onrender.com (con Stripe y ERPNext configurados en .env)')
  process.exit(1)
}
const stripe = new Stripe(KEY)
const done = new Set()

async function registerSales() {
  const { data } = await stripe.checkout.sessions.list({ status: 'complete', limit: 100 })
  for (const s of data) {
    if (done.has(s.id) || s.payment_status !== 'paid' || !s.success_url?.startsWith(`${SHOP}/`)) continue
    // Includes cancelled invoices: a sale cancelled in ERPNext must not be created again
    const invoices = await erpApi.list('Sales Invoice', { filters: [['po_no', '=', s.id]], fields: ['name'] })
    if (!invoices.length) {
      const session = await stripe.checkout.sessions.retrieve(s.id, { expand: ['line_items'] })
      await syncSaleToERPNext(session, session.line_items.data)
    }
    done.add(s.id)
  }
}

async function sendStock() {
  const body = JSON.stringify({ items: await getInventory({ fresh: true }) })
  const r = await fetch(`${SHOP}/api/inventory`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Signature': createHmac('sha256', KEY).update(body).digest('hex') },
    body,
  })
  if (r.status === 401) throw new Error('la clave de Stripe en Render no es la misma que en .env')
  if (!r.ok) throw new Error(`la tienda respondió ${r.status}`)
}

console.log(`Conectando ${SHOP} con ERPNext. Deja esta ventana abierta; Ctrl-C para terminar.`)
let last
for (;;) {
  let status = '✔ Tienda y ERPNext conectados'
  try {
    await registerSales()
    await sendStock()
  } catch (err) {
    status = `✖ ${err.message} (se reintenta en 10 segundos)`
  }
  if (status !== last) console.log(status)
  last = status
  await new Promise(r => setTimeout(r, 10_000))
}
