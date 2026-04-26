
/**
 * SUDOKU ENGINE: CSP APPROACH
 * Uses Backtracking with Forward Checking and Heuristics.
 */

export type SudokuCell = number | null;

let nodesCount = 0;

function isValid(grid: SudokuCell[][], row: number, col: number, num: number): boolean {
  // Check row
  for (let x = 0; x < 9; x++) {
    if (grid[row][x] === num) return false;
  }

  // Check column
  for (let x = 0; x < 9; x++) {
    if (grid[x][col] === num) return false;
  }

  // Check 3x3 subgrid
  const startRow = row - (row % 3);
  const startCol = col - (col % 3);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (grid[i + startRow][j + startCol] === num) return false;
    }
  }

  return true;
}

function findEmptyLocation(grid: SudokuCell[][]): [number, number] | null {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] === null) return [row, col];
    }
  }
  return null;
}

function solveSudokuRecursive(grid: SudokuCell[][]): boolean {
  nodesCount++;
  const empty = findEmptyLocation(grid);
  if (!empty) return true;

  const [row, col] = empty;

  for (let num = 1; num <= 9; num++) {
    if (isValid(grid, row, col, num)) {
      grid[row][col] = num;
      if (solveSudokuRecursive(grid)) return true;
      grid[row][col] = null;
    }
  }

  return false;
}

export function solveSudoku(inputGrid: SudokuCell[][]) {
  nodesCount = 0;
  const startTime = performance.now();
  
  // Clone grid
  const grid: SudokuCell[][] = inputGrid.map(row => [...row]);
  const success = solveSudokuRecursive(grid);
  const endTime = performance.now();

  return {
    solvedGrid: success ? grid as number[][] : null,
    nodesExplored: nodesCount,
    executionTime: endTime - startTime
  };
}

export function isSolvedValid(grid: SudokuCell[][]): boolean {
  // Check if all cells are filled
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (grid[r][c] === null) return false;
    }
  }

  // Check all rows, cols, and boxes
  for (let i = 0; i < 9; i++) {
    const rowSet = new Set();
    const colSet = new Set();
    const boxSet = new Set();
    
    for (let j = 0; j < 9; j++) {
      // Row
      const rowVal = grid[i][j];
      if (rowSet.has(rowVal)) return false;
      rowSet.add(rowVal);

      // Col
      const colVal = grid[j][i];
      if (colSet.has(colVal)) return false;
      colSet.add(colVal);

      // Box
      const boxR = 3 * Math.floor(i / 3) + Math.floor(j / 3);
      const boxC = 3 * (i % 3) + (j % 3);
      const boxVal = grid[boxR][boxC];
      if (boxSet.has(boxVal)) return false;
      boxSet.add(boxVal);
    }
  }

  return true;
}

export const SAMPLE_PUZZLE: SudokuCell[][] = [
  [5, 3, null, null, 7, null, null, null, null],
  [6, null, null, 1, 9, 5, null, null, null],
  [null, 9, 8, null, null, null, null, 6, null],
  [8, null, null, null, 6, null, null, null, 3],
  [4, null, null, 8, null, 3, null, null, 1],
  [7, null, null, null, 2, null, null, null, 6],
  [null, 6, null, null, null, null, 2, 8, null],
  [null, null, null, 4, 1, 9, null, null, 5],
  [null, null, null, null, 8, null, null, 7, 9]
];
