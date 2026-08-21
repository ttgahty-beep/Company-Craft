'use client';

import React, { useState } from 'react';
import { CompanyState, Task, TaskPriority, TaskStatus, EmployeeRole } from '@/types/game';
import { ROLE_INFO } from '@/lib/constants';
import {
  KanbanSquare,
  Plus,
  Clock,
  DollarSign,
  Award,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  UserCheck,
  Filter,
  Sparkles
} from 'lucide-react';
import { playSound } from '@/lib/sound';

interface TaskBoardProps {
  state: CompanyState;
  onAssignTask: (taskId: string, empId: string | null) => void;
  onMoveTaskStatus: (taskId: string, newStatus: TaskStatus) => void;
  onCreateTask: (newTask: Omit<Task, 'id' | 'createdAtDay' | 'progress' | 'remainingTicks' | 'status'>) => void;
  onSelectTask: (taskId: string) => void;
}

const COLUMNS: { id: TaskStatus; label: string; desc: string }[] = [
  { id: 'backlog', label: 'Backlog', desc: 'Upcoming project specs & queue' },
  { id: 'ready', label: 'Ready to Start', desc: 'Prioritized & waiting for staff' },
  { id: 'in_progress', label: 'In Progress', desc: 'Currently being actively worked' },
  { id: 'review', label: 'QA & Review', desc: 'Verification & quality checks' },
  { id: 'done', label: 'Completed', desc: 'Delivered for client payout' }
];

