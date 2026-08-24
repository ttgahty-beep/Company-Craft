import { BusinessCategory, BusinessCategoryId, EmployeeRole, EmployeeTrait, Department, OfficeRoom, Scenario, Milestone, TaskPriority } from '@/types/game';

export const BUSINESS_CATEGORIES: BusinessCategory[] = [
  {
    id: 'software_startup',
    name: 'Software Startup',
    tagline: 'Build fast, ship code, squash bugs, and scale your SaaS.',
    description: 'Focuses on agile sprints, technical architecture, product design, and software release cycles. Fast cash burn with high explosive valuation potential.',
    icon: '💻',
    badgeColor: 'bg-blue-500/10 text-blue-600 border-blue-200 dark:border-blue-800',
    startingCash: 25000,
    initialRoles: ['developer', 'designer', 'product_manager'],
    keyMetricName: 'Active Users & ARR',
    revenueMultiplier: 1.25,
    unlockedFeatures: ['Code Sprints', 'Bug Bounty', 'Cloud Infra', 'VC Pitch Deck']
  },
  {
    id: 'marketing_agency',
    name: 'Digital Marketing Agency',
    tagline: 'Win client retainers, run viral ad campaigns, and drive conversions.',
    description: 'High client turnover and creative deadlines. Balances copy, graphics, SEO, and paid performance marketing to keep customer retention high.',
    icon: '🚀',
    badgeColor: 'bg-purple-500/10 text-purple-600 border-purple-200 dark:border-purple-800',
    startingCash: 18000,
    initialRoles: ['marketer', 'designer', 'sales_rep'],
    keyMetricName: 'Client Retainers & ROAS',
    revenueMultiplier: 1.15,
    unlockedFeatures: ['Ad Campaigns', 'SEO Audits', 'Influencer Outreach', 'Brand Pitches']
  },
  {
    id: 'design_studio',
    name: 'Creative Design Studio',
    tagline: 'Craft luxury brand identities, UI/UX systems, and 3D artwork.',
    description: 'High emphasis on quality scores and aesthetic precision. High profit margins per task with strict client revision reviews.',
    icon: '🎨',
    badgeColor: 'bg-pink-500/10 text-pink-600 border-pink-200 dark:border-pink-800',
    startingCash: 20000,
    initialRoles: ['designer', 'product_manager', 'operations_lead'],
    keyMetricName: 'Design Awards & Brand Value',
    revenueMultiplier: 1.2,
    unlockedFeatures: ['Brand Guidelines', '3D Renders', 'Design Systems', 'Client Portfolios']
  },
  {
    id: 'ecommerce_store',
    name: 'E-Commerce Store',
    tagline: 'Source trending products, optimize fulfillment, and drive store sales.',
    description: 'Manages inventory, supplier logistics, customer return rates, and conversion rate optimization.',
    icon: '🛍️',
    badgeColor: 'bg-emerald-500/10 text-emerald-600 border-emerald-200 dark:border-emerald-800',
    startingCash: 22000,
    initialRoles: ['operations_lead', 'marketer', 'support_agent'],
    keyMetricName: 'Daily Orders & GMV',
    revenueMultiplier: 1.1,
    unlockedFeatures: ['Inventory Sourcing', 'Flash Sales', 'Warehouse Logistics', 'Loyalty Rewards']
  },
  {
    id: 'consulting_firm',
    name: 'Strategy Consulting Firm',
    tagline: 'Advise Fortune 500 executives with market research and strategic roadmaps.',
    description: 'Bill high hourly consulting rates. Heavy reliance on senior analytical staff and executive relationship building.',
    icon: '📊',
    badgeColor: 'bg-amber-500/10 text-amber-600 border-amber-200 dark:border-amber-800',
    startingCash: 30000,
    initialRoles: ['data_analyst', 'operations_lead', 'sales_rep'],
    keyMetricName: 'Billable Hours & Client Trust',
    revenueMultiplier: 1.3,
    unlockedFeatures: ['Executive Decks', 'Due Diligence', 'Corporate Restructuring', 'M&A Advisory']
  },
  {
    id: 'call_center',
    name: 'Customer Support Hub',
    tagline: 'Handle high-volume ticket queues, incoming calls, and resolve client disputes.',
    description: 'High velocity of incoming support tickets. Requires high morale management to avoid agent burnout while maintaining 99% CSAT.',
    icon: '🎧',
    badgeColor: 'bg-indigo-500/10 text-indigo-600 border-indigo-200 dark:border-indigo-800',
    startingCash: 16000,
    initialRoles: ['support_agent', 'operations_lead', 'qa_engineer'],
    keyMetricName: 'Resolution Rate & CSAT',
    revenueMultiplier: 1.05,
    unlockedFeatures: ['Ticket Triage', 'Knowledge Base', 'Omnichannel Routing', 'Escalation Tier']
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Hardware',
    tagline: 'Assemble precision hardware, maintain supply lines, and enforce strict QA.',
    description: 'Higher fixed room costs and raw material needs, balanced by massive corporate contracts and reliable B2B supply contracts.',
    icon: '⚙️',
    badgeColor: 'bg-orange-500/10 text-orange-600 border-orange-200 dark:border-orange-800',
    startingCash: 35000,
    initialRoles: ['operations_lead', 'qa_engineer', 'developer'],
    keyMetricName: 'Yield Rate & Batch Output',
    revenueMultiplier: 1.25,
    unlockedFeatures: ['Assembly Lines', 'ISO Certification', 'Bulk Component Sourcing', 'Stress Testing']
  },
  {
    id: 'accounting_office',
    name: 'Accounting & Audit Practice',
    tagline: 'Deliver corporate tax filings, balance books, and verify financial compliance.',
    description: 'Steady recurring fees with heavy seasonal spikes. Demands zero error tolerance and high reliability scores.',
    icon: '📑',
    badgeColor: 'bg-teal-500/10 text-teal-600 border-teal-200 dark:border-teal-800',
    startingCash: 24000,
    initialRoles: ['accountant', 'data_analyst', 'operations_lead'],
    keyMetricName: 'Audit Accuracy & Filings',
    revenueMultiplier: 1.15,
    unlockedFeatures: ['Tax Season Sprints', 'Forensic Audit', 'Payroll Processing', 'GAAP Verification']
  }
];

