export type BusinessCategoryId = 
  | 'software_startup'
  | 'marketing_agency'
  | 'design_studio'
  | 'ecommerce_store'
  | 'consulting_firm'
  | 'call_center'
  | 'manufacturing'
  | 'accounting_office';

export interface BusinessCategory {
  id: BusinessCategoryId;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  badgeColor: string;
  startingCash: number;
  initialRoles: string[];
  keyMetricName: string;
  revenueMultiplier: number;
  unlockedFeatures: string[];
}

export type EmployeeRole = 
  | 'developer'
  | 'designer'
  | 'marketer'
  | 'sales_rep'
  | 'product_manager'
  | 'accountant'
  | 'support_agent'
  | 'operations_lead'
  | 'qa_engineer'
  | 'data_analyst';

export interface EmployeeTrait {
  id: string;
  name: string;
  description: string;
  type: 'positive' | 'neutral' | 'negative';
  effectText: string;
  speedMod: number;
  stressMod: number;
  moraleMod: number;
  salaryMod: number;
  qualityMod: number;
}

export interface Employee {
  id: string;
  name: string;
  avatar: string;
  avatarColor: string;
  role: EmployeeRole;
  roleTitle: string;
  departmentId: string;
  skillLevel: number; // 1 - 100
  speed: number; // 1 - 100
  reliability: number; // 1 - 100
  salary: number; // monthly or daily salary
  stress: number; // 0 - 100
  morale: number; // 0 - 100
  energy: number; // 0 - 100
  traits: EmployeeTrait[];
  assignedTaskId: string | null;
  assignedDeskId: string | null;
  status: 'working' | 'resting' | 'idle' | 'meeting' | 'stressed' | 'on_break';
  x: number; // Office canvas coordinate
  y: number;
  targetX: number;
  targetY: number;
  speechBubble?: {
    text: string;
    expiresAt: number;
    icon?: string;
  };
  tasksCompletedCount: number;
  totalRevenueGenerated: number;
  daysAtCompany: number;
}

export type TaskStatus = 'backlog' | 'ready' | 'in_progress' | 'review' | 'done';
export type TaskPriority = 'low' | 'normal' | 'high' | 'urgent';

export interface Task {
  id: string;
  title: string;
  description: string;
  category: BusinessCategoryId;
  requiredRole: EmployeeRole;
  requiredSkill: number; // 1 - 100
  priority: TaskPriority;
  status: TaskStatus;
  progress: number; // 0 - 100
  durationTicks: number; // duration in game seconds
  remainingTicks: number;
  valueOutput: number; // Revenue awarded on completion
  reputationOutput: number; // Reputation boost on completion
  deadlineDay: number; // Game day deadline
  isBlocked?: boolean;
  blockReason?: string;
  riskOfFailure: number; // 0 - 100 percentage
  assignedEmployeeId: string | null;
  createdAtDay: number;
  completedAtDay?: number;
  qualityScore?: number; // Calculated on review
}

export interface Department {
  id: string;
  name: string;
  role: EmployeeRole;
  icon: string;
  description: string;
  level: number;
  managerId: string | null;
  efficiencyBonus: number; // % bonus applied to department workers
  upgrades: DepartmentUpgrade[];
}

export interface DepartmentUpgrade {
  id: string;
  name: string;
  cost: number;
  unlocked: boolean;
  description: string;
  effectType: 'speed' | 'quality' | 'morale' | 'stress_reduction' | 'revenue_boost';
  value: number; // percentage or flat
}

export interface OfficeRoom {
  id: string;
  name: string;
  type: 'open_work' | 'meeting_room' | 'break_room' | 'reception' | 'executive' | 'server_room';
  x: number;
  y: number;
  width: number;
  height: number;
  level: number;
  color: string;
  capacity: number;
  furniture: OfficeFurniture[];
  perkDescription: string;
  upgradeCost: number;
}

export interface OfficeFurniture {
  id: string;
  name: string;
  type: 'desk' | 'chair' | 'coffee_machine' | 'plant' | 'whiteboard' | 'server_rack' | 'couch' | 'water_cooler' | 'snack_bar';
  x: number;
  y: number;
  width: number;
  height: number;
  occupiedByEmployeeId?: string | null;
  interactive?: boolean;
  icon: string;
}

export interface ScenarioOption {
  id: string;
  label: string;
  description: string;
  previewEffects: {
    cash?: number;
    morale?: number;
    stress?: number;
    reputation?: number;
    productivity?: number;
  };
  outcomeStory: string;
}

export interface Scenario {
  id: string;
  title: string;
  category: 'client' | 'team' | 'market' | 'finance' | 'technology' | 'growth';
  urgency: 'normal' | 'high' | 'critical';
  summary: string;
  contextWhy: string;
  riskAssessment: string;
  options: ScenarioOption[];
  triggerDay?: number;
  aiGenerated?: boolean;
  icon: string;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  targetType: 'revenue' | 'cash' | 'employees' | 'reputation' | 'tasks_done' | 'office_level';
  targetValue: number;
  rewardCash: number;
  rewardReputation: number;
  completed: boolean;
  completedAtDay?: number;
}

export interface FinancialDayRecord {
  day: number;
  revenue: number;
  expenses: number;
  profit: number;
  cashEnding: number;
  moraleAverage: number;
  stressAverage: number;
  tasksCompleted: number;
  employeeCount: number;
}

export interface CompanyState {
  id: string;
  name: string;
  founderName: string;
  category: BusinessCategoryId;
  difficulty: 'easy' | 'normal' | 'hard';
  day: number; // Current day (1, 2, 3...)
  gameTimeSec: number;
  gameSpeed: 0 | 1 | 2 | 3; // 0 = paused, 1 = normal, 2 = fast, 3 = super fast
  cash: number;
  lifetimeRevenue: number;
  reputation: number; // 0 - 100
  officeLevel: number;
  dailyRent: number;
  employees: Employee[];
  tasks: Task[];
  departments: Department[];
  rooms: OfficeRoom[];
  financialHistory: FinancialDayRecord[];
  activeScenario: Scenario | null;
  scenarioHistory: { scenario: Scenario; chosenOption: ScenarioOption; day: number }[];
  milestones: Milestone[];
  logs: { id: string; day: number; time: string; text: string; type: 'info' | 'success' | 'warning' | 'danger' }[];
  tutorialStep: number; // 0 = finished or dismissed, 1..7 = active step
  tutorialActive: boolean;
  soundEnabled: boolean;
  isGameOver: boolean;
  gameOverReason: 'bankrupt' | 'burnout' | 'victory' | null;
}

export interface SaveSlot {
  id: string;
  slotNumber: number;
  savedAt: string;
  companyName: string;
  category: BusinessCategoryId;
  day: number;
  cash: number;
  employeeCount: number;
  state: CompanyState;
}

export interface AdvisorChatMessage {
  id: string;
  sender: 'player' | 'advisor';
  text: string;
  timestamp: string;
  actionSuggestions?: string[];
}
