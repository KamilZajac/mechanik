import vine from '@vinejs/vine'

export const createCarPartValidator = vine.create({
  name: vine.string().trim().minLength(2).maxLength(255),
  price: vine.number().min(0),
})

export const updateCarPartValidator = vine.create({
  name: vine.string().trim().minLength(2).maxLength(255).optional(),
  price: vine.number().min(0).optional(),
})
