import { db } from '@/data/db'
import { mapGuitarDtoToModel } from '@/mappers/guitar.mapper'

export const getGuitars = () => db.map(mapGuitarDtoToModel)
