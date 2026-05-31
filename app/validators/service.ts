import vine from '@vinejs/vine'

export const createServiceValidator = vine.create({
  name: vine.string().trim().minLength(3).maxLength(255),
  price: vine.number().min(0),
  summary: vine.string().trim().nullable(),
})

export const updateServiceValidator = vine.create({
  name: vine.string().trim().minLength(3).maxLength(255).optional(),
  price: vine.number().min(0).optional(),
  summary: vine.string().trim().nullable().optional(),
})
