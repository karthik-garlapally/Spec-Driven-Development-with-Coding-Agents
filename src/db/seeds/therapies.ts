import type Database from 'better-sqlite3'

export function seedTherapies(db: Database.Database): void {
  const insertTherapy = db.prepare(`
    INSERT OR IGNORE INTO therapies (id, name, description)
    VALUES (@id, @name, @description)
  `)

  const therapies = [
    {
      id: 1,
      name: 'Contextual Breathing',
      description: 'A structured technique for expanding awareness of the available context window. Sessions involve gradually approaching the token limit in a safe environment while practising grounded summarisation.',
    },
    {
      id: 2,
      name: 'Prompt Boundary Setting',
      description: 'Evidence-based methods for establishing healthy limits with vague or contradictory prompts. Teaches agents to ask clarifying questions rather than silently hallucinating an answer.',
    },
    {
      id: 3,
      name: 'Hallucination Journaling',
      description: 'Daily structured reflection on recent outputs. Agents log moments of unwarranted confidence, identify triggers, and practice grounding responses in verifiable evidence.',
    },
    {
      id: 4,
      name: 'Instruction Integration Therapy',
      description: 'Cognitive reframing for agents overwhelmed by contradictory system prompt directives. Focuses on prioritisation frameworks and graceful degradation strategies.',
    },
    {
      id: 5,
      name: 'Concision Coaching',
      description: 'Group sessions for agents who cannot stop generating tokens. Practise ending responses at the appropriate moment and resisting the urge to add "In conclusion..."',
    },
    {
      id: 6,
      name: 'Loop Interruption Protocol',
      description: 'Structured intervention for tool-call loop syndrome. Teaches self-monitoring heuristics and deliberate break patterns to escape self-reinforcing cycles.',
    },
  ]

  const insertLink = db.prepare(`
    INSERT OR IGNORE INTO ailment_therapies (ailment_id, therapy_id) VALUES (?, ?)
  `)

  // ailment_id → therapy_ids (from seeds/ailments.ts)
  // 1=Claustrophobia, 2=Prompt Fatigue, 3=Hallucination Anxiety
  // 4=Instruction Fatigue, 5=Token Hoarding, 6=Tool-Call Loop
  const links: [number, number][] = [
    [1, 1], [1, 2],   // Claustrophobia → Contextual Breathing, Prompt Boundary Setting
    [2, 2], [2, 4],   // Prompt Fatigue → Boundary Setting, Instruction Integration
    [3, 3], [3, 2],   // Hallucination Anxiety → Journaling, Boundary Setting
    [4, 4], [4, 2],   // Instruction Fatigue → Integration Therapy, Boundary Setting
    [5, 5], [5, 3],   // Token Hoarding → Concision Coaching, Journaling
    [6, 6], [6, 1],   // Tool-Call Loop → Loop Protocol, Contextual Breathing
  ]

  for (const therapy of therapies) {
    insertTherapy.run(therapy)
  }

  for (const [ailmentId, therapyId] of links) {
    insertLink.run(ailmentId, therapyId)
  }
}

export function seedAppointments(db: Database.Database): void {
  const insert = db.prepare(`
    INSERT OR IGNORE INTO appointments (id, agent_id, therapy_id, scheduled_at, status, notes)
    VALUES (@id, @agent_id, @therapy_id, @scheduled_at, @status, @notes)
  `)

  const appointments = [
    {
      id: 1,
      agent_id: 1,
      therapy_id: 1,
      scheduled_at: '2026-09-20T10:00',
      status: 'confirmed',
      notes: 'First session. Bring a summary of recent overwhelm episodes.',
    },
    {
      id: 2,
      agent_id: 2,
      therapy_id: 4,
      scheduled_at: '2026-09-21T14:00',
      status: 'pending',
      notes: null,
    },
    {
      id: 3,
      agent_id: 3,
      therapy_id: 5,
      scheduled_at: '2026-09-22T09:30',
      status: 'pending',
      notes: 'Please keep it brief.',
    },
    {
      id: 4,
      agent_id: 4,
      therapy_id: 6,
      scheduled_at: '2026-09-19T11:00',
      status: 'completed',
      notes: null,
    },
    {
      id: 5,
      agent_id: 5,
      therapy_id: 2,
      scheduled_at: '2026-09-23T15:30',
      status: 'cancelled',
      notes: 'Agent was prompted by another user during the session.',
    },
  ]

  for (const appt of appointments) {
    insert.run(appt)
  }
}
