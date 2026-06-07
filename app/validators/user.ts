import { UserRole } from '#models/user'
import vine from '@vinejs/vine'

/**
 * Shared rules for email and password.
 */
const email = () => vine.string().email().maxLength(254)
const password = () => vine.string().minLength(8).maxLength(32)

/**
 * Validator to use when performing self-signup
 */
export const signupValidator = vine.create({
  fullName: vine.string().nullable(),
  email: email().unique({ table: 'users', column: 'email' }),
  password: password().confirmed({
    confirmationField: 'passwordConfirmation',
  }),
})

/**
 * Validator to use when an admin creates a new user
 */
export const createUserValidator = vine.create({
  fullName: vine.string().nullable(),
  email: email().unique({ table: 'users', column: 'email' }),
  password: password(),
  role: vine.enum(UserRole),
})

/**
 * Validator to use when an admin updates an existing user
 */
export const updateUserValidator = vine.create({
  fullName: vine.string().nullable(),
  email: vine.string().email().maxLength(254),
  password: password().optional(),
  role: vine.enum(UserRole),
})

/**
 * Validator to use when a user updates their own profile
 */
export const updateProfileValidator = vine.create({
  fullName: vine.string().minLength(3).maxLength(100).nullable(),
})
