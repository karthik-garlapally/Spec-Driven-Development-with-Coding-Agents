import { db } from '../index'
import { migrate } from '../migrate'
import { seedAgents } from './agents'
import { seedAilments } from './ailments'
import { seedTherapies, seedAppointments } from './therapies'

console.log('[seed] Running migrations...')
migrate(db)

console.log('[seed] Seeding agents...')
seedAgents(db)

console.log('[seed] Seeding ailments and links...')
seedAilments(db)

console.log('[seed] Seeding therapies and appointments...')
seedTherapies(db)
seedAppointments(db)

console.log('[seed] Done.')
