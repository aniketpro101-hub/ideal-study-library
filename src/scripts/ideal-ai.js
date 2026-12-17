/**
 * IDEAL AI — INTELLIGENT CLIENT-SIDE FUZZY ASSISTANT
 * Zero External APIs, Zero Cost, 100% In-Browser Knowledge Graph
 */

let knowledgeData = { intents: [] };
let careersData = [];

export async function initIdealAi() {
  const triggerFab = document.getElementById('ideal-ai-trigger');
  const windowEl = document.getElementById('ideal-ai-window');
  const closeBtn = document.getElementById('close-ai-btn');
  const sendBtn = document.getElementById('ai-send-btn');
  const inputEl = document.getElementById('ai-text-input');
  const messagesBox = document.getElementById('ai-chat-messages');
  const chipsWrap = document.getElementById('ai-quick-chips');

  if (!windowEl) return;

  // 1. Load Knowledge Base
  try {
    const res = await fetch('/data/ideal_ai_knowledge.json');
    if (res.ok) {
      knowledgeData = await res.json();
    }
  } catch (e) {
    console.warn('Could not load AI knowledge:', e);
  }

  // 2. Load Careers Master for Career Guidance Mode
  try {
    const cRes = await fetch('/data/careers/careers_master.json');
    if (cRes.ok) {
      const json = await cRes.json();
      const raw = Array.isArray(json) ? json : (json.entries || json.careers || []);
      careersData = raw.map(c => ({
        ...c,
        career_title: c.title || c.career_title || '',
        sector: c.sector_id || c.sector || 'Career Universe'
      }));
    }
  } catch (e) {
    // Careers optional for general Q&A
  }

  function toggleAi() {
    windowEl.classList.toggle('active');
    if (windowEl.classList.contains('active')) {
      inputEl.focus();
    }
  }

  if (triggerFab) triggerFab.addEventListener('click', toggleAi);
  if (closeBtn) closeBtn.addEventListener('click', () => windowEl.classList.remove('active'));

  function appendMessage(sender, text, isHtml = false) {
    const msg = document.createElement('div');
    msg.className = `ai-msg ${sender}`;
    if (isHtml) {
      msg.innerHTML = text;
    } else {
      msg.textContent = text;
    }
    messagesBox.appendChild(msg);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    return msg;
  }

  async function handleUserQuery(userText) {
    if (!userText.trim()) return;
    appendMessage('user', userText);
    inputEl.value = '';

    // Typing placeholder
    const typingIndicator = appendMessage('bot', 'Thinking...');
    
    setTimeout(() => {
      typingIndicator.remove();
      const botResponse = generateResponse(userText);
      streamResponse(botResponse);
    }, 400);
  }

  function streamResponse(fullHtml) {
    const msg = appendMessage('bot', '', true);
    let i = 0;
    // Fast simulated streaming
    msg.innerHTML = fullHtml;
  }

  function generateResponse(query) {
    const clean = query.toLowerCase().trim();

    // Check Career queries specifically
    if (clean.includes('career') || clean.includes('upsc') || clean.includes('neet') || clean.includes('jee') || clean.includes('ca')) {
      const matched = careersData.find(c => c.career_title && clean.includes(c.career_title.toLowerCase()));
      if (matched) {
        return `🎯 **${matched.career_title}** (${matched.sector || 'Career'})\n\n` +
          `• 🎓 **Eligibility**: ${matched.minimum_education || 'Class 12 / Degree'}\n` +
          `• 🏆 **Key Entrance Exams**: ${matched.key_entrance_exams || 'Standard National Exams'}\n` +
          `• 💼 **Starting Salary**: ${matched.starting_salary_inr || 'High growth potential'}\n\n` +
          `Explore full roadmap on our [IDEAL CAREER 360](/career-360.html) page or prepare at our silent desks!`;
      }
    }

    // Keyword & Levenshtein scoring
    let bestScore = 0;
    let bestIntent = null;

    knowledgeData.intents.forEach(intent => {
      let score = 0;
      intent.triggers.forEach(trig => {
        if (clean.includes(trig)) {
          score += 2;
        } else if (levenshtein(clean, trig) <= 2) {
          score += 1;
        }
      });
      if (score > bestScore) {
        bestScore = score;
        bestIntent = intent;
      }
    });

    if (bestIntent && bestScore > 0) {
      return formatMarkdown(bestIntent.response);
    }

    return "I'd be glad to help with that! 📚 For personalized fee quotes or instant cubicle reservations:\n\n" +
      "📱 [Chat directly on WhatsApp](https://wa.me/918452098352)\n" +
      "📞 [Call Reception: 080838 59535](tel:+918083859535)\n\n" +
      "Our reception at Chandrai Arcade, Nerul West is available 24/7!";
  }

  function formatMarkdown(text) {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/• /g, '• ')
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" style="color: var(--color-imperial-purple); font-weight: 700; text-decoration: underline;">$1</a>')
      .replace(/\n/g, '<br>');
  }

  // Quick Chips
  if (chipsWrap) {
    const chips = [
      { label: "📍 Location & Station", q: "Where is the library located from Nerul station?" },
      { label: "⏰ 9 Batches & Timings", q: "What are the 9 batch timings and fees?" },
      { label: "✨ 16 Amenities", q: "What amenities and facilities do you have?" },
      { label: "👩‍💼 Founder Story", q: "Who is the founder of Ideal Study Library?" },
      { label: "🧭 500+ Careers", q: "Tell me about the Career 360 explorer." }
    ];

    chipsWrap.innerHTML = chips.map(c => `
      <button class="ai-chip-btn" data-query="${c.q}">${c.label}</button>
    `).join('');

    chipsWrap.querySelectorAll('.ai-chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        handleUserQuery(btn.dataset.query);
      });
    });
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', () => handleUserQuery(inputEl.value));
  }
  if (inputEl) {
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleUserQuery(inputEl.value);
    });
  }
}

// Lightweight Levenshtein Distance for Typo-Tolerance
function levenshtein(a, b) {
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const matrix = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}
