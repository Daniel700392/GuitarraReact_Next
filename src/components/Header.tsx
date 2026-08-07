import { Logo } from './Logo'

type Props = { count: number; onCartOpen: () => void }

export function Header({ count, onCartOpen }: Props) {
  return (
    <header className="hero" id="inicio">
      <nav className="nav shell">
        <Logo light />
        <div className="nav__links">
          <a href="#coleccion">Colección</a>
          <a href="#historia">Nosotros</a>
        </div>
        <button className="cart-trigger" onClick={onCartOpen} aria-label={`Abrir carrito, ${count} artículos`}>
          <span aria-hidden="true">♩</span>
          <span>Carrito</span>
          {count > 0 && <b>{count}</b>}
        </button>
      </nav>
      <div className="hero__content shell">
        <p className="eyebrow">El sonido empieza aquí</p>
        <h1>Encuentra la guitarra<br />que <em>cuenta tu historia.</em></h1>
        <p className="hero__copy">Instrumentos elegidos por su carácter, construcción y sonido. Tu próxima canción merece una guitarra extraordinaria.</p>
        <a href="#coleccion" className="hero__cta">Explorar colección <span>↓</span></a>
      </div>
      <div className="hero__note shell"><span>12</span> modelos seleccionados</div>
    </header>
  )
}
