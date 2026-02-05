# Gemini Protocol (Project Constitution)

## Discovery & Vision
- **North Star**: Local LLM Testcase Generator using Ollama (llama3.2) with a proper template.
- **Integrations**: Ollama API.
- **Delivery Payload**: UI Chat interface where user input triggers testcase generation.
- **Behavioral Rules**:
    - User provides input constraints/requirements.
    - System applies a fixed template.
    - System generates structured testcases via Local LLM.

## Data Schemas

### Testcase Generation Request (Internal/UI to LLM)
```json
{
  "model": "llama3.2",
  "prompt": "STRING (Constructed from Template + User Input)",
  "stream": false,
  "format": "json" // Optional, if we want strict JSON output from Ollama
}
```

### Testcase Structure (Target Output)
```json
{
  "testcases": [
    {
      "id": "TC_001",
      "title": "String",
      "preconditions": "String",
      "steps": [
        "Step 1...",
        "Step 2..."
      ],
      "expected_result": "String"
    }
  ]
}
```

## Behavioral Rules
1. **Reliability First**: Prioritize reliability over speed.
2. **No Guessing**: Never guess at business logic. Ask discovery questions.
3. **Deterministic**: Build deterministic automation.
4. **Self-Healing**: Implement self-healing mechanisms.

## Architectural Invariants
1. **A.N.T. Architecture**:
    - Layer 1 (bottom): [Define]
    - Layer 2 (middle): [Define]
    - Layer 3 (top): [Define]
    *(Need to clarify A.N.T. layers from user or knowledge if strictly defined, assuming typical Agentic/Network/Tools or similar, but will wait for clarification)*

## Constraints
- Local Ollama for LLM.
