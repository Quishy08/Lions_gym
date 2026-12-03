import { useState, useEffect } from 'react'

interface StockItem {
  id: number
  name: string
  price: number
  stock: number | null
}

interface InventoryMap {
  [productName: string]: number | null
}

let cache: InventoryMap | null = null
let fetchPromise: Promise<InventoryMap> | null = null

async function fetchInventory(): Promise<InventoryMap> {
  if (cache) return cache
  if (fetchPromise) return fetchPromise

  fetchPromise = fetch('/api/inventory')
    .then((r) => r.json())
    .then((data) => {
      const map: InventoryMap = {}
      for (const item of (data.items as StockItem[]) || []) {
        map[item.name.toLowerCase().trim()] = item.stock
      }
      cache = map
      return map
    })
    .catch(() => ({}))

  return fetchPromise
}

export function useInventory(productName: string) {
  const [stock, setStock] = useState<number | null | undefined>(undefined)

  useEffect(() => {
    fetchInventory().then((map) => {
      const key = productName.toLowerCase().trim()
      setStock(map[key] ?? null)
    })
  }, [productName])

  return stock
}
