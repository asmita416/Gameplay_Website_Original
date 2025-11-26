/**
 * Home Page JavaScript
 * Handles game grid rendering
 */

// Games configuration - only the 6 featured games
const games = [
    {
        id: 'tic-tac-toe',
        name: 'Tic Tac Toe',
        thumbnail: 'https://play-lh.googleusercontent.com/zPxLgj5nvl20ahJV7aFC6S5mD8kii5CEEDj25j1P9CYAfXL9sdDuO-8eES0r4DhJHrU',
        infoPath: '../game-info/tic_tacinfo.html'
    },
    {
        id: 'sudoku',
        name: 'Sudoku',
        thumbnail: 'https://play-lh.googleusercontent.com/fpjShpZTZietEzUxiSzv4Vlw6KFoxwNaMKBsnt3ZAQjaMA1Bsorb2szhuiThZloxQg',
        infoPath: '../game-info/sudokoinfo.html'
    },
    {
        id: 'slide-puzzle',
        name: 'Slide Puzzle',
        thumbnail: 'https://a0.anyrgb.com/pngimg/674/398/puzzle-games-for-kids-joey-and-the-magic-bean-puzzle-games-oggy-oggy-and-the-cockroaches-sekilleri-cockroach-adventure-game-episode-kids.png',
        infoPath: '../game-info/slidepuzzleinfo.html'
    },
    {
        id: 'snake-game',
        name: 'Foodie Snake',
        thumbnail: 'https://play-lh.googleusercontent.com/ERpq5BnGqjKTdPg8vHQ6HoXhGLD2WZfZuFuh7_GwMGYKzcoTWMusLoEXDA9kNnXmpnw',
        infoPath: '../game-info/snakeinfo.html'
    },
    {
        id: 'chrome-dinosaur',
        name: 'Chrome Dinosaur',
        thumbnail: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/4ff07986208593.5d9a654e92f36.png',
        infoPath: '../game-info/cromedinoinfo.html'
    },
    {
        id: 'flappy-bird',
        name: 'Flappy Bird',
        thumbnail: 'https://play-lh.googleusercontent.com/AQ2IcplGsaHvM3m7OnXgR_qVIwhZhQQs-8OdIkr5FAoOG0wGP_lk0uyUoJDWWpgL2-g',
        infoPath: '../game-info/flappybirdinfo.html'
    }
];

// DOM Elements
const gamesGrid = document.getElementById('games-grid');

/**
 * Create a game card element
 * @param {object} game - Game configuration object
 * @returns {HTMLElement} Game card element
 */
function createGameCard(game) {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.dataset.gameId = game.id;
    
    card.innerHTML = `
        <a href="${game.infoPath}" class="game-card__link">
            <div class="game-card__image-wrapper">
                <img src="${game.thumbnail}" alt="${game.name}" class="game-card__image" loading="lazy">
            </div>
            <h3 class="game-card__title">${game.name}</h3>
        </a>
    `;
    
    return card;
}

/**
 * Render games to the grid
 */
function renderGames() {
    gamesGrid.innerHTML = '';
    
    games.forEach(game => {
        const card = createGameCard(game);
        gamesGrid.appendChild(card);
    });
}

/**
 * Initialize the home page
 */
function init() {
    renderGames();
    console.log('Gaming Platform loaded successfully!');
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);