export const EMPLOYEE_TRAITS: EmployeeTrait[] = [
  {
    id: 'fast_learner',
    name: 'Fast Learner',
    description: 'Completes tasks 20% faster than normal.',
    type: 'positive',
    effectText: '+20% Speed',
    speedMod: 1.2,
    stressMod: 1.0,
    moraleMod: 1.0,
    salaryMod: 1.1,
    qualityMod: 1.0
  },
  {
    id: 'zen_master',
    name: 'Zen Master',
    description: 'Rarely gets stressed during high pressure deadlines.',
    type: 'positive',
    effectText: '-40% Stress Accumulation',
    speedMod: 1.0,
    stressMod: 0.6,
    moraleMod: 1.1,
    salaryMod: 1.05,
    qualityMod: 1.05
  },
  {
    id: 'perfectionist',
    name: 'Perfectionist',
    description: 'Produces exceptional quality output but works slightly slower.',
    type: 'neutral',
    effectText: '+30% Task Value, -15% Speed',
    speedMod: 0.85,
    stressMod: 1.15,
    moraleMod: 1.0,
    salaryMod: 1.15,
    qualityMod: 1.3
  },
  {
    id: 'coffee_fiend',
    name: 'Coffee Fiend',
    description: 'Gets a huge energy boost from the office break room.',
    type: 'positive',
    effectText: '2x Rest Speed in Break Room',
    speedMod: 1.1,
    stressMod: 0.9,
    moraleMod: 1.15,
    salaryMod: 1.0,
    qualityMod: 1.0
  },
  {
    id: 'team_player',
    name: 'Team Motivator',
    description: 'Improves the morale of everyone in the same department.',
    type: 'positive',
    effectText: '+10% Team Morale',
    speedMod: 1.05,
    stressMod: 0.85,
    moraleMod: 1.2,
    salaryMod: 1.1,
    qualityMod: 1.05
  },
  {
    id: 'analytical_mind',
    name: 'Analytical Mind',
    description: 'Cuts down the risk of task failure by half.',
    type: 'positive',
    effectText: '-50% Task Failure Risk',
    speedMod: 1.0,
    stressMod: 1.0,
    moraleMod: 1.0,
    salaryMod: 1.1,
    qualityMod: 1.25
  },
  {
    id: 'fragile_focus',
    name: 'Fragile Focus',
    description: 'Becomes stressed easily when overloaded with high-priority tasks.',
    type: 'negative',
    effectText: '+30% Stress on Urgent Tasks',
    speedMod: 1.1,
    stressMod: 1.3,
    moraleMod: 0.9,
    salaryMod: 0.9,
    qualityMod: 0.95
  },
  {
    id: 'workaholic',
    name: 'Workaholic',
    description: 'Works non-stop without complaining, but vulnerable to sudden burnout.',
    type: 'neutral',
    effectText: '+25% Speed, High Burnout Risk',
    speedMod: 1.25,
    stressMod: 1.4,
    moraleMod: 1.0,
    salaryMod: 1.1,
    qualityMod: 1.05
  }
];

export const ROLE_INFO: Record<EmployeeRole, { title: string; icon: string; deptId: string; description: string; baseSalary: number }> = {
  developer: { title: 'Software Engineer', icon: '💻', deptId: 'dept_dev', description: 'Writes code, builds features, fixes bugs and manages cloud infrastructure.', baseSalary: 120 },
  designer: { title: 'UI/UX & Brand Designer', icon: '🎨', deptId: 'dept_design', description: 'Creates wireframes, visual brand assets, and user interface prototypes.', baseSalary: 100 },
  marketer: { title: 'Growth Marketer', icon: '📣', deptId: 'dept_marketing', description: 'Runs acquisition campaigns, social media, SEO, and paid ad funnels.', baseSalary: 95 },
  sales_rep: { title: 'Sales Account Exec', icon: '💼', deptId: 'dept_sales', description: 'Pitches prospects, closes enterprise client deals, and generates pipeline.', baseSalary: 110 },
  product_manager: { title: 'Product Manager', icon: '📋', deptId: 'dept_ops', description: 'Prioritizes task backlog, aligns business specs, and eliminates bottlenecks.', baseSalary: 130 },
  accountant: { title: 'Financial Controller', icon: '📊', deptId: 'dept_finance', description: 'Manages payroll, tax compliance, cashflow projections, and audits.', baseSalary: 105 },
  support_agent: { title: 'Customer Support Lead', icon: '🎧', deptId: 'dept_support', description: 'Resolves client issues, responds to support tickets, and maintains CSAT.', baseSalary: 75 },
  operations_lead: { title: 'Operations Specialist', icon: '⚡', deptId: 'dept_ops', description: 'Streamlines internal processes, vendor procurement, and logistical flow.', baseSalary: 115 },
  qa_engineer: { title: 'QA & Test Specialist', icon: '🛡️', deptId: 'dept_dev', description: 'Conducts automated testing, verifies quality output, and prevents bugs.', baseSalary: 90 },
  data_analyst: { title: 'Data & BI Analyst', icon: '📈', deptId: 'dept_finance', description: 'Builds revenue dashboards, analyzes user metrics, and predicts churn.', baseSalary: 110 }
};

