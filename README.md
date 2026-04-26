# Neural-Sudoku Lab: CSP Logic Core

An interactive Sudoku laboratory demonstrating the efficiency of Constraint Satisfaction Problem (CSP) algorithms for solving combinatorial puzzles.

## 📝 Problem Description
Sudoku is a logic-based number-placement puzzle. The objective is to fill a 9×9 grid with digits so that each column, each row, and each of the nine 3×3 subgrids that compose the grid contains all of the digits from 1 to 9. This project implements an interactive interface for users to solve puzzles manually or trigger a specialized AI solver.

## 🧠 Algorithms Used

### 1. Constraint Satisfaction Problem (CSP)
Sudoku is a classic CSP. The problem is defined by:
- **Variables**: The 81 cells in the grid.
- **Domains**: The numbers 1-9 for each cell.
- **Constraints**: Row, Column, and 3x3 Grid uniqueness constraints.

### 2. Backtracking Search
The solver uses a depth-first backtracking search. When the algorithm encounters a cell, it tries a value, checks if it violates any constraints, and proceeds. If a dead-end is reached, it backtracks and tries the next available value in the domain.

## 🚀 Execution Steps

1. **Clone/Setup**: Standard React/Vite/Tailwind environment.
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Run Development Server**:
   ```bash
   npm run dev
   ```
4. **Interact**:
   - Select a cell and press **1-9** to input numbers.
   - Use **Validate State** to check your current progress.
   - Use **Trigger CSP Solver** to watch the AI solve the puzzle instantly.
   - Observe the **Heuristic Telemetry** for performance metrics.

## 📊 Sample Outputs

| Metric | Sample Puzzle (Easy) | Sample Puzzle (Hard) |
| :--- | :--- | :--- |
| **Nodes Explored** | ~400 | ~15,000+ |
| **Solve Time** | ~2.00 ms | ~45.00 ms |

## 🛠 Tech Stack
- **Framework**: React 19 (TypeScript)
- **Styling**: Tailwind CSS (v4)
- **Animations**: Motion (formerly Framer Motion)
- **Icons**: Lucide React
