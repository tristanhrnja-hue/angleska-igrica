// ================== UČBENIKI ==================
const books = {
  "4-8": {
    title: "Učbenik 4–8: Besede",
    html: `
      <h3>✅ Ključna pravila</h3>
      <ul>
        <li>Učimo se <b>eno besedo naenkrat</b>.</li>
        <li>Vsako besedo povej <b>na glas 3x</b>.</li>
        <li>Nato jo uporabi v <b>kratkem stavku</b>.</li>
      </ul>
      <h3>📋 Mini tabela besed</h3>
      <table style="width:100%; border-collapse:collapse;">
        <tr><th style="text-align:left; border-bottom:1px solid #ddd;">Slovensko</th><th style="text-align:left; border-bottom:1px solid #ddd;">Angleško</th></tr>
        <tr><td>pes</td><td><b>dog</b></td></tr>
        <tr><td>mačka</td><td><b>cat</b></td></tr>
        <tr><td>ptica</td><td><b>bird</b></td></tr>
        <tr><td>riba</td><td><b>fish</b></td></tr>
        <tr><td>jabolko</td><td><b>apple</b></td></tr>
      </table>
      <h3>⚠️ Pogoste napake</h3>
      <ul>
        <li>Ne piši z veliko začetnico po nepotrebnem: dog (ne Dog).</li>
      </ul>
    `,
  },
  "9": {
    title: "Učbenik 9: Present Simple",
    html: `
      <h3>✅ Ključna pravila</h3>
      <ul>
        <li>Present Simple = <b>navade</b> + <b>dejstva</b>.</li>
        <li>Pri <b>He/She/It</b> dodamo <b>-s/-es</b>.</li>
      </ul>
      <h3>📋 Do / Does</h3>
      <table style="width:100%; border-collapse:collapse;">
        <tr><th style="text-align:left; border-bottom:1px solid #ddd;">Kdo?</th><th style="text-align:left; border-bottom:1px solid #ddd;">Vprašanje</th><th style="text-align:left; border-bottom:1px solid #ddd;">Negacija</th></tr>
        <tr><td>I/You/We/They</td><td><b>Do</b> you play?</td><td>I <b>don’t</b> play.</td></tr>
        <tr><td>He/She/It</td><td><b>Does</b> he play?</td><td>He <b>doesn’t</b> play.</td></tr>
      </table>
      <h3>⚠️ Pogoste napake</h3>
      <ul>
        <li>❌ Does he <s>plays</s>? → ✅ Does he <b>play</b>?</li>
      </ul>
    `,
  },
  "10-11": {
    title: "Učbenik 10–11: PS vs PC",
    html: `
      <h3>✅ Ključna pravila</h3>
      <ul>
        <li><b>PS</b> = navade (every day)</li>
        <li><b>PC</b> = zdaj (now, Look!)</li>
      </ul>
      <h3>📋 am / is / are</h3>
      <table style="width:100%; border-collapse:collapse;">
        <tr><td>I</td><td><b>am</b></td></tr>
        <tr><td>He/She/It</td><td><b>is</b></td></tr>
        <tr><td>You/We/They</td><td><b>are</b></td></tr>
      </table>
      <h3>⚠️ Pogoste napake</h3>
      <ul>
        <li>❌ I <s>am play</s> → ✅ I <b>am playing</b></li>
      </ul>
    `,
  },
  "12-13": {
    title: "Učbenik 12–13: Mešanje časov",
    html: `
      <h3>✅ Ključna pravila</h3>
      <ul>
        <li>Signalne besede ti povedo čas!</li>
      </ul>
      <h3>📋 -ing</h3>
      <table style="width:100%; border-collapse:collapse;">
        <tr><td>play</td><td><b>playing</b></td></tr>
        <tr><td>read</td><td><b>reading</b></td></tr>
        <tr><td>study</td><td><b>studying</b></td></tr>
      </table>
      <h3>⚠️ Pogoste napake</h3>
      <ul>
        <li>❌ Look! It <s>rains</s> → ✅ Look! It <b>is raining</b></li>
      </ul>
    `,
  },
  "13+": {
    title: "Učbenik 13+: going to vs will",
    html: `
      <h3>✅ Ključna pravila</h3>
      <ul>
        <li><b>going to</b> = plan ali dokaz</li>
        <li><b>will</b> = spontano/obljuba</li>
      </ul>
      <h3>📋 Tabela</h3>
      <table style="width:100%; border-collapse:collapse;">
        <tr><td>Plan</td><td><b>going to</b></td><td>I am going to visit London.</td></tr>
        <tr><td>Spontano</td><td><b>will</b></td><td>OK, I will help you!</td></tr>
      </table>
      <h3>⚠️ Pogoste napake</h3>
      <ul>
        <li>❌ I <s>going to</s> help → ✅ I <b>am going to</b> help</li>
      </ul>
    `,
  },
  "adult": {
    title: "Učbenik odrasli: A1/A2 osnove",
    html: `
      <h3>✅ Ključna pravila</h3>
      <ul>
        <li>Najprej: <b>am/is/are</b>, potem <b>do/does</b>.</li>
      </ul>
      <h3>📋 am / is / are</h3>
      <table style="width:100%; border-collapse:collapse;">
        <tr><td>I</td><td><b>am</b></td></tr>
        <tr><td>He/She/It</td><td><b>is</b></td></tr>
        <tr><td>You/We/They</td><td><b>are</b></td></tr>
      </table>
      <h3>📋 Do / Does</h3>
      <table style="width:100%; border-collapse:collapse;">
        <tr><td>I/You/We/They</td><td><b>Do</b></td><td>don’t</td></tr>
        <tr><td>He/She/It</td><td><b>Does</b></td><td>doesn’t</td></tr>
      </table>
      <h3>⚠️ Pogoste napake</h3>
      <ul>
        <li>❌ Does he <s>works</s>? → ✅ Does he <b>work</b>?</li>
      </ul>
    `,
  },
};