export const INITIAL_DEPARTMENTS: Department[] = [
  {
    id: 'dept_dev',
    name: 'Engineering & Product',
    role: 'developer',
    icon: '💻',
    description: 'Core product development, feature coding, and tech reliability.',
    level: 1,
    managerId: null,
    efficiencyBonus: 0,
    upgrades: [
      { id: 'up_cicd', name: 'Automated CI/CD Pipeline', cost: 3500, unlocked: false, description: 'Speeds up engineering tasks by 15%', effectType: 'speed', value: 15 },
      { id: 'up_dual_monitors', name: 'Dual 4K Monitor Setup', cost: 1800, unlocked: false, description: 'Boosts developer morale by +10 and quality by +10%', effectType: 'morale', value: 10 },
      { id: 'up_ai_copilot', name: 'AI Coding Assistant Licenses', cost: 5000, unlocked: false, description: 'Increases developer speed by 25%', effectType: 'speed', value: 25 }
    ]
  },
  {
    id: 'dept_sales',
    name: 'Sales & Business Dev',
    role: 'sales_rep',
    icon: '💼',
    description: 'Prospecting, client negotiations, and deal closing.',
    level: 1,
    managerId: null,
    efficiencyBonus: 0,
    upgrades: [
      { id: 'up_crm', name: 'Enterprise CRM Suite', cost: 2500, unlocked: false, description: 'Increases closed deal revenue by 20%', effectType: 'revenue_boost', value: 20 },
      { id: 'up_lead_gen', name: 'Lead Enrichment Database', cost: 4000, unlocked: false, description: 'Reduces sales task turnaround time by 20%', effectType: 'speed', value: 20 }
    ]
  },
  {
    id: 'dept_marketing',
    name: 'Growth & Marketing',
    role: 'marketer',
    icon: '📣',
    description: 'Brand awareness, ad performance, and customer acquisition.',
    level: 1,
    managerId: null,
    efficiencyBonus: 0,
    upgrades: [
      { id: 'up_analytics', name: 'Marketing Automation Suite', cost: 3000, unlocked: false, description: 'Boosts marketing task values by 15%', effectType: 'revenue_boost', value: 15 },
      { id: 'up_creative_assets', name: 'Stock Library Pro Subscription', cost: 1200, unlocked: false, description: 'Improves marketing output quality by 15%', effectType: 'quality', value: 15 }
    ]
  },
  {
    id: 'dept_support',
    name: 'Customer Support & CSAT',
    role: 'support_agent',
    icon: '🎧',
    description: 'Ticket management, client satisfaction, and retention.',
    level: 1,
    managerId: null,
    efficiencyBonus: 0,
    upgrades: [
      { id: 'up_helpdesk', name: 'Omnichannel Helpdesk Platform', cost: 2200, unlocked: false, description: 'Support agents resolve tickets 25% faster', effectType: 'speed', value: 25 },
      { id: 'up_headsets', name: 'Noise-Canceling Headsets', cost: 900, unlocked: false, description: 'Reduces support agent stress buildup by 30%', effectType: 'stress_reduction', value: 30 }
    ]
  },
  {
    id: 'dept_finance',
    name: 'Finance & Operations',
    role: 'accountant',
    icon: '📊',
    description: 'Financial forecasting, expense control, and compliance audits.',
    level: 1,
    managerId: null,
    efficiencyBonus: 0,
    upgrades: [
      { id: 'up_quickbooks', name: 'Cloud Accounting Integration', cost: 2800, unlocked: false, description: 'Reduces company daily overhead rent by 10%', effectType: 'quality', value: 10 },
      { id: 'up_payroll_auto', name: 'Automated Payroll & Tax Engine', cost: 3800, unlocked: false, description: 'Speeds up accounting tasks by 30%', effectType: 'speed', value: 30 }
    ]
  }
];

