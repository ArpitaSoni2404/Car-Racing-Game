const player = document.getElementById("player");
const gameArea = document.getElementById("gameArea");
const scoreText = document.getElementById("score");
const startBtn = document.getElementById("startBtn");
const message = document.getElementById("message");

const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");

let carPosition = 120;
let score = 0;
let gameRunning = false;
let obstacles = [];
let gameLoop;
let obstacleTimer;

function moveLeft() {
    if (gameRunning && carPosition > 10) {
        carPosition -= 20;
        player.style.left = carPosition + "px";
    }
}

function moveRight() {
    if (gameRunning && carPosition < 230) {
        carPosition += 20;
        player.style.left = carPosition + "px";
    }
}

document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowLeft") {
        moveLeft();
    }

    if (event.key === "ArrowRight") {
        moveRight();
    }
});

leftBtn.addEventListener("click", moveLeft);
rightBtn.addEventListener("click", moveRight);

function createObstacle() {
    if (!gameRunning) return;

    const obstacle = document.createElement("div");

    obstacle.style.width = "45px";
    obstacle.style.height = "75px";
    obstacle.style.background = "#00aaff";
    obstacle.style.border = "3px solid white";
    obstacle.style.borderRadius = "10px";
    obstacle.style.position = "absolute";
    obstacle.style.top = "-80px";

    const position = Math.floor(Math.random() * 230);
    obstacle.style.left = position + "px";

    gameArea.appendChild(obstacle);
    obstacles.push(obstacle);
}

function updateGame() {
    obstacles.forEach(function(obstacle, index) {

        let top = obstacle.offsetTop;
        obstacle.style.top = (top + 5) + "px";

        let obstacleLeft = obstacle.offsetLeft;

        if (
            top + 75 > player.offsetTop &&
            top < player.offsetTop + 75 &&
            obstacleLeft < carPosition + 45 &&
            obstacleLeft + 45 > carPosition
        ) {
            endGame();
        }

        if (top > 450) {
            obstacle.remove();
            obstacles.splice(index, 1);

            score++;
            scoreText.innerText = score;
        }
    });
}

function startGame() {
    if (gameRunning) return;

    obstacles.forEach(function(obstacle) {
        obstacle.remove();
    });

    obstacles = [];
    score = 0;
    carPosition = 120;

    scoreText.innerText = score;
    player.style.left = carPosition + "px";

    message.innerText = "Game Started! Avoid the cars!";
    startBtn.innerText = "Restart Game";

    gameRunning = true;

    obstacleTimer = setInterval(createObstacle, 1500);
    gameLoop = setInterval(updateGame, 30);
}

function endGame() {
    gameRunning = false;

    clearInterval(gameLoop);
    clearInterval(obstacleTimer);

    message.innerText = "Game Over! Final Score: " + score;
    startBtn.innerText = "Play Again";
}

startBtn.addEventListener("click", startGame);