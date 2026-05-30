import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'job_services'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.uuid('job_id').references('id').inTable('jobs').onDelete('CASCADE').notNullable()
      table.uuid('service_id').references('id').inTable('services').onDelete('CASCADE').notNullable()
      table.unique(['job_id', 'service_id'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
