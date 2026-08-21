'use client';

import React, { useState } from 'react';
import { BusinessCategoryId, BusinessCategory } from '@/types/game';
import { BUSINESS_CATEGORIES } from '@/lib/constants';
import { Sparkles, Building, Rocket, Shield, Award, User, DollarSign, Check } from 'lucide-react';
import { playSound } from '@/lib/sound';

interface SetupModalProps {
  onStartCompany: (config: {
    name: string;
    founderName: string;
    category: BusinessCategoryId;
    difficulty: 'easy' | 'normal' | 'hard';
  }) => void;
  initialFounderName?: string;
  onBackToLanding?: () => void;
}

export const SetupModal: React.FC<SetupModalProps> = ({
  onStartCompany,
  initialFounderName,
  onBackToLanding
}) => {
  const [founderName, setFounderName] = useState(initialFounderName || 'Alex');
  const [companyName, setCompanyName] = useState('Apex Technologies');
  const [category, setCategory] = useState<BusinessCategoryId>('software_startup');
  const [difficulty, setDifficulty] = useState<'easy' | 'normal' | 'hard'>('normal');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !founderName.trim()) return;

    playSound('level_up');
    onStartCompany({
      name: companyName.trim(),
      founderName: founderName.trim(),
      category,
      difficulty
    });
  };

  return (
    <div
      id="setup_modal_backdrop"
      className="fixed inset-0 bg-[#243324]/80 backdrop-blur-md z-50 flex items-center justify-center p-4 select-none overflow-y-auto"
    >
      <div
        id="setup_modal_card"
        className="bg-white max-w-2xl w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#C7D3C0] space-y-6 my-8 animate-fade-in"
      >
        {/* Header */}
        <div className="text-center space-y-1.5">
          <div className="w-14 h-14 rounded-2xl bg-[#8FA28A] text-white font-black text-2xl mx-auto flex items-center justify-center shadow-md">
            CC
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#243324]">
            CompanyCraft
          </h1>
          <p className="text-xs sm:text-sm text-[#5A6B56]">
            Build and manage your dream company from scratch in an interactive 2D office simulation.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Founder & Company Names */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#243324] mb-1">
                Founder / CEO Name
              </label>
              <input
                type="text"
                required
                value={founderName}
                onChange={(e) => setFounderName(e.target.value)}
                placeholder="e.g. Elena Rostova"
                className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-[#F7F4ED] border border-[#C7D3C0] text-[#243324] focus:outline-none focus:border-[#8FA28A]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#243324] mb-1">
                Company Name
              </label>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Apex Dynamics"
                className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-[#F7F4ED] border border-[#C7D3C0] text-[#243324] focus:outline-none focus:border-[#8FA28A]"
              />
            </div>
          </div>

          {/* Business Category Selection */}
          <div>
            <label className="block text-xs font-bold text-[#243324] mb-2">
              Select Business Domain & Industry
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {BUSINESS_CATEGORIES.map((catData) => {
                const isSelected = category === catData.id;
                return (
                  <button
                    key={catData.id}
                    type="button"
                    onClick={() => setCategory(catData.id)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'bg-[#F7F4ED] border-[#8FA28A] ring-2 ring-[#8FA28A]/30'
                        : 'bg-white border-[#C7D3C0] hover:border-[#8FA28A]'
                    }`}
                  >
                    <div className="text-xl mb-1">{catData.icon}</div>
                    <div className="font-bold text-xs text-[#243324] leading-tight">
                      {catData.name}
                    </div>
                    <div className="text-[10px] text-[#8FA28A] font-semibold mt-1 truncate">
                      {catData.tagline}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Difficulty Level */}
          <div>
            <label className="block text-xs font-bold text-[#243324] mb-2">
              Starting Capital & Difficulty
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'easy', label: 'Casual', cash: '$35,000', desc: 'Relaxed cash cushion' },
                { id: 'normal', label: 'Standard', cash: '$20,000', desc: 'Balanced business reality' },
                { id: 'hard', label: 'Hardcore', cash: '$10,000', desc: 'Tight runway challenge' }
              ].map((diff) => {
                const isSelected = difficulty === diff.id;
                return (
                  <button
                    key={diff.id}
                    type="button"
                    onClick={() => setDifficulty(diff.id as 'easy' | 'normal' | 'hard')}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'bg-[#8FA28A] text-white border-[#8FA28A] shadow-md'
                        : 'bg-white border-[#C7D3C0]'
                    }`}
                  >
                    <div className="font-bold text-xs">{diff.label}</div>
                    <div className={`text-sm font-black ${isSelected ? 'text-white' : 'text-[#8FA28A]'}`}>
                      {diff.cash}
                    </div>
                    <div className={`text-[10px] mt-0.5 ${isSelected ? 'text-[#F7F4ED]' : 'text-[#5A6B56]'}`}>
                      {diff.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Launch Button */}
          <div className="space-y-2">
            <button
              id="btn_launch_company"
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-[#8FA28A] hover:bg-[#7D9178] text-white font-black text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Rocket className="w-4 h-4 text-[#C8A96B]" />
              <span>Incorporate & Open Office Floor</span>
            </button>

            {onBackToLanding && (
              <button
                id="btn_setup_back_to_landing"
                type="button"
                onClick={onBackToLanding}
                className="w-full py-2 rounded-xl text-xs font-bold text-[#5A6B56] hover:text-[#243324] hover:bg-[#F7F4ED] transition-colors"
              >
                ← Back to Home / Sign Out
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
