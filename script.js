/* ============================================================
   DATA ORGAN
   ============================================================ */
var organs = [
    {
        name: "Mulut", sub: "Gigi & Air Liur", emoji: "🦷", video: "videos/mulut.mp4",
        text: "Makanan dipotong dan dihaluskan secara mekanik oleh gigi serta dicerna secara kimiawi oleh enzim ptialin (amilase) dalam air liur."
    },
    {
        name: "Kerongkongan", sub: "Gerak Peristaltik", emoji: "🌀", video: "videos/kerongkongan.mp4",
        text: "Makanan (yang disebut bolus) didorong menuju lambung melalui gerakan peristaltik."
    },
    {
        name: "Lambung", sub: "Asam & Enzim", emoji: "🫃", video: "videos/lambung.mp4",
        text: "Makanan dicerna dengan bantuan asam lambung (HCl) untuk membunuh bakteri dan enzim seperti pepsin serta renin untuk memecah protein."
    },
    {
        name: "Usus Halus", sub: "Penyerapan Nutrisi", emoji: "〰️", video: "videos/usus_halus.mp4",
        text: "Tempat terjadinya pencernaan kimiawi lanjutan oleh enzim dari pankreas (tripsin, amilopsin, lipase) serta penyerapan sari-sari makanan, vitamin, dan mineral."
    },
    {
        name: "Usus Besar", sub: "Penyerapan Air", emoji: "🟤", video: "videos/usus_besar.mp4",
        text: "Sisa makanan yang tidak dicerna mengalami penyerapan air, lalu diubah menjadi feses yang kemudian dikeluarkan melalui anus."
    }
];

var facts = [
    { emoji: "🦷", body: "Gigi manusia dewasa berjumlah 32 dan membantu memotong serta menghaluskan makanan sebelum ditelan." },
    { emoji: "💧", body: "Kita menghasilkan sekitar 1–1,5 liter air liur per hari yang mengandung enzim amilase untuk mencerna pati." },
    { emoji: "🌀", body: "Kerongkongan menggunakan gerakan peristaltik — bisa mendorong makanan bahkan saat tubuh terbalik sekalipun!" },
    { emoji: "⚗️", body: "Asam lambung (HCl) sangat kuat sehingga bisa melarutkan logam tipis. Dinding lambung dilapisi lendir agar tidak terkikis." },
    { emoji: "📏", body: "Usus halus bisa mencapai panjang 6–7 meter jika diluruskan sepenuhnya!" },
    { emoji: "🌿", body: "Usus besar dihuni triliunan bakteri baik (flora usus) yang membantu memproses sisa makanan." },
    { emoji: "⏱️", body: "Makanan membutuhkan sekitar 24–72 jam untuk melewati seluruh sistem pencernaan manusia." },
    { emoji: "🧬", body: "Lapisan dalam usus halus dipenuhi vili & mikrovili, memperluas area penyerapan hingga ~250 m² — seluas lapangan tenis!" },
    { emoji: "🔥", body: "Lambung mengosongkan isinya ke usus halus dalam waktu 2–4 jam setelah makan, tergantung jenis makanan." },
    { emoji: "💪", body: "Otot polos di sepanjang saluran pencernaan bekerja terus-menerus selama 24 jam penuh tanpa kita sadari." }
];

var quizData = [
    {
        question: "Di organ manakah Si Apel pertama kali dikunyah?",
        options: ["Lambung", "Mulut", "Usus Halus"], correct: "Mulut"
    },
    {
        question: "Gerakan mendorong makanan di kerongkongan disebut gerakan...",
        options: ["Peristaltik", "Mengunyah", "Menelan"], correct: "Peristaltik"
    },
    {
        question: "Apa yang terjadi pada makanan di dalam lambung?",
        options: ["Diserap vitaminnya", "Dikeluarkan menjadi kotoran", "Diaduk menjadi bubur cair"], correct: "Diaduk menjadi bubur cair"
    },
    {
        question: "Di organ manakah zat gizi diserap oleh tubuh?",
        options: ["Usus Besar", "Usus Halus", "Mulut"], correct: "Usus Halus"
    },
    {
        question: "Apa fungsi utama dari Usus Besar?",
        options: ["Menyerap air", "Mengunyah makanan", "Menghasilkan asam"], correct: "Menyerap air"
    }
];

/* ============================================================
   STATE
   ============================================================ */
var currentOrganIndex = 0;
var currentQuestionIndex = 0;
var score = 0;
var selectedAnswer = false;
var userAnswers = [];
var bgMusicStarted = false;

