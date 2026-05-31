import Job from '#models/job'
import type { HttpContext } from '@adonisjs/core/http'

export default class JobsController {
  /**
   * Display a list of jobs where the logged-in user is the client
   */
  async index({ view, auth }: HttpContext) {
    const user = auth.user!
    const jobs = await Job.query()
      .where('clientId', user.id)
      .preload('mechanic')
      .preload('services')
      .preload('carPartUsages', (q) => q.preload('carPart'))
      .orderBy('createdAt', 'desc')
    return view.render('pages/client/jobs/index', { jobs })
  }

  /**
   * Show individual job record for the client
   */
  async show({ params, view, auth }: HttpContext) {
    const user = auth.user!
    const job = await Job.query()
      .where('id', params.id)
      .where('clientId', user.id)
      .preload('mechanic')
      .preload('services')
      .preload('carPartUsages', (query) => query.preload('carPart'))
      .firstOrFail()

    return view.render('pages/client/jobs/show', { job })
  }
}