export const INITIAL_OFFICE_ROOMS: OfficeRoom[] = [
  {
    id: 'room_reception',
    name: 'Reception Lobby',
    type: 'reception',
    x: 40,
    y: 40,
    width: 220,
    height: 180,
    level: 1,
    color: '#e2e8f0',
    capacity: 2,
    perkDescription: 'Welcomes visitors, increasing initial company reputation.',
    upgradeCost: 2000,
    furniture: [
      { id: 'f_rec_desk', name: 'Front Desk', type: 'desk', x: 100, y: 90, width: 80, height: 40, icon: '🛎️' },
      { id: 'f_rec_couch', name: 'Waiting Sofa', type: 'couch', x: 60, y: 150, width: 70, height: 35, icon: '🛋️' }
    ]
  },
  {
    id: 'room_work_open',
    name: 'Main Workstation Area',
    type: 'open_work',
    x: 290,
    y: 40,
    width: 480,
    height: 280,
    level: 1,
    color: '#f8fafc',
    capacity: 8,
    perkDescription: 'Primary focus zone for developers, designers, and marketers.',
    upgradeCost: 4500,
    furniture: [
      { id: 'f_desk_1', name: 'Workstation 1', type: 'desk', x: 330, y: 90, width: 70, height: 50, icon: '🖥️' },
      { id: 'f_desk_2', name: 'Workstation 2', type: 'desk', x: 440, y: 90, width: 70, height: 50, icon: '🖥️' },
      { id: 'f_desk_3', name: 'Workstation 3', type: 'desk', x: 550, y: 90, width: 70, height: 50, icon: '🖥️' },
      { id: 'f_desk_4', name: 'Workstation 4', type: 'desk', x: 660, y: 90, width: 70, height: 50, icon: '🖥️' },
      { id: 'f_desk_5', name: 'Workstation 5', type: 'desk', x: 330, y: 200, width: 70, height: 50, icon: '🖥️' },
      { id: 'f_desk_6', name: 'Workstation 6', type: 'desk', x: 440, y: 200, width: 70, height: 50, icon: '🖥️' },
      { id: 'f_desk_7', name: 'Workstation 7', type: 'desk', x: 550, y: 200, width: 70, height: 50, icon: '🖥️' },
      { id: 'f_desk_8', name: 'Workstation 8', type: 'desk', x: 660, y: 200, width: 70, height: 50, icon: '🖥️' }
    ]
  },
  {
    id: 'room_break',
    name: 'Kitchen & Break Room',
    type: 'break_room',
    x: 40,
    y: 250,
    width: 220,
    height: 220,
    level: 1,
    color: '#fef3c7',
    capacity: 4,
    perkDescription: 'Staff visit here to recover energy, lower stress, and boost morale.',
    upgradeCost: 2500,
    furniture: [
      { id: 'f_coffee_bar', name: 'Espresso Bar', type: 'coffee_machine', x: 65, y: 280, width: 50, height: 40, icon: '☕' },
      { id: 'f_water_cooler', name: 'Water Cooler', type: 'water_cooler', x: 140, y: 280, width: 30, height: 40, icon: '🚰' },
      { id: 'f_break_table', name: 'Cafe Table', type: 'couch', x: 90, y: 370, width: 70, height: 50, icon: '🥪' }
    ]
  },
  {
    id: 'room_meeting',
    name: 'Conference Room',
    type: 'meeting_room',
    x: 290,
    y: 350,
    width: 280,
    height: 180,
    level: 1,
    color: '#ede9fe',
    capacity: 6,
    perkDescription: 'Team alignments increase project velocity and alignment.',
    upgradeCost: 3500,
    furniture: [
      { id: 'f_conf_table', name: 'Board Table', type: 'desk', x: 370, y: 410, width: 120, height: 60, icon: '💼' },
      { id: 'f_whiteboard', name: 'Idea Whiteboard', type: 'whiteboard', x: 420, y: 360, width: 60, height: 20, icon: '📝' }
    ]
  },
  {
    id: 'room_server',
    name: 'Server & Infra Vault',
    type: 'server_room',
    x: 600,
    y: 350,
    width: 170,
    height: 180,
    level: 1,
    color: '#e0f2fe',
    capacity: 2,
    perkDescription: 'High-speed cloud servers keep uptime at 99.9%.',
    upgradeCost: 4000,
    furniture: [
      { id: 'f_server_rack1', name: 'Blade Server A', type: 'server_rack', x: 630, y: 390, width: 40, height: 60, icon: '🖧' },
      { id: 'f_server_rack2', name: 'Blade Server B', type: 'server_rack', x: 700, y: 390, width: 40, height: 60, icon: '🖧' }
    ]
  }
];

export interface DeskSlot {
  deskId: string;
  x: number;
  y: number;
}

export const WORKSTATION_SLOTS: DeskSlot[] = [
  { deskId: 'f_desk_1', x: 365, y: 148 },
  { deskId: 'f_desk_2', x: 475, y: 148 },
  { deskId: 'f_desk_3', x: 585, y: 148 },
  { deskId: 'f_desk_4', x: 695, y: 148 },
  { deskId: 'f_desk_5', x: 365, y: 258 },
  { deskId: 'f_desk_6', x: 475, y: 258 },
  { deskId: 'f_desk_7', x: 585, y: 258 },
  { deskId: 'f_desk_8', x: 695, y: 258 },
];

export const getDeskSlot = (index: number): DeskSlot => {
  return WORKSTATION_SLOTS[index % WORKSTATION_SLOTS.length];
};

