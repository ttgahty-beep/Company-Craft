'use client';

import React from 'react';
import { CompanyState } from '@/types/game';
import { Trophy, AlertTriangle, RotateCcw, Award, DollarSign, Users, CheckCircle2 } from 'lucide-react';
import { playSound } from '@/lib/sound';

interface GameOverModalProps {
  state: CompanyState;
  onRestart: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({ state, onRestart }) => {
  const isVictory = state.gameOverReason === 'victory' || state.cash >= 100000;

  return (
    <div
      id="game_over_backdrop"
      className="fixed inset-0 bg-[#243324]/85 backdrop-blur-md z-50 flex items-center justify-center p-4 select-none animate-fade-in"
    >
      <div
        id="game_over_card"
        className="bg-white max-w-lg w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#C7D3C0] space-y-6 text-center"
      >
        <div className="space-y-2">
          <div
            className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-3xl shadow-lg ${
              isVictory ? 'bg-[#C8A96B] text-white' : 'bg-rose-500 text-white'
            }`}
          >
            {isVictory ? '🏆' : '⚠️'}
          </div>

          <h2 className="text-2xl font-black text-[#243324]">
            {isVictory ? 'Unicorn Valuation Achieved!' : 'Company Insolvent!'}
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6B56] max-w-sm mx-auto">
            {isVictory
              ? `Congratulations CEO ${state.founderName}! ${state.name} has scaled into an industry market leader!`
              : `${state.name} ran out of liquid cash to cover daily payroll and operating rent.`}
          </p>
        </div>

        {/* Scorecard */}
        <div className="grid grid-cols-2 gap-3 text-left">
          <div className="p-3.5 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0]">
            <div className="text-[10px] text-[#5A6B56] font-bold uppercase">Days Survived</div>
            <div className="text-lg font-black text-[#243324]">Day {state.day}</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0]">
            <div className="text-[10px] text-[#5A6B56] font-bold uppercase">Lifetime Revenue</div>
            <div className="text-lg font-black text-[#8FA28A]">
              ${state.lifetimeRevenue.toLocaleString()}
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0]">
            <div className="text-[10px] text-[#5A6B56] font-bold uppercase">Delivered Tasks</div>
            <div className="text-lg font-black text-[#8FA28A]">
              {state.tasks.filter((t) => t.status === 'done').length} Projects
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0]">
            <div className="text-[10px] text-[#5A6B56] font-bold uppercase">Final Reputation</div>
            <div className="text-lg font-black text-[#C8A96B]">
              {state.reputation}/100
            </div>
          </div>
        </div>

        {/* Restart Button */}
        <button
          id="btn_restart_game"
          onClick={() => {
            playSound('level_up');
            onRestart();
          }}
          className="w-full py-3.5 rounded-2xl bg-[#8FA28A] hover:bg-[#7D9178] text-white font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4 text-[#C8A96B]" />
          <span>Found a New Company</span>
        </button>
      </div>
    </div>
  );
};
