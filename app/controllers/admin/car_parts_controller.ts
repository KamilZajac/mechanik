import CarPart from '#models/car_part'
import { createCarPartValidator, updateCarPartValidator } from '#validators/car_part'
import type { HttpContext } from '@adonisjs/core/http'

export default class CarPartsController {
  /**
   * Display a list of resource
   */
  async index({ view }: HttpContext) {
    const carParts = await CarPart.query().orderBy('name', 'asc')
    return view.render('pages/admin/car_parts/index', { carParts })
  }

  /**
   * Display form to create a new record
   */
  async create({ view }: HttpContext) {
    return view.render('pages/admin/car_parts/create')
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response, session }: HttpContext) {
    const payload = await request.validateUsing(createCarPartValidator)
    await CarPart.create(payload)

    session.flash('success', 'Car part created successfully')
    return response.redirect().toPath('/admin/car-parts')
  }

  /**
   * Show individual record
   */
  async show({ params, view }: HttpContext) {
    const carPart = await CarPart.findOrFail(params.id)
    return view.render('pages/admin/car_parts/show', { carPart })
  }

  /**
   * Edit individual record
   */
  async edit({ params, view }: HttpContext) {
    const carPart = await CarPart.findOrFail(params.id)
    return view.render('pages/admin/car_parts/edit', { carPart })
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response, session }: HttpContext) {
    const carPart = await CarPart.findOrFail(params.id)
    const payload = await request.validateUsing(updateCarPartValidator)

    carPart.merge(payload)
    await carPart.save()

    session.flash('success', 'Car part updated successfully')
    return response.redirect().toPath('/admin/car-parts')
  }

  /**
   * Delete record
   */
  async destroy({ params, response, session }: HttpContext) {
    const carPart = await CarPart.findOrFail(params.id)
    await carPart.delete()

    session.flash('success', 'Car part deleted successfully')
    return response.redirect().toPath('/admin/car-parts')
  }
}