// ================== KVIZI ==================
const quiz = {
  "4-8": { label: "4–8 let – besede", questions: [
    { type: "vocab", sl: "pes", answers: ["dog", "cat", "fish"], correct: "dog" },
    { type: "vocab", sl: "mačka", answers: ["bird", "cat", "dog"], correct: "cat" },
    { type: "vocab", sl: "ptica", answers: ["fish", "bird", "cat"], correct: "bird" },
    { type: "vocab", sl: "riba", answers: ["dog", "fish", "bird"], correct: "fish" },
    { type: "vocab", sl: "jabolko", answers: ["apple", "bread", "milk"], correct: "apple" },
  ]},

  "9": { label: "9 let – Present Simple", questions: [
    { type: "mcq", prompt: "I ___ football.", answers: ["play", "plays", "am playing"], correct: "play", hint: "I + play" },
    { type: "mcq", prompt: "He ___ to school.", answers: ["go", "goes", "going"], correct: "goes", hint: "He + -s" },
    { type: "mcq", prompt: "He ___ like milk.", answers: ["don't", "doesn't", "isn't"], correct: "doesn't", hint: "He → doesn't" },
    { type: "type", prompt: "He ____ (play) football.", correct: "plays", hint: "He + plays" },
  ]},

  "10-11": { label: "10–11 – PS vs PC", questions: [
    { type: "mcq", prompt: "Every day I ___ football.", answers: ["play", "am playing", "playing"], correct: "play", hint: "every day → PS" },
    { type: "mcq", prompt: "Right now I ___ football.", answers: ["play", "am playing", "plays"], correct: "am playing", hint: "now → PC" },
    { type: "mcq", prompt: "Look! The dog ___ .", answers: ["runs", "is running", "run"], correct: "is running", hint: "Look! → PC" },
    { type: "type", prompt: "I am ____ (read) now.", correct: "reading", hint: "read → reading" },
  ]},

  "12-13": { label: "12–13 – mix", questions: [
    { type: "mcq", prompt: "Look! It ___ .", answers: ["rains", "is raining", "rain"], correct: "is raining", hint: "Look! → PC" },
    { type: "mcq", prompt: "Every morning he ___ coffee.", answers: ["drinks", "is drinking", "drink"], correct: "drinks", hint: "every → PS" },
    { type: "type", prompt: "She ____ (watch) TV every evening.", correct: "watches", hint: "She + watches" },
    { type: "type", prompt: "They are ____ (play) now.", correct: "playing", hint: "play → playing" },
  ]},

  "13+": { label: "13+ – going to / will", questions: [
    { type: "mcq", prompt: "I ___ visit London next week (plan).", answers: ["am going to", "will", "am visiting"], correct: "am going to", hint: "plan → going to" },
    { type: "mcq", prompt: "Oh no! I ___ help you! (spontano)", answers: ["am going to", "will", "am helping"], correct: "will", hint: "spontano → will" },
    { type: "mcq", prompt: "Look at those clouds! It ___ rain.", answers: ["is going to", "will", "goes to"], correct: "is going to", hint: "znaki → going to" },
    { type: "type", prompt: "We are ____ visit Rome (plan).", correct: "going to", hint: "plan → going to" },
  ]},

  "adult": { label: "Odrasli – od začetka", questions: [
    { type: "mcq", prompt: "I ___ from Slovenia.", answers: ["am", "is", "are"], correct: "am", hint: "I → am" },
    { type: "mcq", prompt: "She ___ a teacher.", answers: ["am", "is", "are"], correct: "is", hint: "She → is" },
    { type: "mcq", prompt: "Negacija: I ___ like fish.", answers: ["don't", "doesn't", "isn't"], correct: "don't", hint: "I → don't" },
    { type: "mcq", prompt: "Vprašanje: ___ he work here?", answers: ["Do", "Does", "Is"], correct: "Does", hint: "He → Does" },
    { type: "type", prompt: "She is ____ (study) now.", correct: "studying", hint: "study → studying" },
    { type: "mcq", prompt: "PLAN: I ___ visit my friend tomorrow.", answers: ["am going to", "will", "am visiting"], correct: "am going to", hint: "plan → going to" },
    { type: "mcq", prompt: "SPONTANO: OK, I ___ help you!", answers: ["am going to", "will", "am helping"], correct: "will", hint: "spontano → will" },
  ]},
};

