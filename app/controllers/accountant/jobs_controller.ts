import Job from '#models/job'
import type { HttpContext } from '@adonisjs/core/http'

export default class JobsController {
  /**
   * Display a list of all jobs with earning summaries
   */
  async index({ view }: HttpContext) {
    const jobs = await Job.query()
      .preload('client')
      .preload('mechanic')
      .preload('services')
      .preload('carPartUsages', (q) => q.preload('carPart'))
      .orderBy('createdAt', 'desc')

    const totalEarned = jobs.reduce((sum, job) => sum + Number(job.totalPrice), 0)

    // Summary per month
    const earningsByMonth: Record<string, number> = {}
    for (const job of jobs) {
      if (!job || !job.createdAt) {
        return ''
      }
      const monthYear = job.createdAt.toFormat('MMMM yyyy')
      earningsByMonth[monthYear] = (earningsByMonth[monthYear] || 0) + Number(job.totalPrice)
    }

    const monthlySummary = Object.entries(earningsByMonth).map(([month, amount]) => ({
      month,
      amount,
    }))

    return view.render('pages/accountant/jobs/index', {
      jobs,
      totalEarned,
      monthlySummary,
    })
  }

  /**
   * Show individual job record (read-only)
   */
  async show({ params, view }: HttpContext) {
    const job = await Job.query()
      .where('id', params.id)
      .preload('client')
      .preload('mechanic')
      .preload('services')
      .preload('carPartUsages', (query) => query.preload('carPart'))
      .firstOrFail()

    return view.render('pages/accountant/jobs/show', { job })
  }
}
