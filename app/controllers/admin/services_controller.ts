import Service from '#models/service'
import { createServiceValidator, updateServiceValidator } from '#validators/service'
import type { HttpContext } from '@adonisjs/core/http'

export default class ServicesController {
  /**
   * Display a list of resource
   */
  async index({ view }: HttpContext) {
    const services = await Service.query().orderBy('createdAt', 'desc')
    return view.render('pages/admin/services/index', { services })
  }

  /**
   * Display form to create a new record
   */
  async create({ view }: HttpContext) {
    return view.render('pages/admin/services/create')
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response, session }: HttpContext) {
    const payload = await request.validateUsing(createServiceValidator)
    await Service.create(payload)

    session.flash('success', 'Service created successfully')
    return response.redirect().toPath('/admin/services')
  }

  /**
   * Show individual record
   */
  async show({ params, view }: HttpContext) {
    const service = await Service.findOrFail(params.id)
    return view.render('pages/admin/services/show', { service })
  }

  /**
   * Edit individual record
   */
  async edit({ params, view }: HttpContext) {
    const service = await Service.findOrFail(params.id)
    return view.render('pages/admin/services/edit', { service })
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response, session }: HttpContext) {
    const service = await Service.findOrFail(params.id)
    const payload = await request.validateUsing(updateServiceValidator)

    service.merge(payload)
    await service.save()

    session.flash('success', 'Service updated successfully')
    return response.redirect().toPath('/admin/services')
  }

  /**
   * Delete record
   */
  async destroy({ params, response, session }: HttpContext) {
    const service = await Service.findOrFail(params.id)
    await service.delete()

    session.flash('success', 'Service deleted successfully')
    return response.redirect().toPath('/admin/services')
  }
}
