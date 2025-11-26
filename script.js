const board = document.querySelector('.board')
const startButton = document.querySelector('.btn-start')
const modal = document.querySelector('.modal')
const startGameModal = document.querySelector('.start-game')
const gameOverModal = document.querySelector('.game-over')
const restartButton = document.querySelector('.btn-restart')

const highScoreElement = document.querySelector('.high-score')
const scoreElement = document.querySelector('.score')
const timeElement = document.querySelector('.time')

let highScore = localStorage.getItem('highScore') || 0;

highScore.innerText = highScore

let score = 0;
let time = `00-00`;


const blockHeight = 50;
const blockWidth = 50;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null
let timerIntervalId = null

let food = {
    x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)
}

const blocks = []

let direction = 'down'

let snake = [
    {
        x: 5, y: 6
    }
]


for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div')
        block.classList.add('block')
        board.appendChild(block)

        blocks[`${row}-${col}`] = block
    }
}

function render() {

    let head = null;

    blocks[`${food.x}-${food.y}`].classList.add('food')

    if (direction === 'left') {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    } else if (direction === 'right') {
        head = { x: snake[0].x, y: snake[0].y + 1 }
    } else if (direction === 'down') {
        head = { x: snake[0].x + 1, y: snake[0].y }
    } else if (direction === 'up') {
        head = { x: snake[0].x - 1, y: snake[0].y }
    }

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        clearInterval(intervalId)
        modal.style.display = 'flex'
        startGameModal.style.display = 'none'
        gameOverModal.style.display = 'flex'
        return;
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill')
    })

    //Food Consume logic
    if (head.x == food.x && head.y == food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove('food')
        food = {
            x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)
        }
        blocks[`${food.x}-${food.y}`].classList.add('food')
        snake.unshift(head)
        score += 10;
        scoreElement.innerText = score;
        highScoreElement.innerText = highScore;
        timeElement.innerText = time

        if (score > highScore) {
            highScore = score
            localStorage.setItem('highScore', highScore)
        }

    }

    snake.unshift(head)
    snake.pop()

    snake.forEach(segment => {
        console.log(blocks[`${segment.x}-${segment.y}`].classList.add('fill'))
    });
}

// intervalId = setInterval(() => {
//     render()
// }, 300)

startButton.addEventListener('click', () => {
    modal.style.display = 'none'
    intervalId = setInterval(() => {
        render()
    }, 200)
    timerIntervalId = setInterval(() => {
        let [min, sec] = time.split('-').map(Number)

        if (sec == 59) {
            min += 1
            sec = 0
        } else {
            sec += 1
        }
        time = `${min}-${sec}`
        timeElement.innerText = time
    }, 1000)

})

restartButton.addEventListener('click', restartGame);

function restartGame() {
    blocks[`${food.x}-${food.y}`].classList.remove('food');

    snake.forEach(segment => {
        console.log(blocks[`${segment.x}-${segment.y}`].classList.remove('fill'))
    });
    score = 0;
    scoreElement.innerText = 0
    time = `00-00`


    modal.style.display = 'none'
    snake = [{ x: 5, y: 6 }]
    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
    intervalId = setInterval(() => { render() }, 200)

}

addEventListener("keydown", function (e) {
    if (e.key == 'ArrowUp') {
        direction = 'up'
    } else if (e.key == 'ArrowDown') {
        direction = 'down'
    } else if (e.key == 'ArrowRight') {
        direction = 'right'
    } else if (e.key == 'ArrowLeft') {
        direction = 'left'
    }
    console.log(e.key)
});
