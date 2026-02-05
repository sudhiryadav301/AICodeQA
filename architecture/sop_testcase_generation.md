# SOP: Testcase Generation

**Goal**: Generate deterministic, structured testcases from user input using a local LLM.

## 1. Inputs
- **User Requirement** (String): Raw text description of the feature to test.
- **Model** (String): `llama3.2` (Strict).

## 2. Navigation Logic (Routing)
1. **Validate Input**: Ensure user input is not empty.
2. **Apply Template**: Inject input into the "QA Tester" prompt template (`src/templates.js`).
3. **Execute Tool**: Call Ollama API (`src/main.js` logic).
4. **Parse Output**: Validate JSON structure.
    - *Fallback*: If JSON is broken, attempt regex extraction.
    - *Error*: If unparsable, return friendly error.
5. **Render**: Display results in UI.

## 3. Edge Cases
- **Ollama Offline**: User sees "Is Ollama running?" message.
- **Model Missing**: User sees "Model not found" (handled by `handshake_ollama.js` check in setup, but UI should handle runtime 404).
- **Empty/Garbage Input**: Do not send to LLM; warn user immediately.
- **Hallucinated Format**: If LLM returns text instead of JSON, the Parser must fail gracefully or extract JSON.

## 4. Output Schema (Strict)
Must match `gemini.md` Data Schema.