// ================== STANJE ==================
let currentMode = "learn"; // learn | test
let currentKey = null;

let questions = [];
let score = 0;
let qIndex = 0;

// test
let testKey = null;
let testCorrect = 0;
let testTotal = 0;
let testReview = []; // ✅ shranimo vse odgovore

// ================== ELEMENTI ==================
const menuCard = document.getElementById("menuCard");
const gameCard = document.getElementById("gameCard");
const bookCard = document.getElementById("bookCard");

const testInfoEl = document.getElementById("testInfo");

const groupLabel = document.getElementById("groupLabel");
const questionEl = document.getElementById("question");
const progressEl = document.getElementById("progress");
const modeEl = document.getElementById("mode");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");

const restartBtn = document.getElementById("restartBtn");
const backBtn = document.getElementById("backBtn");

const mcqBox = document.getElementById("mcq");
const buttons = [
  document.getElementById("a0"),
  document.getElementById("a1"),
  document.getElementById("a2"),
];

const typeBox = document.getElementById("typeBox");
const typeInput = document.getElementById("typeInput");
const checkTypedBtn = document.getElementById("checkTyped");

// BOOK
const bookTitle = document.getElementById("bookTitle");
const bookContent = document.getElementById("bookContent");
const bookToQuiz = document.getElementById("bookToQuiz");
const bookBack = document.getElementById("bookBack");

// MENU buttons
const g48 = document.getElementById("g48");
const g9 = document.getElementById("g9");
const g1011 = document.getElementById("g1011");
const g1213 = document.getElementById("g1213");
const g13plus = document.getElementById("g13plus");
const gadult = document.getElementById("gadult");
const gtest = document.getElementById("gtest");

const b48 = document.getElementById("b48");
const b9 = document.getElementById("b9");
const b1011 = document.getElementById("b1011");
const b1213 = document.getElementById("b1213");
const b13plus = document.getElementById("b13plus");
const badult = document.getElementById("badult");

// ================== HELPERS ==================
function show(which) {
  menuCard.style.display = "none";
  gameCard.style.display = "none";
  bookCard.style.display = "none";
  which.style.display = "block";
}

function shuffle(a) {
  const arr = [...a];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function monthKeyNow() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  return `monthly-test-${y}-${m}`;
}

function updateTestInfo() {
  const k = monthKeyNow();
  const saved = localStorage.getItem(k);
  if (saved) {
    const obj = JSON.parse(saved);
    testInfoEl.textContent = `Ta mesec si že opravil test: ${obj.percent}% (${obj.correct}/${obj.total})`;
  } else {
    testInfoEl.textContent = "Ta mesec še nimaš shranjenega rezultata.";
  }
}

// ================== UČBENIK ==================
function openBook(key) {
  currentKey = key;
  const b = books[key];
  bookTitle.textContent = b.title;
  bookContent.innerHTML = b.html;
  show(bookCard);
}

bookToQuiz.onclick = () => startLearn(currentKey);
bookBack.onclick = () => show(menuCard);

// ================== LEARN ==================
function startLearn(key) {
  currentMode = "learn";
  currentKey = key;

  const g = quiz[key];
  groupLabel.textContent = g.label;

  questions = shuffle((g.questions || []).map(q => ({ ...q })));
  score = 0;
  qIndex = 0;
  scoreEl.textContent = "0";
  resultEl.textContent = "";

  show(gameCard);
  render();
}