export const TASK_TEMPLATES_BY_CATEGORY: Record<BusinessCategoryId, Omit<import('@/types/game').Task, 'id' | 'createdAtDay' | 'assignedEmployeeId' | 'status' | 'progress' | 'remainingTicks'>[]> = {
  software_startup: [
    { title: 'Core MVP Architecture', description: 'Design database schema and REST API endpoints for user onboarding.', category: 'software_startup', requiredRole: 'developer', requiredSkill: 40, priority: 'urgent', durationTicks: 16, valueOutput: 3200, reputationOutput: 8, deadlineDay: 4, riskOfFailure: 10 },
    { title: 'Landing Page UI & Branding', description: 'Craft responsive landing page mockups and design token system.', category: 'software_startup', requiredRole: 'designer', requiredSkill: 35, priority: 'normal', durationTicks: 12, valueOutput: 2100, reputationOutput: 5, deadlineDay: 3, riskOfFailure: 5 },
    { title: 'Bug Bash: Fix Auth Memory Leak', description: 'Identify and patch session invalidation bug affecting mobile users.', category: 'software_startup', requiredRole: 'developer', requiredSkill: 50, priority: 'high', durationTicks: 10, valueOutput: 1800, reputationOutput: 6, deadlineDay: 2, riskOfFailure: 15 },
    { title: 'Product Hunt Launch Prep', description: 'Write launch copy, prepare visual assets, and coordinate hunter outreach.', category: 'software_startup', requiredRole: 'marketer', requiredSkill: 45, priority: 'high', durationTicks: 14, valueOutput: 4000, reputationOutput: 12, deadlineDay: 5, riskOfFailure: 20 },
    { title: 'Enterprise SSO Integration', description: 'Implement SAML 2.0 and Okta integration for corporate pilot clients.', category: 'software_startup', requiredRole: 'developer', requiredSkill: 65, priority: 'normal', durationTicks: 22, valueOutput: 5500, reputationOutput: 10, deadlineDay: 6, riskOfFailure: 12 },
    { title: 'Automated E2E Test Suite', description: 'Build end-to-end Playwright tests for critical payment checkout flows.', category: 'software_startup', requiredRole: 'qa_engineer', requiredSkill: 40, priority: 'low', durationTicks: 14, valueOutput: 2200, reputationOutput: 4, deadlineDay: 5, riskOfFailure: 8 }
  ],
  marketing_agency: [
    { title: 'Q3 TikTok Viral Ad Campaign', description: 'Script and edit 15 short-form performance video ads for retail client.', category: 'marketing_agency', requiredRole: 'marketer', requiredSkill: 40, priority: 'high', durationTicks: 14, valueOutput: 3400, reputationOutput: 7, deadlineDay: 4, riskOfFailure: 15 },
    { title: 'Brand Rebranding Identity Deck', description: 'Deliver full logo package, typography guidelines, and social kit.', category: 'marketing_agency', requiredRole: 'designer', requiredSkill: 45, priority: 'normal', durationTicks: 16, valueOutput: 4200, reputationOutput: 9, deadlineDay: 5, riskOfFailure: 10 },
    { title: 'Technical SEO Site Audit', description: 'Fix broken backlinks, optimize Core Web Vitals, and rewrite meta tags.', category: 'marketing_agency', requiredRole: 'marketer', requiredSkill: 35, priority: 'normal', durationTicks: 10, valueOutput: 1900, reputationOutput: 4, deadlineDay: 3, riskOfFailure: 5 },
    { title: 'Enterprise Retainer Client Pitch', description: 'Build customized pitch deck for $50k/month prospective client.', category: 'marketing_agency', requiredRole: 'sales_rep', requiredSkill: 55, priority: 'urgent', durationTicks: 18, valueOutput: 6000, reputationOutput: 14, deadlineDay: 4, riskOfFailure: 25 }
  ],
  design_studio: [
    { title: 'Fintech Mobile App Design System', description: 'Create 80+ component variants in Figma with dark mode support.', category: 'design_studio', requiredRole: 'designer', requiredSkill: 55, priority: 'high', durationTicks: 20, valueOutput: 4800, reputationOutput: 10, deadlineDay: 5, riskOfFailure: 10 },
    { title: '3D Product Packaging Mockups', description: 'Render high-res photorealistic packaging models for eco cosmetics brand.', category: 'design_studio', requiredRole: 'designer', requiredSkill: 60, priority: 'normal', durationTicks: 16, valueOutput: 3800, reputationOutput: 8, deadlineDay: 4, riskOfFailure: 12 },
    { title: 'Design Review & Usability Testing', description: 'Moderate 10 user sessions and synthesize actionable UX friction report.', category: 'design_studio', requiredRole: 'product_manager', requiredSkill: 40, priority: 'normal', durationTicks: 12, valueOutput: 2400, reputationOutput: 6, deadlineDay: 3, riskOfFailure: 5 }
  ],
  ecommerce_store: [
    { title: 'Supplier Negotiation & Restock', description: 'Negotiate bulk container shipping rates with international manufacturers.', category: 'ecommerce_store', requiredRole: 'operations_lead', requiredSkill: 45, priority: 'high', durationTicks: 15, valueOutput: 3500, reputationOutput: 6, deadlineDay: 4, riskOfFailure: 12 },
    { title: 'Black Friday Flash Sale Funnel', description: 'Set up countdown banners, bundle upsells, and abandoned cart SMS.', category: 'ecommerce_store', requiredRole: 'marketer', requiredSkill: 50, priority: 'urgent', durationTicks: 16, valueOutput: 5200, reputationOutput: 11, deadlineDay: 3, riskOfFailure: 18 },
    { title: 'Resolve 50 Pending Return Disputes', description: 'Review RMA tickets, issue replacements, and rescue dissatisfied customers.', category: 'ecommerce_store', requiredRole: 'support_agent', requiredSkill: 30, priority: 'normal', durationTicks: 11, valueOutput: 1800, reputationOutput: 8, deadlineDay: 2, riskOfFailure: 5 }
  ],
  consulting_firm: [
    { title: 'Market Sizing & Competitive Matrix', description: 'Conduct total addressable market analysis for clean tech conglomerate.', category: 'consulting_firm', requiredRole: 'data_analyst', requiredSkill: 55, priority: 'normal', durationTicks: 18, valueOutput: 5100, reputationOutput: 9, deadlineDay: 5, riskOfFailure: 10 },
    { title: 'C-Suite Strategy Presentation', description: 'Deliver quarterly board presentation on cost reduction & operational efficiency.', category: 'consulting_firm', requiredRole: 'operations_lead', requiredSkill: 60, priority: 'urgent', durationTicks: 20, valueOutput: 7200, reputationOutput: 15, deadlineDay: 4, riskOfFailure: 20 }
  ],
  call_center: [
    { title: 'Queue Triage: 120 Inbound Tickets', description: 'Process backlog of tier-1 support tickets within target SLA.', category: 'call_center', requiredRole: 'support_agent', requiredSkill: 35, priority: 'urgent', durationTicks: 12, valueOutput: 2200, reputationOutput: 9, deadlineDay: 2, riskOfFailure: 8 },
    { title: 'Agent Onboarding & Script Training', description: 'Standardize resolution scripts and empathy guidelines for new cohort.', category: 'call_center', requiredRole: 'operations_lead', requiredSkill: 40, priority: 'normal', durationTicks: 14, valueOutput: 2600, reputationOutput: 6, deadlineDay: 4, riskOfFailure: 5 }
  ],
  manufacturing: [
    { title: 'Factory Line Calibration & Tooling', description: 'Fine-tune robotic soldering arms to minimize hardware defect rates.', category: 'manufacturing', requiredRole: 'operations_lead', requiredSkill: 55, priority: 'high', durationTicks: 18, valueOutput: 4600, reputationOutput: 8, deadlineDay: 4, riskOfFailure: 15 },
    { title: 'ISO 9001 Compliance Audit', description: 'Document safety protocols, component tracing, and warehouse inspections.', category: 'manufacturing', requiredRole: 'qa_engineer', requiredSkill: 50, priority: 'normal', durationTicks: 16, valueOutput: 3900, reputationOutput: 12, deadlineDay: 5, riskOfFailure: 10 }
  ],
  accounting_office: [
    { title: 'Corporate Tax Returns Filing', description: 'Reconcile 1099/W2 forms and calculate deduction write-offs for 12 corporate clients.', category: 'accounting_office', requiredRole: 'accountant', requiredSkill: 50, priority: 'urgent', durationTicks: 18, valueOutput: 4800, reputationOutput: 10, deadlineDay: 3, riskOfFailure: 8 },
    { title: 'Financial Forensic Audit', description: 'Scrutinize ledger discrepancies and ensure full GAAP compliance.', category: 'accounting_office', requiredRole: 'accountant', requiredSkill: 60, priority: 'high', durationTicks: 20, valueOutput: 5400, reputationOutput: 14, deadlineDay: 5, riskOfFailure: 12 }
  ]
};

