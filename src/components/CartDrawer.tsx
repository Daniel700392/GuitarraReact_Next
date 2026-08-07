import Image from 'next/image'
import type { CartItem } from '@/models/cart-item.model'

type Props = {
  open: boolean
  items: CartItem[]
  total: number
  onClose: () => void
  onChange: (id: number, amount: number) => void
  onRemove: (id: number) => void
  onClear: () => void
}

export function CartDrawer({ open, items, total, onClose, onChange, onRemove, onClear }: Props) {
  return (
    <div className={`cart-layer ${open ? 'cart-layer--open' : ''}`} aria-hidden={!open}>
      <button className="cart-layer__backdrop" onClick={onClose} aria-label="Cerrar carrito" />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Tu carrito">
        <div className="cart-drawer__header">
          <div><p className="eyebrow">Tu selección</p><h2>Carrito</h2></div>
          <button className="icon-button" onClick={onClose} aria-label="Cerrar">×</button>
        </div>
        <div className="cart-drawer__items">
          {items.length === 0 ? (
            <div className="empty-cart"><span>♩</span><h3>Tu carrito está esperando</h3><p>Agrega una guitarra de la colección para comenzar.</p><button onClick={onClose}>Ver colección</button></div>
          ) : items.map(item => (
            <article className="cart-item" key={item.id}>
              <Image src={item.imageUrl} alt="" width={88} height={108} />
              <div className="cart-item__info">
                <p>{item.category}</p><h3>{item.name}</h3><strong>${item.price * item.quantity}.00</strong>
                <div className="quantity"><button onClick={() => onChange(item.id, -1)}>−</button><span>{item.quantity}</span><button onClick={() => onChange(item.id, 1)}>＋</button></div>
              </div>
              <button className="remove" onClick={() => onRemove(item.id)} aria-label={`Eliminar ${item.name}`}>×</button>
            </article>
          ))}
        </div>
        {items.length > 0 && <div className="cart-drawer__footer">
          <button className="clear" onClick={onClear}>Vaciar carrito</button>
          <div className="total"><span>Total</span><strong>${total}.00</strong></div>
          <button className="checkout" onClick={() => alert('¡Gracias! Tu pedido está listo para procesarse.')}>Finalizar compra <span>→</span></button>
          <small>Impuestos y envío calculados al finalizar</small>
        </div>}
      </aside>
    </div>
  )
}