var bgMusic = document.getElementById('bg-music');
var musicBtn = document.getElementById('music-toggle');

/* ============================================================
   MUSIK — MUTE / UNMUTE
   ============================================================ */
function startBGM() {
    if (bgMusicStarted) return;
    bgMusicStarted = true;
    bgMusic.volume = 0.5;
    bgMusic.muted = false;
    bgMusic.play().catch(function () { });
    musicBtn.innerText = "🔊";
    musicBtn.classList.remove('muted');
}

function toggleMusic() {
    if (!bgMusicStarted) {
        startBGM();
        return;
    }
    if (bgMusic.muted) {
        bgMusic.muted = false;
        musicBtn.innerText = "🔊";
        musicBtn.classList.remove('muted');
    } else {
        bgMusic.muted = true;
        musicBtn.innerText = "🔇";
        musicBtn.classList.add('muted');
    }
}

document.addEventListener('click', function firstClick() {
    startBGM();
    document.removeEventListener('click', firstClick);
}, { once: true });

/* ============================================================
   NAVIGASI
   ============================================================ */
function navigateTo(id) {
    document.querySelectorAll('.screen').forEach(function (s) { s.classList.remove('active'); });
    document.getElementById(id).classList.add('active');
    if (id === 'main-menu') startBGM();
    if (id !== 'adventure-page') updateJourney(-1);
}

function exitApp() {
    if (confirm("Yakin ingin keluar?")) {
        document.body.innerHTML = '<div class="exit-message">Terima kasih sudah belajar!<br>👋</div>';
    }
}

/* ============================================================
   PANEL KIRI — Journey Roadmap
   ============================================================ */
function buildJourney() {
    var list = document.getElementById('journey-list');
    if (!list) return;
    list.innerHTML = '';
    organs.forEach(function (organ, i) {
        var step = document.createElement('div');
        step.className = 'journey-step';
        step.id = 'step-' + i;
        step.innerHTML =
            '<div class="step-emoji">' + organ.emoji + '</div>' +
            '<div class="step-info">' +
            '<div class="step-name">' + organ.name + '</div>' +
            '<div class="step-sub">' + organ.sub + '</div>' +
            '</div>' +
            '<span class="check-icon">✅</span>';
        list.appendChild(step);

        if (i < organs.length - 1) {
            var conn = document.createElement('div');
            conn.className = 'journey-connector';
            conn.innerHTML = '<span></span><span></span><span></span>';
            list.appendChild(conn);
        }
    });
}

function updateJourney(activeIdx) {
    organs.forEach(function (_, i) {
        var el = document.getElementById('step-' + i);
        if (!el) return;
        el.classList.remove('active', 'done');
        if (i === activeIdx) el.classList.add('active');
        if (i < activeIdx) el.classList.add('done');
    });
}

/* ============================================================
   PANEL KANAN — Facts
   ============================================================ */
function buildFactDots() {
    var nav = document.getElementById('fact-nav');
    if (!nav) return;
    nav.innerHTML = '';
    facts.forEach(function (_, i) {
        var dot = document.createElement('span');
        dot.className = 'fact-dot' + (i === 0 ? ' on' : '');
        dot.onclick = (function (idx) { return function () { showFact(idx); }; })(i);
        nav.appendChild(dot);
    });
}

function showFact(idx) {
    currentFactIndex = idx;
    var f = facts[idx];
    var card = document.getElementById('fact-card');
    if (!card) return;
    card.style.opacity = '0'; card.style.transform = 'translateY(8px)';
    setTimeout(function () {
        document.getElementById('fact-emoji').innerText = f.emoji;
        document.getElementById('fact-body').innerText = f.body;
        card.style.transition = 'opacity .35s, transform .35s';
        card.style.opacity = '1'; card.style.transform = 'translateY(0)';
    }, 220);
    document.querySelectorAll('.fact-dot').forEach(function (d, i) {
        d.classList.toggle('on', i === idx);
    });
}

var factTimer;
function startFactRotation() {
    if (factTimer) clearInterval(factTimer);
    factTimer = setInterval(function () {
        currentFactIndex = (currentFactIndex + 1) % facts.length;
        showFact(currentFactIndex);
    }, 5000);
}

/* ============================================================
   PETUALANGAN — VIDEO
   ============================================================ */
function startAdventure() {
    navigateTo('adventure-page');
    loadOrgan(0);
}

