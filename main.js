const state = {
  activeTab: "today",
  chosenMeals: [],
  feedback: {},
  journal: [],
};

const tabs = [
  ["today", "Today"],
  ["training", "Training"],
  ["events", "Events"],
  ["signals", "Signals"],
  ["meals", "Meals"],
  ["notes", "Notes"],
  ["journal", "Journal"],
];

const sampleEvents = [
  ["Sat", "Late museum opening", "18:30-22:00", "Culture without a huge plan"],
  ["Sun", "Beginner run club", "09:30-10:30", "Fitness + meeting people"],
  ["Tue", "AI product meetup", "18:00-20:00", "Learning after work"],
  ["Thu", "Jazz night", "20:00-22:00", "Low-pressure evening out"],
];

const meals = [
  ["salmon", "Salmon rice bowl", "Cook rice, sear salmon, warm edamame, finish with lime and soy."],
  ["chili", "Turkey chili", "Brown turkey, add beans and spices, simmer until thick."],
  ["steak", "Steak salad", "Sear steak, rest, slice over greens and avocado."],
  ["bowl", "Chicken burrito bowl", "Cook chicken, rice, beans, peppers, then build bowls."],
];

const signals = [
  ["SPX futures", "7,491", "+0.33%", "Constructive"],
  ["NQ futures", "29,558", "+0.38%", "Constructive"],
  ["FTSE 100", "10,466", "+0.22%", "Constructive"],
  ["GBP/USD", "1.3433", "+0.02%", "Constructive"],
  ["BTC", "$75,186", "-2.02%", "Weak"],
];

const training = [
  ["Mon", "Push", "Bench, shoulders, triceps", "Bench 4 x 5, incline press 3 x 8, lateral raise 3 x 12."],
  ["Tue", "Easy run", "Base endurance", "30-35 min conversational pace with optional strides."],
  ["Wed", "Pull", "Back + squat", "Squat 4 x 5, pulldown 4 x 10, rear delts, curls."],
  ["Thu", "Bike", "Zone 2", "45 min steady bike, smooth cadence, sauna after."],
  ["Sat", "Swim", "Technique", "1,000m technique session with drills and cooldown."],
];

function render() {
  document.querySelector("#root").innerHTML = `
    <main>
      <header class="hero">
        <div>
          <p class="kicker">Demo Mode / sample data only</p>
          <h1>Daily Briefing</h1>
          <p>A private, mobile-first morning dashboard for planning, learning, training, food, events, and personal feedback.</p>
        </div>
        <div class="profile-card">
          <span>Sample profile</span>
          <strong>Morning</strong>
          <small>No live APIs or private data in this demo.</small>
        </div>
      </header>

      <section class="goal-strip">
        <span>Plan the day</span>
        <span>Stay healthy</span>
        <span>Learn something</span>
        <span>Explore</span>
      </section>

      <nav class="tabs">
        ${tabs.map(([id, label]) => `<button class="${state.activeTab === id ? "active" : ""}" data-tab="${id}">${label}</button>`).join("")}
      </nav>

      <div class="main-stack">
        ${activeTemplate()}
      </div>
    </main>
  `;
  bind();
}

function activeTemplate() {
  if (state.activeTab === "training") return trainingTemplate();
  if (state.activeTab === "events") return eventsTemplate();
  if (state.activeTab === "signals") return signalsTemplate();
  if (state.activeTab === "meals") return mealsTemplate();
  if (state.activeTab === "notes") return notesTemplate();
  if (state.activeTab === "journal") return journalTemplate();
  return todayTemplate();
}

function todayTemplate() {
  return `
    <section class="panel">
      <div class="section-heading">
        <div><span>Sample morning</span><h2>Today</h2></div>
        <strong>3 open</strong>
      </div>
      <div class="daily-focus">
        <article><span>1 workout</span><strong>Easy run</strong><p>30 min conversational run. Keep it light and finish feeling better.</p><button data-tab="training">Open training</button></article>
        <article><span>1 learning</span><strong>Try one AI product</strong><p>Test a new AI workflow and write down one useful takeaway.</p><button data-tab="notes">Take notes</button></article>
      </div>
      <div class="task-list">
        ${["Pick meals", "Review calendar", "Choose one social plan"].map((task) => `<label class="task"><input type="checkbox" /><span>${task}</span><small>Demo</small></label>`).join("")}
      </div>
    </section>
  `;
}

