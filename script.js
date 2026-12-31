
function startSurprise() {
    document.getElementById("surprises").classList.remove("hidden");
    document.getElementById("game").classList.remove("hidden");

    document.getElementById("surprises").scrollIntoView({
        behavior: "smooth"
    });

    startFireworks();
    loadQuestion();
}

function openLetter() {
    document.getElementById("letter").classList.toggle("hidden");
    startFireworks();
}

function openGift() {
    document.getElementById("gift").classList.toggle("hidden");
    startFireworks();
}

// Sweet love game
const questions = [
    {
        question: "What makes a day more beautiful? ❤️",
        answers: [
            "A little time together 💕",
            "A mountain of chocolates 🍫",
            "Sleeping all day 😴"
        ],
        correct: 0,
        message: "Aww! Togetherness is the best gift! ❤️"
    },
    {
        question: "What should we collect this year?",
        answers: [
            "Arguments 😂",
            "Beautiful memories 📸",
            "More homework 📚"
        ],
        correct: 1,
        message: "Yes! Let's make beautiful memories! 💗"
    },
    {
        question: "Choose our perfect date!",
        answers: [
            "A romantic evening 🌙",
            "A long walk together 🌸",
            "Both! ❤️"
        ],
        correct: 2,
        message: "Both sound magical! 🥰"
    },
    {
        question: "What is the best surprise?",
        answers: [
            "A handwritten love letter 💌",
            "A big teddy bear 🧸",
            "A sweet little website ❤️"
        ],
        correct: 2,
        message: "You found your special surprise! 💖"
    },
    {
        question: "One wish for 2027?",
        answers: [
            "More happiness 😊",
            "More laughter 😂",
            "More beautiful moments together ❤️"
        ],
        correct: 2,
        message: "That is my wish too, Mistu! ❤️"
    }
];

let currentQuestion = 0;
let points = 0;
let answered = false;

function loadQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("progress").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("question").textContent = q.question;

    document.getElementById("feedback").textContent = "";
    document.getElementById("score").textContent = "";

    document.getElementById("nextBtn").classList.add("hidden");

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answersDiv.appendChild(button);
    });
}

function checkAnswer(index) {
    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];

    if (index === q.correct) {
        points++;
        document.getElementById("feedback").textContent =
            "Correct! " + q.message;
    } else {
        document.getElementById("feedback").textContent =
            "A sweet try! ❤️ " + q.message;
    }

    document.getElementById("score").textContent =
        "Your score: " + points + " / " + questions.length;

    document.getElementById("nextBtn").classList.remove("hidden");
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        finishGame();
    }
}

function finishGame() {
    document.getElementById("game").innerHTML = `
        <div class="game-card">
            <div class="emoji">🏆💗</div>
            <h2>You completed our little love game!</h2>
            <h1>${points} / ${questions.length}</h1>
            <p>Every answer was a little moment of happiness.</p>
            <h3>Happy New Year, Mistu! ❤️</h3>
            <p>You are the sweetest part of my 2027!</p>
        </div>
    `;

    document.getElementById("ending").classList.remove("hidden");

    document.getElementById("ending").scrollIntoView({
        behavior: "smooth"
    });

    startFireworks();
}

// Simple animated fireworks
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function burst() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.65;

    for (let i = 0; i < 35; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;

        particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 65,
            color: ["#ff80ce", "#ffe6a7", "#ffffff", "#bb8cff"][
                Math.floor(Math.random() * 4)
            ]
        });
    }
}

let fireworksRunning = false;

function startFireworks() {
    if (fireworksRunning) return;

    fireworksRunning = true;
    burst();
    animateFireworks();
}

function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.life--;

        ctx.globalAlpha = Math.max(0, p.life / 65);
        ctx.fillStyle = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
    });

    particles = particles.filter(p => p.life > 0);

    ctx.globalAlpha = 1;

    if (fireworksRunning) {
        if (Math.random() < 0.045) burst();
        requestAnimationFrame(animateFireworks);
    }
}
