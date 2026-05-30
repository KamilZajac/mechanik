import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'jobs'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().notNullable()
      table.integer('client_id').unsigned().references('id').inTable('users').onDelete('SET NULL').nullable()
      table.integer('mechanic_id').unsigned().references('id').inTable('users').onDelete('RESTRICT').notNullable()
      table.text('description').nullable()
      table.timestamp('start_date').nullable()
      table.timestamp('end_date').nullable()
      table.double('total_price').notNullable().defaultTo(0)

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
