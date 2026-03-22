// State management
const state = {
  currentScreen: 'home',
  answers: {
    feeling: '',
    cause: '',
    facts: '',
    kindFriend: '',
    inControl: '',
    outOfControl: '',
    nextStep: '',
    calendared: false,
    calendarTime: null
  },
  reflections: [],
  showHow: false
};

// Load reflections from localStorage
function loadReflections() {
  const saved = localStorage.getItem('reflections');
  if (saved) {
    state.reflections = JSON.parse(saved);
  }
}

// Save reflection to localStorage
function saveReflection() {
  const reflection = {
    id: Date.now(),
    date: new Date().toLocaleDateString(),
    timestamp: new Date().toLocaleString(),
    feeling: state.answers.feeling,
    cause: state.answers.cause,
    facts: state.answers.facts,
    kindFriend: state.answers.kindFriend,
    inControl: state.answers.inControl,
    outOfControl: state.answers.outOfControl,
    nextStep: state.answers.nextStep,
    calendarTime: state.answers.calendarTime
  };
  state.reflections.unshift(reflection);
  localStorage.setItem('reflections', JSON.stringify(state.reflections));
}

// Navigate to screen
function goTo(screen) {
  state.currentScreen = screen;
  render();
  window.scrollTo(0, 0);
}

// Question transition
function nextQuestion(questionNum) {
  const questionMap = {
    1: 'question1',
    2: 'question2',
    3: 'question3',
    4: 'question4',
    5: 'question5',
    6: 'question6',
    7: 'question7',
    8: 'question8'
  };
  goTo(questionMap[questionNum]);
}

function prevQuestion(fromQuestion) {
  if (fromQuestion === 1) {
    goTo('grounding');
  } else {
    nextQuestion(fromQuestion - 1);
  }
}

