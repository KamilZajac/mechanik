import { JobSchema } from '#database/schema'
import { beforeCreate, belongsTo, hasMany, manyToMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany, ManyToMany } from '@adonisjs/lucid/types/relations'
import User from '#models/user'
import Service from '#models/service'
import CarPartUsage from '#models/car_part_usage'
import { randomUUID } from 'node:crypto'

export enum JobStatus {
  WAITING = 'waiting',
  IN_PROGRESS = 'in progress',
  READY = 'ready',
  DONE = 'done',
}

export default class Job extends JobSchema {
  public static selfAssignPrimaryKey = true

  declare status: JobStatus

  @beforeCreate()
  static assignUuid(job: Job) {
    job.id = randomUUID()
  }

  @belongsTo(() => User, {
    foreignKey: 'clientId',
  })
  declare client: BelongsTo<typeof User>

  @belongsTo(() => User, {
    foreignKey: 'mechanicId',
  })
  declare mechanic: BelongsTo<typeof User>

  @manyToMany(() => Service, {
    pivotTable: 'job_services',
  })
  declare services: ManyToMany<typeof Service>

  @hasMany(() => CarPartUsage)
  declare carPartUsages: HasMany<typeof CarPartUsage>
}
