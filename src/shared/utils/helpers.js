/**
 * Helper Utility Module
 * Common helper functions used across games
 */

// ========== Array Utilities ==========

/**
 * Shuffle an array using Fisher-Yates algorithm
 * @param {Array} array - Array to shuffle
 * @returns {Array} Shuffled array (new array, original unchanged)
 */
export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Get a random element from an array
 * @param {Array} array - Source array
 * @returns {any} Random element
 */
export function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Get multiple random elements from an array
 * @param {Array} array - Source array
 * @param {number} count - Number of elements to get
 * @returns {Array} Array of random elements
 */
export function getRandomElements(array, count) {
  const shuffled = shuffleArray(array);
  return shuffled.slice(0, Math.min(count, array.length));
}

/**
 * Create an array of numbers from start to end
 * @param {number} start - Start number
 * @param {number} end - End number (inclusive)
 * @returns {Array} Array of numbers
 */
export function range(start, end) {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

/**
 * Chunk an array into smaller arrays
 * @param {Array} array - Array to chunk
 * @param {number} size - Chunk size
 * @returns {Array} Array of chunks
 */
export function chunkArray(array, size) {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

// ========== Number Utilities ==========

/**
 * Generate a random integer between min and max (inclusive)
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Random integer
 */
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Clamp a number between min and max
 * @param {number} value - Value to clamp
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Clamped value
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Linear interpolation between two values
 * @param {number} start - Start value
 * @param {number} end - End value
 * @param {number} t - Interpolation factor (0-1)
 * @returns {number} Interpolated value
 */
export function lerp(start, end, t) {
  return start + (end - start) * t;
}

/**
 * Round to specified decimal places
 * @param {number} value - Value to round
 * @param {number} decimals - Number of decimal places
 * @returns {number} Rounded value
 */
export function roundTo(value, decimals = 2) {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

// ========== String Utilities ==========

/**
 * Capitalize first letter of a string
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
export function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Convert string to title case
 * @param {string} str - String to convert
 * @returns {string} Title case string
 */
export function toTitleCase(str) {
  return str.replace(/\b\w/g, char => char.toUpperCase());
}

/**
 * Generate a random ID
 * @param {number} length - Length of the ID
 * @returns {string} Random ID
 */
export function generateId(length = 8) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Truncate string with ellipsis
 * @param {string} str - String to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated string
 */
export function truncate(str, maxLength) {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + '...';
}

// ========== DOM Utilities ==========

/**
 * Get element by ID (shorthand)
 * @param {string} id - Element ID
 * @returns {HTMLElement|null} DOM element
 */
export function $(id) {
  return document.getElementById(id);
}

/**
 * Query selector shorthand
 * @param {string} selector - CSS selector
 * @param {HTMLElement} parent - Parent element (default: document)
 * @returns {HTMLElement|null} DOM element
 */
export function $$(selector, parent = document) {
  return parent.querySelector(selector);
}

/**
 * Query selector all shorthand
 * @param {string} selector - CSS selector
 * @param {HTMLElement} parent - Parent element (default: document)
 * @returns {NodeList} DOM elements
 */
export function $$$(selector, parent = document) {
  return parent.querySelectorAll(selector);
}

/**
 * Create element with attributes
 * @param {string} tag - HTML tag
 * @param {object} attributes - Element attributes
 * @param {string|HTMLElement} content - Inner content
 * @returns {HTMLElement} Created element
 */
export function createElement(tag, attributes = {}, content = '') {
  const element = document.createElement(tag);
  
  Object.entries(attributes).forEach(([key, value]) => {
    if (key === 'class' || key === 'className') {
      element.className = value;
    } else if (key === 'style' && typeof value === 'object') {
      Object.assign(element.style, value);
    } else if (key.startsWith('on') && typeof value === 'function') {
      element.addEventListener(key.slice(2).toLowerCase(), value);
    } else {
      element.setAttribute(key, value);
    }
  });
  
  if (typeof content === 'string') {
    element.innerHTML = content;
  } else if (content instanceof HTMLElement) {
    element.appendChild(content);
  }
  
  return element;
}

/**
 * Add multiple event listeners
 * @param {HTMLElement} element - Target element
 * @param {object} events - Event-handler pairs
 */
export function addEventListeners(element, events) {
  Object.entries(events).forEach(([event, handler]) => {
    element.addEventListener(event, handler);
  });
}

/**
 * Remove all children from an element
 * @param {HTMLElement} element - Parent element
 */
export function clearElement(element) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
}

// ========== Timing Utilities ==========

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in ms
 * @returns {Function} Debounced function
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in ms
 * @returns {Function} Throttled function
 */
export function throttle(func, limit) {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Wait/sleep function
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise} Promise that resolves after wait
 */
export function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Create a simple timer
 * @returns {object} Timer object with start, stop, reset, elapsed methods
 */
export function createTimer() {
  let startTime = null;
  let pausedTime = 0;
  let isRunning = false;
  
  return {
    start() {
      if (!isRunning) {
        startTime = Date.now() - pausedTime;
        isRunning = true;
      }
    },
    stop() {
      if (isRunning) {
        pausedTime = Date.now() - startTime;
        isRunning = false;
      }
    },
    reset() {
      startTime = null;
      pausedTime = 0;
      isRunning = false;
    },
    elapsed() {
      if (isRunning) {
        return Math.floor((Date.now() - startTime) / 1000);
      }
      return Math.floor(pausedTime / 1000);
    },
    isRunning() {
      return isRunning;
    }
  };
}

// ========== Grid/Board Utilities ==========

/**
 * Create a 2D grid/board
 * @param {number} rows - Number of rows
 * @param {number} cols - Number of columns
 * @param {any} defaultValue - Default cell value
 * @returns {Array} 2D array
 */
export function createGrid(rows, cols, defaultValue = null) {
  return Array.from({ length: rows }, () => 
    Array.from({ length: cols }, () => 
      typeof defaultValue === 'function' ? defaultValue() : defaultValue
    )
  );
}

/**
 * Clone a 2D grid
 * @param {Array} grid - Grid to clone
 * @returns {Array} Cloned grid
 */
export function cloneGrid(grid) {
  return grid.map(row => [...row]);
}

/**
 * Get valid neighbors in a grid (4-directional)
 * @param {number} row - Current row
 * @param {number} col - Current column
 * @param {number} rows - Total rows
 * @param {number} cols - Total columns
 * @returns {Array} Array of [row, col] neighbors
 */
export function getNeighbors(row, col, rows, cols) {
  const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  return directions
    .map(([dr, dc]) => [row + dr, col + dc])
    .filter(([r, c]) => r >= 0 && r < rows && c >= 0 && c < cols);
}

/**
 * Get all 8 neighbors (including diagonals)
 * @param {number} row - Current row
 * @param {number} col - Current column
 * @param {number} rows - Total rows
 * @param {number} cols - Total columns
 * @returns {Array} Array of [row, col] neighbors
 */
export function getAllNeighbors(row, col, rows, cols) {
  const directions = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],          [0, 1],
    [1, -1], [1, 0], [1, 1]
  ];
  return directions
    .map(([dr, dc]) => [row + dr, col + dc])
    .filter(([r, c]) => r >= 0 && r < rows && c >= 0 && c < cols);
}

