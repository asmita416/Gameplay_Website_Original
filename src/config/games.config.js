/**
 * Games Configuration File
 * Central configuration for all games in the platform
 */

export const gamesConfig = [
  {
    id: 'tic-tac-toe',
    name: 'Tic Tac Toe',
    description: 'Classic X and O strategy game - Play against AI',
    thumbnail: 'https://play-lh.googleusercontent.com/zPxLgj5nvl20ahJV7aFC6S5mD8kii5CEEDj25j1P9CYAfXL9sdDuO-8eES0r4DhJHrU',
    path: '../games/tic-tac-toe/index.html',
    infoPath: '../pages/game-info/tic_tacinfo.html',
    difficulty: ['Easy', 'Medium', 'Hard'],
    category: 'strategy',
    featured: true
  },
  {
    id: 'sudoku',
    name: 'Sudoku',
    description: 'Classic number puzzle - Fill the grid with numbers 1-9',
    thumbnail: 'https://play-lh.googleusercontent.com/fpjShpZTZietEzUxiSzv4Vlw6KFoxwNaMKBsnt3ZAQjaMA1Bsorb2szhuiThZloxQg',
    path: '../games/sudoku/index.html',
    infoPath: '../pages/game-info/sudokoinfo.html',
    difficulty: ['Easy', 'Medium', 'Hard'],
    category: 'puzzle',
    featured: true
  },
  {
    id: 'slide-puzzle',
    name: 'Slide Puzzle',
    description: 'Arrange the tiles in correct order by sliding them',
    thumbnail: 'https://a0.anyrgb.com/pngimg/674/398/puzzle-games-for-kids-joey-and-the-magic-bean-puzzle-games-oggy-oggy-and-the-cockroaches-sekilleri-cockroach-adventure-game-episode-kids.png',
    path: '../games/slide-puzzle/index.html',
    infoPath: '../pages/game-info/slidepuzzleinfo.html',
    difficulty: ['3x3', '4x4', '5x5'],
    category: 'puzzle',
    featured: true
  },
  {
    id: 'snake-game',
    name: 'Foodie Snake',
    description: 'Control the snake and eat food to grow longer',
    thumbnail: 'https://play-lh.googleusercontent.com/ERpq5BnGqjKTdPg8vHQ6HoXhGLD2WZfZuFuh7_GwMGYKzcoTWMusLoEXDA9kNnXmpnw',
    path: '../games/snake-game/index.html',
    infoPath: '../pages/game-info/snakeinfo.html',
    difficulty: ['Slow', 'Normal', 'Fast'],
    category: 'arcade',
    featured: true
  },
  {
    id: 'chrome-dinosaur',
    name: 'Chrome Dinosaur',
    description: 'Jump over obstacles in this endless runner game',
    thumbnail: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/4ff07986208593.5d9a654e92f36.png',
    path: '../games/chrome-dinosaur/index.html',
    infoPath: '../pages/game-info/cromedinoinfo.html',
    difficulty: ['Normal'],
    category: 'arcade',
    featured: true
  },
  {
    id: 'flappy-bird',
    name: 'Flappy Bird',
    description: 'Navigate through pipes by tapping to fly',
    thumbnail: 'https://play-lh.googleusercontent.com/AQ2IcplGsaHvM3m7OnXgR_qVIwhZhQQs-8OdIkr5FAoOG0wGP_lk0uyUoJDWWpgL2-g',
    path: '../games/flappy-bird/index.html',
    infoPath: '../pages/game-info/flappybirdinfo.html',
    difficulty: ['Normal'],
    category: 'arcade',
    featured: true
  }
];

/**
 * Get all games
 * @returns {Array} All games configuration
 */
export function getAllGames() {
  return gamesConfig;
}

/**
 * Get featured games
 * @returns {Array} Featured games only
 */
export function getFeaturedGames() {
  return gamesConfig.filter(game => game.featured);
}

/**
 * Get games by category
 * @param {string} category - Category to filter by
 * @returns {Array} Games in the specified category
 */
export function getGamesByCategory(category) {
  return gamesConfig.filter(game => game.category === category);
}

/**
 * Get a single game by ID
 * @param {string} id - Game ID
 * @returns {Object|undefined} Game configuration or undefined
 */
export function getGameById(id) {
  return gamesConfig.find(game => game.id === id);
}

/**
 * Get all unique categories
 * @returns {Array} List of unique categories
 */
export function getCategories() {
  return [...new Set(gamesConfig.map(game => game.category))];
}
