const state = {
  activeTab: "today",
  chosenMeals: ["salmon", "chili", "greek"],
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
  ["memory", "Memory"],
];

const training = [
  ["Mon", "Push", "Bench + shoulders", "Bench 4 x 5 @ moderate load\nIncline press 3 x 8\nShoulder press 3 x 8\nLateral raise 3 x 12\nTriceps 3 x 12"],
  ["Tue", "Easy run", "Base endurance", "30-35 min total\nWarm up 5 min\nConversational pace\nOptional 4 x 30 sec strides"],
  ["Wed", "Pull", "Back + squat", "Squat 4 x 5\nLat pulldown 4 x 8-10\nRear delt 3 x 12\nFace pulls 3 x 12\nCurls 3 x 10"],
  ["Thu", "Zone 2 bike", "Low-impact endurance", "45 min steady bike\n60-70% effort\nSmooth cadence\nOptional sauna after"],
  ["Fri", "Push light", "Upper volume", "Bench 3 x 8\nMachine chest press 3 x 10\nCable fly 2 x 12\nShoulder press 2 x 10"],
  ["Sat", "Swim", "Technique", "200m warm-up\n6 x 50m drills\n4 x 100m steady\n4 x 25m fast\n100m cooldown"],
  ["Sun", "Rest + reset", "Walk / recovery", "Walk\nGroceries\nMeal prep\nSauna if available\nNo hard training"],
];

const events = [
  ["Sat", "Hidden jazz club", "20:00-22:00", "live music after dinner", "Soho"],
  ["Sun", "Beginner run club", "09:30-10:30", "fitness + meeting people", "East London"],
  ["Mon", "AI tools meetup", "18:00-20:00", "learn + meet builders", "Central London"],
  ["Wed", "Museum late opening", "18:45-22:00", "easy culture option", "South Kensington"],
  ["Sat", "Photography walk", "11:00-13:00", "creative + social", "East London"],
];

const signals = {
  markets: [
    ["SPX futures", "7,491", "+0.33%", "Constructive"],
    ["NQ futures", "29,558", "+0.38%", "Constructive"],
    ["FTSE 100", "10,466", "+0.22%", "Constructive"],
    ["Euro Stoxx 50", "6,019", "+0.99%", "Uptrend breakout"],
  ],
  fxCrypto: [
    ["DXY", "99.319", "+0.08%", "Neutral"],
    ["GBP/USD", "1.3433", "+0.02%", "Constructive"],
    ["EUR/USD", "1.1605", "-0.16%", "Weak"],
    ["EUR/GBP", "0.8639", "-0.13%", "Weak"],
    ["USD/JPY", "159.2", "+0.13%", "Constructive"],
    ["BTC", "$75,186", "-2.02%", "Weak"],
    ["ETH", "$2,044", "-3.29%", "Weak"],
  ],
};

const polymarket = [
  ["Politics", "14%", "Will a major 2028 election market reprice this week?", "$9.9m volume", "Shown for liquidity + relevance while history builds."],
  ["Tech", "71%", "Will a frontier AI lab release a new top model this year?", "$991k volume", "+6pp sample move over 24h."],
  ["Geo", "2%", "Will a shipping-route conflict escalate this month?", "$99k volume", "Low probability but liquid enough to watch."],
  ["Macro", "38%", "Will the next central-bank decision surprise markets?", "$420k volume", "Watching for probability velocity."],
];

const meals = [
  ["salmon", "Salmon rice bowl", ["salmon fillets", "rice", "edamame", "lime", "soy sauce"], "Cook rice. Salt salmon and sear skin-side down 4-5 min, then flip 2-3 min. Warm edamame. Build bowls with lime and soy."],
  ["chili", "Turkey chili", ["turkey mince", "beans", "onion", "chili spice"], "Dice onion. Brown turkey mince. Add onion, beans, spice, and a splash of water. Simmer 25-35 min."],
  ["greek", "Greek chicken bowl", ["chicken", "rice", "red onion", "Greek yogurt", "feta"], "Cook rice. Season chicken with oregano, garlic, lemon, salt, and pepper. Pan-cook 5-7 min per side. Build bowls with yogurt sauce and feta."],
  ["steak", "Steak salad", ["steaks", "salad greens", "avocados", "olive oil"], "Salt steak 20 min before cooking. Sear 2-3 min per side. Rest 5 min. Serve sliced over greens and avocado."],
  ["burrito", "Chicken burrito bowl", ["chicken", "rice", "beans", "peppers", "salsa", "Greek yogurt"], "Cook rice. Season chicken with cumin, paprika, garlic, and lime. Cook with peppers. Serve with beans, salsa, and yogurt."],
];

