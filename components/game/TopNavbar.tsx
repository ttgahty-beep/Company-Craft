'use client';

import React from 'react';
import { CompanyState } from '@/types/game';
import {
  DollarSign,
  TrendingUp,
  Heart,
  Flame,
  Award,
  Play,
  Pause,
  FastForward,
  Volume2,
  VolumeX,
  HelpCircle,
  Save,
  Menu,
  Sparkles,
  Zap,
  LogOut,
  UserCheck
} from 'lucide-react';
import { playSound } from '@/lib/sound';

interface TopNavbarProps {
  state: CompanyState;
  onSetGameSpeed: (speed: 0 | 1 | 2 | 3) => void;
  onToggleSound: () => void;
  onOpenTutorial: () => void;
  onOpenSaveModal: () => void;
  onTriggerScenario?: () => void;
  onToggleMobileSidebar: () => void;
  currentUser?: { name: string; email: string; role?: string; isDemo?: boolean } | null;
  onSignOut?: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  state,
  onSetGameSpeed,
  onToggleSound,
  onOpenTutorial,
  onOpenSaveModal,
  onTriggerScenario,
  onToggleMobileSidebar,
  currentUser,
  onSignOut,
}) => {
  // Calculate average morale & stress
  const avgMorale = state.employees.length > 0
    ? Math.round(state.employees.reduce((acc, e) => acc + e.morale, 0) / state.employees.length)
    : 100;

  const avgStress = state.employees.length > 0
    ? Math.round(state.employees.reduce((acc, e) => acc + e.stress, 0) / state.employees.length)
    : 0;

  // Calculate daily burn rate (salaries / 30 + rent)
  const totalSalaries = state.employees.reduce((acc, e) => acc + e.salary, 0);
  const dailyBurn = Math.round(totalSalaries + state.dailyRent);

  const handleSpeedClick = (speed: 0 | 1 | 2 | 3) => {
    if (state.soundEnabled) playSound('click');
    onSetGameSpeed(speed);
  };

  return (
    <header id="app_top_navbar" className="h-16 border-b border-[#7D9178] bg-gradient-to-r from-[#7D9178] via-[#8FA28A] to-[#7D9178] text-white px-4 flex items-center justify-between gap-3 z-30 shrink-0 select-none shadow-md">
      {/* Left: Mobile Toggle & Brand / Company Identity */}
      <div className="flex items-center gap-3">
        <button
          id="btn_mobile_menu"
          onClick={onToggleMobileSidebar}
          className="lg:hidden p-2 rounded-lg hover:bg-white/15 text-white"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#F7F4ED] text-[#8FA28A] border border-[#C7D3C0] flex items-center justify-center font-black shadow-sm text-base tracking-tight">
            CC
          </div>
          <div className="hidden sm:block">
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-sm text-white leading-tight">
                {state.name || 'CompanyCraft'}
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#C8A96B] text-[#243324] shadow-xs uppercase tracking-wide border border-[#b89859]">
                Day {state.day}
              </span>
            </div>
            <p className="text-xs text-[#F7F4ED]/90 font-medium">
              CEO: {state.founderName || 'Founder'} · Lvl {state.officeLevel} Office
            </p>
          </div>
        </div>
      </div>

      {/* Center: Core KPIs (Cash, Morale, Stress, Reputation, Daily Burn) */}
      <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto py-1 no-scrollbar">
        {/* Cash Balance */}
        <div
          id="kpi_cash_pill"
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F7F4ED] text-[#243324] border border-[#C7D3C0] shadow-xs"
          title={`Liquid Cash Reserves. Daily expenses: -$${dailyBurn}/day`}
        >
          <div className="w-6 h-6 rounded-lg bg-[#8FA28A]/20 text-[#8FA28A] flex items-center justify-center font-black text-xs">
            $
          </div>
          <div>
            <div className="text-[10px] font-bold text-[#5A6B56] uppercase tracking-wider leading-none">
              Balance
            </div>
            <div className="text-xs sm:text-sm font-black text-[#243324]">
              ${state.cash.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Morale KPI */}
        <div
          id="kpi_morale_pill"
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F7F4ED] text-[#243324] border border-[#C7D3C0] shadow-xs"
          title="Team Average Morale (Influences speed and retention)"
        >
          <Heart className={`w-4 h-4 ${avgMorale > 60 ? 'text-[#8FA28A] fill-[#8FA28A]' : 'text-rose-500'}`} />
          <div>
            <div className="text-[10px] font-bold text-[#5A6B56] uppercase tracking-wider leading-none">
              Morale
            </div>
            <div className="text-xs sm:text-sm font-black text-[#243324]">
              {avgMorale}%
            </div>
          </div>
        </div>

        {/* Stress KPI */}
        <div
          id="kpi_stress_pill"
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F7F4ED] text-[#243324] border border-[#C7D3C0] shadow-xs"
          title="Team Average Stress (High stress leads to burnout!)"
        >
          <Flame className={`w-4 h-4 ${avgStress > 50 ? 'text-[#C8A96B] fill-[#C8A96B] animate-pulse' : 'text-[#8FA28A]'}`} />
          <div>
            <div className="text-[10px] font-bold text-[#5A6B56] uppercase tracking-wider leading-none">
              Stress
            </div>
            <div className="text-xs sm:text-sm font-black text-[#243324]">
              {avgStress}%
            </div>
          </div>
        </div>

        {/* Reputation KPI */}
        <div
          id="kpi_reputation_pill"
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F7F4ED] text-[#243324] border border-[#C7D3C0] shadow-xs"
          title="Market Reputation (Unlocks premium clients and top talent)"
        >
          <Award className="w-4 h-4 text-[#C8A96B]" />
          <div>
            <div className="text-[10px] font-bold text-[#5A6B56] uppercase tracking-wider leading-none">
              Reputation
            </div>
            <div className="text-xs sm:text-sm font-black text-[#243324]">
              {state.reputation}/100
            </div>
          </div>
        </div>
      </div>

      {/* Right: Simulation Speed, Audio, Save, AI Scenario trigger */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Time Speed Control Group */}
        <div className="flex items-center bg-[#243324]/20 p-1 rounded-xl border border-white/20 shadow-xs backdrop-blur-xs">
          <button
            id="btn_speed_pause"
            onClick={() => handleSpeedClick(0)}
            className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
              state.gameSpeed === 0
                ? 'bg-[#F7F4ED] text-[#243324] shadow-xs'
                : 'text-white/80 hover:text-white hover:bg-white/15'
            }`}
            title="Pause Time"
          >
            <Pause className="w-3.5 h-3.5" />
          </button>
          <button
            id="btn_speed_1x"
            onClick={() => handleSpeedClick(1)}
            className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
              state.gameSpeed === 1
                ? 'bg-[#F7F4ED] text-[#243324] shadow-xs'
                : 'text-white/80 hover:text-white hover:bg-white/15'
            }`}
            title="Normal Speed (1x)"
          >
            <Play className="w-3.5 h-3.5" />
          </button>
          <button
            id="btn_speed_2x"
            onClick={() => handleSpeedClick(2)}
            className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
              state.gameSpeed === 2
                ? 'bg-[#F7F4ED] text-[#243324] shadow-xs font-bold'
                : 'text-white/80 hover:text-white hover:bg-white/15'
            }`}
            title="Fast Speed (2x)"
          >
            <FastForward className="w-3.5 h-3.5" />
          </button>
          <button
            id="btn_speed_3x"
            onClick={() => handleSpeedClick(3)}
            className={`p-1.5 px-2 rounded-lg text-xs font-black transition-all flex items-center gap-1 ${
              state.gameSpeed === 3
                ? 'bg-[#F7F4ED] text-[#243324] shadow-xs'
                : 'text-white/80 hover:text-white hover:bg-white/15'
            }`}
            title="Super Speed (3x)"
          >
            <Zap className="w-3.5 h-3.5 text-[#C8A96B]" />
            <span>3x</span>
          </button>
        </div>

        {/* AI Dilemma Quick Trigger */}
        {onTriggerScenario && (
          <button
            id="btn_nav_trigger_scenario"
            onClick={onTriggerScenario}
            className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 shadow-xs transition-colors text-xs font-bold"
            title="Spawn a new AI business scenario"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C8A96B]" />
            <span>AI Scenario</span>
          </button>
        )}

        {/* Sound Toggle */}
        <button
          id="btn_toggle_sound"
          onClick={onToggleSound}
          className="p-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white transition-colors"
          title={state.soundEnabled ? 'Mute Sound' : 'Enable Sound'}
        >
          {state.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Tutorial Help */}
        <button
          id="btn_open_tutorial"
          onClick={onOpenTutorial}
          className="p-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white transition-colors"
          title="Game Tutorial & Handbook"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* Save / Load */}
        <button
          id="btn_open_save"
          onClick={onOpenSaveModal}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white font-bold text-xs shadow-xs transition-colors"
        >
          <Save className="w-3.5 h-3.5 text-[#F7F4ED]" />
          <span className="hidden sm:inline">Save / Load</span>
        </button>

        {/* User Account / Sign Out */}
        {currentUser && (
          <div className="flex items-center gap-1.5 pl-1 border-l border-white/20">
            <div
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/15 text-white text-xs border border-white/10"
              title={`Logged in as ${currentUser.email} (${currentUser.role || 'Executive'})`}
            >
              <UserCheck className="w-3.5 h-3.5 text-[#C8A96B]" />
              <span className="font-semibold max-w-[100px] truncate">{currentUser.name}</span>
              {currentUser.isDemo && (
                <span className="text-[10px] font-black uppercase px-1 py-0.2 bg-[#C8A96B] text-[#243324] rounded">
                  Demo
                </span>
              )}
            </div>

            {onSignOut && (
              <button
                id="btn_navbar_sign_out"
                onClick={onSignOut}
                className="flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-bold transition-colors"
                title="Sign out & return to Landing Page"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Exit</span>
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