export const BUILTIN_SCENARIOS: Scenario[] = [
  {
    id: 'sc_urgent_client_crunch',
    title: '🚨 Urgent Client Deadline Dilemma',
    category: 'client',
    urgency: 'critical',
    summary: 'A major marquee client demands that their project deliverable be expedited by 3 days. They offer a 50% cash bonus, but your team is already near full capacity.',
    contextWhy: 'Balancing client delight against team burnout is one of the most critical early-stage business decisions.',
    riskAssessment: 'Forcing overtime will spike team stress (+25) and risk resignation, while refusing may hurt company reputation.',
    icon: '⚡',
    options: [
      {
        id: 'opt_crunch_accept',
        label: 'Accept the Rush & Mandate Overtime',
        description: 'Promise early delivery for +$4,000 cash bonus. Staff will experience significant stress and temporary morale drop.',
        previewEffects: { cash: 4000, stress: 25, morale: -15, reputation: 6 },
        outcomeStory: 'The client was thrilled with the lightning delivery and paid the premium bonus! However, several staff members look visibly exhausted.'
      },
      {
        id: 'opt_crunch_hire_temp',
        label: 'Hire an Expensive Freelance Contractor ($2,200)',
        description: 'Bring in an external contractor to absorb the crunch. Preserves your core team well-being while fulfilling client expectations.',
        previewEffects: { cash: -2200, reputation: 8, stress: 0, morale: 5 },
        outcomeStory: 'The freelance specialist completed the rush work seamlessly. Your team appreciated you protecting their work-life balance!'
      },
      {
        id: 'opt_crunch_decline',
        label: 'Politely Decline & Protect Team Health',
        description: 'Stick to original project schedule. No additional stress on team, but client is somewhat disappointed.',
        previewEffects: { reputation: -4, morale: 10, stress: -10 },
        outcomeStory: 'You held firm on healthy boundaries. Your team respects your leadership, though the client was slightly frustrated.'
      }
    ]
  },
  {
    id: 'sc_competitor_price_war',
    title: '⚔️ Aggressive Competitor Undercutting',
    category: 'market',
    urgency: 'high',
    summary: 'A rival venture-backed competitor just launched a discount campaign offering service 40% cheaper than your pricing.',
    contextWhy: 'Competing solely on low prices often destroys profit margins; differentiation on quality or niche focus is frequently superior.',
    riskAssessment: 'Slashing prices hurts daily revenue; ignoring them might cause brief customer hesitation.',
    icon: '🏷️',
    options: [
      {
        id: 'opt_price_match',
        label: 'Match Their Price Drop (Discount Promo)',
        description: 'Temporarily cut prices to retain market share. Daily revenue decreases by 15% for 3 days.',
        previewEffects: { cash: 1200, reputation: 3, productivity: 5 },
        outcomeStory: 'You retained your customer base, but profit margins took a noticeable hit this week.'
      },
      {
        id: 'opt_quality_focus',
        label: 'Double Down on Premium Quality & Support',
        description: 'Launch a campaign highlighting your superior reliability, QA, and white-glove customer care.',
        previewEffects: { cash: -800, reputation: 12, morale: 8 },
        outcomeStory: 'Customers recognized that cheap alternatives had poor reliability! Your brand reputation elevated significantly.'
      },
      {
        id: 'opt_niche_pivot',
        label: 'Target High-Value Niche Enterprise Clients',
        description: 'Pivot marketing focus to specialized enterprise clients who care about security and custom SLA rather than discount prices.',
        previewEffects: { cash: 3500, reputation: 10, stress: 10 },
        outcomeStory: 'Brilliant pivot! You landed two high-value enterprise accounts who appreciated your bespoke attention.'
      }
    ]
  },
  {
    id: 'sc_burnout_wave',
    title: '☕ Team Fatigue & Morale Dip',
    category: 'team',
    urgency: 'normal',
    summary: 'Recent heavy workloads have caused team stress to rise above healthy levels. Productivity has started slipping.',
    contextWhy: 'High employee stress leads to increased error rates, slower output, and eventual employee resignations.',
    riskAssessment: 'Inaction will cause staff to demand higher salaries or quit unexpectedly.',
    icon: '🛌',
    options: [
      {
        id: 'opt_catered_retreat',
        label: 'Host a Company Wellness Day & Catered Lunch ($1,500)',
        description: 'Treat the office to team-building, massage chairs, and catered gourmet lunch.',
        previewEffects: { cash: -1500, morale: 25, stress: -30, productivity: 15 },
        outcomeStory: 'Energy levels in the office skyrocketed! Staff returned to their desks re-energized with high enthusiasm.'
      },
      {
        id: 'opt_spot_bonus',
        label: 'Issue $500 Cash Spot Bonuses to All Staff',
        description: 'Reward everyone directly in cash for their hard work and dedication.',
        previewEffects: { cash: -2000, morale: 30, reputation: 5 },
        outcomeStory: 'The financial recognition made employees feel valued and appreciated.'
      },
      {
        id: 'opt_adjust_deadlines',
        label: 'Extend Non-Critical Task Deadlines',
        description: 'Re-prioritize the task board, giving employees more breathing room at zero cash cost.',
        previewEffects: { stress: -20, morale: 10, cash: 0 },
        outcomeStory: 'Pacing out deliverables reduced frantic crunch and stabilized office productivity.'
      }
    ]
  },
  {
    id: 'sc_viral_feature_surge',
    title: '📈 Sudden Viral Influx of Leads',
    category: 'growth',
    urgency: 'high',
    summary: 'An industry influencer mentioned your company online! Inbound inquiries and task demands surged by 300%.',
    contextWhy: 'Capitalizing on viral moments requires swift capacity scaling without crashing server infrastructure.',
    riskAssessment: 'If you fail to handle incoming demand, user frustration could lead to negative public feedback.',
    icon: '🔥',
    options: [
      {
        id: 'opt_scale_servers',
        label: 'Upgrade Server Infrastructure Instantly ($3,000)',
        description: 'Ensure 100% uptime to monetize the entire wave of new traffic.',
        previewEffects: { cash: 5500, reputation: 15, stress: 5 },
        outcomeStory: 'Smooth execution! You converted thousands of new leads into recurring paying clients!'
      },
      {
        id: 'opt_selective_waitlist',
        label: 'Open a VIP Exclusive Waitlist',
        description: 'Create artificial scarcity and onboard users in controlled batches.',
        previewEffects: { cash: 2500, reputation: 10, stress: -5, morale: 10 },
        outcomeStory: 'The exclusivity buzz amplified your brand prestige without overwhelming team bandwidth.'
      }
    ]
  },
  {
    id: 'sc_automation_vs_hiring',
    title: '🤖 Tool Automation vs Junior Hiring',
    category: 'technology',
    urgency: 'normal',
    summary: 'A bottleneck in daily repetitive tasks is slowing down your senior leads. You must choose an operational strategy.',
    contextWhy: 'Understanding fixed tool investments versus dynamic human headcount is a core founder competency.',
    riskAssessment: 'Software subscriptions have upfront costs; employees have ongoing payroll overhead.',
    icon: '⚙️',
    options: [
      {
        id: 'opt_buy_ai_tools',
        label: 'Invest in Enterprise AI Automation Suite ($3,500)',
        description: 'One-time cost to automate boilerplate tasks. Permanently boosts team speed by 15%.',
        previewEffects: { cash: -3500, productivity: 20, stress: -15 },
        outcomeStory: 'The software eliminated 10 hours of manual busywork per week across all departments!'
      },
      {
        id: 'opt_hire_interns',
        label: 'Hire Two Energetic Junior Apprentices',
        description: 'Provide mentorship to eager newcomers who will take on support and junior tasks.',
        previewEffects: { cash: -1200, morale: 15, reputation: 8 },
        outcomeStory: 'The apprentices brought fresh energy to the office and quickly learned the ropes.'
      }
    ]
  }
];

