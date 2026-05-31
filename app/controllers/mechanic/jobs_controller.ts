import Job from '#models/job'
import User, { UserRole } from '#models/user'
import Service from '#models/service'
import CarPart from '#models/car_part'
import { createJobValidator, updateJobValidator } from '#validators/job'
import type { HttpContext } from '@adonisjs/core/http'

export default class JobsController {
  /**
   * Display a list of jobs assigned to the logged-in mechanic
   */
  async index({ view, auth }: HttpContext) {
    const user = auth.user!
    const jobs = await Job.query()
      .where('mechanicId', user.id)
      .preload('client')
      .preload('services')
      .preload('carPartUsages', (q) => q.preload('carPart'))
      .orderBy('createdAt', 'desc')
    return view.render('pages/mechanic/jobs/index', { jobs })
  }

  /**
   * Display form to create a new job
   */
  async create({ view }: HttpContext) {
    const clients = await User.query().where('role', UserRole.CLIENT).orderBy('fullName', 'asc')
    const services = await Service.query().orderBy('name', 'asc')
    const carParts = await CarPart.query().orderBy('name', 'asc')

    return view.render('pages/mechanic/jobs/create', { clients, services, carParts })
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response, session, auth }: HttpContext) {
    const { serviceIds, carParts, ...payload } = await request.validateUsing(createJobValidator)
    const user = auth.user!

    let totalPrice = 0
    if (serviceIds && serviceIds.length > 0) {
      const services = await Service.query().whereIn('id', serviceIds)
      totalPrice += services.reduce((sum, s) => sum + s.price, 0)
    }

    if (carParts && carParts.length > 0) {
      const partIds = carParts.map((cp) => cp.carPartId)
      const parts = await CarPart.query().whereIn('id', partIds)
      const partsMap = new Map(parts.map((p) => [p.id, p.price]))

      totalPrice += carParts.reduce((sum, cp) => {
        const price = partsMap.get(cp.carPartId) || 0
        return sum + price * cp.quantity
      }, 0)
    }

    const job = await Job.create({
      ...payload,
      mechanicId: user.id, // Ensure it's assigned to the current mechanic
      totalPrice,
    })

    if (serviceIds && serviceIds.length > 0) {
      await job.related('services').attach(serviceIds)
    }

    if (carParts && carParts.length > 0) {
      await job.related('carPartUsages').createMany(carParts)
    }

    session.flash('success', 'Job created successfully')
    return response.redirect().toPath('/mechanic/jobs')
  }

  /**
   * Show individual job record
   */
  async show({ params, view, auth }: HttpContext) {
    const user = auth.user!
    const job = await Job.query()
      .where('id', params.id)
      .where('mechanicId', user.id)
      .preload('client')
      .preload('services')
      .preload('carPartUsages', (query) => query.preload('carPart'))
      .firstOrFail()

    return view.render('pages/mechanic/jobs/show', { job })
  }

  /**
   * Edit individual job record
   */
  async edit({ params, view, auth }: HttpContext) {
    const user = auth.user!
    const job = await Job.query()
      .where('id', params.id)
      .where('mechanicId', user.id)
      .preload('services')
      .preload('carPartUsages')
      .firstOrFail()

    const clients = await User.query().where('role', UserRole.CLIENT).orderBy('fullName', 'asc')
    const services = await Service.query().orderBy('name', 'asc')
    const carParts = await CarPart.query().orderBy('name', 'asc')

    return view.render('pages/mechanic/jobs/edit', { job, clients, services, carParts })
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response, session, auth }: HttpContext) {
    const user = auth.user!
    const job = await Job.query()
      .where('id', params.id)
      .where('mechanicId', user.id)
      .firstOrFail()

    const { serviceIds, carParts, ...payload } = await request.validateUsing(updateJobValidator)

    let totalPrice = 0
    if (serviceIds) {
      if (serviceIds.length > 0) {
        const services = await Service.query().whereIn('id', serviceIds)
        totalPrice += services.reduce((sum, s) => sum + s.price, 0)
      }
    } else {
      await job.load('services')
      totalPrice += job.services.reduce((sum, s) => sum + s.price, 0)
    }

    if (carParts) {
      if (carParts.length > 0) {
        const partIds = carParts.map((cp) => cp.carPartId)
        const parts = await CarPart.query().whereIn('id', partIds)
        const partsMap = new Map(parts.map((p) => [p.id, p.price]))

        totalPrice += carParts.reduce((sum, cp) => {
          const price = partsMap.get(cp.carPartId) || 0
          return sum + price * cp.quantity
        }, 0)
      }
    } else {
      await job.load('carPartUsages', (q) => q.preload('carPart'))
      totalPrice += job.carPartUsages.reduce((sum, u) => sum + u.carPart.price * u.quantity, 0)
    }

    job.merge({ ...payload, totalPrice })
    await job.save()

    if (serviceIds) {
      await job.related('services').sync(serviceIds)
    }

    if (carParts) {
      await job.related('carPartUsages').query().delete()
      if (carParts.length > 0) {
        await job.related('carPartUsages').createMany(carParts)
      }
    }

    session.flash('success', 'Job updated successfully')
    return response.redirect().toPath('/mechanic/jobs')
  }

  /**
   * Delete job record
   */
  async destroy({ params, response, session, auth }: HttpContext) {
    const user = auth.user!
    const job = await Job.query()
      .where('id', params.id)
      .where('mechanicId', user.id)
      .firstOrFail()

    await job.delete()

    session.flash('success', 'Job deleted successfully')
    return response.redirect().toPath('/mechanic/jobs')
  }
}
