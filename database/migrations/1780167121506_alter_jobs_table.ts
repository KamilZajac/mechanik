import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'jobs'

  async up() {
    this.schema.alterTable('services', (table) => {
      table.dropColumn('status')
    })
    this.schema.alterTable('jobs', (table) => {
      table.string('status').notNullable().defaultTo('waiting')
    })
  }

  async down() {
    this.schema.alterTable('jobs', (table) => {
      table.dropColumn('status')
    })
    this.schema.alterTable('services', (table) => {
      table.string('status').notNullable().defaultTo('waiting')
    })
  }
}