// ================== TEST ==================
function buildTestPool() {
  const keys = ["10-11", "12-13", "13+", "adult"];
  const pool = [];
  for (const k of keys) {
    const qs = (quiz[k]?.questions || []);
    for (const q of qs) {
      if (q.type === "mcq" || q.type === "type") pool.push({ ...q, _from: k });
    }
  }
  return pool;
}

function startMonthlyTest() {
  currentMode = "test";
  currentKey = "test";

  testKey = monthKeyNow();
  const saved = localStorage.getItem(testKey);

  show(gameCard);
  groupLabel.textContent = "📝 Mesečni test (10+)";

  // če test že obstaja: pokaži rezultat + review
  if (saved) {
    const obj = JSON.parse(saved);
    const review = JSON.parse(localStorage.getItem(testKey + "-review") || "[]");

    progressEl.textContent = "";
    modeEl.textContent = "";
    resultEl.textContent = "";
    scoreEl.textContent = "0";
    mcqBox.style.display = "none";
    typeBox.style.display = "none";
    restartBtn.style.display = "none";

    questionEl.innerHTML =
      `✅ Ta mesec si test že opravil.<br><br>` +
      `Rezultat: <b>${obj.percent}%</b> (${obj.correct}/${obj.total})<br>` +
      `${obj.pass ? "🎉 USPEŠNO" : "❌ NEUSPEŠNO"}<br><br>` +
      renderReviewHTML(review) +
      `<hr style="opacity:.25; margin:14px 0;">` +
      `<button class="btn" id="teacherResetBtn">🧑‍🏫 Reset test (učitelj)</button>`;

    // klik reset gumba
    setTimeout(() => {
      const btn = document.getElementById("teacherResetBtn");
      if (btn) btn.onclick = () => teacherResetThisMonth();
    }, 0);

    return;
  }

  const pool = buildTestPool();
  const picked = shuffle(pool).slice(0, Math.min(12, pool.length));

  questions = picked;
  qIndex = 0;
  testCorrect = 0;
  testTotal = picked.length;
  testReview = [];

  scoreEl.textContent = "0";
  resultEl.textContent = "";
  render();
}

function teacherResetThisMonth() {
  const k = monthKeyNow();
  localStorage.removeItem(k);
  localStorage.removeItem(k + "-review");
  updateTestInfo();
  questionEl.innerHTML = `✅ Test za ta mesec je resetiran. Zdaj ga lahko ponovno opraviš.`;
}

// ================== REVIEW HTML ==================
function renderReviewHTML(review) {
  if (!review || review.length === 0) return `<p style="opacity:.8;">(Ni shranjenega pregleda napak.)</p>`;

  let html = `<h3 style="margin:0 0 8px 0;">📌 Pregled vprašanj</h3>`;
  html += `<div style="display:flex; flex-direction:column; gap:8px;">`;

  review.forEach((r, i) => {
    const ok = r.isCorrect;
    const icon = ok ? "✅" : "❌";
    const user = (r.userAnswer ?? "").toString();
    const cor = (r.correctAnswer ?? "").toString();

    html += `
      <div style="padding:10px; border:1px solid #e6eefc; border-radius:10px;">
        <div style="font-weight:600;">${icon} ${i + 1}. ${escapeHtml(r.questionText)}</div>
        <div style="opacity:.85; margin-top:4px;">
          Tvoj odgovor: <b>${escapeHtml(user || "(prazno)")}</b><br>
          Pravilen: <b>${escapeHtml(cor)}</b>
        </div>
      </div>
    `;
  });

  html += `</div>`;
  return html;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

// ================== RENDER ==================
function render() {
  const q = questions[qIndex];

  if (!q) {
    progressEl.textContent = "";
    modeEl.textContent = "";
    mcqBox.style.display = "none";
    typeBox.style.display = "none";
    questionEl.innerHTML = "Ni vprašanj.";
    return;
  }

  progressEl.textContent = `Vprašanje ${qIndex + 1} / ${questions.length}`;
  resultEl.textContent = "";
  restartBtn.style.display = "none";

  if (currentMode === "test") {
    modeEl.textContent = "TEST način (brez namigov)";
  } else {
    modeEl.textContent = q.type === "type" ? "Način: vpiši odgovor" : "Način: izberi pravilen odgovor";
  }

  if (q.type === "vocab") {
    questionEl.innerHTML = `Kaj pomeni: <b>${q.sl}</b>?`;
    mcqBox.style.display = "grid";
    typeBox.style.display = "none";
    const opts = shuffle(q.answers);
    buttons.forEach((b, i) => {
      b.textContent = opts[i];
      b.onclick = () => handleAnswer(opts[i]);
    });
    return;
  }

  if (q.type === "mcq") {
    questionEl.textContent = q.prompt;
    mcqBox.style.display = "grid";
    typeBox.style.display = "none";
    const opts = shuffle(q.answers);
    buttons.forEach((b, i) => {
      b.textContent = opts[i];
      b.onclick = () => handleAnswer(opts[i]);
    });
    return;
  }

  // type
  questionEl.textContent = q.prompt;
  mcqBox.style.display = "none";
  typeBox.style.display = "flex";
  typeInput.value = "";
  typeInput.focus();
}

function handleAnswer(userAnswer) {
  const q = questions[qIndex];
  const correct = q.correct;

  const isCorrect =
    (typeof userAnswer === "string" && typeof correct === "string")
      ? userAnswer.trim().toLowerCase() === correct.trim().toLowerCase()
      : userAnswer === correct;

  if (currentMode === "test") {
    testReview.push({
      questionText: q.type === "mcq" ? q.prompt : (q.type === "type" ? q.prompt : `Kaj pomeni: ${q.sl}`),
      userAnswer,
      correctAnswer: correct,
      isCorrect,
    });
    if (isCorrect) testCorrect++;
  } else {
    if (isCorrect) {
      score += 10;
      scoreEl.textContent = score;
    } else {
      resultEl.textContent = q.hint ? `❌ Namig: ${q.hint}` : "❌ Poskusi znova";
      return; // pri učenju ne gremo naprej, dokler ni pravilno
    }
  }

  next();
}

checkTypedBtn.onclick = () => {
  const typed = (typeInput.value || "").trim();
  handleAnswer(typed);
};

typeInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkTypedBtn.click();
});

