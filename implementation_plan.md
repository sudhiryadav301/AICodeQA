# Implementation Plan - Local LLM Testcase Generator

## Goal Description
Build a local, independent web application that allows users to generate software testcases using a local Ollama instance (specifically `llama3.2`). The system will take user input, apply a standardized prompt template, and display the generated testcases in a clean, "Premium" UI.

## User Review Required
> [!IMPORTANT]
> **Ollama CORS Configuration**: For a browser-based app to talk directly to Ollama, the user usually needs to set `OLLAMA_ORIGINS="*"` environment variable when launching Ollama.
> Alternatively, we can build a lightweight Node.js proxy if direct browser access is problematic.
> **Assumption**: We will proceed with a client-side only approach (Vanilla JS/Vite) first, assuming the user can configure CORS.

## Proposed Changes

### Project Structure (New)
We will create a modern web app using Vite (Vanilla JS variant) for simplicity and performance.
Run in `d:\AI Course\AI Tester\Project1_LocaltestGenerator\`

#### [NEW] `package.json`
- Dependencies: `vite`
- Scripts: `dev`, `build`

#### [NEW] `index.html`
- Main entry point.
- Structure: Header, Chat Interface (Input Area), Results Display (Markdown/JSON view).
- Import `src/main.js` and `src/style.css`.

#### [NEW] `src/style.css`
- Modern, premium design tokens (CSS Variables).
- Dark/Light mode support.
- Glassmorphism effects.

#### [NEW] `src/main.js`
- Core logic.
- Function: `generateTestCases(userInput)`
- Function: `callOllama(prompt)`
- Function: `renderResults(data)`

#### [NEW] `src/templates.js`
- Stores the "Proper Template" mentioned in requirements.
- logic to inject user input into the template.

## Verification Plan

### Manual Verification
1. **Setup**: Ensure Ollama is running (`ollama serve`) and `llama3.2` model is pulled.
2. **Launch**: Run `npm run dev`.
3. **Action**: Enter a simple requirement (e.g., "Login Page Login Functionality").
4. **Observation**: Verify that the "Loading" state appears.
5. **Observation**: Verify that text streams or appears from Ollama.
6. **Observation**: Verify that the output follows the expected Testcase format.
