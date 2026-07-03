import { GridCell, PredictionResult } from "./types";

/**
 * Computes the SHA-256 hash of a string using Web Crypto API.
 */
export async function sha256(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Deterministically generates a 5x5 grid from a SHA-256 hash.
 * Ensures 5-9 guaranteed safe stars.
 */
export function generateDeterministicGrid(
  hash: string,
  timestampStr: string
): PredictionResult {
  // Convert hash to array of numeric values from its hex representation
  const bytes: number[] = [];
  for (let i = 0; i < hash.length; i += 2) {
    bytes.push(parseInt(hash.slice(i, i + 2), 16) || 0);
  }

  // Determine number of safe spots: between 5 and 9 guarantees
  // Let's use byte[0] to determine count (5 + (byte[0] % 5))
  const firstByte = bytes[0] || 128;
  const safeCount = 5 + (firstByte % 5); // 5 to 9 safe stars

  // Grid has 25 cells (0 to 24)
  const cells: GridCell[] = Array.from({ length: 25 }, (_, idx) => ({
    index: idx,
    x: Math.floor(idx % 5) + 1,
    y: Math.floor(idx / 5) + 1,
    type: "unknown",
    isPredicted: false,
  }));

  // Deterministically select indices for stars
  // We can shuffle indices 0-24 using bytes
  const indices = Array.from({ length: 25 }, (_, i) => i);
  let byteIdx = 1;
  
  for (let i = indices.length - 1; i > 0; i--) {
    const b = bytes[byteIdx % bytes.length] || 0;
    const j = b % (i + 1);
    // swap
    const temp = indices[i];
    indices[i] = indices[j];
    indices[j] = temp;
    byteIdx++;
  }

  // The first `safeCount` indices are stars
  const starIndices = new Set(indices.slice(0, safeCount));

  // The next 4 to 6 indices are mines
  const mineCount = 3 + ((bytes[2] || 0) % 3); // 3 to 5 mines
  const mineIndices = new Set(indices.slice(safeCount, safeCount + mineCount));

  // The rest are general empty/danger spots
  cells.forEach((cell) => {
    if (starIndices.has(cell.index)) {
      cell.type = "star";
      cell.isPredicted = true;
    } else if (mineIndices.has(cell.index)) {
      cell.type = "mine";
      cell.isPredicted = true;
    } else {
      cell.type = "danger";
      cell.isPredicted = true;
    }
  });

  // Security score: deterministic around 92% - 99.8%
  const securityScore = 92.0 + ((bytes[3] || 0) % 78) / 10;

  return {
    hexSeed: hash.substring(0, 16) + "...",
    securityScore: parseFloat(securityScore.toFixed(2)),
    isValid: true,
    updatedAt: timestampStr,
    grid: cells,
    safeCount,
  };
}

/**
 * Format date/time string to HH:MM:SS
 */
export function formatCurrentTime(date: Date = new Date()): string {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
}

/**
 * Generate random hex seed of length
 */
export function generateRandomHex(length: number = 32): string {
  const chars = "0123456789abcdef";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}
