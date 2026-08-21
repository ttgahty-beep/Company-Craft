'use client';

import React, { useState } from 'react';
import { Scenario, ScenarioOption } from '@/types/game';
import {
  AlertTriangle,
  Sparkles,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Heart,
  Flame,
  Award,
  ArrowRight,
  ShieldAlert,
  CheckCircle
} from 'lucide-react';
import { playSound } from '@/lib/sound';

interface ScenarioModalProps {
  scenario: Scenario;
  soundEnabled: boolean;
  onResolve: (option: ScenarioOption) => void;
}

export const ScenarioModal: React.FC<ScenarioModalProps> = ({
  scenario,
  soundEnabled,
  onResolve,
}) => {
  const [selectedOption, setSelectedOption] = useState<ScenarioOption | null>(null);
  const [showOutcome, setShowOutcome] = useState(false);

  const handleSelectOption = (opt: ScenarioOption) => {
    setSelectedOption(opt);
    setShowOutcome(true);
    if (soundEnabled) {
      playSound('click');
    }
  };

  const handleConfirmOutcome = () => {
    if (selectedOption) {
      if (soundEnabled) {
        if ((selectedOption.previewEffects?.cash || 0) >= 0) playSound('cash');
        else playSound('alert');
      }
      onResolve(selectedOption);
    }
  };

  return (
    <div
      id="scenario_modal_backdrop"
      className="fixed inset-0 bg-[#243324]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 select-none animate-fade-in"
    >
      <div
        id="scenario_modal_card"
        className="bg-white max-w-xl w-full rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#C7D3C0] space-y-5"
      >
        {!showOutcome ? (
          <>
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0] text-[#8FA28A] flex items-center justify-center text-2xl font-bold shadow-xs">
                  {scenario.icon || '⚡'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        scenario.urgency === 'critical'
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-[#F7F4ED] text-[#8FA28A] border border-[#C7D3C0]'
                      }`}
                    >
                      {scenario.urgency} Dilemma
                    </span>
                    {scenario.aiGenerated && (
                      <span className="flex items-center gap-1 text-[10px] text-[#C8A96B] font-bold">
                        <Sparkles className="w-3 h-3" />
                        AI Generated
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#243324] mt-1 leading-snug">
                    {scenario.title}
                  </h2>
                </div>
              </div>
            </div>

            {/* Situation Summary */}
            <div className="p-4 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0] space-y-2">
              <p className="text-xs sm:text-sm text-[#243324] leading-relaxed font-medium">
                {scenario.summary}
              </p>
              {scenario.contextWhy && (
                <div className="pt-2 border-t border-[#C7D3C0] text-[11px] text-[#5A6B56]">
                  <strong className="text-[#243324]">Why it matters:</strong> {scenario.contextWhy}
                </div>
              )}
            </div>

            {/* Risk Assessment */}
            {scenario.riskAssessment && (
              <div className="flex items-start gap-2 p-3 rounded-xl bg-[#F7F4ED] border border-[#C8A96B] text-xs text-[#243324]">
                <ShieldAlert className="w-4 h-4 shrink-0 text-[#C8A96B] mt-0.5" />
                <p className="leading-snug">
                  <strong>Risk Assessment:</strong> {scenario.riskAssessment}
                </p>
              </div>
            )}

            {/* Decision Choices */}
            <div className="space-y-2.5 pt-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#5A6B56]">
                Executive Action Choices:
              </h3>

              <div className="space-y-2">
                {scenario.options.map((option, idx) => (
                  <button
                    key={option.id || idx}
                    id={`btn_scenario_option_${idx}`}
                    onClick={() => handleSelectOption(option)}
                    className="w-full text-left p-4 rounded-2xl border border-[#C7D3C0] bg-white hover:bg-[#F7F4ED] hover:border-[#8FA28A] transition-all duration-200 space-y-2 group shadow-xs hover:shadow-md"
                  >
                    <div className="flex items-center justify-between font-bold text-xs sm:text-sm text-[#243324] group-hover:text-[#8FA28A]">
                      <span>{option.label}</span>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#8FA28A]" />
                    </div>

                    <p className="text-xs text-[#5A6B56] leading-snug">
                      {option.description}
                    </p>

                    {/* Trade-off Effect Badges */}
                    {option.previewEffects && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {option.previewEffects.cash !== undefined && (
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              option.previewEffects.cash >= 0
                                ? 'bg-[#F7F4ED] text-[#8FA28A] border border-[#8FA28A]'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            <DollarSign className="w-3 h-3" />
                            {option.previewEffects.cash >= 0 ? `+$${option.previewEffects.cash}` : `-$${Math.abs(option.previewEffects.cash)}`}
                          </span>
                        )}

                        {option.previewEffects.morale !== undefined && (
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              option.previewEffects.morale >= 0
                                ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                : 'bg-[#ECE7DC] text-[#5A6B56]'
                            }`}
                          >
                            <Heart className="w-3 h-3 text-rose-500" />
                            {option.previewEffects.morale >= 0 ? `+${option.previewEffects.morale}% Morale` : `${option.previewEffects.morale}% Morale`}
                          </span>
                        )}

                        {option.previewEffects.stress !== undefined && (
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              option.previewEffects.stress <= 0
                                ? 'bg-[#F7F4ED] text-[#8FA28A] border border-[#8FA28A]'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            <Flame className="w-3 h-3 text-amber-500" />
                            {option.previewEffects.stress >= 0 ? `+${option.previewEffects.stress}% Stress` : `${option.previewEffects.stress}% Stress`}
                          </span>
                        )}

                        {option.previewEffects.reputation !== undefined && (
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              option.previewEffects.reputation >= 0
                                ? 'bg-[#F7F4ED] text-[#C8A96B] border border-[#C8A96B]'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            <Award className="w-3 h-3 text-[#C8A96B]" />
                            {option.previewEffects.reputation >= 0 ? `+${option.previewEffects.reputation} Rep` : `${option.previewEffects.reputation} Rep`}
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* Consequence Resolution Narrative */
          <div className="space-y-4 text-center py-2 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-[#F7F4ED] text-[#8FA28A] border border-[#C7D3C0] mx-auto flex items-center justify-center text-2xl font-bold">
              <CheckCircle className="w-8 h-8 text-[#8FA28A]" />
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8FA28A]">
                Decision Implemented
              </span>
              <h3 className="text-xl font-extrabold text-[#243324] mt-1">
                {selectedOption?.label}
              </h3>
            </div>

            <div className="p-4 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0] text-xs sm:text-sm text-[#243324] leading-relaxed text-left">
              {selectedOption?.outcomeStory}
            </div>

            <button
              id="btn_confirm_scenario_outcome"
              onClick={handleConfirmOutcome}
              className="w-full py-3 rounded-2xl bg-[#8FA28A] hover:bg-[#7D9178] text-white font-extrabold text-sm shadow-md transition-all"
            >
              Apply Outcomes & Resume Simulation
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