function trainingTemplate() {
  return `
    <section class="panel">
      <div class="section-heading"><div><span>Demo plan</span><h2>Training</h2></div><strong>weekly</strong></div>
      <div class="week-calendar">
        ${training.map(([day, title, focus, detail]) => `
          <article class="training-day">
            <div><span>${day}</span><strong>${title}</strong><small>${focus}</small></div>
            <p>${detail}</p>
            <textarea placeholder="Demo note"></textarea>
            <div class="training-actions"><button>Done</button><button>Changed</button><button>Skipped</button></div>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function eventsTemplate() {
  return `
    <section class="panel events-panel">
      <div class="section-heading"><div><span>Sample nearby</span><h2>Events</h2></div></div>
      <div class="idea-list"><h3>Ideas to search for</h3>${["fitness", "culture", "live music", "meetups", "weekend trips"].map((x) => `<span>${x}</span>`).join("")}</div>
      <div class="event-list">
        ${sampleEvents.map(([day, title, time, fit]) => `
          <article class="event"><span>${day}</span><div><h3>${title}</h3><p>Sample location</p><small>${time} / ${fit}</small><a href="#">Demo link</a></div></article>
        `).join("")}
      </div>
    </section>
  `;
}

function signalsTemplate() {
  return `
    <section class="panel">
      <div class="section-heading"><div><span>Static sample</span><h2>Signals</h2></div></div>
      <div class="signal-grid">
        <div><h3>Markets</h3>${signals.map(([name, price, change, trend]) => `<div class="signal-row"><span>${name}</span><strong>${price} ${change}</strong><small>${trend}</small></div>`).join("")}</div>
      </div>
      <div class="risk-card"><div><span>Risk pulse</span><strong>Neutral</strong></div><meter min="0" max="100" value="54"></meter><div class="risk-breakdown"><article><span>Equities</span><strong>Risk-on</strong><small>Sample trend positive.</small></article><article><span>FX</span><strong>Neutral</strong><small>Dollar pressure mixed.</small></article><article><span>Crypto</span><strong>Risk-off</strong><small>Sample crypto weakness.</small></article></div></div>
    </section>
  `;
}

function mealsTemplate() {
  const selected = meals.filter(([id]) => state.chosenMeals.includes(id));
  return `
    <section class="panel planner">
      <div class="section-heading"><div><span>Demo recipe book</span><h2>Meals</h2></div><strong>${selected.length}/5 chosen</strong></div>
      <div class="meal-layout">
        <div class="planner-grid">
          <div><h3>Recipe book</h3>${meals.map(mealTemplate).join("")}</div>
          <div><h3>New ideas</h3>${["Greek chicken bowl", "Turkey burger bowl", "Beef rice bowl"].map((name) => `<article class="meal"><div><h4>${name}</h4><p>sample idea</p></div><button>Save</button></article>`).join("")}</div>
        </div>
        <aside class="selected-recipes"><div class="grocery"><h3>Grocery list</h3><p>${selected.length ? "Sample combined grocery quantities appear here." : "Choose meals to build the list."}</p></div><div class="instructions"><h3>Selected recipes</h3>${selected.map(([, name, detail]) => `<article><strong>${name}</strong><p>${detail}</p></article>`).join("") || "<p>Choose meals to show instructions.</p>"}</div></aside>
      </div>
    </section>
  `;
}

function mealTemplate([id, name, detail]) {
  return `<article class="meal ${state.chosenMeals.includes(id) ? "selected" : ""}"><div><h4>${name}</h4><p>${detail}</p></div><button data-meal="${id}">${state.chosenMeals.includes(id) ? "Chosen" : "Choose"}</button></article>`;
}

function notesTemplate() {
  return `
    <section class="panel notes">
      <div class="section-heading"><div><span>Demo learning</span><h2>Notes</h2></div><strong>sample</strong></div>
      <div class="digest-list standalone">
        ${["Try one AI product", "Read one explainer", "Watch one useful video"].map((item) => `<p><span>${item}</span><a href="#">Sample content item</a><span class="feedback-actions"><button>save</button><button>more</button><button>less</button></span></p>`).join("")}
      </div>
      <div class="note-composer"><label>Notes<textarea placeholder="Demo note area. Nothing is saved or sent."></textarea></label><button>Save demo note</button></div>
    </section>
  `;
}

function journalTemplate() {
  return `
    <section class="panel journal">
      <div class="section-heading"><div><span>Optional reflection</span><h2>Journal</h2></div><strong>${state.journal.length} saved</strong></div>
      <div class="prompt-row"><button>What would make tomorrow easier?</button><button>What gave me energy?</button><button>Refresh prompt</button></div>
      <textarea id="journal-entry" placeholder="Demo journal area. Saved only in this browser session."></textarea>
      <div class="actions"><button data-save-journal>Save demo entry</button></div>
      <div class="journal-history">${state.journal.map((entry) => `<article><span>Demo entry</span><small>${entry}</small></article>`).join("") || "<p class=\"empty-note\">No demo entries yet.</p>"}</div>
    </section>
  `;
}

function bind() {
  document.querySelectorAll("[data-tab]").forEach((button) => button.addEventListener("click", () => {
    state.activeTab = button.dataset.tab;
    render();
  }));
  document.querySelectorAll("[data-meal]").forEach((button) => button.addEventListener("click", () => {
    const id = button.dataset.meal;
    state.chosenMeals = state.chosenMeals.includes(id) ? state.chosenMeals.filter((meal) => meal !== id) : [...state.chosenMeals, id];
    render();
  }));
  document.querySelector("[data-save-journal]")?.addEventListener("click", () => {
    const value = document.querySelector("#journal-entry").value.trim();
    if (value) state.journal = [value, ...state.journal];
    render();
  });
}

render();
