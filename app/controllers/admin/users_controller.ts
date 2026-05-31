import User, { UserRole } from '#models/user'
import { createUserValidator, updateUserValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class UsersController {
  /**
   * Display a list of resource
   */
  async index({ view }: HttpContext) {
    const users = await User.query().orderBy('fullName', 'asc')
    return view.render('pages/admin/users/index', { users })
  }

  /**
   * Display form to create a new record
   */
  async create({ view }: HttpContext) {
    return view.render('pages/admin/users/create', { roles: Object.values(UserRole) })
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response, session }: HttpContext) {
    const payload = await request.validateUsing(createUserValidator)
    await User.create(payload)

    session.flash('success', 'User created successfully')
    return response.redirect().toPath('/admin/users')
  }

  /**
   * Show individual record
   */
  async show({ params, view }: HttpContext) {
    const user = await User.findOrFail(params.id)
    return view.render('pages/admin/users/show', { user })
  }

  /**
   * Edit individual record
   */
  async edit({ params, view }: HttpContext) {
    const user = await User.findOrFail(params.id)
    return view.render('pages/admin/users/edit', { user, roles: Object.values(UserRole) })
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response, session }: HttpContext) {
    const user = await User.findOrFail(params.id)
    const payload = await request.validateUsing(updateUserValidator)

    // Check if email is already taken by another user
    const existingUser = await User.query()
      .where('email', payload.email)
      .whereNot('id', user.id)
      .first()

    if (existingUser) {
      session.flash('errors', { email: ['Email already in use'] })
      return response.redirect().back()
    }

    if (!payload.password) {
      delete payload.password
    }

    user.merge(payload)
    await user.save()

    session.flash('success', 'User updated successfully')
    return response.redirect().toPath('/admin/users')
  }

  /**
   * Delete record
   */
  async destroy({ params, response, session, auth }: HttpContext) {
    const user = await User.findOrFail(params.id)

    if (user.id === auth.user?.id) {
      session.flash('error', 'You cannot delete your own account')
      return response.redirect().back()
    }

    await user.delete()

    session.flash('success', 'User deleted successfully')
    return response.redirect().toPath('/admin/users')
  }
}