// ========== Validation Utilities ==========

/**
 * Check if a value is empty (null, undefined, empty string, empty array)
 * @param {any} value - Value to check
 * @returns {boolean} True if empty
 */
export function isEmpty(value) {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
}

/**
 * Deep clone an object
 * @param {object} obj - Object to clone
 * @returns {object} Cloned object
 */
export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// ========== Sound Utilities ==========

/**
 * Play a sound effect
 * @param {string} src - Sound file path
 * @param {number} volume - Volume (0-1)
 */
export function playSound(src, volume = 1) {
  const audio = new Audio(src);
  audio.volume = volume;
  audio.play().catch(() => {}); // Ignore autoplay errors
}

/**
 * Create a sound manager
 * @returns {object} Sound manager with play, mute, unmute methods
 */
export function createSoundManager() {
  let muted = false;
  const sounds = new Map();
  
  return {
    load(name, src) {
      sounds.set(name, new Audio(src));
    },
    play(name, volume = 1) {
      if (muted) return;
      const sound = sounds.get(name);
      if (sound) {
        sound.currentTime = 0;
        sound.volume = volume;
        sound.play().catch(() => {});
      }
    },
    mute() {
      muted = true;
    },
    unmute() {
      muted = false;
    },
    isMuted() {
      return muted;
    }
  };
}