export const TaskBoard: React.FC<TaskBoardProps> = ({
  state,
  onAssignTask,
  onMoveTaskStatus,
  onCreateTask,
  onSelectTask,
}) => {
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // New task form state
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newRole, setNewRole] = useState<EmployeeRole>('developer');
  const [newPriority, setNewPriority] = useState<TaskPriority>('normal');
  const [newDuration, setNewDuration] = useState(14);
  const [newValue, setNewValue] = useState(2500);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    if (state.soundEnabled) playSound('click');
    onCreateTask({
      title: newTitle,
      description: newDesc || 'Standard project deliverable for company operations.',
      category: state.category,
      requiredRole: newRole,
      requiredSkill: 40,
      priority: newPriority,
      durationTicks: newDuration,
      valueOutput: newValue,
      reputationOutput: 6,
      deadlineDay: state.day + 4,
      riskOfFailure: 10,
      assignedEmployeeId: null
    });

    setNewTitle('');
    setNewDesc('');
    setIsCreateModalOpen(false);
  };

  const filteredTasks = state.tasks.filter((t) => {
    if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;
    return true;
  });

  return (
    <div id="task_board_container" className="p-6 max-w-7xl mx-auto space-y-6 select-none">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-bold text-[#8FA28A] text-xs uppercase tracking-wider">
            <KanbanSquare className="w-4 h-4 text-[#C8A96B]" />
            <span>Workflow & Pipeline</span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#243324] mt-1">
            Task Kanban Board
          </h2>
          <p className="text-[#5A6B56] text-xs mt-0.5">
            Assign staff to deliverables, manage sprint deadlines, and turn completed work into revenue.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Priority filter */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-[#F7F4ED] border border-[#C7D3C0] text-[#243324] shadow-xs outline-none"
          >
            <option value="all">All Priorities</option>
            <option value="urgent">Urgent Only</option>
            <option value="high">High Priority</option>
            <option value="normal">Normal Priority</option>
            <option value="low">Low Priority</option>
          </select>

          {/* Create Task Button */}
          <button
            id="btn_open_create_task"
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#8FA28A] hover:bg-[#7d9178] text-white font-bold text-xs shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Task Spec</span>
          </button>
        </div>
      </div>

      {/* 5-Column Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {COLUMNS.map((col) => {
          const colTasks = filteredTasks.filter((t) => t.status === col.id);

          return (
            <div
              key={col.id}
              className="bg-[#F7F4ED]/70 p-3 rounded-2xl border border-[#C7D3C0] flex flex-col justify-between min-h-[500px]"
            >
              <div>
                {/* Column Header */}
                <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#C7D3C0]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#8FA28A]" />
                    <h3 className="font-bold text-xs text-[#243324]">
                      {col.label}
                    </h3>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white text-[#243324] shadow-2xs border border-[#C7D3C0]">
                    {colTasks.length}
                  </span>
                </div>

                {/* Cards List */}
                <div className="space-y-3">
                  {colTasks.map((task) => {
                    const assignedEmployee = state.employees.find((e) => e.id === task.assignedEmployeeId);
                    const isUrgent = task.priority === 'urgent' || task.priority === 'high';

                    return (
                      <div
                        key={task.id}
                        onClick={() => onSelectTask(task.id)}
                        className={`cursor-pointer p-3.5 rounded-xl border bg-white transition-all duration-200 hover:shadow-md space-y-2.5 ${
                          isUrgent
                            ? 'border-[#C8A96B]'
                            : 'border-[#C7D3C0]'
                        }`}
                      >
                        {/* Tags */}
                        <div className="flex items-center justify-between">
                          <span
                            className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                              task.priority === 'urgent'
                                ? 'bg-rose-100 text-rose-700'
                                : task.priority === 'high'
                                ? 'bg-[#C8A96B]/20 text-[#8B6E32]'
                                : 'bg-[#F7F4ED] text-[#5A6B56] border border-[#C7D3C0]'
                            }`}
                          >
                            {task.priority}
                          </span>
                          <span className="text-[10px] text-[#5A6B56] flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#8FA28A]" />
                            Day {task.deadlineDay}
                          </span>
                        </div>

                        {/* Title */}
                        <h4 className="font-bold text-xs text-[#243324] leading-snug">
                          {task.title}
                        </h4>

                        {/* Progress Bar (if in progress or review) */}
                        {task.status === 'in_progress' && (
                          <div>
                            <div className="flex justify-between text-[10px] text-[#5A6B56] font-semibold mb-1">
                              <span>Work Done:</span>
                              <span className="text-[#8FA28A] font-bold">{Math.round(task.progress)}%</span>
                            </div>
                            <div className="w-full bg-[#ECE7DC] h-1.5 rounded-full overflow-hidden">
                              <div
                                className="bg-[#8FA28A] h-full rounded-full transition-all"
                                style={{ width: `${task.progress}%` }}
                              />
                            </div>
                          </div>
                        )}

                        {/* Value & Payout */}
                        <div className="flex items-center justify-between text-xs pt-1 border-t border-[#C7D3C0]/40">
                          <span className="font-bold text-[#8FA28A] flex items-center gap-0.5">
                            +${task.valueOutput.toLocaleString()}
                          </span>
                          <span className="text-[10px] text-[#5A6B56] flex items-center gap-1 font-medium">
                            <span>{ROLE_INFO[task.requiredRole]?.icon}</span>
                            <span>{ROLE_INFO[task.requiredRole]?.title}</span>
                          </span>
                        </div>

                        {/* Assignee Footer / Quick Assign */}
                        <div className="pt-2 border-t border-[#C7D3C0]/40 flex items-center justify-between">
                          {assignedEmployee ? (
                            <div className="flex items-center gap-1.5 text-xs text-[#243324] font-medium">
                              <span
                                className="w-5 h-5 rounded-full text-white text-[10px] font-black flex items-center justify-center shadow-xs"
                                style={{ backgroundColor: assignedEmployee.avatarColor || '#8FA28A' }}
                              >
                                {assignedEmployee.name[0]}
                              </span>
                              <span className="truncate max-w-[90px]">{assignedEmployee.name}</span>
                            </div>
                          ) : (
                            <select
                              onClick={(e) => e.stopPropagation()}
                              onChange={(e) => onAssignTask(task.id, e.target.value || null)}
                              defaultValue=""
                              className="text-[10px] py-1 px-2 rounded-lg bg-[#F7F4ED] border border-[#C7D3C0] text-[#243324] font-semibold"
                            >
                              <option value="">+ Assign Staff</option>
                              {state.employees.map((emp) => (
                                <option key={emp.id} value={emp.id}>
                                  {emp.name} ({ROLE_INFO[emp.role]?.title})
                                </option>
                              ))}
                            </select>
                          )}

                          {/* Quick Advance Button */}
                          {task.status !== 'done' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                const nextMap: Record<TaskStatus, TaskStatus> = {
                                  backlog: 'ready',
                                  ready: 'in_progress',
                                  in_progress: 'review',
                                  review: 'done',
                                  done: 'done'
                                };
                                onMoveTaskStatus(task.id, nextMap[task.status]);
                              }}
                              className="p-1 rounded-md hover:bg-[#C7D3C0]/40 text-[#5A6B56] hover:text-[#8FA28A] transition-colors"
                              title="Move to next stage"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {colTasks.length === 0 && (
                    <div className="py-8 text-center text-[#5A6B56]/70 text-xs italic">
                      No tasks in this lane
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Create Custom Task */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-[#243324]/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-[#F7F4ED] max-w-md w-full rounded-2xl p-6 shadow-2xl border border-[#C7D3C0] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-[#243324]">
                Create New Project Task
              </h3>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-[#5A6B56] hover:text-[#243324]"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#243324] mb-1">
                  Deliverable Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Enterprise Client Integration"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-[#C7D3C0] text-[#243324] outline-none focus:border-[#8FA28A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#243324] mb-1">
                  Required Role Specialist
                </label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as EmployeeRole)}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-[#C7D3C0] text-[#243324] outline-none"
                >
                  {Object.entries(ROLE_INFO).map(([key, info]) => (
                    <option key={key} value={key}>
                      {info.icon} {info.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#243324] mb-1">
                    Priority Level
                  </label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as TaskPriority)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-[#C7D3C0] text-[#243324] outline-none"
                  >
                    <option value="low">Low</option>
                    <option value="normal">Normal</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#243324] mb-1">
                    Revenue Value ($)
                  </label>
                  <input
                    type="number"
                    min={500}
                    step={100}
                    value={newValue}
                    onChange={(e) => setNewValue(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-[#C7D3C0] text-[#243324] outline-none focus:border-[#8FA28A]"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="flex-1 py-2 rounded-xl border border-[#C7D3C0] text-xs font-semibold text-[#243324] hover:bg-[#ECE7DC]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-[#8FA28A] hover:bg-[#7d9178] text-white text-xs font-bold shadow-md"
                >
                  Add to Backlog
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
