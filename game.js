const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// ======================
// PLAYER
// ======================

const player = {
  x: 150,
  y: 300,

  width: 40,
  height: 40,

  velocityX: 0,
  velocityY: 0,

  speed: 5,

  // IMPROVED JUMP

  jumpPower: 20,

  grounded: false,

  color: "white"
};

// ======================
// GAME SETTINGS
// ======================

const gravity = 0.8;

let worldSpeed = 4;

let score = 0;

let gameRunning = false;

let gameOver = false;

// ======================
// PLATFORMS
// ======================

let platforms = [];

function createPlatforms() {

  platforms = [];

  // SAFE START PLATFORM

  platforms.push({
    x: 0,
    y: 360,
    width: 300,
    height: 20
  });

  let currentX = 350;

  // ENDLESS RANDOM PLATFORMS

  for (let i = 0; i < 20; i++) {

    // BETTER BALANCED GAP

    let gap = Math.random() * 120 + 70;

    // RANDOM PLATFORM WIDTH

    let width = Math.random() * 140 + 80;

    // RANDOM HEIGHT

    let height = Math.random() * 180 + 180;

    currentX += gap;

    platforms.push({
      x: currentX,
      y: height,
      width: width,
      height: 20
    });

    currentX += width;
  }
}

createPlatforms();

// ======================
// KEYBOARD INPUT
// ======================

const keys = {};

document.addEventListener("keydown", (e) => {
  keys[e.code] = true;
});

document.addEventListener("keyup", (e) => {
  keys[e.code] = false;
});

// ======================
// PLAY BUTTON
// ======================

const playButton = document.createElement("button");

playButton.innerText = "Play";

playButton.style.margin = "10px";

document.body.appendChild(playButton);

// ======================
// STOP BUTTON
// ======================

const stopButton = document.createElement("button");

stopButton.innerText = "Stop";

stopButton.style.margin = "10px";

document.body.appendChild(stopButton);

// ======================
// COUNTDOWN
// ======================

let countdown = 3;

// ======================
// PLAY BUTTON EVENT
// ======================

playButton.addEventListener("click", () => {

  resetGame();

  startCountdown();
});

// ======================
// STOP BUTTON EVENT
// ======================

stopButton.addEventListener("click", () => {

  gameRunning = false;
});

// ======================
// START COUNTDOWN
// ======================

function startCountdown() {

  countdown = 3;

  const timer = setInterval(() => {

    countdown--;

    if (countdown <= 0) {

      clearInterval(timer);

      gameRunning = true;
    }

  }, 1000);
}

// ======================
// RESET GAME
// ======================

function resetGame() {

  player.x = 150;
  player.y = 300;

  player.velocityX = 0;
  player.velocityY = 0;

  score = 0;

  gameOver = false;

  createPlatforms();
}

// ======================
// MOVE PLAYER
// ======================

function movePlayer() {

  // LEFT

  if (keys["ArrowLeft"]) {

    player.velocityX = -player.speed;
  }

  // RIGHT

  else if (keys["ArrowRight"]) {

    player.velocityX = player.speed;
  }

  else {

    player.velocityX = 0;
  }

  // JUMP

  if (keys["ArrowUp"] && player.grounded) {

    player.velocityY = -player.jumpPower;

    player.grounded = false;
  }

  // GRAVITY

  player.velocityY += gravity;

  // APPLY MOVEMENT

  player.x += player.velocityX;
  player.y += player.velocityY;

  // KEEP PLAYER INSIDE SCREEN

  if (player.x < 0) {
    player.x = 0;
  }

  if (player.x > 300) {
    player.x = 300;
  }

  // RESET GROUNDED

  player.grounded = false;

  // PLATFORM COLLISION

  platforms.forEach((platform) => {

    if (
      player.x < platform.x + platform.width &&
      player.x + player.width > platform.x &&
      player.y + player.height < platform.y + 20 &&
      player.y + player.height + player.velocityY >= platform.y
    ) {

      player.y = platform.y - player.height;

      player.velocityY = 0;

      player.grounded = true;
    }
  });

  // GAME OVER

  if (player.y > canvas.height) {

    gameRunning = false;

    gameOver = true;
  }
}

// ======================
// DRAW PLAYER
// ======================

function drawPlayer() {

  ctx.fillStyle = player.color;

  ctx.fillRect(
    player.x,
    player.y,
    player.width,
    player.height
  );
}

// ======================
// DRAW PLATFORMS
// ======================

function drawPlatforms() {

  ctx.fillStyle = "lime";

  platforms.forEach((platform) => {

    // MOVE WORLD

    if (gameRunning) {

      platform.x -= worldSpeed;
    }

    // DRAW PLATFORM

    ctx.fillRect(
      platform.x,
      platform.y,
      platform.width,
      platform.height
    );

    // RESPAWN PLATFORM

    if (platform.x + platform.width < 0) {

      platform.x = canvas.width + Math.random() * 200;

      platform.y = Math.random() * 180 + 180;

      platform.width = Math.random() * 140 + 80;
    }
  });
}

// ======================
// DRAW SCORE
// ======================

function drawScore() {

  if (gameRunning) {

    score++;
  }

  ctx.fillStyle = "white";

  ctx.font = "30px Arial";

  ctx.fillText(
    "Score: " + score,
    20,
    40
  );
}

// ======================
// DRAW COUNTDOWN
// ======================

function drawCountdown() {

  if (!gameRunning && !gameOver && countdown > 0) {

    ctx.fillStyle = "yellow";

    ctx.font = "80px Arial";

    ctx.fillText(
      countdown,
      canvas.width / 2 - 20,
      canvas.height / 2
    );
  }
}

// ======================
// DRAW GAME OVER
// ======================

function drawGameOver() {

  if (gameOver) {

    ctx.fillStyle = "red";

    ctx.font = "60px Arial";

    ctx.fillText(
      "GAME OVER",
      canvas.width / 2 - 180,
      canvas.height / 2
    );
  }
}

// ======================
// MAIN GAME LOOP
// ======================

function gameLoop() {

  ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  if (gameRunning) {

    movePlayer();
  }

  drawPlatforms();

  drawPlayer();

  drawScore();

  drawCountdown();

  drawGameOver();

  requestAnimationFrame(gameLoop);
}

// ======================
// START GAME LOOP
// ======================

gameLoop();