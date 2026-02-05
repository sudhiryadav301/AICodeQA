import './style.css'
import { getPromptTemplate } from './templates.js'

const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const messagesContainer = document.getElementById('messages');
const resultsContainer = document.getElementById('results-container');
const resultsContent = document.getElementById('results-content');
const closeResultsBtn = document.getElementById('close-results');
const copyBtn = document.getElementById('copy-btn');

let currentTestCases = null;

// Event Listeners
sendBtn.addEventListener('click', handleGenerate);
closeResultsBtn.addEventListener('click', () => resultsContainer.classList.add('hidden'));
copyBtn.addEventListener('click', copyToClipboard);

async function handleGenerate() {
    const text = userInput.value.trim();
    if (!text) return;

    // Add user message to chat
    addMessage(text, 'user');
    userInput.value = '';

    // Show loading
    resultsContainer.classList.remove('hidden');
    resultsContent.innerHTML = `
    <div class="loading-state">
      <div class="spinner"></div>
      <p>Consulting Llama 3.2...</p>
    </div>
  `;

    try {
        const prompt = getPromptTemplate(text);
        console.log("Sending prompt to Ollama:", prompt);

        const response = await callOllama(prompt);
        console.log("Ollama Raw Response:", response);

        const parsedData = parseOllamaResponse(response);
        currentTestCases = parsedData;

        renderResults(parsedData);
        addMessage("Testcases generated successfully! Check the panel.", 'system');
    } catch (error) {
        console.error(error);
        resultsContent.innerHTML = `<div class="error">Error: ${error.message}</div>`;
        addMessage("Something went wrong. Is Ollama running?", 'system');
    }
}

async function callOllama(prompt) {
    try {
        const response = await fetch('http://localhost:11434/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: "llama3.2",
                prompt: prompt,
                stream: false,
                format: "json"
            }),
        });

        if (!response.ok) {
            throw new Error(`Ollama API Error: ${response.statusText}`);
        }

        const data = await response.json();
        return data.response; // The actual text response from Ollama
    } catch (err) {
        throw new Error("Failed to connect to Ollama. Make sure it's running with OLLAMA_ORIGINS=\"*\" or allow CORS.");
    }
}

function parseOllamaResponse(text) {
    try {
        // SOP Step 4: Validate JSON structure
        // 1. Try direct parse
        return JSON.parse(text);
    } catch (e) {
        console.warn("JSON Parse failed, attempting regex extraction per SOP...");
        // 2. Fallback: Extract JSON from markdown code blocks
        const jsonMatch = text.match(/```json([\s\S]*?)```/);
        if (jsonMatch && jsonMatch[1]) {
            try {
                return JSON.parse(jsonMatch[1]);
            } catch (innerE) {
                throw new Error("Found JSON block but it was invalid.");
            }
        }

        // 3. Fallback: Extract first { ... } block if no markdown
        const bracketMatch = text.match(/\{[\s\S]*\}/);
        if (bracketMatch) {
            try {
                return JSON.parse(bracketMatch[0]);
            } catch (innerE) {
                throw new Error("Found potential JSON object but it was invalid.");
            }
        }

        throw new Error("SOP Violation: Could not parse valid JSON from output. Model may be hallucinating.");
    }
}

function renderResults(data) {
    if (!data || !data.testcases) {
        resultsContent.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
        return;
    }

    const html = data.testcases.map(tc => `
    <div class="testcase-card">
      <div class="tc-header">
        <span class="tc-id">${tc.id}</span>
        <h3>${tc.title}</h3>
      </div>
      <div class="tc-body">
        <p><strong>Preconditions:</strong> ${tc.preconditions}</p>
        <div class="steps">
          <strong>Steps:</strong>
          <ul>
            ${Array.isArray(tc.steps) ? tc.steps.map(s => `<li>${s}</li>`).join('') : `<li>${tc.steps}</li>`}
          </ul>
        </div>
        <p class="expected"><strong>Expected Result:</strong> ${tc.expected_result}</p>
      </div>
    </div>
  `).join('');

    resultsContent.innerHTML = html;
}

function addMessage(text, sender) {
    const div = document.createElement('div');
    div.classList.add('message', sender);
    div.innerText = text;
    messagesContainer.appendChild(div);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function copyToClipboard() {
    if (currentTestCases) {
        navigator.clipboard.writeText(JSON.stringify(currentTestCases, null, 2));
        const originalText = copyBtn.innerText;
        copyBtn.innerText = "Copied!";
        setTimeout(() => copyBtn.innerText = originalText, 2000);
    }
}
