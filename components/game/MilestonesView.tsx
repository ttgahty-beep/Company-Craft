'use client';

import React from 'react';
import { CompanyState, Milestone } from '@/types/game';
import { Trophy, Award, CheckCircle2, Lock, DollarSign, Sparkles } from 'lucide-react';
import { playSound } from '@/lib/sound';

interface MilestonesViewProps {
  state: CompanyState;
  onClaimMilestone?: (milestoneId: string) => void;
}

export const MilestonesView: React.FC<MilestonesViewProps> = ({ state, onClaimMilestone }) => {
  const completedCount = state.milestones.filter((m) => m.completed).length;

  return (
    <div id="milestones_view_container" className="p-6 max-w-6xl mx-auto space-y-6 select-none">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-[#7D9178] via-[#8FA28A] to-[#7D9178] p-6 rounded-3xl text-white shadow-md border border-[#7D9178]">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#243324]/20 backdrop-blur-md flex items-center justify-center text-3xl border border-white/20">
            🏆
          </div>
          <div>
            <div className="text-[#F7F4ED]/90 text-xs font-bold uppercase tracking-wider">
              Founder Achievements
            </div>
            <h2 className="text-2xl font-extrabold mt-0.5 text-white">Company Milestones</h2>
            <p className="text-[#F7F4ED]/90 text-xs mt-0.5">
              Achieve strategic business goals to unlock cash grants and reputation boosts.
            </p>
          </div>
        </div>

        <div className="bg-[#243324]/20 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 text-center">
          <div className="text-xs text-[#F7F4ED]/90 font-medium">Completed Goals</div>
          <div className="text-2xl font-black text-white">{completedCount} / {state.milestones.length}</div>
        </div>
      </div>

      {/* Milestones Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {state.milestones.map((m: Milestone) => (
          <div
            key={m.id}
            id={`milestone_card_${m.id}`}
            className={`p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between space-y-3 ${
              m.completed
                ? 'bg-[#F7F4ED] border-[#8FA28A] shadow-xs'
                : 'bg-white border-[#C7D3C0] opacity-85'
            }`}
          >
            <div>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow-2xs ${
                      m.completed ? 'bg-[#C8A96B] text-white' : 'bg-[#F7F4ED] text-[#5A6B56] border border-[#C7D3C0]'
                    }`}
                  >
                    {m.completed ? '★' : '☆'}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#243324]">
                      {m.title}
                    </h3>
                    <span className="text-[10px] uppercase font-bold text-[#5A6B56]">
                      {m.targetType?.replace('_', ' ')} Target
                    </span>
                  </div>
                </div>

                {m.completed ? (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#8FA28A] text-white flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Unlocked
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#F7F4ED] text-[#5A6B56] border border-[#C7D3C0] flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    Locked
                  </span>
                )}
              </div>

              <p className="text-xs text-[#5A6B56] mt-2.5 leading-relaxed">
                {m.description}
              </p>
            </div>

            <div className="pt-3 border-t border-[#C7D3C0] flex items-center justify-between text-xs">
              <span className="text-[#5A6B56]">Reward:</span>
              <div className="flex items-center gap-2 font-bold text-[#8FA28A]">
                <span>+${m.rewardCash.toLocaleString()}</span>
                <span className="text-[#C8A96B]">+{m.rewardReputation} Rep</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
