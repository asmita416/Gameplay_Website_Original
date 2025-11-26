/**
 * Scoring Utility Module
 * Common scoring calculations and leaderboard management
 */

import { saveHighScore, getHighScores, getTopScore } from './localStorage.js';

/**
 * Score multipliers based on difficulty
 */
export const DIFFICULTY_MULTIPLIERS = {
  easy: 1,
  medium: 1.5,
  hard: 2,
  expert: 3
};

/**
 * Calculate base score based on common game metrics
 * @param {object} params - Scoring parameters
 * @param {number} params.basePoints - Base points earned
 * @param {number} params.timeBonus - Bonus points for time (if applicable)
 * @param {number} params.movesBonus - Bonus for fewer moves (if applicable)
 * @param {string} params.difficulty - Game difficulty level
 * @returns {number} Calculated score
 */
export function calculateScore({ basePoints = 0, timeBonus = 0, movesBonus = 0, difficulty = 'medium' }) {
  const multiplier = DIFFICULTY_MULTIPLIERS[difficulty.toLowerCase()] || 1;
  const rawScore = basePoints + timeBonus + movesBonus;
  return Math.round(rawScore * multiplier);
}

/**
 * Calculate time bonus based on completion time
 * @param {number} maxTime - Maximum time allowed (seconds)
 * @param {number} timeTaken - Actual time taken (seconds)
 * @param {number} maxBonus - Maximum bonus points
 * @returns {number} Time bonus points
 */
export function calculateTimeBonus(maxTime, timeTaken, maxBonus = 1000) {
  if (timeTaken >= maxTime) return 0;
  const timeRatio = (maxTime - timeTaken) / maxTime;
  return Math.round(maxBonus * timeRatio);
}

/**
 * Calculate moves bonus based on optimal moves
 * @param {number} optimalMoves - Optimal/minimum moves
 * @param {number} actualMoves - Actual moves taken
 * @param {number} maxBonus - Maximum bonus points
 * @returns {number} Moves bonus points
 */
export function calculateMovesBonus(optimalMoves, actualMoves, maxBonus = 500) {
  if (actualMoves <= optimalMoves) return maxBonus;
  if (actualMoves >= optimalMoves * 2) return 0;
  
  const efficiency = optimalMoves / actualMoves;
  return Math.round(maxBonus * efficiency);
}

/**
 * Calculate streak bonus
 * @param {number} streak - Current streak count
 * @param {number} baseMultiplier - Base multiplier per streak
 * @returns {number} Streak multiplier
 */
export function calculateStreakMultiplier(streak, baseMultiplier = 0.1) {
  return 1 + (streak * baseMultiplier);
}

/**
 * Calculate combo score
 * @param {number} comboCount - Number of consecutive successes
 * @param {number} basePoints - Points per success
 * @returns {number} Combo score
 */
export function calculateComboScore(comboCount, basePoints = 10) {
  // Combo grows exponentially: 1x, 1.5x, 2x, 2.5x...
  const comboMultiplier = 1 + (comboCount - 1) * 0.5;
  return Math.round(basePoints * comboMultiplier);
}

/**
 * Format score with thousands separator
 * @param {number} score - Score to format
 * @returns {string} Formatted score string
 */
export function formatScore(score) {
  return score.toLocaleString();
}

/**
 * Format time in MM:SS format
 * @param {number} seconds - Time in seconds
 * @returns {string} Formatted time string
 */
export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Format time with hours (HH:MM:SS)
 * @param {number} seconds - Time in seconds
 * @returns {string} Formatted time string
 */
export function formatTimeExtended(seconds) {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return formatTime(seconds);
}

/**
 * Get rank/grade based on score percentage
 * @param {number} score - Achieved score
 * @param {number} maxScore - Maximum possible score
 * @returns {object} Rank object with grade and label
 */
export function getRank(score, maxScore) {
  const percentage = (score / maxScore) * 100;
  
  if (percentage >= 95) return { grade: 'S+', label: 'Perfect!', color: '#ffd700' };
  if (percentage >= 90) return { grade: 'S', label: 'Excellent!', color: '#ffd700' };
  if (percentage >= 80) return { grade: 'A', label: 'Great!', color: '#4caf50' };
  if (percentage >= 70) return { grade: 'B', label: 'Good', color: '#8bc34a' };
  if (percentage >= 60) return { grade: 'C', label: 'Average', color: '#ffeb3b' };
  if (percentage >= 50) return { grade: 'D', label: 'Below Average', color: '#ff9800' };
  return { grade: 'F', label: 'Try Again', color: '#f44336' };
}