// Generate Google Calendar URL
function generateCalendarUrl() {
  const now = new Date();
  let eventDate;

  if (state.answers.calendarTime === 'tonight') {
    eventDate = new Date(now);
    eventDate.setHours(18, 0, 0);
  } else if (state.answers.calendarTime === 'tomorrow-morning') {
    eventDate = new Date(now);
    eventDate.setDate(now.getDate() + 1);
    eventDate.setHours(9, 0, 0);
  } else if (state.answers.calendarTime === 'tomorrow-afternoon') {
    eventDate = new Date(now);
    eventDate.setDate(now.getDate() + 1);
    eventDate.setHours(14, 0, 0);
  } else if (state.answers.calendarTime === 'custom') {
    // Open date picker; for now, use tomorrow
    eventDate = new Date(now);
    eventDate.setDate(now.getDate() + 1);
    eventDate.setHours(10, 0, 0);
  }

  const startTime = eventDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const endTime = new Date(eventDate.getTime() + 30 * 60000).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const title = `Reflection: ${state.answers.nextStep.substring(0, 40)}`;
  const description = `Next step from my reflection:\n\n${state.answers.nextStep}`;

  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&details=${encodeURIComponent(description)}&dates=${startTime}/${endTime}`;

  window.open(calendarUrl, '_blank');
  state.answers.calendared = true;
  render();
}

// Render functions for each screen
function renderHome() {
  return `
    <div class="screen home active">
      <div class="screen-header">
        <h1 class="screen-title">Untangle</h1>
        <p class="screen-subtitle">Feel better in 3–5 minutes</p>
        <p class="description">A short guided exercise based on CBT and compassionate reflection</p>
      </div>
      <div class="content">
        <div class="home-cta">
          <button class="btn-primary" onclick="goTo('grounding')">Start now</button>
          <button class="btn-secondary" onclick="state.showHow = !state.showHow; render()">See how it works</button>
        </div>
        ${state.showHow ? `
          <div style="margin-top: 40px; text-align: left; font-size: 14px; line-height: 1.8; color: #666;">
            <p style="margin-bottom: 16px;"><strong>What you'll do:</strong></p>
            <ol style="margin-left: 20px; margin-bottom: 24px;">
              <li style="margin-bottom: 8px;">Take a quick breath and ground yourself</li>
              <li style="margin-bottom: 8px;">Answer 8 brief questions about what you're feeling</li>
              <li style="margin-bottom: 8px;">Find one small next step</li>
              <li>Optionally add it to your calendar</li>
            </ol>
            <p><strong>Why it helps:</strong></p>
            <p>This is based on CBT (cognitive behavioral therapy) — helping you slow down stressful thoughts and see the situation more fairly. Your privacy is protected; nothing is sent anywhere unless you choose to share.</p>
          </div>
        ` : ''}
      </div>
      ${state.reflections.length > 0 ? `
        <div class="saved-reflections">
          <h3 class="reflections-title">Recent reflections</h3>
          ${state.reflections.slice(0, 3).map(r => `
            <div class="reflection-card" onclick="viewReflection(${r.id})">
              <div class="reflection-date">${r.date}</div>
              <div class="reflection-feeling">${r.feeling}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function renderGrounding() {
  return `
    <div class="screen active">
      <div class="screen-header">
        <div class="progress-bar">
          <div class="progress-fill" style="width: 12%"></div>
        </div>
        <h2 class="screen-title">Let's slow this down</h2>
        <p class="screen-subtitle">Take a moment with what you're feeling</p>
      </div>
      <div class="content">
        <div class="grounding-step">
          <div class="section-label">First</div>
          <p>Hard feelings make thoughts feel 100% true. This exercise helps you slow down and look at the situation more clearly.</p>
        </div>
        
        <div class="grounding-step">
          <div class="section-label">Try this (20–30 seconds)</div>
          <ul style="margin-left: 20px; text-align: left;">
            <li style="margin-bottom: 8px;">Take one slow breath</li>
            <li style="margin-bottom: 8px;">Unclench your jaw</li>
            <li style="margin-bottom: 8px;">Drop your shoulders</li>
            <li style="margin-bottom: 8px;">Notice what you're feeling in one word</li>
          </ul>
        </div>

        <div class="grounding-step">
          <div class="section-label">Remember</div>
          <p>You don't need perfect answers — just whatever feels true right now.</p>
        </div>
      </div>
      <div class="nav-buttons">
        <button class="btn-secondary" onclick="goTo('home')">Back</button>
        <button class="btn-primary" onclick="nextQuestion(1)">Ready</button>
      </div>
    </div>
  `;
}

function renderQuestion1() {
  return `
    <div class="screen active">
      <div class="screen-header">
        <div class="progress-bar">
          <div class="progress-fill" style="width: 25%"></div>
        </div>
        <h2 class="screen-title">How are you feeling right now?</h2>
        <p class="screen-subtitle">You can keep it simple</p>
      </div>
      <div class="content">
        <div class="emotion-chips">
          ${['Anxious', 'Overwhelmed', 'Sad', 'Frustrated', 'Stressed', 'Angry', 'Confused', 'Tired'].map(emotion => `
            <div class="chip ${state.answers.feeling === emotion ? 'selected' : ''}" onclick="state.answers.feeling = '${emotion}'; render()">
              ${emotion}
            </div>
          `).join('')}
        </div>
        <p style="font-size: 14px; color: #999; margin-bottom: 16px;">Or type your own:</p>
        <textarea placeholder="What you're feeling..." onchange="state.answers.feeling = this.value">${state.answers.feeling}</textarea>
      </div>
      <div class="nav-buttons">
        <button class="btn-secondary" onclick="prevQuestion(1)">Back</button>
        <button class="btn-primary" onclick="nextQuestion(2)" ${!state.answers.feeling ? 'disabled' : ''}>Next</button>
      </div>
    </div>
  `;
}

function renderQuestion2() {
  return `
    <div class="screen active">
      <div class="screen-header">
        <div class="progress-bar">
          <div class="progress-fill" style="width: 37%"></div>
        </div>
        <h2 class="screen-title">What seems to be bringing this up?</h2>
        <p class="screen-subtitle">It doesn't have to be exact</p>
      </div>
      <div class="content">
        <textarea placeholder="What happened, or what thought is showing up?" onchange="state.answers.cause = this.value">${state.answers.cause}</textarea>
        <div class="helpers">
          <button class="helper-btn" onclick="state.answers.cause = state.answers.cause + (state.answers.cause ? ' ' : '') + 'Something someone said'; document.querySelector('textarea').value = state.answers.cause; render()">Someone said something</button>
          <button class="helper-btn" onclick="state.answers.cause = state.answers.cause + (state.answers.cause ? ' ' : '') + 'Something I did'; document.querySelector('textarea').value = state.answers.cause; render()">I did something I regret</button>
          <button class="helper-btn" onclick="state.answers.cause = state.answers.cause + (state.answers.cause ? ' ' : '') + 'Worried about something upcoming'; document.querySelector('textarea').value = state.answers.cause; render()">Worried about something upcoming</button>
        </div>
      </div>
      <div class="nav-buttons">
        <button class="btn-secondary" onclick="prevQuestion(2)">Back</button>
        <button class="btn-primary" onclick="nextQuestion(3)" ${!state.answers.cause ? 'disabled' : ''}>Next</button>
      </div>
    </div>
  `;
}

function renderQuestion3() {
  return `
    <div class="screen active">
      <div class="screen-header">
        <div class="progress-bar">
          <div class="progress-fill" style="width: 50%"></div>
        </div>
        <h2 class="screen-title">What do you know for sure about this?</h2>
        <p class="screen-subtitle">And what might be an assumption?</p>
      </div>
      <div class="content">
        <textarea placeholder="The facts vs. what I'm assuming..." onchange="state.answers.facts = this.value">${state.answers.facts}</textarea>
        <div class="helpers">
          <button class="helper-btn" onclick="state.answers.facts = state.answers.facts + (state.answers.facts ? ' ' : '') + 'What was actually said?'; render()">What was actually said?</button>
          <button class="helper-btn" onclick="state.answers.facts = state.answers.facts + (state.answers.facts ? ' ' : '') + 'What evidence supports this fear?'; render()">What evidence supports my fear?</button>
          <button class="helper-btn" onclick="state.answers.facts = state.answers.facts + (state.answers.facts ? ' ' : '') + 'What evidence does NOT support it?'; render()">What evidence doesn't support it?</button>
        </div>
      </div>
      <div class="nav-buttons">
        <button class="btn-secondary" onclick="prevQuestion(3)">Back</button>
        <button class="btn-primary" onclick="nextQuestion(4)" ${!state.answers.facts ? 'disabled' : ''}>Next</button>
      </div>
    </div>
  `;
}

function renderQuestion4() {
  return `
    <div class="screen active">
      <div class="screen-header">
        <div class="progress-bar">
          <div class="progress-fill" style="width: 62%"></div>
        </div>
        <h2 class="screen-title">If someone kind and honest were in your shoes, what might they say?</h2>
      </div>
      <div class="content">
        <textarea placeholder="What would a kind friend tell me?" onchange="state.answers.kindFriend = this.value">${state.answers.kindFriend}</textarea>
        <div class="helpers">
          <button class="helper-btn" onclick="state.answers.kindFriend = state.answers.kindFriend + (state.answers.kindFriend ? ' ' : '') + \"It's okay to feel this way\"; render()">It's okay to feel this way</button>
          <button class="helper-btn" onclick="state.answers.kindFriend = state.answers.kindFriend + (state.answers.kindFriend ? ' ' : '') + 'This is temporary'; render()">This is temporary</button>
          <button class="helper-btn" onclick="state.answers.kindFriend = state.answers.kindFriend + (state.answers.kindFriend ? ' ' : '') + 'You did your best'; render()">You did your best</button>
        </div>
      </div>
      <div class="nav-buttons">
        <button class="btn-secondary" onclick="prevQuestion(4)">Back</button>
        <button class="btn-primary" onclick="nextQuestion(5)">Next</button>
      </div>
    </div>
  `;
}

function renderQuestion5() {
  return `
    <div class="screen active">
      <div class="screen-header">
        <div class="progress-bar">
          <div class="progress-fill" style="width: 75%"></div>
        </div>
        <h2 class="screen-title">What parts of this are in your control?</h2>
      </div>
      <div class="content">
        <textarea placeholder="What can I actually influence?" onchange="state.answers.inControl = this.value">${state.answers.inControl}</textarea>
        <div class="helpers">
          <button class="helper-btn" onclick="state.answers.inControl = state.answers.inControl + (state.answers.inControl ? ' ' : '') + 'How I respond'; render()">How I respond</button>
          <button class="helper-btn" onclick="state.answers.inControl = state.answers.inControl + (state.answers.inControl ? ' ' : '') + 'Whether I reach out'; render()">Whether I reach out</button>
          <button class="helper-btn" onclick="state.answers.inControl = state.answers.inControl + (state.answers.inControl ? ' ' : '') + 'How I prepare'; render()">How I prepare</button>
        </div>
      </div>
      <div class="nav-buttons">
        <button class="btn-secondary" onclick="prevQuestion(5)">Back</button>
        <button class="btn-primary" onclick="nextQuestion(6)">Next</button>
      </div>
    </div>
  `;
}

function renderQuestion6() {
  return `
    <div class="screen active">
      <div class="screen-header">
        <div class="progress-bar">
          <div class="progress-fill" style="width: 87%"></div>
        </div>
        <h2 class="screen-title">What parts aren't in your control?</h2>
      </div>
      <div class="content">
        <textarea placeholder="What I need to accept..." onchange="state.answers.outOfControl = this.value">${state.answers.outOfControl}</textarea>
        <div class="helpers">
          <button class="helper-btn" onclick="state.answers.outOfControl = state.answers.outOfControl + (state.answers.outOfControl ? ' ' : '') + \"What others think\"; render()">What others think</button>
          <button class="helper-btn" onclick="state.answers.outOfControl = state.answers.outOfControl + (state.answers.outOfControl ? ' ' : '') + 'How others behave'; render()">How others behave</button>
          <button class="helper-btn" onclick="state.answers.outOfControl = state.answers.outOfControl + (state.answers.outOfControl ? ' ' : '') + 'What already happened'; render()">What already happened</button>
        </div>
      </div>
      <div class="nav-buttons">
        <button class="btn-secondary" onclick="prevQuestion(6)">Back</button>
        <button class="btn-primary" onclick="nextQuestion(7)">Next</button>
      </div>
    </div>
  `;
}

function renderQuestion7() {
  return `
    <div class="screen active">
      <div class="screen-header">
        <div class="progress-bar">
          <div class="progress-fill" style="width: 100%"></div>
        </div>
        <h2 class="screen-title">What's one small step you could take from here?</h2>
        <p class="screen-subtitle">It can be something really small</p>
      </div>
      <div class="content">
        <textarea placeholder="One thing I could do..." onchange="state.answers.nextStep = this.value">${state.answers.nextStep}</textarea>
        <div class="helpers">
          <button class="helper-btn" onclick="state.answers.nextStep = state.answers.nextStep + (state.answers.nextStep ? ' ' : '') + 'Make it smaller'; render()">Make it smaller</button>
          <button class="helper-btn" onclick="state.answers.nextStep = state.answers.nextStep + (state.answers.nextStep ? ' ' : '') + 'Turn this into a 10-minute action'; render()">Turn this into a 10-minute action</button>
          <button class="helper-btn" onclick="state.answers.nextStep = state.answers.nextStep + (state.answers.nextStep ? ' ' : '') + 'Do this today'; render()">Do this today</button>
        </div>
      </div>
      <div class="nav-buttons">
        <button class="btn-secondary" onclick="prevQuestion(7)">Back</button>
        <button class="btn-primary" onclick="goTo('summary')" ${!state.answers.nextStep ? 'disabled' : ''}>See your reflection</button>
      </div>
    </div>
  `;
}

function renderSummary() {
  const completion = `You took a moment to think this through.\n\nThat's not nothing.`;
  
  return `
    <div class="screen active">
      <div class="screen-header">
        <h2 class="screen-title">Your reflection</h2>
      </div>
      <div class="content">
        <div class="completion-message">${completion.split('\n').join('<br>')}</div>
        
        <div class="summary">
          <div class="summary-item">
            <div class="summary-label">Feeling</div>
            <div class="summary-value">${state.answers.feeling}</div>
          </div>
          <div class="summary-item">
            <div class="summary-label">What brought this up</div>
            <div class="summary-value">${state.answers.cause}</div>
          </div>
          <div class="summary-item">
            <div class="summary-label">Facts vs. assumptions</div>
            <div class="summary-value">${state.answers.facts}</div>
          </div>
          <div class="summary-item">
            <div class="summary-label">What a kind friend might say</div>
            <div class="summary-value">${state.answers.kindFriend}</div>
          </div>
          <div class="summary-item">
            <div class="summary-label">In my control</div>
            <div class="summary-value">${state.answers.inControl}</div>
          </div>
          <div class="summary-item">
            <div class="summary-label">Not in my control</div>
            <div class="summary-value">${state.answers.outOfControl}</div>
          </div>
          <div class="summary-item">
            <div class="summary-label">Next step</div>
            <div class="summary-value">${state.answers.nextStep}</div>
          </div>
        </div>

        <div class="calendar-section">
          <div class="calendar-section-label">Do you want to schedule that?</div>
          <p style="font-size: 14px; color: #666; margin-bottom: 16px;">Totally optional.</p>
          <div class="calendar-options">
            <button class="calendar-btn" onclick="state.answers.calendarTime = 'tonight'; generateCalendarUrl()">Tonight</button>
            <button class="calendar-btn" onclick="state.answers.calendarTime = 'tomorrow-morning'; generateCalendarUrl()">Tomorrow morning</button>
            <button class="calendar-btn" onclick="state.answers.calendarTime = 'tomorrow-afternoon'; generateCalendarUrl()">Tomorrow afternoon</button>
            <button class="calendar-btn" onclick="state.answers.calendarTime = 'custom'; generateCalendarUrl()">Pick a time</button>
          </div>
        </div>

        ${state.answers.calendared ? '<div class="micro-confirm">✓ Calendar link opened</div>' : ''}
      </div>
      <div class="nav-buttons">
        <button class="btn-secondary" onclick="goTo('home')">Done</button>
        <button class="btn-primary" onclick="saveReflection(); state.answers = { feeling: '', cause: '', facts: '', kindFriend: '', inControl: '', outOfControl: '', nextStep: '', calendared: false, calendarTime: null }; goTo('home')">Save & Start over</button>
      </div>
    </div>
  `;
}

function viewReflection(id) {
  const reflection = state.reflections.find(r => r.id === id);
  if (!reflection) return;

  const html = `
    <div class="screen active">
      <div class="screen-header">
        <h2 class="screen-title">Saved reflection</h2>
        <p class="screen-subtitle">${reflection.timestamp}</p>
      </div>
      <div class="content">
        <div class="summary">
          <div class="summary-item">
            <div class="summary-label">Feeling</div>
            <div class="summary-value">${reflection.feeling}</div>
          </div>
          <div class="summary-item">
            <div class="summary-label">What brought this up</div>
            <div class="summary-value">${reflection.cause}</div>
          </div>
          <div class="summary-item">
            <div class="summary-label">Facts vs. assumptions</div>
            <div class="summary-value">${reflection.facts}</div>
          </div>
          <div class="summary-item">
            <div class="summary-label">What a kind friend might say</div>
            <div class="summary-value">${reflection.kindFriend}</div>
          </div>
          <div class="summary-item">
            <div class="summary-label">In my control</div>
            <div class="summary-value">${reflection.inControl}</div>
          </div>
          <div class="summary-item">
            <div class="summary-label">Not in my control</div>
            <div class="summary-value">${reflection.outOfControl}</div>
          </div>
          <div class="summary-item">
            <div class="summary-label">Next step</div>
            <div class="summary-value">${reflection.nextStep}</div>
          </div>
        </div>
      </div>
      <div class="nav-buttons">
        <button class="btn-secondary" onclick="goTo('home')">Back</button>
        <button class="btn-primary" onclick="state.reflections = state.reflections.filter(r => r.id !== ${id}); localStorage.setItem('reflections', JSON.stringify(state.reflections)); goTo('home')">Delete</button>
      </div>
    </div>
  `;
  
  document.getElementById('app').innerHTML = html;
}

// Main render function
function render() {
  let html = '';
  
  switch(state.currentScreen) {
    case 'home':
      html = renderHome();
      break;
    case 'grounding':
      html = renderGrounding();
      break;
    case 'question1':
      html = renderQuestion1();
      break;
    case 'question2':
      html = renderQuestion2();
      break;
    case 'question3':
      html = renderQuestion3();
      break;
    case 'question4':
      html = renderQuestion4();
      break;
    case 'question5':
      html = renderQuestion5();
      break;
    case 'question6':
      html = renderQuestion6();
      break;
    case 'question7':
      html = renderQuestion7();
      break;
    case 'summary':
      html = renderSummary();
      break;
  }
  
  document.getElementById('app').innerHTML = html;
}

// Initialize
loadReflections();
render();
