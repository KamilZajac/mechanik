import User, { UserRole } from '#models/user'
import { createUserValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class UsersController {
  /**
   * Create a new user (Admin only)
   */
  async store({ request, response, auth }: HttpContext) {
    /**
     * Ensure the authenticated user is an admin
     */
    const authenticatedUser = auth.user!
    if (authenticatedUser.role !== UserRole.ADMIN) {
      return response.forbidden('Only admins can create users with specific roles')
    }

    const payload = await request.validateUsing(createUserValidator)
    await User.create(payload)

    return response.redirect().back()
  }
}
