import { ServiceSchema } from '#database/schema'
import { beforeCreate, manyToMany } from '@adonisjs/lucid/orm'
import type { ManyToMany } from '@adonisjs/lucid/types/relations'
import Job from '#models/job'
import { randomUUID } from 'node:crypto'

export default class Service extends ServiceSchema {
  public static selfAssignPrimaryKey = true

  @beforeCreate()
  static assignUuid(service: Service) {
    service.id = randomUUID()
  }

  @manyToMany(() => Job, {
    pivotTable: 'job_services',
  })
  declare jobs: ManyToMany<typeof Job>
}
