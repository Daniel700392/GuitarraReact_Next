'use client'

import { useState } from 'react'
import { CartDrawer } from '@/components/CartDrawer'
import { Footer } from '@/components/Footer'
import { GuitarCard } from '@/components/GuitarCard'
import { Header } from '@/components/Header'
import { useCart } from '@/hooks/useCart'
import { getGuitars } from '@/services/guitar.service'

const guitars = getGuitars()

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false)
  const { cart, add, changeQuantity, remove, clear, count, total } = useCart()

  const addToCart = (guitar: (typeof guitars)[number]) => {
    add(guitar)
    setCartOpen(true)
  }

  return <>
    <Header count={count} onCartOpen={() => setCartOpen(true)} />
    <main>
      <section className="collection shell" id="coleccion">
        <div className="section-heading">
          <div><p className="eyebrow">Nuestra selección</p><h2>La colección</h2></div>
          <p>Doce instrumentos, doce personalidades.<br />Encuentra la que hable por ti.</p>
        </div>
        <div className="guitar-grid">{guitars.map(guitar => <GuitarCard key={guitar.id} guitar={guitar} onAdd={addToCart} />)}</div>
      </section>
      <section className="manifesto"><div className="shell"><p>Elegimos cada instrumento por lo que te hace sentir cuando la primera nota <em>rompe el silencio.</em></p></div></section>
    </main>
    <Footer />
    <CartDrawer open={cartOpen} items={cart} total={total} onClose={() => setCartOpen(false)} onChange={changeQuantity} onRemove={remove} onClear={clear} />
  </>
}
