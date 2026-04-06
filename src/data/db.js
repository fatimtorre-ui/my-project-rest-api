import {drizzle} from 'drizzle-orm/d1'
import * as schema from './schema'

export function getDB(connection) {
    return drizzle(connection, {schema})
}

export function nowISO() {
    return new Date().toISOString()
}