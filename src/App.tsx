/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCcw, Activity, Cpu, Zap, Trophy, BrainCircuit, CheckCircle2, AlertCircle } from 'lucide-react';
import { SudokuCell } from './types.ts';
import { solveSudoku, isSolvedValid, SAMPLE_PUZZLE } from './engine.ts';

export default function App() {
  const [grid, setGrid] = useState<SudokuCell[][]>(SAMPLE_PUZZLE.map(row => [...row]));
  const [initialGrid, setInitialGrid] = useState<SudokuCell[][]>(SAMPLE_PUZZLE.map(row => [...row]));
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);
  const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' | 'info' } | null>(null);
  const [solveStats, setSolveStats] = useState<{ nodes: number; time: number } | null>(null);

  const resetGame = () => {
    setGrid(initialGrid.map(row => [...row]));
    setSelectedCell(null);
    setMessage(null);
    setSolveStats(null);
  };

  const handleCellClick = (r: number, c: number) => {
    if (initialGrid[r][c] !== null) return;
    setSelectedCell([r, c]);
  };

  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    if (!selectedCell) return;
    const [r, c] = selectedCell;
    const key = e.key;
    
    if (key >= '1' && key <= '9') {
      const newGrid = [...grid.map(row => [...row])];
      newGrid[r][c] = parseInt(key);
      setGrid(newGrid);
    } else if (key === 'Backspace' || key === 'Delete' || key === '0') {
      const newGrid = [...grid.map(row => [...row])];
      newGrid[r][c] = null;
      setGrid(newGrid);
    }
  }, [selectedCell, grid]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  const handleSolve = () => {
    const result = solveSudoku(grid);
    if (result.solvedGrid) {
      setGrid(result.solvedGrid);
      setSolveStats({ nodes: result.nodesExplored, time: result.executionTime });
      setMessage({ text: "AI Solved via CSP!", type: 'info' });
    } else {
      setMessage({ text: "No solution found for this starting state.", type: 'error' });
    }
  };

  const handleCheck = () => {
    const valid = isSolvedValid(grid);
    if (valid) {
      setMessage({ text: "You won! Perfect solution.", type: 'success' });
    } else {
      setMessage({ text: "Try again. Some cells are incorrect or incomplete.", type: 'error' });
    }
  };

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-100 flex flex-col items-center py-12 px-4 md:px-8 font-sans relative overflow-x-hidden selection:bg-cyan-500/30">
      {/* Immersive Background Blurs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 mb-12 text-center max-w-2xl">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-black tracking-tighter uppercase italic bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2"
        >
          Neural-Sudoku CSP
        </motion.h1>
        <p className="text-slate-400 text-sm tracking-[0.2em] uppercase font-bold">
          Interactive Constraint Satisfaction Lab
        </p>
      </header>

      <div className="relative z-10 w-full max-w-6xl grid grid-cols-12 gap-8 items-start">
        {/* Game Area - Left Column (7/12) */}
        <div className="col-span-12 lg:col-span-7 flex flex-col items-center justify-center space-y-8 bg-slate-900/40 border border-slate-800 p-6 md:p-10 rounded-3xl backdrop-blur-xl shadow-2xl shadow-cyan-900/10">
          <div className="grid grid-cols-9 border-2 border-slate-700 bg-slate-950/80 shadow-2xl">
            {grid.map((row, r) => (
              row.map((cell, c) => {
                const isInitial = initialGrid[r][c] !== null;
                const isSelected = selectedCell?.[0] === r && selectedCell?.[1] === c;
                const borderRight = (c + 1) % 3 === 0 && c !== 8 ? 'border-r-3 border-r-slate-500' : 'border-r border-r-slate-800';
                const borderBottom = (r + 1) % 3 === 0 && r !== 8 ? 'border-b-3 border-b-slate-500' : 'border-b border-b-slate-800';
                
                return (
                  <div
                    key={`${r}-${c}`}
                    onClick={() => handleCellClick(r, c)}
                    className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 flex items-center justify-center text-lg md:text-2xl font-bold cursor-pointer transition-all duration-200
                      ${borderRight} ${borderBottom}
                      ${isSelected ? 'bg-cyan-500/20 text-cyan-400' : ''}
                      ${isInitial ? 'bg-slate-900/40 text-slate-100' : 'text-cyan-500/80'}
                      ${!isInitial && !isSelected ? 'hover:bg-slate-800/50' : ''}
                    `}
                  >
                    {cell}
                  </div>
                );
              })
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <button
                key={num}
                onClick={() => {
                  if (selectedCell) {
                    const [r, c] = selectedCell;
                    const newGrid = [...grid.map(row => [...row])];
                    newGrid[r][c] = num;
                    setGrid(newGrid);
                  }
                }}
                className="w-10 h-10 md:w-12 md:h-12 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center font-bold text-cyan-400 hover:bg-cyan-500 hover:text-slate-950 transition-all font-mono"
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => {
                if (selectedCell) {
                  const [r, c] = selectedCell;
                  const newGrid = [...grid.map(row => [...row])];
                  newGrid[r][c] = null;
                  setGrid(newGrid);
                }
              }}
              className="px-4 h-10 md:h-12 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center font-bold text-slate-400 hover:bg-red-500 hover:text-white transition-all uppercase text-[10px] tracking-widest"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Console Column - Right Column (5/12) */}
        <aside className="col-span-12 lg:col-span-5 space-y-6">
          {/* Solution Status */}
          <AnimatePresence mode="wait">
            {message && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className={`p-6 rounded-2xl border flex items-start gap-4 backdrop-blur-md ${
                  message.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                  message.type === 'error' ? 'bg-red-500/10 border-red-500/30 text-red-400' :
                  'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
                }`}
              >
                {message.type === 'success' ? <CheckCircle2 className="w-6 h-6 shrink-0" /> : <AlertCircle className="w-6 h-6 shrink-0" />}
                <div>
                  <h4 className="font-bold uppercase tracking-wider mb-1">Result Engine</h4>
                  <p className="text-sm opacity-90">{message.text}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Control */}
          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl backdrop-blur-md">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-6 flex items-center gap-2">
              <BrainCircuit className="w-4 h-4" />
              Logic Controls
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={handleCheck}
                className="py-3 bg-white text-slate-950 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-cyan-400 transition-all shadow-lg italic"
              >
                Validate State
              </button>
              <button
                onClick={handleSolve}
                className="py-3 bg-cyan-600 text-white rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-cyan-500 transition-all shadow-lg italic"
              >
                Trigger CSP Solver
              </button>
              <button
                onClick={resetGame}
                className="py-3 bg-slate-800 text-slate-400 border border-slate-700 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:text-white transition-all italic flex items-center justify-center gap-2"
              >
                <RefreshCcw className="w-3 h-3" />
                Reset System
              </button>
            </div>
          </div>

          {/* AI Stats */}
          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl relative overflow-hidden">
             <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-6 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Heuristic Telemetry
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-950/80 p-4 border border-slate-800 rounded-xl">
                 <div className="text-[10px] uppercase opacity-50 font-mono mb-2 text-cyan-400">Search Space (Nodes)</div>
                 <div className="text-3xl font-black italic tracking-tighter text-white">
                   {solveStats ? solveStats.nodes.toLocaleString() : '---'}
                 </div>
              </div>
              <div className="bg-slate-950/80 p-4 border border-slate-800 rounded-xl">
                 <div className="text-[10px] uppercase opacity-50 font-mono mb-2 text-purple-400">Quantum Drift (Time)</div>
                 <div className="text-3xl font-black italic tracking-tighter text-white">
                   {solveStats ? `${solveStats.time.toFixed(2)}ms` : '---'}
                 </div>
              </div>
            </div>

            {/* Decoration */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-cyan-500/5 blur-[50px]"></div>
          </div>

          {/* Log / Debug */}
          <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl font-mono text-[9px] leading-relaxed text-slate-600">
            <p className="flex justify-between"><span>CORE_INIT:</span> <span className="text-emerald-400">READY</span></p>
            <p>-- GRID_RES: 81 CELLS</p>
            <p>-- CONSTRAINT_VER: 1.0.4</p>
            <p>-- BACKTRACK_PTR: ASYNC</p>
          </div>
        </aside>
      </div>

      <footer className="relative z-10 mt-16 max-w-4xl w-full text-center border-t border-slate-800 pt-8 opacity-40">
        <p className="text-[10px] uppercase tracking-[0.4em] font-bold">
          Neural-Sudoku Lab // CSP Logic Core // v2.0
        </p>
      </footer>
    </div>
  );
}
