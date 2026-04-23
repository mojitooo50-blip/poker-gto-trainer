"use client";

import React, { useState } from 'react';

export default function PokerGTOTrainer() {
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("Prêt à travailler ta GTO ?");

  const handleAction = (action: string) => {
    // Logique simplifiée pour l'exemple
    if (action === "Fold") {
      setScore(score + 1);
      setFeedback("Bien joué ! C'était le bon move selon la range.");
    } else {
      setFeedback("Aïe ! Ce move est EV- dans cette position.");
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-900 text-white p-4">
      <div className="max-w-md w-full bg-slate-800 rounded-xl shadow-2xl p-8 border border-slate-700">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-400">
          Poker GTO Trainer
        </h1>
        
        <div className="bg-slate-700 p-6 rounded-lg mb-6 text-center">
          <p className="text-sm uppercase tracking-widest text-slate-400 mb-2">Situation</p>
          <p className="text-xl font-semibold">UTG ouvre à 2.5bb. Tu es au Bouton avec <span className="text-red-500">A♥ J♦</span>.</p>
        </div>

        <p className="text-center mb-8 font-medium italic text-slate-300">
          "{feedback}"
        </p>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <button 
            onClick={() => handleAction("Fold")}
            className="bg-red-600 hover:bg-red-500 py-3 rounded font-bold transition-colors">
            FOLD
          </button>
          <button 
            onClick={() => handleAction("Call")}
            className="bg-slate-600 hover:bg-slate-500 py-3 rounded font-bold transition-colors">
            CALL
          </button>
          <button 
            onClick={() => handleAction("Raise")}
            className="bg-green-600 hover:bg-green-500 py-3 rounded font-bold transition-colors">
            RAISE
          </button>
        </div>

        <div className="text-center border-t border-slate-700 pt-6">
          <p className="text-2xl font-bold">Score : <span className="text-yellow-500">{score}</span></p>
        </div>
      </div>
      
      <footer className="mt-12 text-slate-500 text-sm">
        Propulsé par Vercel & Chris GTO
      </footer>
    </main>
  );
}