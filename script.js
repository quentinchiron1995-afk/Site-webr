// ==== PAGES ====
const pages = {
    sound: document.getElementById('page-sound'),
    home: document.getElementById('page-home'),
    rules: document.getElementById('page-rules'),
    menu: document.getElementById('page-menu'),
    game: document.getElementById('page-game')
};

// ==== ELEMENTS ====
const btnActivateSound = document.getElementById('btn-activate-sound');
const btnToggleSound = document.getElementById('btn-toggle-sound');
const btnPlay = document.getElementById('btn-play');
const btnRules = document.getElementById('btn-rules');
const btnEndGame = document.getElementById('btn-end-game');
const chronoEl = document.getElementById('chrono');

const bgMusic = document.getElementById('bg-music');
const endSound = document.getElementById('end-sound');

let musicEnabled = false;
let musicMuted = false;
let timerInterval = null;
let timeLeft = 0;

// ==== FONCTIONS ====
function showPage(page) {
    Object.values(pages).forEach(p => p.classList.remove('active'));
    page.classList.add('active');
}

function toggleMute() {
    musicMuted = !musicMuted;
    bgMusic.muted = musicMuted;
    btnToggleSound.textContent = musicMuted ? "🔇" : "🔊";
}

function startTimer(duration) {
    clearInterval(timerInterval);
    timeLeft = duration;
    updateChrono();
    btnEndGame.style.display = 'none';

    timerInterval = setInterval(() => {
        timeLeft--;
        updateChrono();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            chronoEl.textContent = '00:00';
            endSound.play();
            btnEndGame.style.display = 'block';
        }
    }, 1000);
}

function updateChrono() {
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    chronoEl.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function clearTimer() {
    if(timerInterval) clearInterval(timerInterval);
}

// ==== EVENEMENTS ====
btnActivateSound.addEventListener('click', () => {
    if(!musicEnabled){
        bgMusic.play();
        musicEnabled = true;
        showPage(pages.home);
    }
});

btnToggleSound.addEventListener('click', toggleMute);

btnPlay.addEventListener('click', () => showPage(pages.menu));
btnRules.addEventListener('click', () => showPage(pages.rules));

document.querySelectorAll('.btn-back').forEach(btn => btn.addEventListener('click', () => {
    clearTimer();
    btnEndGame.style.display = 'none';
    showPage(pages.home);
}));

document.querySelectorAll('.diff').forEach(btn => btn.addEventListener('click', () => {
    const sec = parseInt(btn.dataset.sec);
    startTimer(sec);
    showPage(pages.game);
}));

btnEndGame.addEventListener('click', () => {
    showPage(pages.menu);
    btnEndGame.style.display = 'none';
});

