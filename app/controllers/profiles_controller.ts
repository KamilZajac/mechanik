import { updateProfileValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class ProfilesController {
  /**
   * Show the form to edit the user profile
   */
  async edit({ view, auth }: HttpContext) {
    const user = auth.user!
    return view.render('pages/profile/edit', { user })
  }

  /**
   * Update the user profile
   */
  async update({ request, response, auth, session }: HttpContext) {
    const user = auth.user!
    const payload = await request.validateUsing(updateProfileValidator)

    user.merge(payload)
    await user.save()

    session.flash('success', 'Profil został zaktualizowany')
    return response.redirect().toRoute('profile.edit')
  }
}
