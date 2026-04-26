
export type SudokuCell = number | null;

export interface SudokuGrid {
  cells: SudokuCell[][];
}

export interface SolveResult {
  solvedGrid: number[][] | null;
  nodesExplored: number;
  executionTime: number;
}
