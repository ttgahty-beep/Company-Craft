'use client';

import React from 'react';
import {
  Building2,
  UserPlus,
  KanbanSquare,
  Layers,
  Bot,
  BarChart3,
  Trophy,
  History,
  AlertCircle
} from 'lucide-react';
import { CompanyState } from '@/types/game';

export type ActiveTab =
  | 'office'
  | 'hiring'
  | 'tasks'
  | 'departments'
  | 'advisor'
  | 'analytics'
  | 'milestones'
  | 'logs';

interface SidebarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  state: CompanyState;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  state,
  isOpenMobile,
  onCloseMobile,
}) => {
  const pendingTasksCount = state.tasks.filter((t) => t.status === 'ready' || t.status === 'backlog').length;
  const inProgressTasksCount = state.tasks.filter((t) => t.status === 'in_progress').length;
  const activeScenariosCount = state.activeScenario ? 1 : 0;
  const uncompletedMilestonesCount = state.milestones.filter((m) => !m.completed).length;

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode; badge?: string | number; badgeColor?: string }[] = [
    {
      id: 'office',
      label: '2D Office Floor',
      icon: <Building2 className="w-4 h-4" />,
      badge: `${state.employees.length} Staff`,
      badgeColor: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
    },
    {
      id: 'hiring',
      label: 'Recruitment & Hiring',
      icon: <UserPlus className="w-4 h-4" />,
    },
    {
      id: 'tasks',
      label: 'Task Kanban Board',
      icon: <KanbanSquare className="w-4 h-4" />,
      badge: inProgressTasksCount > 0 ? `${inProgressTasksCount} Active` : pendingTasksCount > 0 ? `${pendingTasksCount} Queued` : undefined,
      badgeColor: inProgressTasksCount > 0 ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300' : 'bg-slate-100 text-slate-700 dark:bg-slate-800'
    },
    {
      id: 'departments',
      label: 'Departments & Tools',
      icon: <Layers className="w-4 h-4" />,
    },
    {
      id: 'advisor',
      label: 'AI Advisor & Dilemmas',
      icon: <Bot className="w-4 h-4" />,
      badge: activeScenariosCount > 0 ? 'Urgent!' : undefined,
      badgeColor: activeScenariosCount > 0 ? 'bg-rose-500 text-white animate-pulse' : undefined
    },
    {
      id: 'analytics',
      label: 'Reports & Analytics',
      icon: <BarChart3 className="w-4 h-4" />,
    },
    {
      id: 'milestones',
      label: 'Company Milestones',
      icon: <Trophy className="w-4 h-4" />,
      badge: `${state.milestones.filter((m) => m.completed).length}/${state.milestones.length}`,
      badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
    },
    {
      id: 'logs',
      label: 'Activity Logs',
      icon: <History className="w-4 h-4" />,
    }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        id="app_sidebar"
        className={`fixed lg:static top-0 bottom-0 left-0 w-64 bg-gradient-to-b from-[#8FA28A] via-[#8FA28A]/85 to-[#7D9178] border-r border-[#7D9178] z-40 flex flex-col justify-between transition-transform duration-200 ease-in-out shadow-lg ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Navigation Items */}
        <div className="p-3 space-y-1.5 overflow-y-auto">
          <div className="px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider text-[#F7F4ED]/80">
            Operations
          </div>

          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav_tab_${item.id}`}
                onClick={() => {
                  onSelectTab(item.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-[#F7F4ED] text-[#243324] shadow-md scale-[1.02] border border-[#C7D3C0]'
                    : 'text-white/90 hover:text-white hover:bg-white/15'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <span className={isActive ? 'text-[#8FA28A]' : 'text-[#F7F4ED]/90'}>
                    {item.icon}
                  </span>
                  <span className="whitespace-nowrap">{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`ml-2 px-2 py-0.5 rounded-full text-[10px] font-black whitespace-nowrap ${
                      isActive ? 'bg-[#C8A96B] text-[#243324] border border-[#b89859]' : 'bg-white/20 text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Quick Mini-Alert / Status Card */}
        <div className="p-3 border-t border-[#C7D3C0]/40 bg-[#F7F4ED]/10 backdrop-blur-xs">
          {state.activeScenario ? (
            <div
              onClick={() => onSelectTab('advisor')}
              className="cursor-pointer p-3 rounded-xl bg-[#C8A96B] text-[#243324] shadow-md hover:opacity-95 transition-opacity border border-[#b89859]"
            >
              <div className="flex items-center gap-1.5 font-black text-xs">
                <AlertCircle className="w-3.5 h-3.5 text-[#243324]" />
                <span>Decision Required!</span>
              </div>
              <p className="text-[11px] mt-1 line-clamp-2 text-[#243324]/90 font-medium leading-snug">
                {state.activeScenario.title}
              </p>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-[#F7F4ED] border border-[#C7D3C0] text-xs shadow-xs text-[#243324]">
              <div className="font-extrabold text-[#8FA28A] flex items-center justify-between">
                <span>Office Level {state.officeLevel}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#C7D3C0]/50 text-[#243324] font-bold border border-[#C7D3C0]">Stable</span>
              </div>
              <p className="text-[11px] mt-1 leading-tight text-[#5A6B56]">
                Keep daily profit positive to unlock office expansion & new floors.
              </p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
