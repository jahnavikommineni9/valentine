/* Canvas Drawing */
const canvas = document.getElementById("drawing-canvas");
const ctx = canvas.getContext("2d");
let drawing = false;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    ctx.strokeStyle = "#ff4d6d";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#ff4d6d";
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function startDrawing(e) {
    drawing = true;
    draw(e);
}
function stopDrawing() {
    drawing = false;
    ctx.beginPath();
}
function draw(e) {
    if (!drawing) return;
    const x = e.clientX || e.touches[0].clientX;
    const y = e.clientY || e.touches[0].clientY;
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
}

canvas.addEventListener("mousedown", startDrawing);
canvas.addEventListener("mousemove", draw);
window.addEventListener("mouseup", stopDrawing);
canvas.addEventListener("touchstart", e => { startDrawing(e.touches[0]); e.preventDefault(); });
canvas.addEventListener("touchmove", e => { draw(e.touches[0]); e.preventDefault(); });
canvas.addEventListener("touchend", stopDrawing);

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

/* Questions Logic */
const animeQuestions = [
    { text: "Who is the leader of Toman?", options: ["Mikey", "Draken", "Takemichi"] },
    { text: "Whose Domain Expansion is 'Malevolent Shrine'?", options: ["Sukuna", "Gojo", "Megumi"] },
    { text: "What is my Cursed Technique?", options: ["Being Cute", "Infinite Love", "Sugar Rush"] },
    { text: "If we were in Demon Slayer, which Hashira would I be?", options: ["Love Hashira", "Sound Hashira", "Fluff Hashira"] }
];

const questionBank = [...animeQuestions];
for (let i = 5; i <= 100; i++) {
    questionBank.push({
        text: `Question ${i}: Is your resolve unwavering?`,
        options: ["Yes!", "Always", "Never Doubt Me"]
    });
}

let currentQ = 0;

function startQuestions() {
    document.getElementById("page-welcome").classList.add("hidden");
    document.getElementById("page-questions").classList.remove("hidden");
    updateQuestion();
}

function updateQuestion() {
    if (currentQ < questionBank.length) {
        document.getElementById("progress-bar").style.width = (currentQ) + "%";
        document.getElementById("progress-text").innerText =
            `Question ${currentQ + 1} of 100`;
        document.getElementById("q-text").innerText =
            questionBank[currentQ].text;

        const options = document.getElementById("options");
        options.innerHTML = "";
        questionBank[currentQ].options.forEach(opt => {
            const btn = document.createElement("button");
            btn.className = "btn";
            btn.innerText = opt;
            btn.onclick = () => { currentQ++; updateQuestion(); };
            options.appendChild(btn);
        });
    } else {
        document.getElementById("page-questions").classList.add("hidden");
        document.getElementById("page-final").classList.remove("hidden");
    }
}

function sayNo() {
    document.getElementById("custom-popup").classList.add("show");
}
function closePopup() {
    document.getElementById("custom-popup").classList.remove("show");
}
function sayYes() {
    document.getElementById("page-final").classList.add("hidden");
    document.getElementById("page-success").classList.remove("hidden");
}
