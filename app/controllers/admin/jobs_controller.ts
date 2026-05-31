import Job from '#models/job'
import User, { UserRole } from '#models/user'
import Service from '#models/service'
import CarPart from '#models/car_part'
import { createJobValidator, updateJobValidator } from '#validators/job'
import type { HttpContext } from '@adonisjs/core/http'

export default class JobsController {
  /**
   * Display a list of resource
   */
  async index({ view }: HttpContext) {
    const jobs = await Job.query()
      .preload('client')
      .preload('mechanic')
      .preload('services')
      .preload('carPartUsages', (q) => q.preload('carPart'))
      .orderBy('createdAt', 'desc')
    return view.render('pages/admin/jobs/index', { jobs })
  }

  /**
   * Display form to create a new record
   */
  async create({ view }: HttpContext) {
    const clients = await User.query().where('role', UserRole.CLIENT).orderBy('fullName', 'asc')
    const mechanics = await User.query().where('role', UserRole.MECHANIC).orderBy('fullName', 'asc')
    const services = await Service.query().orderBy('name', 'asc')
    const carParts = await CarPart.query().orderBy('name', 'asc')

    return view.render('pages/admin/jobs/create', { clients, mechanics, services, carParts })
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response, session }: HttpContext) {
    const { serviceIds, carParts, ...payload } = await request.validateUsing(createJobValidator)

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

    const job = await Job.create({ ...payload, totalPrice })

    if (serviceIds && serviceIds.length > 0) {
      await job.related('services').attach(serviceIds)
    }

    if (carParts && carParts.length > 0) {
      await job.related('carPartUsages').createMany(carParts)
    }

    session.flash('success', 'Job created successfully')
    return response.redirect().toPath('/admin/jobs')
  }

  /**
   * Show individual record
   */
  async show({ params, view }: HttpContext) {
    const job = await Job.query()
      .where('id', params.id)
      .preload('client')
      .preload('mechanic')
      .preload('services')
      .preload('carPartUsages', (query) => query.preload('carPart'))
      .firstOrFail()

    return view.render('pages/admin/jobs/show', { job })
  }

  /**
   * Edit individual record
   */
  async edit({ params, view }: HttpContext) {
    const job = await Job.query()
      .where('id', params.id)
      .preload('services')
      .preload('carPartUsages')
      .firstOrFail()
    const clients = await User.query().where('role', UserRole.CLIENT).orderBy('fullName', 'asc')
    const mechanics = await User.query().where('role', UserRole.MECHANIC).orderBy('fullName', 'asc')
    const services = await Service.query().orderBy('name', 'asc')
    const carParts = await CarPart.query().orderBy('name', 'asc')

    return view.render('pages/admin/jobs/edit', { job, clients, mechanics, services, carParts })
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response, session }: HttpContext) {
    const job = await Job.findOrFail(params.id)
    const { serviceIds, carParts, ...payload } = await request.validateUsing(updateJobValidator)

    let totalPrice = 0
    if (serviceIds) {
      if (serviceIds.length > 0) {
        const services = await Service.query().whereIn('id', serviceIds)
        totalPrice += services.reduce((sum, s) => sum + s.price, 0)
      }
    } else {
      // If serviceIds not provided, use existing services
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
      // If carParts not provided, use existing usages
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
    return response.redirect().toPath('/admin/jobs')
  }

  /**
   * Delete record
   */
  async destroy({ params, response, session }: HttpContext) {
    const job = await Job.findOrFail(params.id)
    await job.delete()

    session.flash('success', 'Job deleted successfully')
    return response.redirect().toPath('/admin/jobs')
  }
}
