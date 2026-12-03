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

// Tracks which Stripe sessions already deducted local stock (stock.json
// fallback), so a webhook retry doesn't deduct twice.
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

// ── Stripe webhooks need raw body ──────────────────────────────────────────
app.use('/api/webhooks/stripe', express.raw({ type: 'application/json' }))
app.use(cors({ origin: CLIENT_URL }))
app.use(express.json())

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
// Registers the sale in ERPNext (invoice, stock, payment, customer).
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

// ── Order processing: ERPNext (or stock.json fallback) ─────────────────────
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
    } catch (err) {
      console.error('ERPNext sync error:', err.message)
      failed.push('erpnext')
    }
  } else if (!done.stock) {
    deductLocalStock(lineItems)
    markProcessed(session.id, 'stock')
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

// ── POST /api/test-order ── dev-only: simulate a paid checkout (no Stripe) ─
app.post('/api/test-order', async (req, res) => {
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
  console.log(erpnextEnabled()
    ? `ERPNext sync enabled → ${process.env.ERPNEXT_URL} (warehouse: ${process.env.ERPNEXT_WAREHOUSE})`
    : 'ERPNext not configured — using stock.json for inventory')
})
