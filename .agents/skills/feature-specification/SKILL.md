---
name: feature-specification
description: Automates the Spec-Driven Development feature specification workflow.
---

# Feature Specification Skill

This skill automates the SDD feature specification process by guiding the user through planning, requirements gathering, and validation drafting without writing any code.

## Workflow Instructions

When the user asks you to use this skill, follow these exact steps sequentially:

### Step 1: Read the Project Context
- Read the project's Constitution (`specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md`).
- Read the roadmap and identify the specific requested feature.
- Review any relevant existing feature specifications if they exist.

### Step 2: Interview the User
- Adopt a **conversational approach**. Ask exactly **one focused question at a time**. 
- Do not overwhelm the user with a large batch of questions. Wait for their answer before asking the next question.
- Discuss important design decisions, edge cases, and ambiguities that need to be resolved before the specification can be written.

### Step 3: Draft the Specification
- Once you have all the necessary information, create the feature specification files.
- **Directory Structure:** Automatically enforce and use the `specs/YYYY-MM-DD-[feature-name]/` directory for the feature specifications (do not ask the user for the directory name).
- Generate the following three files in that directory:
  1. `plan.md`
  2. `requirements.md`
  3. `validation.md`

### Step 4: Human-in-the-Loop Review
- **Option B Approach:** Write the generated files to disk immediately. 
- After writing the files, **explicitly pause** execution. Ask the user to review the files in their editor and make any adjustments.
- State clearly that you will not proceed with implementation until the user explicitly responds with "approved". 

### Important Constraints
- **NEVER** write implementation code (e.g., TSX, SQL, CSS) during the specification stage.
- Ensure all drafted documents remain strictly consistent with the existing project Constitution and the roadmap.
