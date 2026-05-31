import { CarPartSchema } from '#database/schema'
import { beforeCreate, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import { randomUUID } from 'node:crypto'
import CarPartUsage from '#models/car_part_usage'

export default class CarPart extends CarPartSchema {
  public static selfAssignPrimaryKey = true

  @beforeCreate()
  static assignUuid(carPart: CarPart) {
    carPart.id = randomUUID()
  }

  @hasMany(() => CarPartUsage)
  declare usages: HasMany<typeof CarPartUsage>
}
