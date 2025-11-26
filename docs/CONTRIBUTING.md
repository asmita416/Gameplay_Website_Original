# Contributing to Gaming Platform

Thank you for your interest in contributing to the Gaming Platform! This document provides guidelines and instructions for contributing.

## 📋 Table of Contents

- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Development Guidelines](#development-guidelines)
- [Adding a New Game](#adding-a-new-game)
- [Code Style](#code-style)
- [Submitting Changes](#submitting-changes)

## 🚀 Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/gameplay-website.git
   cd gameplay-website
   ```
3. **Create a branch** for your changes:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 📁 Project Structure

```
src/
├── games/          # Individual game folders
├── shared/         # Shared components, utils, styles
├── pages/          # Website pages (home, login, game-info)
└── config/         # Configuration files
```

## 💻 Development Guidelines

### General Principles

- Write clean, readable code
- Follow existing patterns and conventions
- Test your changes thoroughly
- Keep commits focused and atomic
- Write meaningful commit messages

### File Naming Conventions

- **Games**: Use kebab-case for folder and file names
  - Folder: `src/games/my-new-game/`
  - Files: `my-new-game.js`, `my-new-game.css`
- **Components**: Use kebab-case
  - Folder: `src/shared/components/my-component/`
- **Utilities**: Use camelCase for JavaScript files
  - `localStorage.js`, `helpers.js`

### HTML Guidelines

```html
<!-- Use semantic HTML -->
<main>
  <section class="game-area">
    <header class="game-header">...</header>
    <div class="game-board">...</div>
    <footer class="game-controls">...</footer>
  </section>
</main>
```

### CSS Guidelines

```css
/* Use CSS variables from variables.css */
.my-component {
  background: var(--bg-card);
  color: var(--text-primary);
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
  transition: all var(--transition-normal);
}

/* Use BEM-like naming */
.game-card { }
.game-card__title { }
.game-card__title--highlighted { }
```

### JavaScript Guidelines

```javascript
// Use ES6+ features
const myFunction = (param) => {
  // Use const/let, never var
  const result = param * 2;
  return result;
};

// Document functions with JSDoc
/**
 * Calculate the score based on parameters
 * @param {number} base - Base score
 * @param {number} multiplier - Score multiplier
 * @returns {number} Final score
 */
function calculateScore(base, multiplier) {
  return base * multiplier;
}
```

## 🎮 Adding a New Game

### Step 1: Create Game Folder

```bash
mkdir src/games/my-game
```

### Step 2: Create Required Files

```
src/games/my-game/
├── index.html
├── my-game.css
├── my-game.js
└── utils/          # Optional
```

### Step 3: Game HTML Template

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Game - Gaming Platform</title>
    <link rel="stylesheet" href="my-game.css">
</head>
<body>
    <!-- Game content -->
    <main class="game-container">
        <h1>My Game</h1>
        <div id="game-board"></div>
        <div class="controls">
            <button id="restart">Restart</button>
            <a href="../../pages/game-info/mygameinfo.html">
                <button>Exit</button>
            </a>
        </div>
    </main>
    <script src="my-game.js"></script>
</body>
</html>
```

### Step 4: Create Info Page

Create `src/pages/game-info/mygameinfo.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Game - Info</title>
    <link rel="stylesheet" href="game-info.css">
</head>
<body>
    <header>
        <h2 class="title1">GAMING PLATFORM</h2>
        <nav class="about">
            <a href="../home/index.html">Home</a>
        </nav>
    </header>

    <div class="rule">
        <img src="GAME_THUMBNAIL_URL" alt="My Game">
        <div class="rules">
            <h1>My Game</h1>
            <ul>
                <li>Rule 1</li>
                <li>Rule 2</li>
                <!-- More rules -->
            </ul>
        </div>
    </div>
    
    <div class="action-buttons">
        <a href="../../games/my-game/index.html" class="btn-play">Play Now</a>
        <a href="../home/index.html" class="btn-back">Back to Games</a>
    </div>
</body>
</html>
```

### Step 5: Register in Config

Add to `src/config/games.config.js`:

```javascript
{
  id: 'my-game',
  name: 'My Game',
  description: 'A description of my game',
  thumbnail: 'URL_TO_THUMBNAIL',
  path: '../games/my-game/index.html',
  infoPath: '../pages/game-info/mygameinfo.html',
  difficulty: ['Easy', 'Medium', 'Hard'],
  category: 'puzzle', // or 'arcade', 'strategy'
  featured: false
}
```

## 🎨 Code Style

### Formatting

- Use 2 spaces for indentation
- Use single quotes for JavaScript strings
- Add semicolons at the end of statements
- Keep line length under 100 characters

### Naming

- **Variables/Functions**: camelCase
- **Classes/Constructors**: PascalCase
- **Constants**: UPPER_SNAKE_CASE
- **CSS Classes**: kebab-case
- **Files**: kebab-case

## 📤 Submitting Changes

### Commit Messages

Follow conventional commits:
- `feat: add new snake power-up`
- `fix: correct score calculation in sudoku`
- `docs: update README with new game`
- `style: format CSS files`
- `refactor: simplify game loop logic`

### Pull Request Process

1. **Update documentation** if needed
2. **Test your changes** thoroughly
3. **Create a Pull Request** with:
   - Clear title describing the change
   - Description of what was changed and why
   - Screenshots for UI changes
   - List of testing done

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Refactoring

## Testing Done
- [ ] Tested in Chrome
- [ ] Tested in Firefox
- [ ] Tested on mobile

## Screenshots
(If applicable)
```

## ❓ Questions?

If you have questions, feel free to:
- Open an issue for discussion
- Reach out to maintainers

Thank you for contributing! 🎮

