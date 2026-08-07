export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a className={`logo ${light ? 'logo--light' : ''}`} href="#inicio" aria-label="Ir al inicio">
      <span className="logo__mark" aria-hidden="true">⌁</span>
      <span><strong>CUERDA</strong><small>STUDIO</small></span>
    </a>
  )
}
