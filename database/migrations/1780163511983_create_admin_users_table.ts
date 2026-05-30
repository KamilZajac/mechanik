import { BaseSchema } from '@adonisjs/lucid/schema'
import hash from '@adonisjs/core/services/hash'
import { DateTime } from 'luxon'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    const password = await hash.make('Test123!')
    const now = DateTime.now().toSQL()

    await this.db.table(this.tableName).insert({
      email: 'admin@admin.com',
      password: password,
      role: 'Admin',
      created_at: now,
      updated_at: now,
    })
  }

  async down() {
    await this.db.from(this.tableName).where('email', 'admin@admin.com').delete()
  }
}
