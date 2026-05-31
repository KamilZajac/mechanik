import { JobStatus } from '#models/job'
import vine from '@vinejs/vine'
import { DateTime } from 'luxon'

export const createJobValidator = vine.create({
  clientId: vine.number().exists({ table: 'users', column: 'id' }).nullable(),
  mechanicId: vine.number().exists({ table: 'users', column: 'id' }).optional(),
  description: vine.string().trim().nullable(),
  status: vine.enum(JobStatus),
  startDate: vine
    .string()
    .transform((value) => (value ? DateTime.fromISO(value) : null))
    .nullable(),
  endDate: vine
    .string()
    .transform((value) => (value ? DateTime.fromISO(value) : null))
    .nullable(),
  totalPrice: vine.number().min(0).optional().transform(() => undefined),
  serviceIds: vine.array(vine.string().uuid()).optional(),
  carParts: vine
    .array(
      vine.object({
        carPartId: vine.string().uuid().exists({ table: 'car_parts', column: 'id' }),
        quantity: vine.number().min(1),
      })
    )
    .optional(),
})

export const updateJobValidator = vine.create({
  clientId: vine.number().exists({ table: 'users', column: 'id' }).nullable().optional(),
  mechanicId: vine.number().exists({ table: 'users', column: 'id' }).optional(),
  description: vine.string().trim().nullable().optional(),
  status: vine.enum(JobStatus).optional(),
  startDate: vine
    .string()
    .transform((value) => (value ? DateTime.fromISO(value) : null))
    .nullable()
    .optional(),
  endDate: vine
    .string()
    .transform((value) => (value ? DateTime.fromISO(value) : null))
    .nullable()
    .optional(),
  totalPrice: vine.number().min(0).optional().transform(() => undefined),
  serviceIds: vine.array(vine.string().uuid()).optional(),
  carParts: vine
    .array(
      vine.object({
        carPartId: vine.string().uuid().exists({ table: 'car_parts', column: 'id' }),
        quantity: vine.number().min(1),
      })
    )
    .optional(),
})
