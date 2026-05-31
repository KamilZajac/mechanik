import { UserRole } from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class HomeController {
  async index({ auth, response, view }: HttpContext) {
    if (!auth.user) {
      return view.render('pages/home')
    }

    const role = auth.user.role

    if (role === UserRole.ADMIN) {
      return response.redirect().toRoute('admin.jobs.index')
    } else if (role === UserRole.MECHANIC) {
      return response.redirect().toRoute('mechanic.jobs.index')
    } else if (role === UserRole.CLIENT) {
      return response.redirect().toRoute('client.jobs.index')
    } else if (role === UserRole.ACCOUNTANT) {
      return response.redirect().toRoute('accountant.jobs.index')
    }

    return response.redirect().toRoute('admin.jobs.index')
  }
}
