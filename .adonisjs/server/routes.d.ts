import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'new_account.store': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'profile.edit': { paramsTuple?: []; params?: {} }
    'profile.update': { paramsTuple?: []; params?: {} }
    'admin.users.index': { paramsTuple?: []; params?: {} }
    'admin.users.create': { paramsTuple?: []; params?: {} }
    'admin.users.store': { paramsTuple?: []; params?: {} }
    'admin.users.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.users.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.users.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.users.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.services.index': { paramsTuple?: []; params?: {} }
    'admin.services.create': { paramsTuple?: []; params?: {} }
    'admin.services.store': { paramsTuple?: []; params?: {} }
    'admin.services.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.services.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.services.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.services.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.car_parts.index': { paramsTuple?: []; params?: {} }
    'admin.car_parts.create': { paramsTuple?: []; params?: {} }
    'admin.car_parts.store': { paramsTuple?: []; params?: {} }
    'admin.car_parts.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.car_parts.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.car_parts.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.car_parts.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.jobs.index': { paramsTuple?: []; params?: {} }
    'admin.jobs.create': { paramsTuple?: []; params?: {} }
    'admin.jobs.store': { paramsTuple?: []; params?: {} }
    'admin.jobs.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.jobs.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.jobs.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.jobs.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'mechanic.jobs.index': { paramsTuple?: []; params?: {} }
    'mechanic.jobs.create': { paramsTuple?: []; params?: {} }
    'mechanic.jobs.store': { paramsTuple?: []; params?: {} }
    'mechanic.jobs.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'mechanic.jobs.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'mechanic.jobs.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'mechanic.jobs.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'client.jobs.index': { paramsTuple?: []; params?: {} }
    'client.jobs.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'accountant.jobs.index': { paramsTuple?: []; params?: {} }
    'accountant.jobs.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  GET: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'profile.edit': { paramsTuple?: []; params?: {} }
    'admin.users.index': { paramsTuple?: []; params?: {} }
    'admin.users.create': { paramsTuple?: []; params?: {} }
    'admin.users.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.users.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.services.index': { paramsTuple?: []; params?: {} }
    'admin.services.create': { paramsTuple?: []; params?: {} }
    'admin.services.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.services.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.car_parts.index': { paramsTuple?: []; params?: {} }
    'admin.car_parts.create': { paramsTuple?: []; params?: {} }
    'admin.car_parts.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.car_parts.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.jobs.index': { paramsTuple?: []; params?: {} }
    'admin.jobs.create': { paramsTuple?: []; params?: {} }
    'admin.jobs.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.jobs.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'mechanic.jobs.index': { paramsTuple?: []; params?: {} }
    'mechanic.jobs.create': { paramsTuple?: []; params?: {} }
    'mechanic.jobs.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'mechanic.jobs.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'client.jobs.index': { paramsTuple?: []; params?: {} }
    'client.jobs.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'accountant.jobs.index': { paramsTuple?: []; params?: {} }
    'accountant.jobs.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'profile.edit': { paramsTuple?: []; params?: {} }
    'admin.users.index': { paramsTuple?: []; params?: {} }
    'admin.users.create': { paramsTuple?: []; params?: {} }
    'admin.users.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.users.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.services.index': { paramsTuple?: []; params?: {} }
    'admin.services.create': { paramsTuple?: []; params?: {} }
    'admin.services.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.services.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.car_parts.index': { paramsTuple?: []; params?: {} }
    'admin.car_parts.create': { paramsTuple?: []; params?: {} }
    'admin.car_parts.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.car_parts.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.jobs.index': { paramsTuple?: []; params?: {} }
    'admin.jobs.create': { paramsTuple?: []; params?: {} }
    'admin.jobs.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.jobs.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'mechanic.jobs.index': { paramsTuple?: []; params?: {} }
    'mechanic.jobs.create': { paramsTuple?: []; params?: {} }
    'mechanic.jobs.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'mechanic.jobs.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'client.jobs.index': { paramsTuple?: []; params?: {} }
    'client.jobs.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'accountant.jobs.index': { paramsTuple?: []; params?: {} }
    'accountant.jobs.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  POST: {
    'new_account.store': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'admin.users.store': { paramsTuple?: []; params?: {} }
    'admin.services.store': { paramsTuple?: []; params?: {} }
    'admin.car_parts.store': { paramsTuple?: []; params?: {} }
    'admin.jobs.store': { paramsTuple?: []; params?: {} }
    'mechanic.jobs.store': { paramsTuple?: []; params?: {} }
  }
  PUT: {
    'profile.update': { paramsTuple?: []; params?: {} }
    'admin.users.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.services.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.car_parts.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.jobs.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'mechanic.jobs.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PATCH: {
    'admin.users.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.services.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.car_parts.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.jobs.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'mechanic.jobs.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  DELETE: {
    'admin.users.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.services.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.car_parts.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin.jobs.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'mechanic.jobs.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}