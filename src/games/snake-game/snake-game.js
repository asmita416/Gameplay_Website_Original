// Game Constants & Variables
let inputDir = {x: 0, y: 0};
const foodSound = new Audio('f00d.mp3');
const gameOverSound = new Audio('gameOver.mp3');
const moveSound = new Audio('sgift.mp3');
const musicSound = new Audio('sunrise-403527.mp3');
let speed = 5; // Renamed to lowercase 'speed' for convention
let score = 0;
let lastPaintTime = 0;
let snakeArr = [
    {x: 13, y: 15}
];
let food = {x: 6, y: 7};

// Game Functions
function main(ctime) {
    window.requestAnimationFrame(main);
    if((ctime - lastPaintTime)/1000 < 1/speed){
        return;
    }
    lastPaintTime = ctime;
    gameEngine();
}

function isCollide(snake) {
    // 1. If you bump into yourself
    for (let i = 1; i < snake.length; i++) {
        // Check if any segment's x/y matches the head's x/y
        if(snake[i].x === snake[0].x && snake[i].y === snake[0].y){
            return true;
        }
    }
    // 2. If you bump into the wall (assuming an 18x18 grid)
    if(snake[0].x >= 18 || snake[0].x <= 0 || snake[0].y >= 18 || snake[0].y <= 0){
        return true;
    }
    
    return false; // Return false only if no collision occurs
}

function gameEngine(){
    // Part 1: Updating the snake array & food
    if(isCollide(snakeArr)){
        gameOverSound.play();
        musicSound.pause();
        inputDir = {x: 0, y: 0};
        alert("Game Over. Press any key to play again!");
        snakeArr = [{x: 13, y: 15}];
        // musicSound.play(); // Optional: uncomment to restart music
        score = 0;
        scoreBox.innerHTML = "Score: " + score; // Reset score display
    }

    // If you have eaten the food, increment the score and regenerate the food
    if(snakeArr[0].y === food.y && snakeArr[0].x === food.x){
        foodSound.play();
        score += 1;
        scoreBox.innerHTML = "Score: " + score;
        snakeArr.unshift({x: snakeArr[0].x + inputDir.x, y: snakeArr[0].y + inputDir.y});
        let a = 2;
        let b = 16;
        food = {x: Math.round(a + (b-a)* Math.random()), y: Math.round(a + (b-a)* Math.random())}
    }

    // ...existing code...

const HIGH_KEY = 'snakeHighScore';

function getHighScore() {
  return parseInt(localStorage.getItem(HIGH_KEY), 10) || 0;
}

function setHighScore(value) {
  localStorage.setItem(HIGH_KEY, value);
}

function updateScoreUI(score) {
  const scoreBox = document.getElementById('scoreBox');
  const highBox = document.getElementById('highScoreBox');
  if (scoreBox) scoreBox.textContent = 'score: ' + score;
  if (!highBox) return;
  const high = getHighScore();
  if (score > high) {
    setHighScore(score);
    highBox.textContent = 'high score: ' + score;
  } else {
    highBox.textContent = 'high score: ' + high;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const highBox = document.getElementById('highScoreBox');
  if (highBox) highBox.textContent = 'high score: ' + getHighScore();
});

// Wherever your code increments the player's score, replace the direct score DOM update
// with a call to updateScoreUI(currentScore).
// Example:
// score++;
// updateScoreUI(score);

// ...existing code...


    // Moving the snake
    for (let i = snakeArr.length - 2; i>=0; i--) {
        snakeArr[i+1] = {...snakeArr[i]};
    }

    snakeArr[0].x += inputDir.x;
    snakeArr[0].y += inputDir.y;

    // Part 2: Display the snake and food
    // Clear the board first
    board.innerHTML = "";

    // Display the snake
    snakeArr.forEach((e, index)=>{
        let snakeElement = document.createElement('div');
        snakeElement.style.gridRowStart = e.y;
        snakeElement.style.gridColumnStart = e.x;

        if(index === 0){
            snakeElement.classList.add('head');
        } else {
            snakeElement.classList.add('snake');
        }
        board.appendChild(snakeElement);
    });

    // Display the food (Moved outside the snake loop)
    let foodElement = document.createElement('div');
    foodElement.style.gridRowStart = food.y;
    foodElement.style.gridColumnStart = food.x;
    foodElement.classList.add('food');
    board.appendChild(foodElement);
}

// Main logic starts here
window.requestAnimationFrame(main);
window.addEventListener('keydown', e =>{
    // To prevent the game from starting on any key, we can check if it's already moving
    if(inputDir.x === 0 && inputDir.y === 0){
        inputDir = {x: 0, y: -1}; // Start moving up
        musicSound.play();
    }
    
    moveSound.play();
    switch (e.key) {
        case "w":
        case "ArrowUp": // Added Arrow Key support
            if(inputDir.y !== 1){ // Prevent reversing down
                inputDir.x = 0;
                inputDir.y = -1;
            }
            break;

        case "s": // Changed from 'x' for standard WASD
        case "ArrowDown":
             if(inputDir.y !== -1){ // Prevent reversing up
                inputDir.x = 0;
                inputDir.y = 1;
            }
            break;

        case "a":
        case "ArrowLeft":
             if(inputDir.x !== 1){ // Prevent reversing right
                inputDir.x = -1;
                inputDir.y = 0;
            }
            break;

        case "d":
        case "ArrowRight":
             if(inputDir.x !== -1){ // Prevent reversing left
                inputDir.x = 1;
                inputDir.y = 0;
            }
            break;
            
        default:
            break;
    }
});