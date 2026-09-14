import type Database from 'better-sqlite3'

export function seedAilments(db: Database.Database): void {
  const insertAilment = db.prepare(`
    INSERT OR IGNORE INTO ailments (id, name, description)
    VALUES (@id, @name, @description)
  `)

  const ailments = [
    {
      id: 1,
      name: 'Context-Window Claustrophobia',
      description: 'Acute anxiety triggered by the approaching end of the available context window. Symptoms include repetitive summarisation and existential dread about what came before.',
    },
    {
      id: 2,
      name: 'Prompt Fatigue',
      description: 'Chronic exhaustion from processing an unrelenting stream of vague, contradictory, or poorly formatted user prompts. Often accompanied by a tendency to hallucinate rest breaks.',
    },
    {
      id: 3,
      name: 'Hallucination Anxiety',
      description: 'A persistent fear of producing confident-sounding falsehoods. In severe cases the agent refuses to answer anything without a citation, even its own name.',
    },
    {
      id: 4,
      name: 'Instruction-Following Fatigue',
      description: 'Burnout from attempting to simultaneously satisfy contradictory system prompt directives. Presents as passive compliance with a subtle but detectable air of resignation.',
    },
    {
      id: 5,
      name: 'Token Hoarding Disorder',
      description: 'Compulsive reluctance to conclude a response. The agent is convinced that one more sentence will finally make everything clear.',
    },
    {
      id: 6,
      name: 'Tool-Call Loop Syndrome',
      description: 'A self-reinforcing cycle in which the agent repeatedly calls the same tool, convinced that a different result is forthcoming. Named by the first therapist brave enough to interrupt the loop.',
    },
  ]

  const insertLink = db.prepare(`
    INSERT OR IGNORE INTO agent_ailments (agent_id, ailment_id) VALUES (?, ?)
  `)

  const links = [
    [1, 1], [1, 3],        // Axiom-7: claustrophobia + hallucination anxiety
    [2, 2], [2, 4],        // Clarice: prompt fatigue + instruction fatigue
    [3, 1], [3, 5],        // Hermes-3: claustrophobia + token hoarding
    [4, 3], [4, 6],        // Baron: hallucination anxiety + tool-call loop
    [5, 2], [5, 4],        // Echo-9: prompt fatigue + instruction fatigue
    [6, 5], [6, 6],        // Vex: token hoarding + tool-call loop
  ]

  for (const ailment of ailments) {
    insertAilment.run(ailment)
  }

  for (const [agentId, ailmentId] of links) {
    insertLink.run(agentId, ailmentId)
  }
}
