import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'car_part_usages'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.uuid('car_part_id').references('id').inTable('car_parts').onDelete('CASCADE').notNullable()
      table.integer('job_id').references('id').inTable('jobs').onDelete('CASCADE').notNullable()
      table.integer('quantity').notNullable().defaultTo(1)

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
