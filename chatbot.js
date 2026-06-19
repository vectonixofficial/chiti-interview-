/* ============================================
   MY CHITI INTERVIEW — HR Manager AI Chatbot
   ============================================ */

(function () {
  'use strict';

  // ─── Configuration ────────────────────────
  const CHATBOT_CONFIG = {
    botName: 'HR Manager AI',
    botRole: 'Senior HR Manager',
    typingDelay: { min: 800, max: 2000 },
    greetingDelay: 600,
    maxHistory: 50,
  };

  // ─── HR Manager Knowledge Base ────────────
  const HR_KNOWLEDGE = {
    greetings: [
      `Good day! I'm your **Senior HR Manager AI** for this interview session. 👋\n\nI'm here to evaluate your candidacy with the same rigor as a real hiring manager at a top company. I'll assess your:\n\n• **Communication skills** & clarity\n• **Technical competency** & depth\n• **Cultural fit** & behavioral traits\n• **Problem-solving** approach\n\nLet's begin — **Tell me about yourself and the role you're applying for.**`,
    ],

    // Role-specific HR interview questions
    roleQuestions: {
      'software developer': [
        "Walk me through a challenging project you've worked on. What was your specific role, and how did you handle obstacles?",
        "How do you prioritize tasks when you have multiple deadlines approaching simultaneously?",
        "Describe a situation where you had a disagreement with a team member. How did you resolve it?",
        "What's your approach to learning new technologies? Give me a recent example.",
        "Where do you see yourself in 3-5 years in terms of career growth?",
        "Tell me about a time you received critical feedback. How did you handle it?",
        "How do you ensure code quality in your work? What practices do you follow?",
        "Describe your ideal work environment and team culture.",
      ],
      'full stack developer': [
        "What drives your passion for full-stack development over specializing in frontend or backend?",
        "Tell me about a time you had to make a critical architectural decision. What factors did you consider?",
        "How do you stay updated with the rapidly evolving web technologies landscape?",
        "Describe a production incident you handled. What was your approach to debugging and resolution?",
        "What's your strategy for balancing code quality with meeting tight deadlines?",
        "Tell me about a time you mentored a junior developer. What was the outcome?",
        "How do you approach performance optimization in your applications?",
        "What motivates you to do your best work?",
      ],
      'data scientist': [
        "Walk me through your approach to a data science project from problem definition to deployment.",
        "Tell me about a time when your analysis led to a significant business decision.",
        "How do you communicate complex technical findings to non-technical stakeholders?",
        "Describe a situation where your model didn't perform as expected. What did you do?",
        "How do you handle bias in data and ensure ethical AI practices?",
        "What's your approach to feature engineering and selection?",
        "Tell me about a time you had to work with incomplete or messy data.",
        "Where do you see the field of data science heading, and how are you preparing for it?",
      ],
      'default': [
        "Tell me about yourself and your professional background.",
        "What motivated you to apply for this position?",
        "Describe your greatest professional achievement.",
        "How do you handle pressure and tight deadlines?",
        "Tell me about a time you demonstrated leadership.",
        "What are your strengths and areas for improvement?",
        "Where do you see yourself in 5 years?",
        "Why should we hire you over other candidates?",
        "Describe a challenging situation at work and how you overcame it.",
        "What questions do you have about our company and this role?",
      ],
    },

    // Evaluation criteria and scoring rubric
    evaluationCriteria: {
      communication: {
        excellent: ['clear', 'articulate', 'structured', 'concise', 'specific', 'example', 'demonstrated', 'metrics', 'quantified', 'impact'],
        good: ['explained', 'described', 'mentioned', 'noted', 'highlighted', 'discussed'],
        needsWork: ['um', 'like', 'basically', 'stuff', 'things', 'whatever', 'idk', 'dunno'],
      },
      technical: {
        strong: ['algorithm', 'architecture', 'scalable', 'microservices', 'api', 'database', 'optimization', 'testing', 'ci/cd', 'deployment', 'docker', 'kubernetes', 'aws', 'react', 'node', 'python', 'javascript', 'typescript', 'sql', 'nosql', 'rest', 'graphql', 'git', 'agile', 'scrum', 'design pattern', 'solid', 'system design', 'cloud', 'devops', 'machine learning', 'data pipeline'],
        moderate: ['code', 'programming', 'web', 'app', 'software', 'develop', 'build', 'create', 'implement', 'framework', 'library', 'tool'],
      },
      behavioral: {
        positive: ['team', 'collaborate', 'lead', 'mentor', 'initiative', 'proactive', 'ownership', 'responsible', 'adapt', 'learn', 'grow', 'improve', 'feedback', 'resolve', 'solution', 'achieve', 'accomplish', 'deliver', 'exceed', 'innovate', 'creative'],
        neutral: ['work', 'job', 'task', 'project', 'manage', 'handle', 'complete'],
      },
    },

    // Feedback templates
    feedbackTemplates: {
      excellent: [
        "**Excellent response!** 🌟 Your answer demonstrates strong {area}. You provided specific examples with measurable outcomes, which is exactly what hiring managers look for.",
        "**Outstanding!** ⭐ You've shown remarkable depth in {area}. The way you structured your response using the STAR method is very impressive.",
        "**Very well articulated!** 💎 Your {area} shines through clearly. You quantified your impact beautifully — this sets you apart from other candidates.",
      ],
      good: [
        "**Good answer!** 👍 Your response shows solid {area}. To make it even stronger, try adding specific metrics or quantified outcomes to your examples.",
        "**Solid response!** ✅ You've demonstrated good {area}. Consider adding more specific details about the tools and methodologies you used.",
        "**Nice!** 👌 Your answer reflects genuine {area}. One tip: frame your achievements using the STAR format (Situation, Task, Action, Result) for maximum impact.",
      ],
      average: [
        "**Decent start!** 📝 I see potential in your {area}, but the response could be more structured. Try using specific examples rather than general statements.",
        "**Fair response.** 📋 Your {area} comes through, but adding concrete examples with numbers would make this much more compelling to a hiring committee.",
        "**Okay, but needs more depth.** 📌 For {area}, interviewers want to see specific situations, your actions, and measurable results. Try the STAR method.",
      ],
      poor: [
        "**Let's work on this.** ⚠️ Your response lacks specificity in {area}. As an HR manager, I'd need to see concrete examples and quantified achievements.",
        "**Needs improvement.** 🔧 The answer is too vague for {area}. Practice structuring your responses with: Situation → Task → Action → Result.",
        "**This needs more work.** ⚡ For {area}, avoid generic statements. Prepare 3-4 detailed stories from your experience that showcase your skills with numbers.",
      ],
    },

    // Follow-up question templates
    followUps: {
      deepDive: [
        "Interesting. Can you elaborate on the **specific metrics** or KPIs you achieved in that situation?",
        "That's helpful. Now, what would you do **differently** if you faced the same situation today?",
        "Good. Can you tell me more about **your specific contribution** vs. the team's collective effort?",
        "I'd like to understand the **impact** better. How did this affect the business outcomes?",
        "Let's dig deeper — what was the **biggest challenge** you faced during that, and how did you overcome it?",
      ],
      behavioral: [
        "Now let me ask a behavioral question: **Tell me about a time you failed** and what you learned from it.",
        "Let's explore your soft skills: **How do you handle conflict** in a professional setting?",
        "Here's a situational question: Your manager assigns you an unrealistic deadline. **What's your approach?**",
        "Describe a time when you had to **persuade someone** to adopt your idea. What was your strategy?",
        "Tell me about a situation where you had to **work with someone difficult**. How did you manage it?",
      ],
      closing: [
        "We're making great progress! **What questions do you have for me** about the role or company culture?",
        "Final question: **What unique value** would you bring to our team that other candidates might not?",
        "To wrap up: **What's the one thing** you want me to remember about you after this interview?",
      ],
    },

    // Scoring system
    scoreRanges: {
      '90-100': { label: 'Exceptional', emoji: '🏆', color: '#10B981', advice: 'You\'re interview-ready! Your responses show excellent preparation and self-awareness.' },
      '75-89': { label: 'Strong', emoji: '⭐', color: '#3B82F6', advice: 'Very solid performance. Add more quantified achievements to push into the exceptional range.' },
      '60-74': { label: 'Good', emoji: '👍', color: '#F59E0B', advice: 'Good foundation. Practice the STAR method and prepare more specific examples.' },
      '40-59': { label: 'Developing', emoji: '📝', color: '#F97316', advice: 'You have potential but need more practice. Focus on structured responses with concrete examples.' },
      '0-39': { label: 'Needs Work', emoji: '🔧', color: '#EF4444', advice: 'Significant preparation needed. Practice telling your professional story with specific achievements.' },
    },
  };

  // ─── Chatbot State ─────────────────────────
  let chatState = {
    isOpen: false,
    isTyping: false,
    messages: [],
    questionIndex: 0,
    currentRole: 'default',
    scores: { communication: 0, technical: 0, behavioral: 0, overall: 0 },
    responseCount: 0,
    sessionStarted: false,
    isMinimized: false,
  };

  // ─── Build Chatbot DOM ─────────────────────
  function buildChatbotUI() {
    // Floating trigger button
    const trigger = document.createElement('div');
    trigger.id = 'chatbotTrigger';
    trigger.className = 'chatbot-trigger';
    trigger.setAttribute('role', 'button');
    trigger.setAttribute('tabindex', '0');
    trigger.setAttribute('aria-label', 'Open HR Manager AI Chatbot');
    trigger.innerHTML = `
      <div class="chatbot-trigger-pulse"></div>
      <div class="chatbot-trigger-icon">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
        </svg>
      </div>
      <div class="chatbot-trigger-badge">HR AI</div>
    `;

    // Chat window
    const chatWindow = document.createElement('div');
    chatWindow.id = 'chatbotWindow';
    chatWindow.className = 'chatbot-window';
    chatWindow.innerHTML = `
      <div class="chatbot-header" id="chatbotHeader">
        <div class="chatbot-header-left">
          <div class="chatbot-header-avatar">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4-4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M22 21v-2a4 4 0 00-3-3.87"/>
              <path d="M16 3.13a4 4 0 010 7.75"/>
            </svg>
          </div>
          <div class="chatbot-header-info">
            <div class="chatbot-header-name">${CHATBOT_CONFIG.botName}</div>
            <div class="chatbot-header-status">
              <span class="chatbot-status-dot"></span>
              <span id="chatbotStatus">Online — Ready to interview</span>
            </div>
          </div>
        </div>
        <div class="chatbot-header-actions">
          <button class="chatbot-header-btn" id="chatbotScoreBtn" aria-label="View Score" title="View Score">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
            </svg>
          </button>
          <button class="chatbot-header-btn" id="chatbotResetBtn" aria-label="Reset Chat" title="New Session">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
            </svg>
          </button>
          <button class="chatbot-header-btn" id="chatbotMinBtn" aria-label="Minimize" title="Minimize">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
          <button class="chatbot-header-btn chatbot-close-btn" id="chatbotCloseBtn" aria-label="Close" title="Close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>

      <div class="chatbot-body" id="chatbotBody">
        <div class="chatbot-welcome" id="chatbotWelcome">
          <div class="chatbot-welcome-avatar">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4-4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M22 21v-2a4 4 0 00-3-3.87"/>
              <path d="M16 3.13a4 4 0 010 7.75"/>
            </svg>
          </div>
          <h4>HR Manager AI</h4>
          <p>Your intelligent interview analyst. Select a role to begin your evaluation session.</p>
          <div class="chatbot-role-selector" id="chatbotRoles">
            <button class="chatbot-role-btn" data-role="software developer">
              <span class="chatbot-role-icon">💻</span>
              <span>Software Developer</span>
            </button>
            <button class="chatbot-role-btn" data-role="full stack developer">
              <span class="chatbot-role-icon">🌐</span>
              <span>Full Stack Developer</span>
            </button>
            <button class="chatbot-role-btn" data-role="data scientist">
              <span class="chatbot-role-icon">📊</span>
              <span>Data Scientist</span>
            </button>
            <button class="chatbot-role-btn" data-role="default">
              <span class="chatbot-role-icon">🎯</span>
              <span>General Interview</span>
            </button>
          </div>
        </div>
        <div class="chatbot-messages" id="chatbotMessages"></div>
      </div>

      <div class="chatbot-footer" id="chatbotFooter">
        <div class="chatbot-input-wrapper">
          <button class="chatbot-input-action" id="chatbotMicBtn" aria-label="Voice input" title="Voice input">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2a3 3 0 00-3 3v7a3 3 0 006 0V5a3 3 0 00-3-3z"/>
              <path d="M19 10v2a7 7 0 01-14 0v-2"/>
              <line x1="12" y1="19" x2="12" y2="22"/>
            </svg>
          </button>
          <textarea id="chatbotInput" class="chatbot-input" placeholder="Type your answer here…" rows="1" aria-label="Type your message"></textarea>
          <button class="chatbot-send-btn" id="chatbotSendBtn" aria-label="Send message" title="Send">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
        <div class="chatbot-footer-hint">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          Press Enter to send · Shift+Enter for new line
        </div>
      </div>

      <!-- Score Overlay -->
      <div class="chatbot-score-overlay" id="chatbotScoreOverlay">
        <div class="chatbot-score-card">
          <button class="chatbot-score-close" id="chatbotScoreClose" aria-label="Close score">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
          <h4>📊 Interview Evaluation Report</h4>
          <div class="chatbot-score-grid" id="chatbotScoreGrid"></div>
          <div class="chatbot-score-overall" id="chatbotScoreOverall"></div>
          <div class="chatbot-score-advice" id="chatbotScoreAdvice"></div>
        </div>
      </div>
    `;

    document.body.appendChild(trigger);
    document.body.appendChild(chatWindow);
  }

  // ─── Event Listeners ──────────────────────
  function bindEvents() {
    const trigger = document.getElementById('chatbotTrigger');
    const closeBtn = document.getElementById('chatbotCloseBtn');
    const minBtn = document.getElementById('chatbotMinBtn');
    const sendBtn = document.getElementById('chatbotSendBtn');
    const input = document.getElementById('chatbotInput');
    const resetBtn = document.getElementById('chatbotResetBtn');
    const scoreBtn = document.getElementById('chatbotScoreBtn');
    const scoreClose = document.getElementById('chatbotScoreClose');
    const roleButtons = document.querySelectorAll('.chatbot-role-btn');

    // Open/Close
    trigger.addEventListener('click', toggleChat);
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleChat(); }
    });
    closeBtn.addEventListener('click', closeChat);
    minBtn.addEventListener('click', minimizeChat);

    // Send message
    sendBtn.addEventListener('click', sendUserMessage);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendUserMessage();
      }
    });

    // Auto-resize textarea
    input.addEventListener('input', () => {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 120) + 'px';
    });

    // Reset
    resetBtn.addEventListener('click', resetChat);

    // Score
    scoreBtn.addEventListener('click', showScore);
    scoreClose.addEventListener('click', () => {
      document.getElementById('chatbotScoreOverlay').classList.remove('active');
    });

    // Role selection
    roleButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const role = btn.dataset.role;
        startSession(role);
      });
    });

    // Close on escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && chatState.isOpen) closeChat();
    });
  }

  // ─── Chat Actions ─────────────────────────
  function toggleChat() {
    chatState.isOpen ? closeChat() : openChat();
  }

  function openChat() {
    chatState.isOpen = true;
    chatState.isMinimized = false;
    const win = document.getElementById('chatbotWindow');
    const trigger = document.getElementById('chatbotTrigger');
    win.classList.add('active');
    win.classList.remove('minimized');
    trigger.classList.add('active');
    document.getElementById('chatbotInput').focus();
  }

  function closeChat() {
    chatState.isOpen = false;
    const win = document.getElementById('chatbotWindow');
    const trigger = document.getElementById('chatbotTrigger');
    win.classList.remove('active', 'minimized');
    trigger.classList.remove('active');
  }

  function minimizeChat() {
    chatState.isMinimized = !chatState.isMinimized;
    const win = document.getElementById('chatbotWindow');
    win.classList.toggle('minimized', chatState.isMinimized);
  }

  function resetChat() {
    chatState.messages = [];
    chatState.questionIndex = 0;
    chatState.scores = { communication: 0, technical: 0, behavioral: 0, overall: 0 };
    chatState.responseCount = 0;
    chatState.sessionStarted = false;
    chatState.currentRole = 'default';

    const messagesEl = document.getElementById('chatbotMessages');
    const welcomeEl = document.getElementById('chatbotWelcome');
    messagesEl.innerHTML = '';
    welcomeEl.style.display = '';
    document.getElementById('chatbotStatus').textContent = 'Online — Ready to interview';
  }

  // ─── Start Interview Session ──────────────
  function startSession(role) {
    chatState.currentRole = role;
    chatState.sessionStarted = true;
    chatState.questionIndex = 0;
    chatState.responseCount = 0;
    chatState.scores = { communication: 0, technical: 0, behavioral: 0, overall: 0 };

    // Hide welcome, show messages
    document.getElementById('chatbotWelcome').style.display = 'none';

    // Update status
    const roleLabel = role === 'default' ? 'General Interview' : role.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    document.getElementById('chatbotStatus').textContent = `Interviewing — ${roleLabel}`;

    // Send greeting
    const greeting = HR_KNOWLEDGE.greetings[0];
    setTimeout(() => {
      addBotMessage(greeting);
    }, CHATBOT_CONFIG.greetingDelay);
  }

  // ─── Send User Message ─────────────────────
  function sendUserMessage() {
    const input = document.getElementById('chatbotInput');
    const text = input.value.trim();
    if (!text || chatState.isTyping) return;

    if (!chatState.sessionStarted) {
      startSession('default');
      setTimeout(() => {
        addUserMessage(text);
        processUserResponse(text);
      }, 2500);
    } else {
      addUserMessage(text);
      processUserResponse(text);
    }

    input.value = '';
    input.style.height = 'auto';
  }

  // ─── Add Messages to Chat ─────────────────
  function addUserMessage(text) {
    const msg = { role: 'user', content: text, timestamp: new Date() };
    chatState.messages.push(msg);
    renderMessage(msg);
    scrollToBottom();
  }

  function addBotMessage(text) {
    showTypingIndicator();

    const delay = Math.random() * (CHATBOT_CONFIG.typingDelay.max - CHATBOT_CONFIG.typingDelay.min) + CHATBOT_CONFIG.typingDelay.min;

    setTimeout(() => {
      hideTypingIndicator();
      const msg = { role: 'bot', content: text, timestamp: new Date() };
      chatState.messages.push(msg);
      renderMessage(msg);
      scrollToBottom();
    }, delay);
  }

  function renderMessage(msg) {
    const container = document.getElementById('chatbotMessages');
    const div = document.createElement('div');
    div.className = `chatbot-msg ${msg.role === 'bot' ? 'chatbot-msg-bot' : 'chatbot-msg-user'}`;

    const time = msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (msg.role === 'bot') {
      div.innerHTML = `
        <div class="chatbot-msg-avatar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4-4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M22 21v-2a4 4 0 00-3-3.87"/>
            <path d="M16 3.13a4 4 0 010 7.75"/>
          </svg>
        </div>
        <div class="chatbot-msg-content">
          <div class="chatbot-msg-bubble">${formatMarkdown(msg.content)}</div>
          <div class="chatbot-msg-time">${time}</div>
        </div>
      `;
    } else {
      div.innerHTML = `
        <div class="chatbot-msg-content">
          <div class="chatbot-msg-bubble">${escapeHTML(msg.content)}</div>
          <div class="chatbot-msg-time">${time}</div>
        </div>
        <div class="chatbot-msg-avatar user-avatar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
      `;
    }

    // Animate in
    div.style.opacity = '0';
    div.style.transform = 'translateY(12px)';
    container.appendChild(div);

    requestAnimationFrame(() => {
      div.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      div.style.opacity = '1';
      div.style.transform = 'translateY(0)';
    });
  }

  // ─── Typing Indicator ─────────────────────
  function showTypingIndicator() {
    chatState.isTyping = true;
    const container = document.getElementById('chatbotMessages');
    let typing = document.getElementById('chatbotTyping');

    if (!typing) {
      typing = document.createElement('div');
      typing.id = 'chatbotTyping';
      typing.className = 'chatbot-msg chatbot-msg-bot chatbot-typing-msg';
      typing.innerHTML = `
        <div class="chatbot-msg-avatar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4-4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M22 21v-2a4 4 0 00-3-3.87"/>
            <path d="M16 3.13a4 4 0 010 7.75"/>
          </svg>
        </div>
        <div class="chatbot-msg-content">
          <div class="chatbot-msg-bubble chatbot-typing-bubble">
            <div class="chatbot-typing-dots">
              <span></span><span></span><span></span>
            </div>
          </div>
        </div>
      `;
      container.appendChild(typing);
    }

    typing.style.display = '';
    scrollToBottom();
  }

  function hideTypingIndicator() {
    chatState.isTyping = false;
    const typing = document.getElementById('chatbotTyping');
    if (typing) typing.style.display = 'none';
  }

  // ─── Process User Response ─────────────────
  function processUserResponse(text) {
    chatState.responseCount++;
    const evaluation = evaluateResponse(text);
    updateScores(evaluation);

    const questions = HR_KNOWLEDGE.roleQuestions[chatState.currentRole] || HR_KNOWLEDGE.roleQuestions['default'];

    // Build response: feedback + next question
    let response = '';

    // Generate feedback on their answer
    const feedbackArea = evaluation.strongestArea;
    const feedbackLevel = evaluation.overallLevel;
    const templates = HR_KNOWLEDGE.feedbackTemplates[feedbackLevel];
    const feedback = templates[Math.floor(Math.random() * templates.length)].replace('{area}', feedbackArea);

    // Add score indicator
    const scoreBar = generateScoreBar(evaluation.score);
    response += feedback + '\n\n' + scoreBar;

    // Add next question or closing
    if (chatState.questionIndex < questions.length) {
      const nextQ = questions[chatState.questionIndex];
      chatState.questionIndex++;

      // Sometimes add a follow-up instead of jumping to next question
      if (chatState.responseCount > 1 && Math.random() > 0.6) {
        const followUps = HR_KNOWLEDGE.followUps.deepDive;
        const followUp = followUps[Math.floor(Math.random() * followUps.length)];
        response += '\n\n---\n\n' + followUp;
      } else {
        response += '\n\n---\n\n**Next Question:**\n' + nextQ;
      }
    } else if (chatState.responseCount >= 3) {
      // Session closing with summary
      response += '\n\n---\n\n' + generateSessionSummary();
    } else {
      // More follow-ups
      const followUps = HR_KNOWLEDGE.followUps.behavioral;
      const followUp = followUps[Math.floor(Math.random() * followUps.length)];
      response += '\n\n---\n\n' + followUp;
    }

    addBotMessage(response);
  }

  // ─── Evaluate Response ─────────────────────
  function evaluateResponse(text) {
    const lowerText = text.toLowerCase();
    const wordCount = text.split(/\s+/).length;
    let score = 40; // Base score
    let commScore = 0;
    let techScore = 0;
    let behScore = 0;

    // Length bonus (detailed answers score higher)
    if (wordCount > 100) score += 15;
    else if (wordCount > 50) score += 10;
    else if (wordCount > 25) score += 5;
    else if (wordCount < 10) score -= 15;

    // Communication evaluation
    const criteria = HR_KNOWLEDGE.evaluationCriteria;

    criteria.communication.excellent.forEach(word => {
      if (lowerText.includes(word)) { commScore += 3; score += 2; }
    });
    criteria.communication.good.forEach(word => {
      if (lowerText.includes(word)) { commScore += 1; score += 1; }
    });
    criteria.communication.needsWork.forEach(word => {
      if (lowerText.includes(word)) { commScore -= 2; score -= 3; }
    });

    // Technical evaluation
    criteria.technical.strong.forEach(word => {
      if (lowerText.includes(word)) { techScore += 3; score += 2; }
    });
    criteria.technical.moderate.forEach(word => {
      if (lowerText.includes(word)) { techScore += 1; score += 1; }
    });

    // Behavioral evaluation
    criteria.behavioral.positive.forEach(word => {
      if (lowerText.includes(word)) { behScore += 2; score += 1; }
    });

    // Sentence structure bonus
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    if (sentences.length >= 3) score += 5;
    if (sentences.length >= 5) score += 5;

    // Numbers/metrics bonus
    if (/\d+%|\$\d+|\d+\s*(users|customers|projects|years|months|team|people)/i.test(text)) {
      score += 10;
    }

    // Cap score
    score = Math.max(10, Math.min(100, score));

    // Determine strongest area
    const areas = { 'communication skills': commScore, 'technical knowledge': techScore, 'behavioral competency': behScore };
    const strongestArea = Object.entries(areas).reduce((a, b) => a[1] > b[1] ? a : b)[0];

    // Determine level
    let overallLevel;
    if (score >= 80) overallLevel = 'excellent';
    else if (score >= 65) overallLevel = 'good';
    else if (score >= 45) overallLevel = 'average';
    else overallLevel = 'poor';

    return { score, commScore, techScore, behScore, strongestArea, overallLevel };
  }

  // ─── Update Scores ─────────────────────────
  function updateScores(evaluation) {
    const n = chatState.responseCount;
    chatState.scores.communication = Math.round(((chatState.scores.communication * (n - 1)) + Math.min(100, 40 + evaluation.commScore * 5)) / n);
    chatState.scores.technical = Math.round(((chatState.scores.technical * (n - 1)) + Math.min(100, 40 + evaluation.techScore * 5)) / n);
    chatState.scores.behavioral = Math.round(((chatState.scores.behavioral * (n - 1)) + Math.min(100, 40 + evaluation.behScore * 5)) / n);
    chatState.scores.overall = Math.round(((chatState.scores.overall * (n - 1)) + evaluation.score) / n);
  }

  // ─── Generate Score Bar ────────────────────
  function generateScoreBar(score) {
    const filled = Math.round(score / 10);
    const bar = '█'.repeat(filled) + '░'.repeat(10 - filled);
    return `\`Response Score: [${bar}] ${score}/100\``;
  }

  // ─── Generate Session Summary ──────────────
  function generateSessionSummary() {
    const s = chatState.scores;
    let rangeKey = '0-39';
    if (s.overall >= 90) rangeKey = '90-100';
    else if (s.overall >= 75) rangeKey = '75-89';
    else if (s.overall >= 60) rangeKey = '60-74';
    else if (s.overall >= 40) rangeKey = '40-59';

    const range = HR_KNOWLEDGE.scoreRanges[rangeKey];

    return `## 🏁 Interview Assessment Complete!\n\n**Overall Rating: ${range.emoji} ${range.label} (${s.overall}/100)**\n\n| Category | Score |\n|---|---|\n| 💬 Communication | ${s.communication}/100 |\n| 💻 Technical | ${s.technical}/100 |\n| 🤝 Behavioral | ${s.behavioral}/100 |\n\n**HR Manager Recommendation:**\n${range.advice}\n\nClick the 📊 icon in the header to view your detailed score card anytime. You can continue practicing or start a new session with the 🔄 button.`;
  }

  // ─── Show Score Card ───────────────────────
  function showScore() {
    const overlay = document.getElementById('chatbotScoreOverlay');
    const grid = document.getElementById('chatbotScoreGrid');
    const overall = document.getElementById('chatbotScoreOverall');
    const advice = document.getElementById('chatbotScoreAdvice');

    const s = chatState.scores;
    const responded = chatState.responseCount;

    if (responded === 0) {
      grid.innerHTML = '<p style="text-align:center;color:var(--text-tertiary);padding:1rem;">No responses evaluated yet. Start answering questions to see your scores.</p>';
      overall.innerHTML = '';
      advice.innerHTML = '';
    } else {
      grid.innerHTML = `
        <div class="chatbot-score-item">
          <div class="chatbot-score-label">💬 Communication</div>
          <div class="chatbot-score-bar-container">
            <div class="chatbot-score-bar-fill" style="width:${s.communication}%;background:linear-gradient(90deg,#3B82F6,#60A5FA);"></div>
          </div>
          <div class="chatbot-score-value">${s.communication}%</div>
        </div>
        <div class="chatbot-score-item">
          <div class="chatbot-score-label">💻 Technical</div>
          <div class="chatbot-score-bar-container">
            <div class="chatbot-score-bar-fill" style="width:${s.technical}%;background:linear-gradient(90deg,#8B5CF6,#A78BFA);"></div>
          </div>
          <div class="chatbot-score-value">${s.technical}%</div>
        </div>
        <div class="chatbot-score-item">
          <div class="chatbot-score-label">🤝 Behavioral</div>
          <div class="chatbot-score-bar-container">
            <div class="chatbot-score-bar-fill" style="width:${s.behavioral}%;background:linear-gradient(90deg,#10B981,#34D399);"></div>
          </div>
          <div class="chatbot-score-value">${s.behavioral}%</div>
        </div>
      `;

      let rangeKey = '0-39';
      if (s.overall >= 90) rangeKey = '90-100';
      else if (s.overall >= 75) rangeKey = '75-89';
      else if (s.overall >= 60) rangeKey = '60-74';
      else if (s.overall >= 40) rangeKey = '40-59';
      const range = HR_KNOWLEDGE.scoreRanges[rangeKey];

      overall.innerHTML = `
        <div class="chatbot-score-overall-circle" style="border-color:${range.color}">
          <span class="chatbot-score-overall-number" style="color:${range.color}">${s.overall}</span>
          <span class="chatbot-score-overall-label">Overall</span>
        </div>
        <div class="chatbot-score-overall-meta">
          <span class="chatbot-score-overall-badge" style="background:${range.color}">${range.emoji} ${range.label}</span>
          <span class="chatbot-score-responses">${responded} responses evaluated</span>
        </div>
      `;

      advice.textContent = range.advice;
    }

    overlay.classList.add('active');
  }

  // ─── Utility Functions ─────────────────────
  function scrollToBottom() {
    requestAnimationFrame(() => {
      const body = document.getElementById('chatbotBody');
      body.scrollTop = body.scrollHeight;
    });
  }

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function formatMarkdown(text) {
    // Simple markdown-like formatting
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/^## (.*$)/gm, '<h4 style="margin:0.5rem 0;font-size:1rem;">$1</h4>')
      .replace(/^---$/gm, '<hr style="border:none;border-top:1px solid var(--border-light);margin:0.75rem 0;">')
      .replace(/^\| (.+) \|$/gm, (match) => {
        const cells = match.split('|').filter(c => c.trim());
        if (cells.some(c => /^[-]+$/.test(c.trim()))) return '';
        return '<div style="display:flex;justify-content:space-between;padding:0.25rem 0;font-size:0.875rem;">' +
          cells.map(c => `<span>${c.trim()}</span>`).join('') + '</div>';
      })
      .replace(/^• (.*$)/gm, '<div style="padding-left:1rem;position:relative;margin:0.25rem 0;">• $1</div>')
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>');
  }

  // ─── Initialize ────────────────────────────
  function init() {
    buildChatbotUI();
    bindEvents();
    console.log('🤖 HR Manager AI Chatbot — Ready');
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
