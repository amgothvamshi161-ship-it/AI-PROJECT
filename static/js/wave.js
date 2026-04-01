let canvas = document.getElementById("wave");
let ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = 200;

let level = 10;

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();

    for (let i = 0; i < canvas.width; i++) {
        let y = 100 + Math.sin(i * 0.02) * level;
        ctx.lineTo(i, y);
    }

    ctx.strokeStyle = "#3b82f6";
    ctx.stroke();

    requestAnimationFrame(draw);
}

draw();

// 🎤 UPDATE LEVEL BASED ON VOICE
function startWave() {
    document.getElementById("wave").style.display = "block";
}

function stopWave() {
    document.getElementById("wave").style.display = "none";
}