export const INITIAL_MILESTONES: Milestone[] = [
  {
    id: 'ms_first_hire',
    title: 'Build the Core Team',
    description: 'Hire at least 2 employees to join your office.',
    targetType: 'employees',
    targetValue: 2,
    rewardCash: 2500,
    rewardReputation: 5,
    completed: false
  },
  {
    id: 'ms_revenue_5k',
    title: 'First Revenue Traction',
    description: 'Generate a cumulative lifetime revenue of $10,000.',
    targetType: 'revenue',
    targetValue: 10000,
    rewardCash: 4000,
    rewardReputation: 10,
    completed: false
  },
  {
    id: 'ms_tasks_10',
    title: 'Shipping Velocity',
    description: 'Successfully complete 10 client tasks or project milestones.',
    targetType: 'tasks_done',
    targetValue: 10,
    rewardCash: 3000,
    rewardReputation: 8,
    completed: false
  },
  {
    id: 'ms_cash_50k',
    title: 'Capital Reserves',
    description: 'Accumulate $50,000 in liquid bank balance.',
    targetType: 'cash',
    targetValue: 50000,
    rewardCash: 7500,
    rewardReputation: 15,
    completed: false
  },
  {
    id: 'ms_team_5',
    title: 'Department Scale',
    description: 'Grow your team to 5 full-time specialists.',
    targetType: 'employees',
    targetValue: 5,
    rewardCash: 6000,
    rewardReputation: 12,
    completed: false
  },
  {
    id: 'ms_reputation_80',
    title: 'Market Prestige',
    description: 'Reach a company reputation score of 80/100.',
    targetType: 'reputation',
    targetValue: 80,
    rewardCash: 10000,
    rewardReputation: 20,
    completed: false
  },
  {
    id: 'ms_revenue_100k',
    title: 'Industry Powerhouse',
    description: 'Cross $100,000 in total lifetime revenue.',
    targetType: 'revenue',
    targetValue: 100000,
    rewardCash: 20000,
    rewardReputation: 30,
    completed: false
  }
];