const content = [
  ["Try one AI product", "Use a new AI research/workflow product and write down one practical use case."],
  ["Read one explainer", "AI-assisted manufacturing: how model-driven monitoring can reduce failed 3D prints."],
  ["Watch one video", "A recent product demo or interview on practical AI workflows."],
  ["Track one theme", "Robotics, data centers, biotech, chips, or additive manufacturing as AI-adjacent market themes."],
  ["Turn notes into draft", "Convert a useful note into a short thread-style explanation."],
];

function render() {
  document.querySelector("#root").innerHTML = `
    <main>
      <header class="hero">
        <div>
          <p class="kicker">Demo Mode / sample data only</p>
          <h1>Daily Briefing</h1>
          <p>A private, mobile-first morning dashboard that turns routines, recommendations, signals, and feedback into a useful daily operating system.</p>
        </div>
        <div class="profile-card">
          <span>Sample setup</span>
          <strong>Morning</strong>
          <small>Static demo: no APIs, no private data, no account access.</small>
        </div>
      </header>

      <section class="goal-strip">
        <span>Fitness</span>
        <span>Food</span>
        <span>Learning</span>
        <span>Events</span>
        <span>Markets</span>
      </section>

      <nav class="tabs">
        ${tabs.map(([id, label]) => `<button class="${state.activeTab === id ? "active" : ""}" data-tab="${id}">${label}</button>`).join("")}
      </nav>

      <div class="main-stack">${activeTemplate()}</div>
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
  if (state.activeTab === "memory") return memoryTemplate();
  return todayTemplate();
}

function todayTemplate() {
  return `
    <section class="panel">
      <div class="section-heading"><div><span>Sample morning</span><h2>Today</h2></div><strong>4 open</strong></div>
      <div class="daily-focus">
        <article><span>1 workout</span><strong>Easy run</strong><p>30-35 minutes conversational pace, with optional strides if energy is good.</p><button data-tab="training">Open training</button></article>
        <article><span>1 learning</span><strong>AI product trial</strong><p>Try one practical AI workflow and capture a useful takeaway in Notes.</p><button data-tab="notes">Take notes</button></article>
      </div>
      <div class="task-list">
        ${["Pick meals for the week", "Choose one event idea", "Review signals", "Write one useful note"].map((task) => `<label class="task"><input type="checkbox" /><span>${task}</span><small>Demo</small></label>`).join("")}
      </div>
    </section>
    <section class="panel">
      <div class="section-heading"><div><span>Top headlines</span><h2>World Snapshot</h2></div></div>
      <div class="headline-grid">
        ${["US: AI infrastructure spending accelerates", "UK: London tech funding rebounds", "Japan: chip supply chain investment expands", "Germany: industrial automation demand rises"].map((headline) => `<article><h3>${headline}</h3><p><small>Sample source</small></p></article>`).join("")}
      </div>
    </section>
  `;
}

function trainingTemplate() {
  return `
    <section class="panel">
      <div class="section-heading"><div><span>2-3 lifts, 3 endurance, recovery</span><h2>Training</h2></div><strong>demo week</strong></div>
      <div class="week-calendar">${training.map(trainingCard).join("")}</div>
    </section>
    <section class="panel">
      <div class="section-heading"><div><span>Fitness memory</span><h2>Progress Board</h2></div></div>
      <div class="progress-grid">
        <article><span>Fastest 5K</span><strong>30:00</strong><small>Baseline</small></article>
        <article><span>Squat</span><strong>225 x 3</strong><small>Sample top set</small></article>
        <article><span>Bench</span><strong>185 x 1</strong><small>Sample top single</small></article>
        <article><span>Workout streak</span><strong>4</strong><small>This week</small></article>
      </div>
    </section>
  `;
}

function trainingCard([day, title, focus, detail]) {
  return `<article class="training-day"><div><span>${day}</span><strong>${title}</strong><small>${focus}</small></div><p>${detail}</p><textarea placeholder="What did you complete or change?"></textarea><div class="training-actions"><button>Completed</button><button>Modified</button><button>Skipped</button></div></article>`;
}

function eventsTemplate() {
  return `
    <section class="panel events-panel">
      <div class="section-heading"><div><span>Next 5 days</span><h2>Events Near Me</h2></div></div>
      <div class="idea-list"><h3>Ideas to search for</h3>${["run clubs", "AI meetups", "jazz", "museum lates", "photography walks", "weekend music"].map((x) => `<span>${x}</span>`).join("")}</div>
      <div class="event-list">${events.map(([day, title, time, fit, area]) => `<article class="event"><span>${day}</span><div><h3>${title}</h3><p>${area}</p><small>${time} / ${fit}</small><a href="#">Sample event link</a></div></article>`).join("")}</div>
      <div class="note-composer"><label>New event idea<textarea placeholder="Add an idea for future suggestions."></textarea></label><button>Add idea</button></div>
    </section>
  `;
}

function signalsTemplate() {
  return `
    <section class="panel">
      <div class="section-heading"><div><span>Static sample / no live API</span><h2>Signal Feed</h2></div></div>
      <div class="signal-grid">
        <div><h3>Markets</h3>${signals.markets.map(signalRow).join("")}</div>
        <div><h3>Currencies + Crypto</h3>${signals.fxCrypto.map(signalRow).join("")}</div>
      </div>
      <div class="risk-card"><div><span>Risk pulse</span><strong>Neutral</strong></div><meter min="0" max="100" value="54"></meter><div class="risk-breakdown"><article><span>Equities</span><strong>Risk-on / 75</strong><small>Index trend sample is positive.</small></article><article><span>FX</span><strong>Neutral / 48</strong><small>Dollar pressure is mixed.</small></article><article><span>Crypto</span><strong>Risk-off / 20</strong><small>BTC and ETH sample momentum is weak.</small></article></div></div>
      <section class="polymarket-panel"><div class="section-heading"><div><span>Probability velocity demo</span><h2>Polymarket Watch</h2></div></div><div class="poly-grid">${polymarket.map(polyCard).join("")}</div></section>
    </section>
  `;
}

function signalRow([name, price, change, trend]) {
  return `<div class="signal-row"><span>${name}</span><strong>${price} ${change}</strong><small>${trend}</small></div>`;
}

function polyCard([category, probability, title, volume, reason]) {
  return `<article><span>${category}</span><strong>${probability}</strong><p>${title}</p><small>${volume} / ${reason}</small><a href="#">Sample market link</a><span class="feedback-actions"><button>save</button><button>more</button><button>less</button><button>hide</button></span></article>`;
}

function mealsTemplate() {
  const selected = meals.filter(([id]) => state.chosenMeals.includes(id));
  const groceries = selected.flatMap(([, , ingredients]) => ingredients);
  return `
    <section class="panel planner">
      <div class="section-heading"><div><span>Recipe memory</span><h2>Meals</h2></div><strong>${selected.length}/5 chosen</strong></div>
      <div class="meal-layout">
        <div class="planner-grid">
          <div><h3>Recipe book</h3>${meals.map(mealTemplate).join("")}</div>
          <div><h3>New ideas</h3>${["Turkey burger bowl", "Beef rice bowl", "Roast chicken salad", "Korean-style beef bowl"].map((name) => `<article class="meal"><div><h4>${name}</h4><p>high protein / simple / demo idea</p></div><button>Save</button></article>`).join("")}</div>
        </div>
        <aside class="selected-recipes">
          <div class="grocery"><h3>Grocery list for 2</h3><ul>${groceries.map((item) => `<li>${item}</li>`).join("") || "<li>Choose meals to build the list.</li>"}</ul></div>
          <div class="instructions"><h3>Selected recipes</h3>${selected.map(([, name, , instructions]) => `<article><strong>${name}</strong><p>${instructions}</p></article>`).join("") || "<p>Choose meals to show instructions.</p>"}</div>
        </aside>
      </div>
    </section>
  `;
}

function mealTemplate([id, name, ingredients]) {
  return `<article class="meal ${state.chosenMeals.includes(id) ? "selected" : ""}"><div><h4>${name}</h4><p>${ingredients.join(" / ")}</p></div><button data-meal="${id}">${state.chosenMeals.includes(id) ? "Chosen" : "Choose"}</button></article>`;
}

function notesTemplate() {
  return `
    <section class="panel notes">
      <div class="section-heading"><div><span>Learning workspace</span><h2>Notes</h2></div><strong>demo</strong></div>
      <div class="digest-list standalone">${content.map(([label, title]) => `<p><span>${label}</span><a href="#">${title}</a><span class="feedback-actions"><button>save</button><button>more</button><button>less</button><button>hide</button></span></p>`).join("")}</div>
      <div class="note-composer"><label>Source<select><option>AI product trial</option><option>Research explainer</option><option>Video note</option></select></label><label>Notes<textarea placeholder="What was useful? What did you learn? What would be worth sharing later?"></textarea></label><button>Save learning note</button></div>
      <div class="thread-stub"><h3>Create from notes</h3><p>Saved notes can later become draft threads, recaps, or weekly learning summaries.</p><button>Generate sample thread draft</button></div>
    </section>
  `;
}

function journalTemplate() {
  return `
    <section class="panel journal">
      <div class="section-heading"><div><span>Optional reflection</span><h2>Journal</h2></div><strong>${state.journal.length} saved</strong></div>
      <div class="prompt-row"><button>What gave me energy this week?</button><button>What did I avoid because it felt vague?</button><button>Refresh prompt</button></div>
      <textarea id="journal-entry" placeholder="Demo journal area. Saved only in this browser session."></textarea>
      <div class="actions"><button data-save-journal>Save demo entry</button></div>
      <div class="thread-stub"><h3>Useful from journal</h3><p>Journal entries can later surface recurring themes, open loops, and weekly review prompts.</p></div>
      <div class="journal-history">${state.journal.map((entry) => `<article><span>Demo entry</span><small>${entry}</small></article>`).join("") || "<p class=\"empty-note\">No demo entries yet.</p>"}</div>
    </section>
  `;
}

function memoryTemplate() {
  return `
    <section class="panel memory-page">
      <div class="section-heading"><div><span>Demo telemetry</span><h2>Memory</h2></div><strong>sample only</strong></div>
      <div class="progress-grid">
        <article><span>Feedback</span><strong>42</strong><small>saved / more / less / hide events</small></article>
        <article><span>Signal snapshots</span><strong>128</strong><small>sample trend history</small></article>
        <article><span>Recipe choices</span><strong>16</strong><small>liked meals remembered</small></article>
        <article><span>Workout logs</span><strong>9</strong><small>completed or modified</small></article>
      </div>
      <div class="memory-columns">
        <section><h3>Recent feedback</h3><div class="journal-history"><article><span>learning / more</span><p>AI product trial</p><small>Use this kind of content more often.</small></article><article><span>meal / saved</span><p>Greek chicken bowl</p><small>Added to recipe book.</small></article></div></section>
        <section><h3>Recent system checks</h3><div class="journal-history"><article><span>signals</span><p>Fresh sample snapshot</p><small>Markets, FX, crypto, and probability alerts can refresh in the real app.</small></article><article><span>backup</span><p>Private database backup</p><small>The real app can keep local SQLite backups.</small></article></div></section>
      </div>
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
    state.chosenMeals = state.chosenMeals.includes(id) ? state.chosenMeals.filter((meal) => meal !== id) : [...state.chosenMeals, id].slice(0, 5);
    render();
  }));
  document.querySelector("[data-save-journal]")?.addEventListener("click", () => {
    const value = document.querySelector("#journal-entry").value.trim();
    if (value) state.journal = [value, ...state.journal];
    render();
  });
}

render();
