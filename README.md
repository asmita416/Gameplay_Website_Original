# 🎮 Gaming Platform

A multi-game platform featuring classic games like Sudoku, Slide Puzzle, Tic Tac Toe, Snake, and more!

## 📁 Project Structure

```
gameplay-website/
├── public/                     # Static assets & main entry point
│   ├── index.html              # Landing page
│   └── assets/
│       ├── images/
│       │   ├── logos/
│       │   ├── backgrounds/
│       │   └── game-thumbnails/
│       ├── sounds/
│       └── fonts/
├── src/                        # Source code
│   ├── games/                  # Individual games
│   │   ├── tic-tac-toe/
│   │   ├── sudoku/
│   │   ├── slide-puzzle/
│   │   ├── snake-game/
│   │   ├── chrome-dinosaur/
│   │   ├── flappy-bird/
│   │   ├── memory-card/
│   │   └── catch-the-ball/
│   ├── shared/                 # Shared resources
│   │   ├── components/
│   │   ├── utils/
│   │   │   ├── localStorage.js # Game data persistence
│   │   │   ├── scoring.js      # Score calculations
│   │   │   └── helpers.js      # Common utilities
│   │   └── styles/
│   │       ├── global.css      # Global styles
│   │       ├── variables.css   # CSS variables/theme
│   │       └── reset.css       # CSS reset
│   ├── pages/                  # Website pages
│   │   ├── home/               # Game selection home
│   │   ├── login/              # Authentication
│   │   └── game-info/          # Game rules/info pages
│   └── config/
│       └── games.config.js     # Games configuration
├── docs/                       # Documentation
├── tests/                      # Test files
└── README.md
```

## 🎯 Available Games

| Game | Description | Difficulty |
|------|-------------|------------|
| **Tic Tac Toe** | Classic X and O strategy game vs AI | Easy, Medium, Hard |
| **Sudoku** | Number puzzle - fill the 9x9 grid | Easy, Medium, Hard |
| **Slide Puzzle** | Arrange tiles in correct order | 3x3, 4x4, 5x5 |
| **Snake Game** | Eat food and grow longer | Slow, Normal, Fast |
| **Chrome Dinosaur** | Jump over obstacles | Normal |
| **Flappy Bird** | Navigate through pipes | Normal |
| **Memory Card** | Match pairs of cards | 4x4, 6x6 |
| **Catch the Ball** | Catch falling balls | Easy, Medium, Hard |

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for development)

### Running Locally

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gameplay-website
   ```

2. **Open directly in browser**
   - Open `public/index.html` in your browser
   - Or open `src/pages/login/index.html` to start at login

3. **Using a local server** (recommended)
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (npx)
   npx serve .
   
   # Using VS Code Live Server extension
   # Right-click on public/index.html → "Open with Live Server"
   ```

4. **Navigate to**
   - Landing page: `http://localhost:8000/public/`
   - Login page: `http://localhost:8000/src/pages/login/`
   - Home page: `http://localhost:8000/src/pages/home/`

## 🔧 Configuration

### Games Configuration
Edit `src/config/games.config.js` to add or modify games:

```javascript
export const gamesConfig = [
  {
    id: 'game-id',
    name: 'Game Name',
    description: 'Game description',
    thumbnail: 'path/to/thumbnail.png',
    path: '../games/game-folder/index.html',
    infoPath: '../pages/game-info/gameinfo.html',
    difficulty: ['Easy', 'Medium', 'Hard'],
    category: 'puzzle',
    featured: true
  }
];
```

### Styling
- Global styles: `src/shared/styles/global.css`
- CSS variables: `src/shared/styles/variables.css`
- Game-specific styles: Each game has its own CSS file

## 🎨 Features

- ✅ **Multiple Games** - Various classic games to choose from
- ✅ **User Authentication** - Firebase-powered login/registration
- ✅ **Score Tracking** - Local storage for high scores
- ✅ **Responsive Design** - Works on desktop and mobile
- ✅ **Dark Theme** - Modern dark gaming aesthetic
- ✅ **Category Filtering** - Browse games by type

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Authentication**: Firebase Auth
- **Styling**: Custom CSS with CSS Variables
- **Storage**: LocalStorage for game data

## 📝 Adding a New Game

1. Create a new folder: `src/games/your-game/`
2. Add files:
   - `index.html` - Game HTML
   - `your-game.css` - Game styles
   - `your-game.js` - Game logic
   - `utils/` - Game-specific utilities (optional)
3. Create info page: `src/pages/game-info/yourgameinfo.html`
4. Add to config: Update `src/config/games.config.js`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-game`)
3. Commit changes (`git commit -m 'Add new game'`)
4. Push to branch (`git push origin feature/new-game`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Authors

- Gaming Platform Team

---

Made with ❤️ for gamers