/**
 * Check if score is a new high score
 * @param {string} gameId - Game identifier
 * @param {number} score - New score
 * @returns {boolean} True if new high score
 */
export function isNewHighScore(gameId, score) {
  const topScore = getTopScore(gameId);
  return score > topScore;
}

/**
 * Submit and save a score
 * @param {string} gameId - Game identifier
 * @param {number} score - Score to submit
 * @param {object} metadata - Additional metadata
 * @returns {object} Result with isHighScore flag
 */
export function submitScore(gameId, score, metadata = {}) {
  const isHighScore = isNewHighScore(gameId, score);
  saveHighScore(gameId, score, metadata);
  
  return {
    score,
    isHighScore,
    rank: getHighScoreRank(gameId, score)
  };
}

/**
 * Get the rank position of a score in the leaderboard
 * @param {string} gameId - Game identifier
 * @param {number} score - Score to check
 * @returns {number} Rank position (1-based)
 */
export function getHighScoreRank(gameId, score) {
  const scores = getHighScores(gameId, 100);
  let rank = 1;
  
  for (const entry of scores) {
    if (score > entry.score) break;
    rank++;
  }
  
  return rank;
}

/**
 * Create a leaderboard entry object
 * @param {string} playerName - Player name
 * @param {number} score - Score
 * @param {object} extras - Additional data
 * @returns {object} Leaderboard entry
 */
export function createLeaderboardEntry(playerName, score, extras = {}) {
  return {
    playerName,
    score,
    date: new Date().toISOString(),
    formattedScore: formatScore(score),
    ...extras
  };
}

/**
 * Calculate star rating (1-5 stars)
 * @param {number} score - Achieved score
 * @param {number} maxScore - Maximum possible score
 * @returns {number} Star rating (1-5)
 */
export function getStarRating(score, maxScore) {
  const percentage = (score / maxScore) * 100;
  
  if (percentage >= 90) return 5;
  if (percentage >= 75) return 4;
  if (percentage >= 60) return 3;
  if (percentage >= 40) return 2;
  return 1;
}

/**
 * Generate star display string
 * @param {number} stars - Number of filled stars
 * @param {number} maxStars - Maximum stars
 * @returns {string} Star display (e.g., "★★★☆☆")
 */
export function displayStars(stars, maxStars = 5) {
  const filled = '★'.repeat(stars);
  const empty = '☆'.repeat(maxStars - stars);
  return filled + empty;
}

// Game-specific scoring helpers

/**
 * Calculate Sudoku score
 * @param {number} timeTaken - Time in seconds
 * @param {string} difficulty - Difficulty level
 * @param {number} hintsUsed - Number of hints used
 */
export function calculateSudokuScore(timeTaken, difficulty, hintsUsed = 0) {
  const basePoints = 1000;
  const timeBonus = calculateTimeBonus(1800, timeTaken, 500); // 30 min max
  const hintPenalty = hintsUsed * 50;
  
  return calculateScore({
    basePoints: basePoints - hintPenalty,
    timeBonus,
    difficulty
  });
}

/**
 * Calculate Memory Card game score
 * @param {number} moves - Number of moves
 * @param {number} timeTaken - Time in seconds
 * @param {number} pairs - Number of pairs
 */
export function calculateMemoryScore(moves, timeTaken, pairs) {
  const optimalMoves = pairs; // Best case: find each pair on first try
  const basePoints = pairs * 100;
  const movesBonus = calculateMovesBonus(optimalMoves * 2, moves, 300);
  const timeBonus = calculateTimeBonus(pairs * 30, timeTaken, 200);
  
  return basePoints + movesBonus + timeBonus;
}

/**
 * Calculate Snake game score
 * @param {number} foodEaten - Number of food items eaten
 * @param {number} speed - Game speed level
 */
export function calculateSnakeScore(foodEaten, speed = 1) {
  const basePoints = foodEaten * 10;
  const speedMultiplier = 1 + (speed * 0.2);
  return Math.round(basePoints * speedMultiplier);
}

