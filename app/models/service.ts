import { ServiceSchema } from '#database/schema'
import { beforeCreate, manyToMany } from '@adonisjs/lucid/orm'
import type { ManyToMany } from '@adonisjs/lucid/types/relations'
import Job from '#models/job'
import { randomUUID } from 'node:crypto'

export enum ServiceStatus {
  WAITING = 'waiting',
  IN_PROGRESS = 'in progress',
  READY = 'ready',
  DONE = 'done',
}

export default class Service extends ServiceSchema {
  declare status: ServiceStatus

  @beforeCreate()
  static assignUuid(service: Service) {
    service.id = randomUUID()
  }

  @manyToMany(() => Job)
  declare jobs: ManyToMany<typeof Job>
}
