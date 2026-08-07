import Image from 'next/image'
import type { Guitar } from '@/models/guitar.model'

export function GuitarCard({ guitar, onAdd }: { guitar: Guitar; onAdd: (guitar: Guitar) => void }) {
  return (
    <article className="guitar-card">
      <div className="guitar-card__image">
        <span className="guitar-card__number">0{guitar.id}</span>
        <Image src={guitar.imageUrl} alt={`Guitarra ${guitar.name}`} width={362} height={362} sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 30vw" />
      </div>
      <div className="guitar-card__body">
        <p className="guitar-card__category">{guitar.category}</p>
        <h3>{guitar.name}</h3>
        <p className="guitar-card__description">{guitar.description}</p>
        <div className="guitar-card__footer">
          <p className="price"><small>Desde</small>${guitar.price}<span>.00</span></p>
          <button onClick={() => onAdd(guitar)}>Agregar <span>＋</span></button>
        </div>
      </div>
    </article>
  )
}
