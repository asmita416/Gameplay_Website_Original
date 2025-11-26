/**
 * LocalStorage Utility Module
 * Centralized functions for managing game data persistence
 */

const STORAGE_PREFIX = 'gaming_platform_';

/**
 * Get the full storage key with prefix
 * @param {string} key - The key name
 * @returns {string} Prefixed key
 */
function getStorageKey(key) {
  return `${STORAGE_PREFIX}${key}`;
}

/**
 * Save data to localStorage
 * @param {string} key - Storage key
 * @param {any} data - Data to store (will be JSON stringified)
 * @returns {boolean} Success status
 */
export function saveData(key, data) {
  try {
    const serialized = JSON.stringify(data);
    localStorage.setItem(getStorageKey(key), serialized);
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
}

/**
 * Load data from localStorage
 * @param {string} key - Storage key
 * @param {any} defaultValue - Default value if key doesn't exist
 * @returns {any} Parsed data or default value
 */
export function loadData(key, defaultValue = null) {
  try {
    const serialized = localStorage.getItem(getStorageKey(key));
    if (serialized === null) {
      return defaultValue;
    }
    return JSON.parse(serialized);
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return defaultValue;
  }
}

/**
 * Remove data from localStorage
 * @param {string} key - Storage key
 * @returns {boolean} Success status
 */
export function removeData(key) {
  try {
    localStorage.removeItem(getStorageKey(key));
    return true;
  } catch (error) {
    console.error('Error removing from localStorage:', error);
    return false;
  }
}

/**
 * Clear all game platform data from localStorage
 * @returns {boolean} Success status
 */
export function clearAllData() {
  try {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(STORAGE_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
}

/**
 * Check if localStorage is available
 * @returns {boolean} Availability status
 */
export function isStorageAvailable() {
  try {
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, testKey);
    localStorage.removeItem(testKey);
    return true;
  } catch (error) {
    return false;
  }
}

// ========== Game-Specific Storage Functions ==========

/**
 * Save game progress
 * @param {string} gameId - Game identifier
 * @param {object} progress - Progress data
 */
export function saveGameProgress(gameId, progress) {
  const key = `game_progress_${gameId}`;
  const data = {
    ...progress,
    lastUpdated: new Date().toISOString()
  };
  return saveData(key, data);
}

/**
 * Load game progress
 * @param {string} gameId - Game identifier
 * @returns {object|null} Progress data or null
 */
export function loadGameProgress(gameId) {
  const key = `game_progress_${gameId}`;
  return loadData(key);
}

/**
 * Save high score for a game
 * @param {string} gameId - Game identifier
 * @param {number} score - Score value
 * @param {object} metadata - Additional metadata (difficulty, time, etc.)
 */
export function saveHighScore(gameId, score, metadata = {}) {
  const key = `high_scores_${gameId}`;
  const existingScores = loadData(key, []);
  
  const newScore = {
    score,
    date: new Date().toISOString(),
    ...metadata
  };
  
  existingScores.push(newScore);
  
  // Sort by score descending and keep top 10
  existingScores.sort((a, b) => b.score - a.score);
  const topScores = existingScores.slice(0, 10);
  
  return saveData(key, topScores);
}

/**
 * Get high scores for a game
 * @param {string} gameId - Game identifier
 * @param {number} limit - Maximum number of scores to return
 * @returns {Array} High scores array
 */
export function getHighScores(gameId, limit = 10) {
  const key = `high_scores_${gameId}`;
  const scores = loadData(key, []);
  return scores.slice(0, limit);
}

/**
 * Get the highest score for a game
 * @param {string} gameId - Game identifier
 * @returns {number} Highest score or 0
 */
export function getTopScore(gameId) {
  const scores = getHighScores(gameId, 1);
  return scores.length > 0 ? scores[0].score : 0;
}

/**
 * Save user preferences
 * @param {object} preferences - User preferences object
 */
export function savePreferences(preferences) {
  return saveData('user_preferences', preferences);
}

/**
 * Load user preferences
 * @returns {object} User preferences
 */
export function loadPreferences() {
  return loadData('user_preferences', {
    soundEnabled: true,
    musicEnabled: true,
    theme: 'dark',
    difficulty: 'medium'
  });
}

/**
 * Save user profile/session
 * @param {object} user - User data
 */
export function saveUserSession(user) {
  return saveData('user_session', {
    ...user,
    loginTime: new Date().toISOString()
  });
}

/**
 * Load user session
 * @returns {object|null} User session data
 */
export function loadUserSession() {
  return loadData('user_session');
}

/**
 * Clear user session (logout)
 */
export function clearUserSession() {
  return removeData('user_session');
}

/**
 * Get total play time for a game (in seconds)
 * @param {string} gameId - Game identifier
 * @returns {number} Total play time in seconds
 */
export function getPlayTime(gameId) {
  const key = `play_time_${gameId}`;
  return loadData(key, 0);
}

/**
 * Add play time for a game
 * @param {string} gameId - Game identifier
 * @param {number} seconds - Seconds to add
 */
export function addPlayTime(gameId, seconds) {
  const key = `play_time_${gameId}`;
  const currentTime = getPlayTime(gameId);
  return saveData(key, currentTime + seconds);
}

// Export storage prefix for external use if needed
export { STORAGE_PREFIX };

