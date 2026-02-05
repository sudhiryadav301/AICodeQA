# ⚡ Local LLM Testcase Generator

A premium, local-first web application that generates comprehensive software testcases using **Ollama** and **Llama 3.2**. Built with the **B.L.A.S.T.** protocol for reliability and determinism.

## 🏗️ Architecture

The system operates on a 3-layer architecture to ensure deterministic outputs from a probabilistic LLM.

```mermaid
graph TD
    User[👤 User] -->|Input Requirement| UI[💻 Frontend UI]
    UI -->|Raw Input| Logic[🧠 Logic Layer (main.js)]
    
    subgraph "Local Environment"
        Logic -->|Select Template| Template[📝 Templates (templates.js)]
        Logic -->|Construct Prompt| Ollama[🦙 Ollama API]
        Ollama -->|Llama 3.2 Model| Ollama
        Ollama -->|JSON Response| Logic
    end
    
    Logic -->|Parse & Validate| Parser[🔍 JSON Parser (SOP)]
    Parser -->|Render Testcases| UI
```

## 🚀 Features
- **Local & Private**: Runs entirely on your machine. No data leaves localhost.
- **Premium UI**: Glassmorphism design with responsive layout.
- **Deterministic**: Standardized prompts ensure consistent JSON output.
- **Self-Healing**: Auto-detects and extracts JSON even if the model natters.

## 🛠️ Setup & Run

### Prerequisites
1. **Install Ollama**: [Download Ollama](https://ollama.com/)
2. **Pull Model**:
   ```bash
   ollama pull llama3.2
   ```
3. **Configure CORS** (Required for browser access):
   - **Windows (PowerShell)**:
     ```powershell
     $env:OLLAMA_ORIGINS="*"; ollama serve
     ```
   - **Mac/Linux**:
     ```bash
     OLLAMA_ORIGINS="*" ollama serve
     ```

### Run Project
1. Clone the repo:
   ```bash
   git clone https://github.com/sudhiryadav301/AICodeQA.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the app:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173`.

## 📂 Project Structure
- `architecture/`: Standard Operating Procedures (SOPs).
- `src/`: Source code (Logic, Styles, Templates).
- `tools/`: Utility scripts (e.g., connection handshake).
