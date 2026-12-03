// First-time setup of a fresh local ERPNext (Docker, see erpnext-docker/pwd.yml):
//   1. waits until ERPNext answers on ERPNEXT_URL (default http://localhost:8080)
//   2. runs the setup wizard (company "Lion's Gym", Mexico, MXN) if not done yet
//   3. generates API keys for Administrator and writes all ERPNEXT_* values to .env
//
// Uses the local test admin password from pwd.yml (Administrator / admin).
// Run with: npm run erpnext:init   (bootstrap + products + opening stock)

import { readFileSync, writeFileSync, existsSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const ENV_FILE = join(root, '.env')
const BASE = (process.env.ERPNEXT_URL || 'http://localhost:8080').replace(/\/+$/, '')
const ADMIN_PWD = process.env.ERPNEXT_ADMIN_PASSWORD || 'admin'
const year = new Date().getFullYear()

let cookie = ''
async function call(path, body, method = 'POST') {
  const res = await fetch(BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', Cookie: cookie },
    body: body ? JSON.stringify(body) : undefined,
  })
  const set = res.headers.getSetCookie?.() || []
  if (set.length) cookie = set.map(c => c.split(';')[0]).join('; ')
  const text = await res.text()
  if (!res.ok) throw new Error(`${path} → ${res.status}: ${text.slice(0, 500)}`)
  return JSON.parse(text)
}

// 1. Wait for ERPNext (site creation takes a few minutes on first `up`)
process.stdout.write(`Esperando a ERPNext en ${BASE} `)
for (let i = 0; ; i++) {
  try {
    const r = await fetch(`${BASE}/api/method/ping`)
    if (r.ok) break
  } catch { /* not up yet */ }
  if (i > 120) throw new Error('ERPNext no respondió en 10 minutos. Revisa: docker compose -p lionsgym-erpnext -f erpnext-docker/pwd.yml logs create-site')
  process.stdout.write('.')
  await new Promise(r => setTimeout(r, 5000))
}
console.log(' ✔')

// 2. Setup wizard
await call('/api/method/login', { usr: 'Administrator', pwd: ADMIN_PWD })
const sys = await call('/api/resource/System Settings/System Settings', null, 'GET')
if (!sys.data.setup_complete) {
  console.log('Configurando compañía (tarda ~1 min)...')
  await call('/api/method/frappe.desk.page.setup_wizard.setup_wizard.setup_complete', {
    args: {
      language: 'English',
      country: 'Mexico',
      timezone: 'America/Mexico_City',
      currency: 'MXN',
      full_name: 'Administrator',
      company_name: "Lion's Gym",
      company_abbr: 'LG',
      chart_of_accounts: 'Standard',
      fy_start_date: `${year}-01-01`,
      fy_end_date: `${year}-12-31`,
      setup_demo: 0,
    },
  })
  console.log("✔ Compañía \"Lion's Gym\" creada")
} else {
  console.log('✔ ERPNext ya estaba configurado')
}

// 3. API keys → .env (reuse the ones already in .env if they still work,
//    because generating new keys invalidates the old secret)
let env = existsSync(ENV_FILE) ? readFileSync(ENV_FILE, 'utf8') : ''
const envVal = k => env.match(new RegExp(`^${k}=(.*)$`, 'm'))?.[1]?.trim()
let apiKey = envVal('ERPNEXT_API_KEY')
let apiSecret = envVal('ERPNEXT_API_SECRET')

const keysWork = apiKey && apiSecret && await fetch(`${BASE}/api/method/frappe.auth.get_logged_user`, {
  headers: { Authorization: `token ${apiKey}:${apiSecret}` },
}).then(r => r.ok).catch(() => false)

if (keysWork) {
  console.log('✔ Las claves API del .env ya funcionan — se conservan')
} else {
  const keys = await call('/api/method/frappe.core.doctype.user.user.generate_keys', { user: 'Administrator' })
  const user = await call('/api/resource/User/Administrator', null, 'GET')
  apiKey = user.data.api_key
  apiSecret = keys.message.api_secret
  console.log('✔ Claves API nuevas generadas')
}

const values = {
  ERPNEXT_URL: BASE,
  ERPNEXT_API_KEY: apiKey,
  ERPNEXT_API_SECRET: apiSecret,
  ERPNEXT_COMPANY: "Lion's Gym",
  ERPNEXT_WAREHOUSE: 'Stores - LG',
  ERPNEXT_CURRENCY: 'MXN',
  ERPNEXT_ITEM_GROUP: 'Products',
  ERPNEXT_CUSTOMER_GROUP: 'Individual',
  ERPNEXT_TERRITORY: 'Mexico',
  ERPNEXT_MODE_OF_PAYMENT: 'Credit Card',
  ERPNEXT_TAX_ACCOUNT: 'IVA - LG',
  ERPNEXT_TAX_RATE: '16',
}
for (const [k, v] of Object.entries(values)) {
  const re = new RegExp(`^${k}=.*$`, 'm')
  env = re.test(env) ? env.replace(re, `${k}=${v}`) : `${env.replace(/\s*$/, '\n')}${k}=${v}\n`
}
writeFileSync(ENV_FILE, env)
console.log('✔ Claves API guardadas en .env')
