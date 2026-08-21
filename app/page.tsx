'use client';

import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  CompanyState,
  Employee,
  Task,
  Scenario,
  ScenarioOption,
  BusinessCategoryId,
  TaskStatus
} from '@/types/game';
import {
  BUSINESS_CATEGORIES,
  INITIAL_DEPARTMENTS,
  INITIAL_OFFICE_ROOMS,
  INITIAL_MILESTONES,
  TASK_TEMPLATES_BY_CATEGORY,
  BUILTIN_SCENARIOS,
  ROLE_INFO
} from '@/lib/constants';
import { playSound } from '@/lib/sound';

// Components
import { TopNavbar } from '@/components/game/TopNavbar';
import { Sidebar, ActiveTab } from '@/components/game/Sidebar';
import { OfficeCanvas } from '@/components/game/OfficeCanvas';
import { InspectorPanel } from '@/components/game/InspectorPanel';
import { HiringView } from '@/components/game/HiringView';
import { TaskBoard } from '@/components/game/TaskBoard';
import { DepartmentView } from '@/components/game/DepartmentView';
import { AIAdvisorView } from '@/components/game/AIAdvisorView';
import { AnalyticsView } from '@/components/game/AnalyticsView';
import { MilestonesView } from '@/components/game/MilestonesView';
import { ActivityLogsView } from '@/components/game/ActivityLogsView';
import { ScenarioModal } from '@/components/game/ScenarioModal';
import { SetupModal } from '@/components/game/SetupModal';
import { TutorialOverlay } from '@/components/game/TutorialOverlay';
import { GameOverModal } from '@/components/game/GameOverModal';
import { SaveLoadModal } from '@/components/game/SaveLoadModal';
import { LandingPage, AuthUser } from '@/components/landing/LandingPage';

