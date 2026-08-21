'use client';

import React, { useState } from 'react';
import { HelpCircle, ChevronRight, Check, X, Sparkles, Building, KanbanSquare, Coffee, Bot } from 'lucide-react';
import { playSound } from '@/lib/sound';

interface TutorialOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const TUTORIAL_STEPS = [
  {
    title: 'Welcome to CompanyCraft! 🏢',
    desc: 'You are the Founder & CEO. Your goal is to build a profitable, thriving company. Watch your employees walk, code, design, and collaborate live on the 2D office floor.',
    icon: <Building className="w-8 h-8 text-[#8FA28A]" />,
  },
  {
    title: 'Monitor KPIs & Cashflow 💰',
    desc: 'Your top navbar tracks liquid Cash, Morale, Stress, and Reputation. Pay attention to your daily burn rate (salaries + rent). If cash drops to $0, the company faces bankruptcy!',
    icon: <Sparkles className="w-8 h-8 text-[#C8A96B]" />,
  },
  {
    title: 'Task Kanban & Revenue 📈',
    desc: 'Head over to the Task Board to prioritize deliverables. Assign matching specialists (e.g. Developer for code, Marketer for campaigns) to deliver projects and earn cash payouts.',
    icon: <KanbanSquare className="w-8 h-8 text-[#8FA28A]" />,
  },
  {
    title: 'Prevent Employee Burnout ☕',
    desc: 'Working non-stop increases employee stress. If an employee gets too stressed (>60%), click on them and send them to the Break Room for fresh coffee and morale recovery.',
    icon: <Coffee className="w-8 h-8 text-[#C8A96B]" />,
  },
  {
    title: 'AI Business Advisor & Dilemmas 🤖',
    desc: 'Urgent AI business dilemmas will arise testing your leadership. Consult your CraftAI executive advisor anytime to analyze bottlenecks, hiring strategies, and financial health.',
    icon: <Bot className="w-8 h-8 text-[#8FA28A]" />,
  }
];

export const TutorialOverlay: React.FC<TutorialOverlayProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);

  if (!isOpen) return null;

  const step = TUTORIAL_STEPS[currentStep];
  const isLast = currentStep === TUTORIAL_STEPS.length - 1;

  const handleNext = () => {
    playSound('click');
    if (isLast) {
      onClose();
      setCurrentStep(0);
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  return (
    <div
      id="tutorial_modal_backdrop"
      className="fixed inset-0 bg-[#243324]/80 backdrop-blur-xs z-50 flex items-center justify-center p-4 select-none animate-fade-in"
    >
      <div
        id="tutorial_modal_card"
        className="bg-white max-w-lg w-full rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#C7D3C0] space-y-5"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#8FA28A] uppercase tracking-wider">
            Handbook Guide · Step {currentStep + 1} of {TUTORIAL_STEPS.length}
          </span>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#5A6B56] hover:text-[#243324]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Visual & Content */}
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0] flex items-center justify-center shrink-0">
            {step.icon}
          </div>
          <div className="space-y-1.5">
            <h3 className="font-extrabold text-lg text-[#243324]">
              {step.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#5A6B56] leading-relaxed">
              {step.desc}
            </p>
          </div>
        </div>

        {/* Dots Indicator & Buttons */}
        <div className="flex items-center justify-between pt-3 border-t border-[#C7D3C0]">
          <div className="flex gap-1.5">
            {TUTORIAL_STEPS.map((_, idx) => (
              <span
                key={idx}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  idx === currentStep ? 'bg-[#8FA28A] w-6' : 'bg-[#C7D3C0]'
                }`}
              />
            ))}
          </div>

          <button
            id="btn_tutorial_next"
            onClick={handleNext}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#8FA28A] hover:bg-[#7D9178] text-white text-xs font-bold shadow-md transition-all"
          >
            <span>{isLast ? 'Got it, Let\'s Play!' : 'Next Tip'}</span>
            {isLast ? <Check className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
};
