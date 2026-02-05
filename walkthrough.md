# Walkthrough - Local LLM Testcase Generator

## Overview
We have successfully built a local web application that connects to your local Ollama instance (llama3.2) to generate software testcases.

## Verification Steps

### 1. Prerequisites
- Ensure **Ollama** is running: `ollama serve`
- Ensure model is pulled: `ollama pull llama3.2`
- **CORS Setup**: You may need to set `OLLAMA_ORIGINS="*"` environment variable for Ollama.
    - Windows PowerShell: `$env:OLLAMA_ORIGINS="*"; ollama serve`

### 2. Run the Application
1. Open terminal in `d:\AI Course\AI Tester\Project1_LocaltestGenerator`
2. Run development server:
   ```bash
   npm run dev
   ```
3. Open the Local URL (e.g., `http://localhost:5173`) in your browser.

### 3. Usage
1. Type a requirement in the chat box (e.g., "Reset Password Flow").
2. Click **Generate**.
3. Watch the result panel appear with structured Testcases.

## Project Structure
- `index.html`: Main UI.
- `src/main.js`: Logic to call Ollama.
- `src/templates.js`: Prompt engineering.
- `src/style.css`: Premium styling.
