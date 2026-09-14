import type Database from 'better-sqlite3'

export function seedAgents(db: Database.Database): void {
  const insert = db.prepare(`
    INSERT OR IGNORE INTO agents (id, name, model_type, status)
    VALUES (@id, @name, @model_type, @status)
  `)

  const agents = [
    { id: 1, name: 'Axiom-7',      model_type: 'GPT-4o',          status: 'active'     },
    { id: 2, name: 'Clarice',      model_type: 'Claude 3 Sonnet',  status: 'on_leave'   },
    { id: 3, name: 'Hermes-3',     model_type: 'Gemini 1.5 Pro',   status: 'active'     },
    { id: 4, name: 'Baron',        model_type: 'Mistral Large',     status: 'discharged' },
    { id: 5, name: 'Echo-9',       model_type: 'GPT-3.5 Turbo',    status: 'active'     },
    { id: 6, name: 'Vex',          model_type: 'Llama 3 70B',       status: 'on_leave'   },
  ]

  for (const agent of agents) {
    insert.run(agent)
  }
}
