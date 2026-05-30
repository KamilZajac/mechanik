import { CarPartUsageSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import CarPart from '#models/car_part'
import Job from '#models/job'

export default class CarPartUsage extends CarPartUsageSchema {
  @belongsTo(() => CarPart)
  declare carPart: BelongsTo<typeof CarPart>

  @belongsTo(() => Job)
  declare job: BelongsTo<typeof Job>
}