function loadOrgan(index) {
    currentOrganIndex = index;
    var organ = organs[index];

    document.getElementById('organ-title').innerText = organ.name;
    document.getElementById('organ-text').innerText = organ.text;

    var nextBtn = document.getElementById('organ-next-btn');
    nextBtn.innerText = (index === organs.length - 1) ? "Selesai & Kuis 📝" : "Lanjut ➡";

    // Update panel jika element ada (untuk versi responsive sidebar)
    updateJourney(index);

    // Ganti video — hapus lama, buat baru agar tidak ter-cache
    var container = document.querySelector('.video-container');
    var old = document.getElementById('organ-video');
    if (old) {
        old.pause();
        old.removeAttribute('src');
        old.load();
        container.removeChild(old);
    }

    var vid = document.createElement('video');
    vid.id = 'organ-video';
    vid.muted = true;
    vid.loop = true;
    vid.setAttribute('playsinline', '');
    vid.src = organ.video + '?t=' + Date.now();
    container.appendChild(vid);
    vid.load();
    vid.play().catch(function (e) { console.warn("Play blocked:", e); });
}

function nextOrgan() {
    if (currentOrganIndex < organs.length - 1) {
        loadOrgan(currentOrganIndex + 1);
    } else {
        var v = document.getElementById('organ-video');
        if (v) v.pause();
        navigateTo('kuis-page');
        startQuiz();
    }
}

function prevOrgan() {
    if (currentOrganIndex > 0) {
        loadOrgan(currentOrganIndex - 1);
    } else {
        var v = document.getElementById('organ-video');
        if (v) v.pause();
        navigateTo('main-menu');
    }
}

/* ============================================================
   KUIS
   ============================================================ */
function startQuiz() {
    currentQuestionIndex = 0; score = 0; userAnswers = [];
    document.getElementById('quiz-content').style.display = 'block';
    document.getElementById('result-container').style.display = 'none';
    showQuestion();
}

function showQuestion() {
    var q = quizData[currentQuestionIndex];
    document.getElementById('question-text').innerText =
        (currentQuestionIndex + 1) + ". " + q.question;
    document.getElementById('progress-bar').style.width =
        ((currentQuestionIndex + 1) / quizData.length * 100) + '%';

    var con = document.getElementById('options-container');
    con.innerHTML = '';
    selectedAnswer = userAnswers[currentQuestionIndex] || false;

    q.options.forEach(function (opt) {
        var btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        if (selectedAnswer) {
            if (opt === q.correct) btn.classList.add('correct');
            else if (opt === selectedAnswer) btn.classList.add('wrong');
            btn.disabled = true;
        }
        btn.addEventListener('click', function () { selectAnswer(opt); });
        con.appendChild(btn);
    });

    var nxt = document.getElementById('next-btn');
    nxt.style.display = selectedAnswer ? 'inline-block' : 'none';
    nxt.onclick = nextQuestion;
    document.getElementById('quiz-back-btn').style.display =
        currentQuestionIndex === 0 ? 'none' : 'inline-block';
}

function selectAnswer(answer) {
    if (selectedAnswer) return;
    selectedAnswer = answer;
    userAnswers[currentQuestionIndex] = answer;
    var q = quizData[currentQuestionIndex];
    if (answer === q.correct) score++;
    document.querySelectorAll('.option-btn').forEach(function (btn) {
        btn.disabled = true;
        if (btn.innerText === q.correct) btn.classList.add('correct');
        else if (btn.innerText === answer) btn.classList.add('wrong');
    });
    document.getElementById('next-btn').style.display = 'inline-block';
}

function nextQuestion() {
    if (currentQuestionIndex < quizData.length - 1) { currentQuestionIndex++; showQuestion(); }
    else showResult();
}

function prevQuestion() {
    if (currentQuestionIndex > 0) { currentQuestionIndex--; showQuestion(); }
}

function showResult() {
    document.getElementById('quiz-content').style.display = 'none';
    document.getElementById('result-container').style.display = 'block';
    var wrong = quizData.length - score;
    var pct = Math.round((score / quizData.length) * 100);
    document.getElementById('correct-count').innerText = score;
    document.getElementById('wrong-count').innerText = wrong;
    document.getElementById('final-score').innerText = pct;
    document.getElementById('score-description').innerText =
        pct === 100 ? "Luar biasa! 🌟" : pct >= 60 ? "Bagus sekali! 👍" : "Jangan menyerah! 📚";
}

/* ============================================================
   INIT — Splash → Menu
   ============================================================ */
window.addEventListener('DOMContentLoaded', function () {
    buildJourney();
    buildFactDots();
    showFact(0);
    startFactRotation();
    setTimeout(function () { navigateTo('main-menu'); }, 3000);
});
