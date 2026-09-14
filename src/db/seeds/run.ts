import { db } from '../index'
import { migrate } from '../migrate'
import { seedAgents } from './agents'
import { seedAilments } from './ailments'

console.log('[seed] Running migrations...')
migrate(db)

console.log('[seed] Seeding agents...')
seedAgents(db)

console.log('[seed] Seeding ailments and links...')
seedAilments(db)

console.log('[seed] Done.')
