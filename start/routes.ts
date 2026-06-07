/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'

router.get('/', [controllers.Home, 'index']).as('home')

router
  .group(() => {
    router.get('signup', [controllers.NewAccount, 'create'])
    router.post('signup', [controllers.NewAccount, 'store'])

    router.get('login', [controllers.Session, 'create'])
    router.post('login', [controllers.Session, 'store'])
  })
  .use(middleware.guest())

router
  .group(() => {
    router.post('logout', [controllers.Session, 'destroy'])

    router.get('profile', [controllers.Profiles, 'edit']).as('profile.edit')
    router.put('profile', [controllers.Profiles, 'update']).as('profile.update')

    router.group(() => {
      router.resource('users', controllers.admin.Users).as('users')
      router.resource('services', controllers.admin.Services).as('services')
      router.resource('car-parts', controllers.admin.CarParts).as('car_parts')
      router.resource('jobs', controllers.admin.Jobs).as('jobs')
    }).prefix('admin').as('admin')

    router.group(() => {
      router.resource('jobs', controllers.mechanic.Jobs).as('jobs')
    }).prefix('mechanic').as('mechanic')

    router.group(() => {
      router.get('jobs', [controllers.client.Jobs, 'index']).as('jobs.index')
      router.get('jobs/:id', [controllers.client.Jobs, 'show']).as('jobs.show')
    }).prefix('client').as('client')

    router.group(() => {
      router.get('jobs', [controllers.accountant.Jobs, 'index']).as('jobs.index')
      router.get('jobs/:id', [controllers.accountant.Jobs, 'show']).as('jobs.show')
    }).prefix('accountant').as('accountant')
  })
  .use(middleware.auth())