export default function GamePage() {
  // Authentication & Session State
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);

  // Initial Company Setup State
  const [hasStarted, setHasStarted] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('office');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Inspector Selection State
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  // Modals
  const [isTutorialOpen, setIsTutorialOpen] = useState(false);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);

  // Main Game State
  const [gameState, setGameState] = useState<CompanyState>(() => {
    const defaultCategoryTasks = TASK_TEMPLATES_BY_CATEGORY['software_startup'] || [];
    const initialTasks: Task[] = defaultCategoryTasks.map((t, idx) => ({
      ...t,
      id: `task_init_${idx}_${Date.now()}`,
      createdAtDay: 1,
      progress: 0,
      remainingTicks: t.durationTicks,
      status: idx === 0 ? ('in_progress' as TaskStatus) : idx === 1 ? ('ready' as TaskStatus) : ('backlog' as TaskStatus),
      assignedEmployeeId: idx === 0 ? 'emp_1' : null
    }));

    const starterEmployees: Employee[] = [
      {
        id: 'emp_1',
        name: 'Jordan Miller',
        avatar: '',
        avatarColor: '#3b82f6',
        role: 'developer',
        roleTitle: 'Senior Fullstack Dev',
        departmentId: 'dept_dev',
        assignedDeskId: 'desk_1',
        assignedTaskId: initialTasks[0]?.id || null,
        skillLevel: 65,
        speed: 60,
        reliability: 80,
        salary: 120,
        stress: 10,
        morale: 90,
        energy: 100,
        status: 'working',
        traits: [
          {
            id: 'trait_flow',
            name: 'Flow State',
            description: 'Works 20% faster when coding software features.',
            type: 'positive',
            speedMod: 1.2,
            stressMod: 1.0,
            moraleMod: 1.0,
            salaryMod: 1.0,
            qualityMod: 1.0,
            effectText: '+20% Speed'
          }
        ],
        tasksCompletedCount: 0,
        totalRevenueGenerated: 0,
        daysAtCompany: 1,
        x: 350,
        y: 190,
        targetX: 350,
        targetY: 190
      },
      {
        id: 'emp_2',
        name: 'Sasha Vance',
        avatar: '',
        avatarColor: '#ec4899',
        role: 'designer',
        roleTitle: 'Product Designer',
        departmentId: 'dept_dev',
        assignedDeskId: 'desk_2',
        assignedTaskId: null,
        skillLevel: 55,
        speed: 55,
        reliability: 75,
        salary: 95,
        stress: 5,
        morale: 95,
        energy: 100,
        status: 'idle',
        traits: [
          {
            id: 'trait_creative',
            name: 'Perfectionist',
            description: 'Produces higher output quality but takes slightly longer.',
            type: 'neutral',
            speedMod: 0.9,
            stressMod: 1.0,
            moraleMod: 1.0,
            salaryMod: 1.0,
            qualityMod: 1.2,
            effectText: '+20% Quality, -10% Speed'
          }
        ],
        tasksCompletedCount: 0,
        totalRevenueGenerated: 0,
        daysAtCompany: 1,
        x: 420,
        y: 190,
        targetX: 420,
        targetY: 190
      }
    ];

    return {
      id: `company_${Date.now()}`,
      name: 'Apex Innovations',
      founderName: 'Alex',
      category: 'software_startup',
      difficulty: 'normal',
      day: 1,
      gameTimeSec: 0,
      gameSpeed: 1,
      cash: 20000,
      lifetimeRevenue: 0,
      reputation: 50,
      officeLevel: 1,
      dailyRent: 150,
      employees: starterEmployees,
      tasks: initialTasks,
      departments: INITIAL_DEPARTMENTS,
      rooms: INITIAL_OFFICE_ROOMS,
      financialHistory: [
        {
          day: 1,
          revenue: 0,
          expenses: 0,
          profit: 0,
          cashEnding: 20000,
          moraleAverage: 92,
          stressAverage: 8,
          tasksCompleted: 0,
          employeeCount: 2
        }
      ],
      activeScenario: null,
      scenarioHistory: [],
      milestones: INITIAL_MILESTONES,
      logs: [
        {
          id: 'log_0',
          day: 1,
          time: '9:00 AM',
          text: 'Company incorporated! Office doors officially open for business.',
          type: 'info'
        }
      ],
      tutorialStep: 1,
      tutorialActive: false,
      soundEnabled: true,
      isGameOver: false,
      gameOverReason: null
    };
  });

  const tickRef = useRef(0);

  // START COMPANY
  const handleStartCompany = (config: {
    name: string;
    founderName: string;
    category: BusinessCategoryId;
    difficulty: 'easy' | 'normal' | 'hard';
  }) => {
    const cashMap = {
      easy: 35000,
      normal: 20000,
      hard: 10000
    };

    const newTasks: Task[] = (TASK_TEMPLATES_BY_CATEGORY[config.category] || []).map((t, idx) => ({
      ...t,
      id: `task_${Date.now()}_${idx}`,
      createdAtDay: 1,
      progress: 0,
      remainingTicks: t.durationTicks,
      status: idx === 0 ? ('in_progress' as TaskStatus) : ('backlog' as TaskStatus),
      assignedEmployeeId: idx === 0 ? 'emp_1' : null
    }));

    setGameState((prev) => ({
      ...prev,
      name: config.name,
      founderName: config.founderName,
      category: config.category,
      difficulty: config.difficulty,
      cash: cashMap[config.difficulty],
      tasks: newTasks
    }));

    setHasStarted(true);
    setIsTutorialOpen(true);
  };

  // TRIGGER AI SCENARIO
  const handleTriggerScenario = async () => {
    if (gameState.activeScenario) return;

    try {
      const res = await fetch('/api/scenario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyState: {
            name: gameState.name,
            founderName: gameState.founderName,
            category: gameState.category,
            day: gameState.day,
            cash: gameState.cash,
            reputation: gameState.reputation,
            employees: gameState.employees.map((e) => ({
              name: e.name,
              role: e.role,
              stress: e.stress,
              morale: e.morale,
              salary: e.salary
            })),
            tasks: gameState.tasks.map((t) => ({
              title: t.title,
              status: t.status,
              priority: t.priority
            }))
          }
        })
      });

      const data = await res.json();
      const scenario = data?.scenario || (data?.title ? data : null);
      if (scenario && scenario.title) {
        setGameState((prev) => ({
          ...prev,
          activeScenario: scenario
        }));
        if (gameState.soundEnabled) playSound('alert');
      }
    } catch (e) {
      console.warn('Fallback scenario activated:', e);
      const fallback = BUILTIN_SCENARIOS[Math.floor(Math.random() * BUILTIN_SCENARIOS.length)];
      setGameState((prev) => ({ ...prev, activeScenario: { ...fallback, id: `sc_fb_${Date.now()}` } }));
      if (gameState.soundEnabled) playSound('alert');
    }
  };

  // RESOLVE SCENARIO
  const handleResolveScenario = (chosenOption: ScenarioOption) => {
    if (!gameState.activeScenario) return;

    const effects = chosenOption.previewEffects || {};
    const cashDelta = effects.cash || 0;
    const moraleDelta = effects.morale || 0;
    const stressDelta = effects.stress || 0;
    const repDelta = effects.reputation || 0;

    setGameState((prev) => {
      const newCash = Math.max(0, prev.cash + cashDelta);
      const newRep = Math.min(100, Math.max(0, prev.reputation + repDelta));

      const updatedEmployees = prev.employees.map((emp) => ({
        ...emp,
        morale: Math.min(100, Math.max(0, emp.morale + moraleDelta)),
        stress: Math.min(100, Math.max(0, emp.stress + stressDelta))
      }));

      const newHistoryItem = {
        scenario: prev.activeScenario!,
        chosenOption,
        day: prev.day
      };

      const newLog = {
        id: `log_scen_${Date.now()}`,
        day: prev.day,
        time: '12:00 PM',
        text: `Scenario: "${prev.activeScenario!.title}" -> Choice: ${chosenOption.label}`,
        type: (cashDelta >= 0 ? 'success' : 'warning') as 'success' | 'warning'
      };

      return {
        ...prev,
        cash: newCash,
        reputation: newRep,
        employees: updatedEmployees,
        activeScenario: null,
        scenarioHistory: [newHistoryItem, ...prev.scenarioHistory],
        logs: [newLog, ...prev.logs]
      };
    });
  };

  // HIRE CANDIDATE
  const handleHireCandidate = (candidate: Omit<Employee, 'id' | 'assignedTaskId' | 'assignedDeskId' | 'status' | 'x' | 'y' | 'targetX' | 'targetY' | 'tasksCompletedCount' | 'totalRevenueGenerated' | 'daysAtCompany'>) => {
    const newId = `emp_${Date.now()}`;
    const deskCount = gameState.employees.length;
    const spawnX = 350 + (deskCount % 4) * 70;
    const spawnY = 190 + Math.floor(deskCount / 4) * 80;

    const newEmp: Employee = {
      ...candidate,
      id: newId,
      assignedTaskId: null,
      assignedDeskId: `desk_${deskCount + 1}`,
      status: 'idle',
      tasksCompletedCount: 0,
      totalRevenueGenerated: 0,
      daysAtCompany: 1,
      x: spawnX,
      y: spawnY,
      targetX: spawnX,
      targetY: spawnY
    };

    setGameState((prev) => ({
      ...prev,
      employees: [...prev.employees, newEmp],
      logs: [
        {
          id: `log_hire_${Date.now()}`,
          day: prev.day,
          time: '10:00 AM',
          text: `Hired ${newEmp.name} as ${newEmp.roleTitle} ($${newEmp.salary}/day).`,
          type: 'success'
        },
        ...prev.logs
      ]
    }));
  };

  // ASSIGN TASK
  const handleAssignTask = (taskId: string, empId: string | null) => {
    setGameState((prev) => {
      const updatedTasks = prev.tasks.map((t) => {
        if (t.id === taskId) {
          return {
            ...t,
            assignedEmployeeId: empId,
            status: empId ? ('in_progress' as TaskStatus) : ('ready' as TaskStatus)
          };
        }
        if (empId && t.assignedEmployeeId === empId && t.id !== taskId) {
          return { ...t, assignedEmployeeId: null, status: 'ready' as TaskStatus };
        }
        return t;
      });

      const updatedEmployees = prev.employees.map((e) => {
        if (e.id === empId) {
          return {
            ...e,
            assignedTaskId: taskId,
            status: 'working' as const,
            speechBubble: { text: 'Starting sprint! 🚀', expiresAt: Date.now() + 4000 }
          };
        }
        if (e.assignedTaskId === taskId && e.id !== empId) {
          return { ...e, assignedTaskId: null, status: 'idle' as const };
        }
        return e;
      });

      return {
        ...prev,
        tasks: updatedTasks,
        employees: updatedEmployees
      };
    });
  };

  // MOVE TASK STATUS
  const handleMoveTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    setGameState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    }));
  };

  // CREATE TASK
  const handleCreateTask = (newTaskData: Omit<Task, 'id' | 'createdAtDay' | 'progress' | 'remainingTicks' | 'status'>) => {
    const newTask: Task = {
      ...newTaskData,
      id: `task_${Date.now()}`,
      createdAtDay: gameState.day,
      progress: 0,
      remainingTicks: newTaskData.durationTicks,
      status: 'backlog'
    };

    setGameState((prev) => ({
      ...prev,
      tasks: [newTask, ...prev.tasks],
      logs: [
        {
          id: `log_task_${Date.now()}`,
          day: prev.day,
          time: '11:00 AM',
          text: `Created task spec: "${newTask.title}" (+$${newTask.valueOutput}).`,
          type: 'info'
        },
        ...prev.logs
      ]
    }));
  };

  // SEND EMPLOYEE ON BREAK
  const handleSendEmployeeBreak = (empId: string) => {
    setGameState((prev) => {
      const updatedEmployees = prev.employees.map((e) => {
        if (e.id === empId) {
          return {
            ...e,
            status: 'on_break' as const,
            targetX: 130,
            targetY: 420,
            speechBubble: { text: 'Coffee break! ☕', expiresAt: Date.now() + 5000 }
          };
        }
        return e;
      });

      return { ...prev, employees: updatedEmployees };
    });
    if (gameState.soundEnabled) playSound('click');
  };

  // GIVE PAY RAISE
  const handleGiveRaise = (empId: string) => {
    setGameState((prev) => {
      const updatedEmployees = prev.employees.map((e) => {
        if (e.id === empId) {
          return {
            ...e,
            salary: Math.round(e.salary * 1.1),
            morale: Math.min(100, e.morale + 15),
            speechBubble: { text: 'Thank you for the raise! 💰', expiresAt: Date.now() + 4000 }
          };
        }
        return e;
      });
      return { ...prev, employees: updatedEmployees };
    });
    if (gameState.soundEnabled) playSound('cash');
  };

  // PROMOTE EMPLOYEE
  const handlePromoteEmployee = (empId: string) => {
    if (gameState.cash < 500) {
      if (gameState.soundEnabled) playSound('error');
      alert('Requires $500 bonus pool to promote specialist!');
      return;
    }

    setGameState((prev) => {
      const updatedEmployees = prev.employees.map((e) => {
        if (e.id === empId) {
          return {
            ...e,
            skillLevel: Math.min(100, e.skillLevel + 12),
            speed: Math.min(100, e.speed + 10),
            morale: 100,
            speechBubble: { text: 'Promoted to Lead! 🏆', expiresAt: Date.now() + 5000 }
          };
        }
        return e;
      });

      return {
        ...prev,
        cash: prev.cash - 500,
        employees: updatedEmployees,
        logs: [
          {
            id: `log_promo_${Date.now()}`,
            day: prev.day,
            time: '2:00 PM',
            text: `Promoted specialist ($500 bonus). Skills and speed boosted.`,
            type: 'success'
          },
          ...prev.logs
        ]
      };
    });
    if (gameState.soundEnabled) playSound('level_up');
  };

  // FIRE EMPLOYEE
  const handleFireEmployee = (empId: string) => {
    const emp = gameState.employees.find((e) => e.id === empId);
    if (!emp) return;

    if (confirm(`Are you sure you want to terminate employment for ${emp.name}?`)) {
      setGameState((prev) => ({
        ...prev,
        employees: prev.employees.filter((e) => e.id !== empId),
        tasks: prev.tasks.map((t) => (t.assignedEmployeeId === empId ? { ...t, assignedEmployeeId: null, status: 'ready' } : t)),
        logs: [
          {
            id: `log_fire_${Date.now()}`,
            day: prev.day,
            time: '4:00 PM',
            text: `Terminated employment for ${emp.name}.`,
            type: 'warning'
          },
          ...prev.logs
        ]
      }));
      setSelectedEmployeeId(null);
      if (gameState.soundEnabled) playSound('click');
    }
  };

  // UPGRADE DEPARTMENT
  const handleUnlockDepartmentUpgrade = (deptId: string, upgradeId: string) => {
    setGameState((prev) => {
      const dept = prev.departments.find((d) => d.id === deptId);
      const upgrade = dept?.upgrades.find((u) => u.id === upgradeId);
      if (!dept || !upgrade || prev.cash < upgrade.cost) return prev;

      const updatedDepts = prev.departments.map((d) => {
        if (d.id === deptId) {
          return {
            ...d,
            level: d.level + 1,
            upgrades: d.upgrades.map((u) => (u.id === upgradeId ? { ...u, unlocked: true } : u))
          };
        }
        return d;
      });

      return {
        ...prev,
        cash: prev.cash - upgrade.cost,
        departments: updatedDepts,
        logs: [
          {
            id: `log_upg_${Date.now()}`,
            day: prev.day,
            time: '3:00 PM',
            text: `Unlocked tool: ${upgrade.name} in ${dept.name}.`,
            type: 'success'
          },
          ...prev.logs
        ]
      };
    });
  };

  // APPOINT MANAGER
  const handleAppointManager = (deptId: string, empId: string | null) => {
    setGameState((prev) => ({
      ...prev,
      departments: prev.departments.map((d) => (d.id === deptId ? { ...d, managerId: empId } : d))
    }));
    if (gameState.soundEnabled) playSound('click');
  };

  // UPGRADE ROOM
  const handleUpgradeRoom = (roomId: string) => {
    setGameState((prev) => {
      const room = prev.rooms.find((r) => r.id === roomId);
      if (!room || prev.cash < room.upgradeCost) return prev;

      const updatedRooms = prev.rooms.map((r) => {
        if (r.id === roomId) {
          return {
            ...r,
            level: r.level + 1,
            capacity: r.capacity + 2,
            upgradeCost: Math.round(r.upgradeCost * 1.5)
          };
        }
        return r;
      });

      return {
        ...prev,
        cash: prev.cash - room.upgradeCost,
        rooms: updatedRooms,
        logs: [
          {
            id: `log_room_${Date.now()}`,
            day: prev.day,
            time: '5:00 PM',
            text: `Upgraded ${room.name} to Level ${room.level + 1}.`,
            type: 'success'
          },
          ...prev.logs
        ]
      };
    });
    if (gameState.soundEnabled) playSound('level_up');
  };

  // GAME LOOP TICK (Advances Time, Progress, & Rest)
  useEffect(() => {
    if (!hasStarted || gameState.gameSpeed === 0 || gameState.isGameOver) {
      return;
    }

    const intervalMs = Math.max(300, 1000 / gameState.gameSpeed);

    const timer = setInterval(() => {
      tickRef.current += 1;

      setGameState((prev) => {
        // Move Employees
        const updatedEmployees = prev.employees.map((emp) => {
          let newX = emp.x;
          let newY = emp.y;
          let newStatus = emp.status;
          let newMorale = emp.morale;
          let newStress = emp.stress;
          let newEnergy = emp.energy;

          if (emp.targetX && emp.targetY) {
            const dx = emp.targetX - emp.x;
            const dy = emp.targetY - emp.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 4) {
              newX += (dx / dist) * 5;
              newY += (dy / dist) * 5;
            }
          }

          if (emp.status === 'on_break') {
            newEnergy = Math.min(100, newEnergy + 6);
            newStress = Math.max(0, newStress - 5);
            newMorale = Math.min(100, newMorale + 2);
            if (newStress <= 5 && newEnergy >= 95) {
              newStatus = emp.assignedTaskId ? 'working' : 'idle';
              const deskIndex = prev.employees.findIndex((e) => e.id === emp.id);
              const deskX = 350 + (deskIndex % 4) * 70;
              const deskY = 190 + Math.floor(deskIndex / 4) * 80;
              return {
                ...emp,
                x: newX,
                y: newY,
                targetX: deskX,
                targetY: deskY,
                status: newStatus,
                morale: newMorale,
                stress: newStress,
                energy: newEnergy,
                speechBubble: { text: 'Back to work! ⚡', expiresAt: Date.now() + 4000 }
              };
            }
          } else if (emp.status === 'working') {
            newStress = Math.min(100, newStress + 0.6);
            newEnergy = Math.max(0, newEnergy - 0.4);
            if (newStress > 80) {
              newMorale = Math.max(10, newMorale - 0.5);
            }
          }

          return {
            ...emp,
            x: newX,
            y: newY,
            status: newStatus,
            morale: Math.round(newMorale * 10) / 10,
            stress: Math.round(newStress * 10) / 10,
            energy: Math.round(newEnergy * 10) / 10
          };
        });

        // Advance Active Tasks
        let cashEarnedThisTick = 0;
        let repEarnedThisTick = 0;
        let tasksDoneThisTick = 0;
        const newLogs: typeof prev.logs = [];

        const updatedTasks = prev.tasks.map((task) => {
          if (task.status !== 'in_progress') return task;

          const assignee = updatedEmployees.find((e) => e.id === task.assignedEmployeeId);
          if (!assignee || assignee.status === 'on_break') return task;

          const dept = prev.departments.find((d) => d.id === assignee.departmentId || d.role === assignee.role);
          const toolBonus = (dept?.upgrades.filter((u) => u.unlocked).length || 0) * 0.15;
          const roleMultiplier = assignee.role === task.requiredRole ? 1.25 : 0.8;

          const progressDelta = ((assignee.speed * roleMultiplier * (1 + toolBonus)) / task.durationTicks) * 1.5;
          const nextProgress = Math.min(100, task.progress + progressDelta);

          if (nextProgress >= 100) {
            cashEarnedThisTick += task.valueOutput;
            repEarnedThisTick += task.reputationOutput;
            tasksDoneThisTick += 1;

            newLogs.push({
              id: `log_done_${Date.now()}_${task.id}`,
              day: prev.day,
              time: '2:30 PM',
              text: `Delivered: "${task.title}" (+$${task.valueOutput.toLocaleString()})!`,
              type: 'success'
            });

            const empIdx = updatedEmployees.findIndex((e) => e.id === assignee.id);
            if (empIdx !== -1) {
              updatedEmployees[empIdx].tasksCompletedCount = (updatedEmployees[empIdx].tasksCompletedCount || 0) + 1;
              updatedEmployees[empIdx].totalRevenueGenerated = (updatedEmployees[empIdx].totalRevenueGenerated || 0) + task.valueOutput;
              updatedEmployees[empIdx].assignedTaskId = null;
              updatedEmployees[empIdx].status = 'idle';
              updatedEmployees[empIdx].speechBubble = { text: 'Delivered! 🎉', expiresAt: Date.now() + 4000 };
            }

            if (prev.soundEnabled) {
              playSound('cash');
              confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
            }

            return {
              ...task,
              progress: 100,
              status: 'done' as TaskStatus,
              assignedEmployeeId: null
            };
          }

          return { ...task, progress: nextProgress };
        });

        // Day Progression (Every 10 Ticks = 1 Day)
        const isDayEnd = tickRef.current % 10 === 0;
        let newDay = prev.day;
        let newCash = prev.cash + cashEarnedThisTick;
        let newRep = Math.min(100, prev.reputation + repEarnedThisTick);
        let newLifetimeRevenue = prev.lifetimeRevenue + cashEarnedThisTick;

        if (isDayEnd) {
          newDay += 1;
          const totalDailySalaries = updatedEmployees.reduce((acc, e) => acc + e.salary, 0);
          const dailyTotalExpenses = totalDailySalaries + prev.dailyRent;

          newCash = Math.max(0, newCash - dailyTotalExpenses);

          newLogs.push({
            id: `log_day_${newDay}`,
            day: newDay,
            time: '9:00 AM',
            text: `Day ${newDay} starts. Operating expenses deducted (-$${dailyTotalExpenses}).`,
            type: 'warning'
          });

          // Snapshot financial history
          const avgMorale = updatedEmployees.length > 0
            ? Math.round(updatedEmployees.reduce((a, e) => a + e.morale, 0) / updatedEmployees.length)
            : 100;
          const avgStress = updatedEmployees.length > 0
            ? Math.round(updatedEmployees.reduce((a, e) => a + e.stress, 0) / updatedEmployees.length)
            : 0;

          const newFinancialRecord = {
            day: newDay,
            revenue: cashEarnedThisTick,
            expenses: dailyTotalExpenses,
            profit: cashEarnedThisTick - dailyTotalExpenses,
            cashEnding: newCash,
            moraleAverage: avgMorale,
            stressAverage: avgStress,
            tasksCompleted: tasksDoneThisTick,
            employeeCount: updatedEmployees.length
          };

          // Check Milestones
          const updatedMilestones = prev.milestones.map((m) => {
            if (m.completed) return m;
            let complete = false;
            if (m.targetType === 'revenue' && newLifetimeRevenue >= m.targetValue) complete = true;
            if (m.targetType === 'cash' && newCash >= m.targetValue) complete = true;
            if (m.targetType === 'employees' && updatedEmployees.length >= m.targetValue) complete = true;
            if (m.targetType === 'tasks_done' && updatedTasks.filter((t) => t.status === 'done').length >= m.targetValue) complete = true;
            if (m.targetType === 'reputation' && newRep >= m.targetValue) complete = true;

            if (complete) {
              newCash += m.rewardCash;
              newRep = Math.min(100, newRep + m.rewardReputation);
              if (prev.soundEnabled) playSound('level_up');
              newLogs.push({
                id: `log_milestone_${m.id}`,
                day: newDay,
                time: '9:00 AM',
                text: `Milestone Unlocked: "${m.title}"! +$${m.rewardCash} Grant awarded.`,
                type: 'success'
              });
              return { ...m, completed: true, completedAtDay: newDay };
            }
            return m;
          });

          // Check Bankruptcy
          if (newCash <= 0 && totalDailySalaries > 0) {
            return {
              ...prev,
              cash: 0,
              isGameOver: true,
              gameOverReason: 'bankrupt'
            };
          }

          return {
            ...prev,
            day: newDay,
            cash: newCash,
            reputation: newRep,
            lifetimeRevenue: newLifetimeRevenue,
            employees: updatedEmployees,
            tasks: updatedTasks,
            milestones: updatedMilestones,
            financialHistory: [...prev.financialHistory, newFinancialRecord],
            logs: [...newLogs, ...prev.logs]
          };
        }

        return {
          ...prev,
          cash: newCash,
          reputation: newRep,
          lifetimeRevenue: newLifetimeRevenue,
          employees: updatedEmployees,
          tasks: updatedTasks,
          logs: [...newLogs, ...prev.logs]
        };
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [hasStarted, gameState.gameSpeed, gameState.isGameOver]);

  // RESTART
  const handleRestart = () => {
    setHasStarted(false);
    setGameState((prev) => ({
      ...prev,
      day: 1,
      cash: 20000,
      lifetimeRevenue: 0,
      isGameOver: false,
      gameOverReason: null,
      activeScenario: null,
      scenarioHistory: []
    }));
  };

  // Synthesize metricsHistory compatibility for AnalyticsView
  const compatibleMetricsHistory = gameState.financialHistory.map((rec) => ({
    day: rec.day,
    cash: rec.cashEnding,
    revenue: rec.revenue,
    expenses: rec.expenses,
    morale: rec.moraleAverage,
    stress: rec.stressAverage
  }));

  const compatibleStateForViews: any = {
    ...gameState,
    metricsHistory: compatibleMetricsHistory,
    lifetimeExpenses: gameState.financialHistory.reduce((acc, f) => acc + f.expenses, 0)
  };

  // If not authenticated, render the rich Landing Page with Login / Signup / Demo Access
  if (!currentUser) {
    return (
      <LandingPage
        onLoginSuccess={(user) => {
          setCurrentUser(user);
        }}
        soundEnabled={gameState.soundEnabled}
      />
    );
  }

  return (
    <div id="companycraft_root" className="flex flex-col h-screen w-screen overflow-hidden bg-[#F7F4ED] font-sans text-[#243324] select-none">
      {/* 1. SETUP MODAL */}
      {!hasStarted && (
        <SetupModal
          initialFounderName={currentUser.name}
          onStartCompany={handleStartCompany}
          onBackToLanding={() => setCurrentUser(null)}
        />
      )}

      {/* 2. TOP NAVBAR */}
      <TopNavbar
        state={compatibleStateForViews}
        onSetGameSpeed={(speed) => setGameState((p) => ({ ...p, gameSpeed: speed }))}
        onToggleSound={() => setGameState((p) => ({ ...p, soundEnabled: !p.soundEnabled }))}
        onOpenTutorial={() => setIsTutorialOpen(true)}
        onOpenSaveModal={() => setIsSaveModalOpen(true)}
        onTriggerScenario={handleTriggerScenario}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen((p) => !p)}
        currentUser={currentUser}
        onSignOut={() => {
          setCurrentUser(null);
          setHasStarted(false);
        }}
      />

      {/* 3. MAIN WORKSPACE */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar Navigation */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            if (gameState.soundEnabled) playSound('click');
          }}
          state={compatibleStateForViews}
          isOpenMobile={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Center Stage */}
        <main
          id="app_center_stage"
          className={`flex-1 h-full bg-[#F7F4ED] relative ${
            activeTab === 'office' ? 'overflow-hidden' : 'overflow-y-auto'
          }`}
        >
          {activeTab === 'office' && (
            <OfficeCanvas
              state={compatibleStateForViews}
              selectedEmployeeId={selectedEmployeeId}
              onSelectEmployee={(id) => {
                setSelectedEmployeeId(id);
                if (id) {
                  setSelectedRoomId(null);
                  setSelectedTaskId(null);
                  if (gameState.soundEnabled) playSound('click');
                }
              }}
              selectedRoomId={selectedRoomId}
              onSelectRoom={(id) => {
                setSelectedRoomId(id);
                if (id) {
                  setSelectedEmployeeId(null);
                  setSelectedTaskId(null);
                  if (gameState.soundEnabled) playSound('click');
                }
              }}
              onQuickRestEmployee={handleSendEmployeeBreak}
            />
          )}

          {activeTab === 'hiring' && (
            <HiringView state={compatibleStateForViews} onHireCandidate={handleHireCandidate} />
          )}

          {activeTab === 'tasks' && (
            <TaskBoard
              state={compatibleStateForViews}
              onAssignTask={handleAssignTask}
              onMoveTaskStatus={handleMoveTaskStatus}
              onCreateTask={handleCreateTask}
              onSelectTask={(id) => {
                setSelectedTaskId(id);
                setSelectedEmployeeId(null);
                setSelectedRoomId(null);
              }}
            />
          )}

          {activeTab === 'departments' && (
            <DepartmentView
              state={compatibleStateForViews}
              onUnlockUpgrade={handleUnlockDepartmentUpgrade}
              onAppointManager={handleAppointManager}
            />
          )}

          {activeTab === 'advisor' && (
            <AIAdvisorView state={compatibleStateForViews} onTriggerScenario={handleTriggerScenario} />
          )}

          {activeTab === 'analytics' && <AnalyticsView state={compatibleStateForViews} />}

          {activeTab === 'milestones' && <MilestonesView state={compatibleStateForViews} />}

          {activeTab === 'logs' && (
            <ActivityLogsView
              state={{
                ...compatibleStateForViews,
                logs: gameState.logs.map((l) => ({
                  id: l.id,
                  day: l.day,
                  timestamp: l.time,
                  message: l.text,
                  type: l.type === 'success' ? 'revenue' : l.type === 'warning' ? 'warning' : 'task'
                }))
              }}
            />
          )}
        </main>

        {/* Right Inspector */}
        <InspectorPanel
          state={compatibleStateForViews}
          selectedEmployeeId={selectedEmployeeId}
          onSelectEmployee={setSelectedEmployeeId}
          selectedRoomId={selectedRoomId}
          onSelectRoom={setSelectedRoomId}
          selectedTaskId={selectedTaskId}
          onSelectTask={setSelectedTaskId}
          onSendEmployeeBreak={handleSendEmployeeBreak}
          onPromoteEmployee={handlePromoteEmployee}
          onGiveRaise={handleGiveRaise}
          onFireEmployee={handleFireEmployee}
          onUpgradeRoom={handleUpgradeRoom}
          onAssignTask={handleAssignTask}
        />
      </div>

      {/* 4. MODALS */}
      {gameState.activeScenario && (
        <ScenarioModal
          scenario={gameState.activeScenario}
          soundEnabled={gameState.soundEnabled}
          onResolve={handleResolveScenario}
        />
      )}

      <TutorialOverlay isOpen={isTutorialOpen} onClose={() => setIsTutorialOpen(false)} />

      <SaveLoadModal
        isOpen={isSaveModalOpen}
        onClose={() => setIsSaveModalOpen(false)}
        state={compatibleStateForViews}
        onLoadState={(loadedState) => setGameState(loadedState)}
      />

      {gameState.isGameOver && <GameOverModal state={compatibleStateForViews} onRestart={handleRestart} />}
    </div>
  );
}