function finishLearn() {
  questionEl.innerHTML = `🎉 Konec! Točke: <b>${score}</b>`;
  progressEl.textContent = "";
  modeEl.textContent = "";
  mcqBox.style.display = "none";
  typeBox.style.display = "none";
  restartBtn.style.display = "block";
}

function finishTest() {
  const percent = Math.round((testCorrect / testTotal) * 100);
  const pass = percent >= 70;

  localStorage.setItem(testKey, JSON.stringify({
    correct: testCorrect,
    total: testTotal,
    percent,
    pass,
    date: new Date().toISOString(),
  }));

  localStorage.setItem(testKey + "-review", JSON.stringify(testReview));
  updateTestInfo();

  questionEl.innerHTML =
    `📝 Test končan!<br><br>` +
    `Rezultat: <b>${percent}%</b> (${testCorrect}/${testTotal})<br>` +
    `${pass ? "🎉 USPEŠNO" : "❌ NEUSPEŠNO"}<br><br>` +
    renderReviewHTML(testReview) +
    `<hr style="opacity:.25; margin:14px 0;">` +
    `<button class="btn" id="teacherResetBtn">🧑‍🏫 Reset test (učitelj)</button>`;

  progressEl.textContent = "";
  modeEl.textContent = "";
  mcqBox.style.display = "none";
  typeBox.style.display = "none";
  restartBtn.style.display = "none";

  setTimeout(() => {
    const btn = document.getElementById("teacherResetBtn");
    if (btn) btn.onclick = () => teacherResetThisMonth();
  }, 0);
}

function next() {
  qIndex++;
  if (qIndex >= questions.length) {
    if (currentMode === "test") finishTest();
    else finishLearn();
  } else {
    render();
  }
}

// ================== NAVIGACIJA ==================
restartBtn.onclick = () => {
  if (currentMode === "test") return;
  startLearn(currentKey);
};

backBtn.onclick = () => {
  currentMode = "learn";
  show(menuCard);
};

// ================== MENU POVEZAVE ==================
g48.onclick = () => startLearn("4-8");
g9.onclick = () => startLearn("9");
g1011.onclick = () => startLearn("10-11");
g1213.onclick = () => startLearn("12-13");
g13plus.onclick = () => startLearn("13+");
gadult.onclick = () => startLearn("adult");
gtest.onclick = () => startMonthlyTest();

b48.onclick = () => openBook("4-8");
b9.onclick = () => openBook("9");
b1011.onclick = () => openBook("10-11");
b1213.onclick = () => openBook("12-13");
b13plus.onclick = () => openBook("13+");
badult.onclick = () => openBook("adult");

// ================== START ==================
show(menuCard);
updateTestInfo();
