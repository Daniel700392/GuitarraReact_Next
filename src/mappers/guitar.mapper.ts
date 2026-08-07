import type { GuitarDTO } from '@/dtos/guitar.dto'
import type { Guitar } from '@/models/guitar.model'

export const mapGuitarDtoToModel = (dto: GuitarDTO): Guitar => ({
  id: dto.id,
  name: dto.name,
  imageUrl: `/images/guitars/${dto.image}.png`,
  description: dto.description,
  price: dto.price,
  category: dto.category
})
