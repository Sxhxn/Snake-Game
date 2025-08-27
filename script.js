document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const scoreElement = document.getElementById('score');

    const gridSize = 20;
    let snake = [{ x: 10, y: 10 }];
    let food = {};
    let direction = 'right';
    let score = 0;
    let gameInterval;
    let isGameOver = false;

    function generateFood() {
        food = {
            x: Math.floor(Math.random() * (canvas.width / gridSize)),
            y: Math.floor(Math.random() * (canvas.height / gridSize))
        };
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw snake
        ctx.fillStyle = 'green';
        snake.forEach(segment => {
            ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
        });

        // Draw food
        ctx.fillStyle = 'red';
        ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
    }

    function update() {
        if (isGameOver) {
            return;
        }

        const head = { x: snake[0].x, y: snake[0].y };

        switch (direction) {
            case 'up':
                head.y--;
                break;
            case 'down':
                head.y++;
                break;
            case 'left':
                head.x--;
                break;
            case 'right':
                head.x++;
                break;
        }

        // Check for wall collision
        if (head.x < 0 || head.x >= canvas.width / gridSize || head.y < 0 || head.y >= canvas.height / gridSize) {
            gameOver();
            return;
        }

        // Check for self collision
        for (let i = 1; i < snake.length; i++) {
            if (head.x === snake[i].x && head.y === snake[i].y) {
                gameOver();
                return;
            }
        }

        snake.unshift(head);

        // Check for food collision
        if (head.x === food.x && head.y === food.y) {
            score++;
            scoreElement.textContent = score;
            generateFood();
        } else {
            snake.pop();
        }

        draw();
    }

    function gameOver() {
        isGameOver = true;
        clearInterval(gameInterval);
        alert('Game Over! Your score: ' + score);
    }

    document.addEventListener('keydown', e => {
        const key = e.key;
        if (key === 'ArrowUp' && direction !== 'down') {
            direction = 'up';
        } else if (key === 'ArrowDown' && direction !== 'up') {
            direction = 'down';
        } else if (key === 'ArrowLeft' && direction !== 'right') {
            direction = 'left';
        } else if (key === 'ArrowRight' && direction !== 'left') {
            direction = 'right';
        }
    });

    generateFood();
    gameInterval = setInterval(update, 100);
});

document.getElementById('resetButton').addEventListener('click', () => {
    document.location.reload();
});