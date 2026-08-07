'use client'

import { useEffect, useMemo, useState } from 'react'
import type { Guitar } from '@/models/guitar.model'
import type { CartItem } from '@/models/cart-item.model'

const STORAGE_KEY = 'cuerda-studio-cart'

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setCart(JSON.parse(saved) as CartItem[])
    } finally {
      setReady(true)
    }
  }, [])

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart, ready])

  const add = (guitar: Guitar) => setCart(items => {
    const found = items.find(item => item.id === guitar.id)
    return found
      ? items.map(item => item.id === guitar.id ? { ...item, quantity: Math.min(item.quantity + 1, 5) } : item)
      : [...items, { ...guitar, quantity: 1 }]
  })

  const changeQuantity = (id: number, amount: number) => setCart(items =>
    items.map(item => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter(item => item.quantity > 0)
      .map(item => ({ ...item, quantity: Math.min(item.quantity, 5) }))
  )

  const remove = (id: number) => setCart(items => items.filter(item => item.id !== id))
  const clear = () => setCart([])
  const count = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart])
  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart])

  return { cart, add, changeQuantity, remove, clear, count, total }
}