export const TUTORIAL_STEPS = [
  {
    step: 1,
    title: '🏢 Welcome to CompanyCraft!',
    content: 'You are now the Founder and CEO. Look at your 2D office canvas! Here you can see your desks, break rooms, meeting room, and staff walking around in real-time.',
    actionPrompt: 'Click on any workstation desk or look around the office.'
  },
  {
    step: 2,
    title: '🤝 Recruit Your First Specialist',
    content: 'Companies run on great talent! Head to the "Hiring" tab to review candidate resumes, compare their skills, and recruit your first employee.',
    actionPrompt: 'Open the Hiring tab and recruit an employee.'
  },
  {
    step: 3,
    title: '📋 Assign Tasks & Deliver Work',
    content: 'Check the "Tasks" board! You have incoming deliverables. Assign your specialist to a task matching their role to start generating revenue.',
    actionPrompt: 'Assign a task to an employee in the Task Board.'
  },
  {
    step: 4,
    title: '🧠 Balance Morale, Stress & Productivity',
    content: 'Working employees gain stress. High stress leads to slower speeds and errors! Use the Break Room or Inspector to give employees rest breaks.',
    actionPrompt: 'Click on your employee in the Office or Inspector.'
  },
  {
    step: 5,
    title: '💡 AI Strategic Scenarios',
    content: 'Real business brings unexpected challenges — urgent clients, competitor moves, and budget choices. Weigh trade-offs carefully!',
    actionPrompt: 'Review the AI Advisor tab or resolve active dilemmas.'
  },
  {
    step: 6,
    title: '🚀 Upgrade Departments & Expand',
    content: 'Reinvest profits into Department automation tools and Office upgrades to boost company efficiency and hit milestones.',
    actionPrompt: 'Explore Department upgrades and Milestone rewards.'
  },
  {
    step: 7,
    title: '🏆 Ready to Build Your Empire!',
    content: 'You understand the core loop: Hire talent, assign work, manage well-being, resolve scenarios, and scale sustainably. Good luck, CEO!',
    actionPrompt: 'Click "Start Operating" to begin your journey!'
  }
];
