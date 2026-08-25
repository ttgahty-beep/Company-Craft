'use client';

import React from 'react';
import { CompanyState, Employee, OfficeRoom, Task } from '@/types/game';
import { ROLE_INFO } from '@/lib/constants';
import {
  X,
  User,
  Coffee,
  DollarSign,
  TrendingUp,
  Award,
  Zap,
  Heart,
  Flame,
  Shield,
  Briefcase,
  AlertTriangle,
  Building,
  CheckCircle2,
  Trash2
} from 'lucide-react';
import { playSound } from '@/lib/sound';

interface InspectorPanelProps {
  state: CompanyState;
  selectedEmployeeId: string | null;
  onSelectEmployee: (id: string | null) => void;
  selectedRoomId: string | null;
  onSelectRoom: (id: string | null) => void;
  selectedTaskId: string | null;
  onSelectTask: (id: string | null) => void;
  onSendEmployeeBreak: (empId: string) => void;
  onPromoteEmployee: (empId: string) => void;
  onGiveRaise: (empId: string) => void;
  onFireEmployee: (empId: string) => void;
  onUpgradeRoom: (roomId: string) => void;
  onAssignTask: (taskId: string, empId: string | null) => void;
}

export const InspectorPanel: React.FC<InspectorPanelProps> = ({
  state,
  selectedEmployeeId,
  onSelectEmployee,
  selectedRoomId,
  onSelectRoom,
  selectedTaskId,
  onSelectTask,
  onSendEmployeeBreak,
  onPromoteEmployee,
  onGiveRaise,
  onFireEmployee,
  onUpgradeRoom,
  onAssignTask,
}) => {
  const selectedEmployee = state.employees.find((e) => e.id === selectedEmployeeId);
  const selectedRoom = state.rooms.find((r) => r.id === selectedRoomId);
  const selectedTask = state.tasks.find((t) => t.id === selectedTaskId);

  // Close inspector
  const handleClose = () => {
    onSelectEmployee(null);
    onSelectRoom(null);
    onSelectTask(null);
  };

  return (
    <aside
      id="app_inspector_panel"
      className="w-full lg:w-80 xl:w-96 bg-[#F7F4ED] border-l border-[#C7D3C0] flex flex-col justify-between shrink-0 overflow-y-auto z-20 select-none shadow-md"
    >
      {/* 1. EMPLOYEE INSPECTOR */}
      {selectedEmployee && (
        <div className="p-4 space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold text-white shadow-sm"
                style={{ backgroundColor: selectedEmployee.avatarColor || '#8FA28A' }}
              >
                {ROLE_INFO[selectedEmployee.role]?.icon || '👤'}
              </div>
              <div>
                <h3 className="font-extrabold text-base text-[#243324] leading-tight">
                  {selectedEmployee.name}
                </h3>
                <p className="text-xs text-[#8FA28A] font-bold">
                  {ROLE_INFO[selectedEmployee.role]?.title || selectedEmployee.role}
                </p>
                <span className="inline-block mt-0.5 px-2 py-0.5 rounded text-[10px] font-bold bg-white text-[#243324] border border-[#C7D3C0] capitalize shadow-2xs">
                  Status: {selectedEmployee.status.replace('_', ' ')}
                </span>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-1.5 rounded-lg hover:bg-[#C7D3C0]/40 text-[#5A6B56] hover:text-[#243324]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Vitals: Morale, Stress, Energy */}
          <div className="p-3 bg-white rounded-xl space-y-2.5 border border-[#C7D3C0] shadow-xs">
            {/* Morale */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-[#243324] mb-1">
                <span className="flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-[#8FA28A] fill-[#8FA28A]" />
                  Morale
                </span>
                <span className="text-[#8FA28A] font-extrabold">{selectedEmployee.morale}%</span>
              </div>
              <div className="w-full bg-[#F7F4ED] h-2 rounded-full overflow-hidden border border-[#C7D3C0]/40">
                <div
                  className="bg-[#8FA28A] h-full rounded-full transition-all duration-300"
                  style={{ width: `${selectedEmployee.morale}%` }}
                />
              </div>
            </div>

            {/* Stress */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-[#243324] mb-1">
                <span className="flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-[#C8A96B]" />
                  Stress Level
                </span>
                <span className="text-[#C8A96B] font-extrabold">{selectedEmployee.stress}%</span>
              </div>
              <div className="w-full bg-[#F7F4ED] h-2 rounded-full overflow-hidden border border-[#C7D3C0]/40">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    selectedEmployee.stress > 60 ? 'bg-rose-500' : 'bg-[#C8A96B]'
                  }`}
                  style={{ width: `${selectedEmployee.stress}%` }}
                />
              </div>
            </div>

            {/* Energy */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-[#243324] mb-1">
                <span className="flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#8FA28A]" />
                  Energy
                </span>
                <span className="text-[#8FA28A] font-extrabold">{selectedEmployee.energy}%</span>
              </div>
              <div className="w-full bg-[#F7F4ED] h-2 rounded-full overflow-hidden border border-[#C7D3C0]/40">
                <div
                  className="bg-[#8FA28A] h-full rounded-full transition-all duration-300"
                  style={{ width: `${selectedEmployee.energy}%` }}
                />
              </div>
            </div>
          </div>

          {/* Performance Radar Metrics */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2.5 rounded-xl bg-white border border-[#C7D3C0] text-center shadow-xs">
              <div className="text-[10px] text-[#8FA28A] font-extrabold uppercase">Skill</div>
              <div className="text-base font-black text-[#243324]">{selectedEmployee.skillLevel}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-[#C7D3C0] text-center shadow-xs">
              <div className="text-[10px] text-[#C8A96B] font-extrabold uppercase">Speed</div>
              <div className="text-base font-black text-[#243324]">{selectedEmployee.speed}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-[#C7D3C0] text-center shadow-xs">
              <div className="text-[10px] text-[#5A6B56] font-extrabold uppercase">Reliability</div>
              <div className="text-base font-black text-[#243324]">{selectedEmployee.reliability}%</div>
            </div>
          </div>

          {/* Personality Traits */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-[#8FA28A] mb-2">
              Personality Traits
            </h4>
            <div className="space-y-1.5">
              {selectedEmployee.traits.map((trait) => (
                <div
                  key={trait.id}
                  className="p-2.5 rounded-xl bg-white border border-[#C7D3C0] text-xs shadow-xs"
                >
                  <div className="flex items-center justify-between font-extrabold text-[#243324]">
                    <span>{trait.name}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#C7D3C0]/40 text-[#243324] font-bold border border-[#C7D3C0]">
                      {trait.effectText}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5A6B56] mt-0.5">
                    {trait.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Current Task Assignment */}
          <div className="p-3 rounded-xl bg-white border border-[#C7D3C0] shadow-xs">
            <h4 className="text-xs font-bold text-[#243324] mb-1.5 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-[#8FA28A]" />
              Active Assignment
            </h4>
            {selectedEmployee.assignedTaskId ? (
              (() => {
                const assignedTask = state.tasks.find((t) => t.id === selectedEmployee.assignedTaskId);
                return assignedTask ? (
                  <div>
                    <p className="font-bold text-xs text-[#243324]">
                      {assignedTask.title}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-[#5A6B56]">
                      <span>Progress:</span>
                      <span className="font-bold text-[#8FA28A]">{Math.round(assignedTask.progress)}%</span>
                    </div>
                    <div className="w-full bg-[#F7F4ED] h-1.5 rounded-full overflow-hidden mt-1 border border-[#C7D3C0]/40">
                      <div
                        className="bg-[#8FA28A] h-full rounded-full transition-all"
                        style={{ width: `${assignedTask.progress}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-[#5A6B56]">Task completed or reassigned.</p>
                );
              })()
            ) : (
              <p className="text-xs text-[#5A6B56]">
                Currently idle. Assign a task in the Task Board to generate revenue.
              </p>
            )}
          </div>

          {/* Quick Management Actions */}
          <div className="space-y-2 pt-2 border-t border-[#C7D3C0]">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#8FA28A]">
              Management Controls
            </h4>

            <button
              id="btn_inspector_coffee_break"
              onClick={() => onSendEmployeeBreak(selectedEmployee.id)}
              className="w-full py-2 px-3 rounded-xl bg-[#F7F4ED] hover:bg-[#eae5d8] text-[#243324] font-bold text-xs flex items-center justify-center gap-2 transition-colors border border-[#C7D3C0] shadow-xs"
            >
              <Coffee className="w-4 h-4 text-[#C8A96B]" />
              <span>Send to Break Room (Rest & Chill)</span>
            </button>

            <button
              id="btn_inspector_give_raise"
              onClick={() => onGiveRaise(selectedEmployee.id)}
              className="w-full py-2 px-3 rounded-xl bg-[#C8A96B] hover:bg-[#b89859] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors border border-[#b89859] shadow-xs"
            >
              <DollarSign className="w-4 h-4" />
              <span>Give 10% Pay Raise (+15 Morale)</span>
            </button>

            <button
              id="btn_inspector_promote"
              onClick={() => onPromoteEmployee(selectedEmployee.id)}
              className="w-full py-2 px-3 rounded-xl bg-[#8FA28A] hover:bg-[#7d9178] text-white font-extrabold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <Award className="w-4 h-4" />
              <span>Promote Specialist ($500 Bonus)</span>
            </button>

            <button
              id="btn_inspector_fire"
              onClick={() => onFireEmployee(selectedEmployee.id)}
              className="w-full py-1.5 px-3 rounded-xl text-rose-700 hover:bg-rose-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Terminate Employment</span>
            </button>
          </div>
        </div>
      )}

      {/* 2. ROOM INSPECTOR */}
      {selectedRoom && !selectedEmployee && (
        <div className="p-4 space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#C7D3C0]/40 border border-[#C7D3C0] flex items-center justify-center text-2xl shadow-xs">
                🏢
              </div>
              <div>
                <h3 className="font-extrabold text-base text-[#243324] leading-tight">
                  {selectedRoom.name}
                </h3>
                <span className="inline-block mt-0.5 px-2 py-0.5 rounded text-[10px] font-bold bg-white text-[#8FA28A] border border-[#C7D3C0] shadow-2xs">
                  Level {selectedRoom.level} Room
                </span>
              </div>
            </div>
            <button onClick={handleClose} className="p-1.5 rounded-lg hover:bg-[#C7D3C0]/40 text-[#5A6B56]">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3 bg-white rounded-xl space-y-2 text-xs border border-[#C7D3C0] shadow-xs">
            <div className="flex justify-between">
              <span className="text-[#5A6B56] font-medium">Staff Capacity:</span>
              <span className="font-bold text-[#243324]">{selectedRoom.capacity} People</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5A6B56] font-medium">Zone Type:</span>
              <span className="font-bold capitalize text-[#8FA28A]">{selectedRoom.type.replace('_', ' ')}</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-[#8FA28A] mb-1.5">
              Room Perk & Function
            </h4>
            <p className="text-xs text-[#243324] leading-relaxed bg-white p-3 rounded-xl border border-[#C7D3C0] shadow-xs">
              {selectedRoom.perkDescription}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-[#8FA28A] mb-2">
              Furniture & Workstations ({selectedRoom.furniture.length})
            </h4>
            <div className="space-y-1 max-h-48 overflow-y-auto">
              {selectedRoom.furniture.map((item) => (
                <div key={item.id} className="flex items-center gap-2 p-2 rounded-xl bg-white border border-[#C7D3C0] text-xs shadow-xs">
                  <span>{item.icon}</span>
                  <span className="font-bold text-[#243324]">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#C7D3C0]">
            <button
              id="btn_upgrade_room"
              onClick={() => onUpgradeRoom(selectedRoom.id)}
              disabled={state.cash < selectedRoom.upgradeCost}
              className={`w-full py-2.5 px-3 rounded-xl font-extrabold text-xs flex items-center justify-center gap-2 transition-all ${
                state.cash >= selectedRoom.upgradeCost
                  ? 'bg-[#8FA28A] hover:bg-[#7d9178] text-white shadow-sm'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Building className="w-4 h-4" />
              <span>Upgrade Room (${selectedRoom.upgradeCost.toLocaleString()})</span>
            </button>
          </div>
        </div>
      )}

      {/* 3. TASK INSPECTOR */}
      {selectedTask && !selectedEmployee && !selectedRoom && (
        <div className="p-4 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-white text-[#8FA28A] border border-[#C7D3C0] shadow-2xs">
                {selectedTask.priority} Priority
              </span>
              <h3 className="font-extrabold text-base text-[#243324] mt-1 leading-snug">
                {selectedTask.title}
              </h3>
            </div>
            <button onClick={handleClose} className="p-1.5 rounded-lg hover:bg-[#C7D3C0]/40 text-[#5A6B56]">
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-[#243324] leading-relaxed bg-white p-3 rounded-xl border border-[#C7D3C0] shadow-xs">
            {selectedTask.description}
          </p>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-white border border-[#C7D3C0] shadow-xs">
              <div className="text-[#5A6B56] text-[10px] uppercase font-bold">Revenue Value</div>
              <div className="text-sm font-black text-[#8FA28A]">
                +${selectedTask.valueOutput.toLocaleString()}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-[#C7D3C0] shadow-xs">
              <div className="text-[#5A6B56] text-[10px] uppercase font-bold">Reputation</div>
              <div className="text-sm font-black text-[#C8A96B]">
                +{selectedTask.reputationOutput} Pts
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-[#C7D3C0] shadow-xs">
              <div className="text-[#5A6B56] text-[10px] uppercase font-bold">Skill Needed</div>
              <div className="text-sm font-black text-[#243324]">
                {selectedTask.requiredSkill}/100
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-[#C7D3C0] shadow-xs">
              <div className="text-[#5A6B56] text-[10px] uppercase font-bold">Deadline</div>
              <div className="text-sm font-black text-[#C8A96B]">
                Day {selectedTask.deadlineDay}
              </div>
            </div>
          </div>

          {/* Assignee Selection */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-[#8FA28A] mb-2">
              Assign Employee
            </h4>
            <div className="space-y-1.5 max-h-48 overflow-y-auto">
              {state.employees.map((emp) => {
                const isAssigned = selectedTask.assignedEmployeeId === emp.id;
                const roleMatch = emp.role === selectedTask.requiredRole;

                return (
                  <button
                    key={emp.id}
                    onClick={() => onAssignTask(selectedTask.id, isAssigned ? null : emp.id)}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-xs font-bold border transition-all ${
                      isAssigned
                        ? 'bg-[#8FA28A] text-white border-[#8FA28A] shadow-sm'
                        : 'bg-white text-[#243324] border-[#C7D3C0] hover:bg-[#F7F4ED] shadow-xs'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span>{ROLE_INFO[emp.role]?.icon || '👤'}</span>
                      <span className="truncate">{emp.name}</span>
                      {roleMatch && (
                        <span className="text-[9px] px-1 py-0.5 rounded bg-[#C7D3C0]/40 text-[#243324] font-extrabold border border-[#C7D3C0]">
                          Match
                        </span>
                      )}
                    </div>
                    <span>{isAssigned ? 'Assigned ✓' : 'Assign'}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 4. DEFAULT OVERVIEW (Nothing selected) */}
      {!selectedEmployee && !selectedRoom && !selectedTask && (
        <div className="p-4 space-y-4">
          <div>
            <h2 className="font-extrabold text-base text-[#243324]">
              Company Diagnostic
            </h2>
            <p className="text-xs text-[#5A6B56] font-medium">
              Select an employee, desk, or room in the 2D office to inspect.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="p-3.5 bg-white rounded-xl space-y-2.5 text-xs border border-[#C7D3C0] shadow-xs">
            <div className="flex items-baseline justify-between font-medium gap-2">
              <span className="text-[#5A6B56] shrink-0">Lifetime Revenue</span>
              <span className="flex-1 border-b border-dotted border-[#C7D3C0]/80 min-w-4 mb-1" />
              <span className="font-black text-[#8FA28A] shrink-0">${state.lifetimeRevenue.toLocaleString()}</span>
            </div>
            <div className="flex items-baseline justify-between font-medium gap-2">
              <span className="text-[#5A6B56] shrink-0">Completed Projects</span>
              <span className="flex-1 border-b border-dotted border-[#C7D3C0]/80 min-w-4 mb-1" />
              <span className="font-black text-[#243324] shrink-0">
                {state.tasks.filter((t) => t.status === 'done').length} Deliverables
              </span>
            </div>
            <div className="flex items-baseline justify-between font-medium gap-2">
              <span className="text-[#5A6B56] shrink-0">Daily Office Rent</span>
              <span className="flex-1 border-b border-dotted border-[#C7D3C0]/80 min-w-4 mb-1" />
              <span className="font-bold text-[#C8A96B] shrink-0">-${state.dailyRent}/day</span>
            </div>
            <div className="flex items-baseline justify-between font-medium gap-2">
              <span className="text-[#5A6B56] shrink-0">Total Payroll</span>
              <span className="flex-1 border-b border-dotted border-[#C7D3C0]/80 min-w-4 mb-1" />
              <span className="font-bold text-[#C8A96B] shrink-0">
                -${state.employees.reduce((acc, e) => acc + e.salary, 0)}/day
              </span>
            </div>
          </div>

          {/* Quick Pro-Tip */}
          <div className="p-4 rounded-xl bg-white border border-[#C7D3C0] text-xs shadow-xs">
            <div className="font-extrabold text-[#8FA28A] flex items-center gap-1.5 mb-1.5">
              <span>💡</span>
              <span className="text-xs">Founder Tip</span>
            </div>
            <p className="text-[#243324] text-xs leading-relaxed font-medium">
              Match employee roles to task requirements for +25% productivity and minimal failure risk. If stress climbs above 60%, click on the staff member and give them a break in the Kitchen!
            </p>
          </div>
        </div>
      )}
    </aside>
  );
};
