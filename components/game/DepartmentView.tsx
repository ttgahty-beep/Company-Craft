'use client';

import React from 'react';
import { CompanyState, Department, DepartmentUpgrade } from '@/types/game';
import { ROLE_INFO } from '@/lib/constants';
import {
  Layers,
  Sparkles,
  Zap,
  TrendingUp,
  Award,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { playSound } from '@/lib/sound';

interface DepartmentViewProps {
  state: CompanyState;
  onUnlockUpgrade: (deptId: string, upgradeId: string) => void;
  onAppointManager: (deptId: string, empId: string | null) => void;
}

export const DepartmentView: React.FC<DepartmentViewProps> = ({
  state,
  onUnlockUpgrade,
  onAppointManager,
}) => {
  return (
    <div id="department_view_container" className="p-6 max-w-7xl mx-auto space-y-6 select-none">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-bold text-[#8FA28A] text-xs uppercase tracking-wider">
            <Layers className="w-4 h-4 text-[#C8A96B]" />
            <span>Organizational Scaling</span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#243324] mt-1">
            Department Management & Automation
          </h2>
          <p className="text-[#5A6B56] text-xs mt-0.5">
            Upgrade department software tools, appoint managers, and unlock compound efficiency perks.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-[#F7F4ED] p-3 rounded-2xl border border-[#C7D3C0]">
          <div>
            <div className="text-[11px] font-semibold text-[#8FA28A]">Total Headcount</div>
            <div className="text-lg font-bold text-[#243324]">{state.employees.length} Specialists</div>
          </div>
        </div>
      </div>

      {/* Department Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {state.departments.map((dept) => {
          const deptEmployees = state.employees.filter((e) => e.departmentId === dept.id || e.role === dept.role);
          const manager = state.employees.find((e) => e.id === dept.managerId);
          const unlockedCount = dept.upgrades.filter((u) => u.unlocked).length;

          return (
            <div
              key={dept.id}
              id={`dept_card_${dept.id}`}
              className="bg-white p-5 rounded-2xl border border-[#C7D3C0] shadow-sm flex flex-col justify-between space-y-4"
            >
              <div>
                {/* Department Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#F7F4ED] text-[#8FA28A] border border-[#C7D3C0] flex items-center justify-center text-2xl">
                      {dept.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-[#243324] leading-tight">
                        {dept.name}
                      </h3>
                      <p className="text-[11px] text-[#5A6B56] mt-0.5">
                        {deptEmployees.length} active staff members
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#F7F4ED] text-[#8FA28A] border border-[#C7D3C0]">
                    Lvl {dept.level}
                  </span>
                </div>

                <p className="text-xs text-[#5A6B56] mt-3 leading-relaxed">
                  {dept.description}
                </p>

                {/* Manager Appointment */}
                <div className="mt-3.5 p-2.5 rounded-xl bg-[#F7F4ED] border border-[#C7D3C0]">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-[#243324] flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-[#C8A96B]" />
                      Department Lead
                    </span>
                  </div>
                  <select
                    value={dept.managerId || ''}
                    onChange={(e) => onAppointManager(dept.id, e.target.value || null)}
                    className="w-full text-xs py-1.5 px-2 rounded-lg bg-white border border-[#C7D3C0] text-[#243324] font-semibold outline-none"
                  >
                    <option value="">No Manager Appointed</option>
                    {state.employees.map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name} ({ROLE_INFO[emp.role]?.title}) - Skill {emp.skillLevel}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Automation & Tool Upgrades */}
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#5A6B56]">
                      Tool Upgrades ({unlockedCount}/{dept.upgrades.length})
                    </h4>
                  </div>

                  <div className="space-y-1.5">
                    {dept.upgrades.map((upgrade: DepartmentUpgrade) => {
                      const canAfford = state.cash >= upgrade.cost;

                      return (
                        <div
                          key={upgrade.id}
                          className={`p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 transition-all ${
                            upgrade.unlocked
                              ? 'bg-[#F7F4ED] border-[#8FA28A] text-[#243324]'
                              : 'bg-white border-[#C7D3C0] text-[#243324]'
                          }`}
                        >
                          <div className="truncate">
                            <div className="flex items-center gap-1.5 font-bold">
                              {upgrade.unlocked ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#8FA28A] shrink-0" />
                              ) : (
                                <Zap className="w-3.5 h-3.5 text-[#C8A96B] shrink-0" />
                              )}
                              <span className="truncate">{upgrade.name}</span>
                            </div>
                            <p className="text-[10px] text-[#5A6B56] mt-0.5 truncate">
                              {upgrade.description}
                            </p>
                          </div>

                          {upgrade.unlocked ? (
                            <span className="text-[10px] font-bold text-[#8FA28A] shrink-0">
                              Active
                            </span>
                          ) : (
                            <button
                              id={`btn_unlock_${upgrade.id}`}
                              onClick={() => {
                                if (canAfford) {
                                  if (state.soundEnabled) playSound('level_up');
                                  onUnlockUpgrade(dept.id, upgrade.id);
                                } else {
                                  if (state.soundEnabled) playSound('error');
                                }
                              }}
                              disabled={!canAfford}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 transition-all ${
                                canAfford
                                  ? 'bg-[#8FA28A] hover:bg-[#7d9178] text-white shadow-xs'
                                  : 'bg-[#ECE7DC] text-[#5A6B56] cursor-not-allowed border border-[#C7D3C0]'
                              }`}
                            >
                              ${upgrade.cost.toLocaleString()}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
