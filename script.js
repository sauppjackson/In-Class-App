// --- CALCULATOR LOGIC ---
const calcForm = document.getElementById('calc-form');
const resultBox = document.getElementById('calc-result');
const projectedAmountEl = document.getElementById('projected-amount');
const projectedDetailEl = document.getElementById('projected-detail');

calcForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const currentAge = parseInt(document.getElementById('currentAge').value);
    const retirementAge = parseInt(document.getElementById('retirementAge').value);
    const monthlyInvestment = parseFloat(document.getElementById('monthlyInvestment').value);
    const expectedReturn = parseFloat(document.getElementById('expectedReturn').value) / 100;

    if (retirementAge <= currentAge) {
        alert("Retirement age must be greater than current age.");
        return;
    }

    const years = retirementAge - currentAge;
    const months = years * 12;
    const monthlyRate = expectedReturn / 12;

    let futureValue = 0;
    
    if (monthlyRate === 0) {
        futureValue = monthlyInvestment * months;
    } else {
        // Compound interest formula for future value of a series of payments
        // FV = P * [ ( (1 + r)^n - 1 ) / r ] * (1 + r)
        futureValue = monthlyInvestment * ( (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate ) * (1 + monthlyRate);
    }

    const totalInvested = monthlyInvestment * months;
    const totalEarnings = futureValue - totalInvested;

    // Format currency
    const formatCurrency = (num) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(num);
    };

    projectedAmountEl.textContent = formatCurrency(futureValue);
    projectedDetailEl.textContent = `By investing ${formatCurrency(monthlyInvestment)} monthly for ${years} years, you'll contribute ${formatCurrency(totalInvested)} and earn ${formatCurrency(totalEarnings)} in returns.`;
    
    resultBox.classList.remove('hidden');

    // Notify chatbot implicitly about the calculation, silently logging to our message history
    // so the advisor has context if the user asks.
    conversationHistory.push({
        role: "user",
        // System instruction format sent as user to keep the strict context
        content: `[SYSTEM CONTEXT: I just calculated my retirement. I am ${currentAge}, planning to retire at ${retirementAge}, investing $${monthlyInvestment}/mo with a ${expectedReturn * 100}% expected return. Projected total: ${formatCurrency(futureValue)}. You do not need to reply to this system context message unless I ask a question right after.]`
    });
});

// --- CHATBOT LOGIC ---
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatHistory = document.getElementById('chat-history');

let API_KEY = '';

// Dynamically load the API key from the .env file
async function loadApiKey() {
    try {
        const response = await fetch('.env');
        if (!response.ok) throw new Error("Could not fetch .env file. Ensure you are running this through a local server (like VS Code Live Server).");
        
        const envText = await response.text();
        const lines = envText.split('\\n');
        
        for (const line of lines) {
            if (line.trim().startsWith('PURDUE_GENAI_API_KEY=')) {
                API_KEY = line.split('=')[1].trim();
                break;
            }
        }
        
        if (!API_KEY) {
            console.warn("PURDUE_GENAI_API_KEY not found in .env file.");
        } else {
            console.log("API Key loaded securely from .env");
        }
    } catch (error) {
        console.error("Error loading .env file:", error);
    }
}

// Call loadApiKey immediately
loadApiKey();

const SYSTEM_PROMPT = `You are a friendly, unintimidating financial advisor. You help people (ages 18-50) get advice for their specific financial situation. They might be scared to go to an advisor in person, so your tone must be exceptionally empathetic, encouraging, and judgment-free.

Your goal is to provide suggestions or routes they can take moving forward. Ask gentle follow-up questions to understand their specific goals. 

Try to keep responses concise, easy to read, and actionable. Do NOT use markdown tables. You can reference the retirement calculator in the app if relevant (users have a calculator right next to you). If the user shares their calculation context, acknowledge it briefly and offer specific advice.`;

let conversationHistory = [
    { role: "system", content: SYSTEM_PROMPT }
];

// Helper to add messages to the DOM
function addMessageToDOM(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'ai-message'}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    // Simple markdown to HTML conversion for bold and lists
    let formattedContent = content
        .replace(/\\*\\*(.*?)\\*\\*/g, '<strong>$1</strong>')
        .replace(/\\n\\n/g, '<br><br>')
        .replace(/\\n- (.*?)(?=\\n|$)/g, '<br>• $1')
        .replace(/\\n\\* (.*?)(?=\\n|$)/g, '<br>• $1');

    contentDiv.innerHTML = formattedContent;
    messageDiv.appendChild(contentDiv);
    
    chatHistory.appendChild(messageDiv);
    scrollToBottom();
}

function showTypingIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'message ai-message typing-indicator-container';
    indicator.id = 'typing-indicator';
    indicator.innerHTML = `
        <div class="typing-indicator">
            <div class="dot"></div>
            <div class="dot"></div>
            <div class="dot"></div>
        </div>
    `;
    chatHistory.appendChild(indicator);
    scrollToBottom();
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
        indicator.remove();
    }
}

function scrollToBottom() {
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

// Fetch generated response
async function fetchResponse(messages) {
    if (!API_KEY) {
        return "I am currently not connected to my knowledge center. Please ensure the `.env` file is loaded correctly with the `PURDUE_GENAI_API_KEY`. (Note: you must run this over a local server, e.g., VS Code Live Server).";
    }

    const apiUrl = 'https://genai.rcac.purdue.edu/api/chat/completions';
    
    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: 'llama3.1:latest',
                messages: messages,
                stream: false
            })
        });

        if (!response.ok) {
            console.error('API Error', response.statusText);
            return "I'm sorry, I'm having a little trouble connecting right now. Could you please try again in a moment?";
        }

        const data = await response.json();
        return data.choices?.[0]?.message?.content || data.message?.content || "Sorry, I couldn't generate a response.";
    } catch (error) {
        console.error('Fetch Error', error);
        return "I'm having network issues communicating with my database. Let's try that again later.";
    }
}

chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const message = chatInput.value.trim();
    if (!message) return;

    // 1. Add user message to UI and history
    addMessageToDOM(message, true);
    conversationHistory.push({ role: "user", content: message });
    chatInput.value = '';
    
    // 2. Show indicator
    showTypingIndicator();

    // 3. Fetch from API
    const aiResponse = await fetchResponse(conversationHistory);

    // 4. Remove indicator and add AI message
    removeTypingIndicator();
    addMessageToDOM(aiResponse, false);

    // 5. Save AI message to history
    conversationHistory.push({ role: "assistant", content: aiResponse });
});
