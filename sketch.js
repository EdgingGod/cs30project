// Arrays and object notation
// zombie slayer
// Ali Mohamed
// oct/7
//used this example to help with zombies following a player, gun following mouse,
//https://editor.p5js.org/p5/sketches/Interaction%3A_Follow3?
//https://www.youtube.com/watch?v=iVM7PxTx8Lc&t=228s 
// Extra for Experts:
// - describe what you did to take this project "above and beyond"
// learned to use the tan function  and angles to make the gun trgctory and the gun. 


//Veriables
let playerX, playerY, bulletSound, zombieDeath, gameOverSound;
let zombie = [];
let bullets = [];
let bulletSpeed = 8;
let playerSpeed = 5;
let lives = 0;
let score = 0;
let playerdamge = false; 
const DAMGECOOLDOWN = 500;
let lastDamgeTime = 0;
let maxZombies = 5; 
let zombieSpawnDelay = 850;
let lastspawnTime = 0;
let gameState = "menu";


async function setup() {
  createCanvas(windowWidth, windowHeight);
  bulletSound = await loadSound('SHOOT011.mp3');
  zombieDeath = await loadSound('Death.wav');
  gameOverSound = await loadSound('game-over-1.wav');
  playerX = width/2;
  playerY = height/2;
  lastDamgeTime = millis();
  lastspawnTime = millis();
}

function draw() {
  background(0);
  cursor(CROSS);
  if (gameState === "menu") {
    mainMenu();
  }

  if (gameState === "playing") {
    showPlayer();
    showingGun();
    movingPlayer();
    spawningZombies();
    gettingDamge();
    movingZombies();
    displayingLives();
    shoting();
    checkingZombietDamage();
    showingScore();
    gameOver();
  }
}


function mainMenu() {
  rectMode(CENTER);

  fill("green");
  textSize(70);
  textAlign(CENTER, CENTER);
  text("ZOMBIE SLAYER", width / 2, height / 2 - 100);

  fill("red");
  rect(width / 2, height / 2, 220, 70);

  fill("white");
  textSize(30);
  text("START GAME", width / 2, height / 2);

  textSize(20);
  text("WASD or ARROW KEYS to move", width / 2, height / 2 + 100);
  text("CLICK to shoot zombies", width / 2, height / 2 + 135);

  rectMode(CORNER);
}


//Functions

function showPlayer(){
  rectMode(CENTER);
  fill("red");
  rect(playerX, playerY, 40, 95);
}

function movingPlayer(){
  if (keyIsDown("w") || keyIsDown(UP_ARROW)) {
    playerY -= playerSpeed;
  }
  if (keyIsDown("s") || keyIsDown(DOWN_ARROW)) {
    playerY += playerSpeed;
  }
  if (keyIsDown("d") || keyIsDown(RIGHT_ARROW)) {
    playerX += playerSpeed;
  }
  if (keyIsDown("a") || keyIsDown(LEFT_ARROW)) {
    playerX -= playerSpeed;
  }
}

function spawningZombies(){
  if (zombie.length < maxZombies && millis() - lastspawnTime >= zombieSpawnDelay) {
    //used array
    zombie.push({
      x: random(width),
      y: random(height),
      w: random(40, 68),
      h: random(40, 60)
    });

    lastspawnTime = millis();
  }
  for (let i = 0; i < zombie.length; i++) {
    fill("green");
    rectMode(CENTER);
    rect(zombie[i].x, zombie[i].y, zombie[i].w, zombie[i].h);
  }
}

function checkingDamge(){
  // console.log(collideRectRect(zombieX, zombieY, 50, 60, playerX, playerY, 40, 95));/
  for (let i = 0; i < zombie.length; i++) {
    playerdamge = collideRectRect(zombie[i].x, zombie[i].y, zombie[i].w, zombie[i].h, playerX, playerY, 40, 95);
    if (playerdamge) {
      lives -= 1;
      console.log(lives);
      return;
    }
  }
}

