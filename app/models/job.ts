import { JobSchema } from '#database/schema'
import { beforeCreate, belongsTo, hasMany, manyToMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany, ManyToMany } from '@adonisjs/lucid/types/relations'
import User from '#models/user'
import Service from '#models/service'
import CarPartUsage from '#models/car_part_usage'
import { randomUUID } from 'node:crypto'

export default class Job extends JobSchema {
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

  @manyToMany(() => Service)
  declare services: ManyToMany<typeof Service>

  @hasMany(() => CarPartUsage)
  declare carPartUsages: HasMany<typeof CarPartUsage>
}