function gettingDamge(){
  if (millis() - lastDamgeTime >= DAMGECOOLDOWN){
    lastDamgeTime = millis();
    checkingDamge();
  }
  
}

function movingZombies() {
  for (let i = 0; i < zombie.length; i++) {
    let angle = atan2(playerY - zombie[i].y, playerX - zombie[i].x);

    zombie[i].x += cos(angle) * 2;
    zombie[i].y += sin(angle) * 2;
  }

}

function displayingLives(){
  fill("white");
  textSize(25);
  textAlign(LEFT, TOP);
  text("Lives: " + lives, 20, 20);
}


function showingGun(){
  let angle = atan2(mouseY - playerY, mouseX - playerX);
  stroke("blue"); 
  strokeWeight(10);
  line(playerX, playerY, playerX + cos(angle) * 50, playerY + sin(angle) * 50);
  noStroke();
}

function shoting() {
  for (let i = 0; i < bullets.length; i++) {
    fill("yellow");
    noStroke();

    circle(bullets[i].x, bullets[i].y, 8);

    bullets[i].x += cos(bullets[i].angle) * bulletSpeed;
    bullets[i].y += sin(bullets[i].angle) * bulletSpeed;
  }
}


function mousePressed() {

  if (gameState === "menu") {
    if (mouseX > width / 2 - 110 &&
        mouseX < width / 2 + 110 &&
        mouseY > height / 2 - 35 &&
        mouseY < height / 2 + 35) {

      resetGame();
      gameState = "playing";
    }
  }

  else if (gameState === "playing" && lives <= 0) {

    // Main menu button
    if (mouseX > width / 2 - 110 &&
        mouseX < width / 2 + 110 &&
        mouseY > height / 2 - 30 &&
        mouseY < height / 2 + 30) {

      gameState = "menu";
    }

    // Restart button
    else if (mouseX > width / 2 - 110 &&
             mouseX < width / 2 + 110 &&
             mouseY > height / 2 + 60 &&
             mouseY < height / 2 + 120) {

      restartGame();
    }
  }

  else if (gameState === "playing") {
    let angle = atan2(mouseY - playerY, mouseX - playerX);
    bulletSound.play();
    bullets.push({
      x: playerX + cos(angle) * 50,
      y: playerY + sin(angle) * 50,
      angle: angle
    });
  }
}

function checkingZombietDamage() {
  for (let i = bullets.length - 1; i >= 0; i--) {
    for (let j = zombie.length - 1; j >= 0; j--) {

      if (collideRectCircle(
        zombie[j].x - zombie[j].w / 2,
        zombie[j].y - zombie[j].h / 2,
        zombie[j].w,
        zombie[j].h,
        bullets[i].x,
        bullets[i].y,
        8
      )) {
        score += 1;
        zombie.splice(j, 1);
        bullets.splice(i, 1);
        zombieDeath.play();
        break;
      }
    }
  }
}

function showingScore() {
  fill("white");
  textSize(25);
  textAlign(LEFT, TOP);
  text("Score: " + score, 20, 60);
}


function gameOver(){
  if (lives <= 0) {
    background("black");
    gameOverSound.play();

    rectMode(CENTER);
    textAlign(CENTER, CENTER);

    fill("red");
    textSize(70);
    text("GAME OVER", width / 2, height / 2 - 120);

    // Main menu button
    fill("blue");
    rect(width / 2, height / 2, 220, 60);

    fill("white");
    textSize(25);
    text("MAIN MENU", width / 2, height / 2);

    // Restart button
    fill("green");
    rect(width / 2, height / 2 + 90, 220, 60);

    fill("white");
    text("RESTART", width / 2, height / 2 + 90);

    rectMode(CORNER);
  }
}

function resetGame() {
  lives = 5;
  score = 0;

  zombie = [];
  bullets = [];

  playerX = width / 2;
  playerY = height / 2;

  lastspawnTime = millis();
  lastDamgeTime = millis();
}

function restartGame() {
  resetGame();
  gameState = "playing";
}
