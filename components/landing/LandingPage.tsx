'use client';

import React, { useState } from 'react';
import { TubesCursor } from '@/components/ui/tubes-cursor';
import {
  Building2,
  Sparkles,
  Bot,
  KanbanSquare,
  BarChart3,
  Users,
  ShieldCheck,
  Zap,
  ArrowRight,
  Play,
  CheckCircle2,
  Lock,
  Mail,
  User,
  Coffee,
  HelpCircle
} from 'lucide-react';
import { playSound } from '@/lib/sound';

export interface AuthUser {
  name: string;
  email: string;
  role: string;
  isDemo?: boolean;
}

interface LandingPageProps {
  onLoginSuccess: (user: AuthUser) => void;
  soundEnabled?: boolean;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onLoginSuccess,
  soundEnabled = true
}) => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [activePreviewTab, setActivePreviewTab] = useState<'office' | 'ai' | 'kanban' | 'analytics'>('office');

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [roleTitle, setRoleTitle] = useState('Founder & CEO');
  const [authError, setAuthError] = useState<string | null>(null);

  const openAuth = (mode: 'login' | 'signup') => {
    if (soundEnabled) playSound('click');
    setAuthMode(mode);
    setAuthError(null);
    setIsAuthModalOpen(true);
  };

  const handleDemoLogin = (type: 'ceo' | 'ops' | 'instant') => {
    if (soundEnabled) playSound('level_up');
    if (type === 'ceo') {
      setEmail('ceo@companycraft.io');
      setPassword('founder2026');
      setFullName('Elena Rostova');
      setRoleTitle('Chief Executive Officer');
      onLoginSuccess({
        name: 'Elena Rostova',
        email: 'ceo@companycraft.io',
        role: 'Chief Executive Officer',
        isDemo: true
      });
    } else if (type === 'ops') {
      setEmail('ops@companycraft.io');
      setPassword('startup2026');
      setFullName('Marcus Chen');
      setRoleTitle('Head of Operations');
      onLoginSuccess({
        name: 'Marcus Chen',
        email: 'ops@companycraft.io',
        role: 'Head of Operations',
        isDemo: true
      });
    } else {
      onLoginSuccess({
        name: 'Alex Vance',
        email: 'guest@companycraft.io',
        role: 'Founder & CEO',
        isDemo: true
      });
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!email || !email.includes('@')) {
      setAuthError('Please enter a valid business email address.');
      return;
    }
    if (!password || password.length < 4) {
      setAuthError('Password must be at least 4 characters long.');
      return;
    }

    if (authMode === 'signup' && !fullName.trim()) {
      setAuthError('Please enter your full name.');
      return;
    }

    if (soundEnabled) playSound('level_up');

    const userName = authMode === 'signup' ? fullName : (email.split('@')[0] || 'Founder');
    onLoginSuccess({
      name: userName.charAt(0).toUpperCase() + userName.slice(1),
      email: email.trim(),
      role: roleTitle,
      isDemo: false
    });
  };

  return (
    <div id="landing_page_root" className="relative min-h-screen bg-[#F5F2EA] text-[#243324] flex flex-col font-sans selection:bg-[#8FA28A] selection:text-white overflow-x-hidden">
      {/* Dynamic Ambient Background Glow Mesh */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[550px] sm:w-[750px] h-[550px] sm:h-[750px] rounded-full bg-gradient-to-br from-[#8FA28A]/35 via-[#C8A96B]/25 to-transparent blur-3xl" />
        <div className="absolute top-[30%] right-[-10%] w-[450px] sm:w-[650px] h-[450px] sm:h-[650px] rounded-full bg-gradient-to-bl from-indigo-400/25 via-purple-400/20 to-transparent blur-3xl" />
        <div className="absolute bottom-[-10%] left-[20%] w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] rounded-full bg-gradient-to-tr from-emerald-400/25 via-[#8FA28A]/20 to-transparent blur-3xl" />
      </div>

      {/* Interactive 3D Tubes Cursor Background Layer */}
      <TubesCursor
        colors={['#5e72e4', '#8965e0', '#f5365c']}
        lightColors={['#21d4fd', '#b721ff', '#f4d03f', '#11cdef']}
        className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-90 mix-blend-multiply sm:mix-blend-normal"
        showControlBadge={true}
      />

      {/* Top Navigation */}
      <header id="landing_header" className="relative z-40 bg-white/75 backdrop-blur-xl border-b border-white/60 px-4 sm:px-8 py-3.5 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#8FA28A] text-white flex items-center justify-center font-black text-xl shadow-md">
              CC
            </div>
            <div>
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#243324] block leading-tight">
                CompanyCraft
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#5A6B56]">
                2D Startup Simulator
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <button
              id="btn_landing_quick_demo"
              onClick={() => handleDemoLogin('instant')}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#8FA28A] bg-white/90 hover:bg-white border border-[#C7D3C0] hover:border-[#8FA28A] transition-all shadow-xs"
            >
              <Zap className="w-3.5 h-3.5 text-[#C8A96B]" />
              <span>Instant Guest Mode</span>
            </button>

            <button
              id="btn_landing_nav_login"
              onClick={() => openAuth('login')}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#243324] hover:text-[#8FA28A] transition-colors"
            >
              Sign In
            </button>

            <button
              id="btn_landing_nav_signup"
              onClick={() => openAuth('signup')}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#8FA28A] hover:bg-[#7D9178] shadow-md transition-all flex items-center gap-1.5 hover:shadow-lg active:scale-95"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex-1">
        <section id="hero_section" className="py-12 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/80 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#C8A96B] animate-pulse" />
              <span className="text-xs font-bold text-[#243324]">
                Interactive 3D Tubes Cursor · 2D Floor Simulation · Gemini AI
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#243324] tracking-tight leading-[1.12] drop-shadow-xs">
              Incorporate, Scale, and Command Your Company
            </h1>

            <p className="text-sm sm:text-base text-[#465744] leading-relaxed max-w-2xl mx-auto font-medium">
              Take the helm as Founder & CEO. Hire specialized talent, manage live employee morale, assign high-margin Kanban projects, and tackle dynamic AI executive dilemmas in real time.
            </p>

            {/* Quick Action CTA Group */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                id="btn_hero_launch_demo"
                onClick={() => handleDemoLogin('ceo')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-[#8FA28A] hover:bg-[#7D9178] text-white font-extrabold text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Play className="w-4 h-4 text-[#C8A96B] fill-current" />
                <span>Launch CEO Demo Simulation</span>
              </button>

              <button
                id="btn_hero_auth_modal"
                onClick={() => openAuth('signup')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white/90 hover:bg-white border border-white/80 text-[#243324] font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95 backdrop-blur-md"
              >
                <User className="w-4 h-4 text-[#8FA28A]" />
                <span>Create Founder Account</span>
              </button>
            </div>

            {/* Demo Credentials Pill Bar */}
            <div className="pt-3">
              <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-2.5 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/80 text-xs shadow-md">
                <span className="font-bold text-[#5A6B56] px-1 flex items-center gap-1">
                  <Lock className="w-3 h-3 text-[#C8A96B]" />
                  <span>One-Click Demo Credentials:</span>
                </span>
                <button
                  id="btn_pill_demo_ceo"
                  onClick={() => handleDemoLogin('ceo')}
                  className="px-3 py-1 rounded-xl bg-white/90 hover:bg-white border border-[#C7D3C0] text-[11px] font-semibold text-[#243324] transition-all shadow-2xs hover:border-[#8FA28A]"
                >
                  👑 CEO: <span className="font-mono text-[#8FA28A]">ceo@companycraft.io</span>
                </button>
                <button
                  id="btn_pill_demo_ops"
                  onClick={() => handleDemoLogin('ops')}
                  className="px-3 py-1 rounded-xl bg-white/90 hover:bg-white border border-[#C7D3C0] text-[11px] font-semibold text-[#243324] transition-all shadow-2xs hover:border-[#8FA28A]"
                >
                  ⚡ Ops: <span className="font-mono text-[#8FA28A]">ops@companycraft.io</span>
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Feature Preview Showcase with Glassmorphism */}
          <div id="interactive_preview_container" className="mt-12 sm:mt-16 bg-white/80 backdrop-blur-xl rounded-3xl border border-white/80 p-4 sm:p-7 shadow-2xl transition-all">
            {/* Feature Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 border-b border-[#C7D3C0]/70 pb-4 mb-6">
              {[
                { id: 'office', label: '2D Office Floor', icon: <Building2 className="w-4 h-4" /> },
                { id: 'kanban', label: 'Kanban Task Board', icon: <KanbanSquare className="w-4 h-4" /> },
                { id: 'ai', label: 'Gemini AI Executive Advisor', icon: <Bot className="w-4 h-4" /> },
                { id: 'analytics', label: 'Financial Analytics', icon: <BarChart3 className="w-4 h-4" /> },
              ].map((tab) => (
                <button
                  key={tab.id}
                  id={`btn_preview_tab_${tab.id}`}
                  onClick={() => {
                    if (soundEnabled) playSound('click');
                    setActivePreviewTab(tab.id as any);
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activePreviewTab === tab.id
                      ? 'bg-[#8FA28A] text-white shadow-md'
                      : 'bg-white/70 text-[#5A6B56] hover:text-[#243324] border border-[#C7D3C0]/60 hover:bg-white'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Preview Body */}
            <div className="bg-[#F7F4ED]/80 backdrop-blur-md rounded-2xl border border-[#C7D3C0]/80 p-5 sm:p-8 min-h-[300px] flex flex-col justify-center shadow-inner">
              {activePreviewTab === 'office' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                  <div className="space-y-3 lg:col-span-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8FA28A] flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#C8A96B]" />
                      Spatial Office Simulation
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-[#243324]">
                      Watch Your Team Live in Action
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A6B56] leading-relaxed">
                      Custom isometric floor with interactive desks, executive suites, conference hubs, and coffee break lounges. Click any employee to inspect traits, stress, and salary.
                    </p>
                    <div className="space-y-1.5 text-xs text-[#243324]">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#8FA28A]" />
                        <span>Interactive zoom, pan, and live spatial pathfinding</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#8FA28A]" />
                        <span>Real-time speech bubbles and employee coffee breaks</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-2 bg-white/90 backdrop-blur-md rounded-2xl border border-[#C7D3C0] p-4 shadow-sm">
                    <div className="flex items-center justify-between border-b border-[#C7D3C0] pb-2 mb-3 text-xs">
                      <span className="font-bold text-[#243324]">Floor Plan: Headquarters Level 1</span>
                      <span className="text-[11px] font-semibold text-[#8FA28A] bg-[#F7F4ED] px-2 py-0.5 rounded-md border border-[#C7D3C0]">
                        4 Active Desks · 1 Break Lounge
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[
                        { role: 'Senior Developer', name: 'Jordan Miller', task: 'Core Engine Refactor', color: '#8FA28A', status: 'Working' },
                        { role: 'Product Designer', name: 'Sasha Vance', task: 'Design System v2', color: '#C8A96B', status: 'Working' },
                        { role: 'Marketing Lead', name: 'Devon Reed', task: 'Product Launch Campaign', color: '#5A6B56', status: 'In Lounge ☕' },
                        { role: 'QA Engineer', name: 'Taylor Brooks', task: 'Automated E2E Suite', color: '#8FA28A', status: 'Reviewing' },
                      ].map((card, i) => (
                        <div key={i} className="p-3 rounded-xl bg-[#F7F4ED] border border-[#C7D3C0] space-y-1 text-left shadow-2xs">
                          <div className="w-6 h-6 rounded-lg text-white font-bold text-[10px] flex items-center justify-center shadow-xs" style={{ backgroundColor: card.color }}>
                            {card.name.charAt(0)}
                          </div>
                          <div className="font-bold text-xs text-[#243324] truncate">{card.name}</div>
                          <div className="text-[10px] text-[#5A6B56]">{card.role}</div>
                          <div className="text-[10px] font-semibold text-[#8FA28A] pt-1 border-t border-[#C7D3C0] truncate">{card.status}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activePreviewTab === 'kanban' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                  <div className="space-y-3 lg:col-span-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8FA28A] flex items-center gap-1.5">
                      <KanbanSquare className="w-3.5 h-3.5 text-[#C8A96B]" />
                      Revenue Engine
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-[#243324]">
                      Agile Task Delivery Pipelines
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A6B56] leading-relaxed">
                      Move features through Backlog, Ready, In Progress, Review, and Delivered stages. Match specialist roles for +25% productivity multipliers!
                    </p>
                  </div>
                  <div className="lg:col-span-2 grid grid-cols-3 gap-3">
                    <div className="bg-white/90 backdrop-blur-md p-3 rounded-xl border border-[#C7D3C0] shadow-xs">
                      <div className="font-bold text-xs text-[#243324] mb-2 flex items-center justify-between">
                        <span>Backlog</span>
                        <span className="text-[10px] bg-[#F7F4ED] px-1.5 py-0.5 rounded border border-[#C7D3C0]">3</span>
                      </div>
                      <div className="p-2 rounded-lg bg-[#F7F4ED] border border-[#C7D3C0] text-[11px] space-y-1">
                        <div className="font-bold text-[#243324]">API Gateway Scaling</div>
                        <div className="text-[#8FA28A] font-bold">+$4,200</div>
                      </div>
                    </div>
                    <div className="bg-white/90 backdrop-blur-md p-3 rounded-xl border border-[#C7D3C0] shadow-xs">
                      <div className="font-bold text-xs text-[#243324] mb-2 flex items-center justify-between">
                        <span>In Progress</span>
                        <span className="text-[10px] bg-[#8FA28A] text-white px-1.5 py-0.5 rounded">2</span>
                      </div>
                      <div className="p-2 rounded-lg bg-[#F7F4ED] border border-[#8FA28A] text-[11px] space-y-1">
                        <div className="font-bold text-[#243324]">Client Portal Auth</div>
                        <div className="w-full bg-[#C7D3C0] h-1.5 rounded-full overflow-hidden">
                          <div className="bg-[#8FA28A] h-full w-[65%]" />
                        </div>
                      </div>
                    </div>
                    <div className="bg-white/90 backdrop-blur-md p-3 rounded-xl border border-[#C7D3C0] shadow-xs">
                      <div className="font-bold text-xs text-[#243324] mb-2 flex items-center justify-between">
                        <span>Delivered</span>
                        <span className="text-[10px] bg-[#F7F4ED] px-1.5 py-0.5 rounded border border-[#C7D3C0]">14</span>
                      </div>
                      <div className="p-2 rounded-lg bg-[#F7F4ED] border border-[#C7D3C0] text-[11px] space-y-1">
                        <div className="font-bold text-[#243324]">Payment System</div>
                        <div className="text-[#8FA28A] font-bold">+$8,500 Collected</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activePreviewTab === 'ai' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                  <div className="space-y-3 lg:col-span-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8FA28A] flex items-center gap-1.5">
                      <Bot className="w-3.5 h-3.5 text-[#C8A96B]" />
                      Executive AI Consultant
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-[#243324]">
                      Powered by Gemini Intelligence
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A6B56] leading-relaxed">
                      Receive real-time tactical feedback on burn rates, employee burnout, and dynamic trade-off scenarios generated tailored to your live company balance sheet.
                    </p>
                  </div>
                  <div className="lg:col-span-2 bg-white/90 backdrop-blur-md rounded-2xl border border-[#C7D3C0] p-4 space-y-3 shadow-xs">
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-[#8FA28A] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                        AI
                      </div>
                      <div className="p-3 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0] text-xs text-[#243324] space-y-1">
                        <p className="font-semibold">
                          &quot;Founder, your liquid reserves are at $24,500 with a $420 daily burn rate. I recommend investing in the CI/CD Pipeline upgrade to increase engineering output by +20% before hiring your 5th developer.&quot;
                        </p>
                        <span className="text-[10px] text-[#5A6B56] block">Tactical AI Recommendation · 98% Confidence</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activePreviewTab === 'analytics' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                  <div className="space-y-3 lg:col-span-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8FA28A] flex items-center gap-1.5">
                      <BarChart3 className="w-3.5 h-3.5 text-[#C8A96B]" />
                      Financial Intelligence
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-[#243324]">
                      Runway, Morale & Lifetime ROI
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A6B56] leading-relaxed">
                      Comprehensive financial dashboards tracking daily cash trajectories, cumulative revenues, employee morale indexes, and department headcount allocation.
                    </p>
                  </div>
                  <div className="lg:col-span-2 grid grid-cols-2 gap-3">
                    <div className="p-3.5 bg-white/90 backdrop-blur-md rounded-2xl border border-[#C7D3C0] text-left shadow-xs">
                      <span className="text-[10px] uppercase font-bold text-[#5A6B56]">Total Lifetime Revenue</span>
                      <div className="text-xl font-black text-[#8FA28A] mt-0.5">$148,250</div>
                      <span className="text-[10px] text-[#5A6B56]">24 Projects Delivered</span>
                    </div>
                    <div className="p-3.5 bg-white/90 backdrop-blur-md rounded-2xl border border-[#C7D3C0] text-left shadow-xs">
                      <span className="text-[10px] uppercase font-bold text-[#5A6B56]">Team Morale / Stress</span>
                      <div className="text-xl font-black text-[#243324] mt-0.5">88% / 14%</div>
                      <span className="text-[10px] text-[#8FA28A] font-semibold">Low Burnout Risk</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Key Value Cards with Glassmorphism */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="p-5 sm:p-6 bg-white/85 backdrop-blur-xl rounded-3xl border border-white/80 space-y-2.5 shadow-lg hover:shadow-xl transition-all">
              <div className="w-10 h-10 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0] flex items-center justify-center text-[#8FA28A] shadow-2xs">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-base text-[#243324]">Recruit Top Talent</h3>
              <p className="text-xs text-[#5A6B56] leading-relaxed">
                Filter applicants by speed, reliability, and rare personality traits like Flow State or Coffee Enthusiast.
              </p>
            </div>

            <div className="p-5 sm:p-6 bg-white/85 backdrop-blur-xl rounded-3xl border border-white/80 space-y-2.5 shadow-lg hover:shadow-xl transition-all">
              <div className="w-10 h-10 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0] flex items-center justify-center text-[#C8A96B] shadow-2xs">
                <Coffee className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-base text-[#243324]">Prevent Employee Burnout</h3>
              <p className="text-xs text-[#5A6B56] leading-relaxed">
                Manage energy, morale, and stress levels. Send overworked staff to the break room or host wellness retreats.
              </p>
            </div>

            <div className="p-5 sm:p-6 bg-white/85 backdrop-blur-xl rounded-3xl border border-white/80 space-y-2.5 shadow-lg hover:shadow-xl transition-all">
              <div className="w-10 h-10 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0] flex items-center justify-center text-[#8FA28A] shadow-2xs">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-base text-[#243324]">Unicorn Milestones</h3>
              <p className="text-xs text-[#5A6B56] leading-relaxed">
                Achieve industry awards, unlock strategic department expansions, and scale to unicorn status.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="landing_footer" className="relative z-20 bg-white/80 backdrop-blur-xl border-t border-white/70 py-6 px-4 sm:px-8 text-center text-xs text-[#5A6B56]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#8FA28A] text-white flex items-center justify-center font-bold text-xs shadow-xs">
              CC
            </div>
            <span className="font-bold text-[#243324]">CompanyCraft Simulator</span>
            <span>· All rights reserved</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <button onClick={() => handleDemoLogin('ceo')} className="text-[#243324] hover:text-[#8FA28A] transition-colors underline">
              👑 CEO Demo
            </button>
            <button onClick={() => handleDemoLogin('ops')} className="text-[#243324] hover:text-[#8FA28A] transition-colors underline">
              ⚡ Ops Demo
            </button>
            <button onClick={() => openAuth('login')} className="text-[#243324] hover:text-[#8FA28A] transition-colors underline">
              Sign In
            </button>
          </div>
        </div>
      </footer>

      {/* Authentication Modal */}
      {isAuthModalOpen && (
        <div
          id="auth_modal_backdrop"
          className="fixed inset-0 bg-[#243324]/80 backdrop-blur-xs z-50 flex items-center justify-center p-4 select-none animate-fade-in"
        >
          <div
            id="auth_modal_card"
            className="bg-white max-w-md w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#C7D3C0] space-y-5"
          >
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-[#8FA28A] text-white flex items-center justify-center font-black text-xl mx-auto shadow-xs">
                CC
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#243324]">
                {authMode === 'login' ? 'Welcome Back, Founder' : 'Create Executive Account'}
              </h2>
              <p className="text-xs text-[#5A6B56]">
                {authMode === 'login'
                  ? 'Sign in to access your saved companies and simulation state.'
                  : 'Start your entrepreneurial journey in CompanyCraft.'}
              </p>
            </div>

            {/* Tab Switcher */}
            <div className="flex bg-[#F7F4ED] p-1 rounded-xl border border-[#C7D3C0]">
              <button
                id="btn_auth_tab_login"
                onClick={() => {
                  if (soundEnabled) playSound('click');
                  setAuthMode('login');
                  setAuthError(null);
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  authMode === 'login'
                    ? 'bg-white text-[#243324] shadow-xs border border-[#C7D3C0]'
                    : 'text-[#5A6B56] hover:text-[#243324]'
                }`}
              >
                Sign In
              </button>
              <button
                id="btn_auth_tab_signup"
                onClick={() => {
                  if (soundEnabled) playSound('click');
                  setAuthMode('signup');
                  setAuthError(null);
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  authMode === 'signup'
                    ? 'bg-white text-[#243324] shadow-xs border border-[#C7D3C0]'
                    : 'text-[#5A6B56] hover:text-[#243324]'
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Error Display */}
            {authError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                {authError}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleAuthSubmit} className="space-y-3.5">
              {authMode === 'signup' && (
                <div>
                  <label className="block text-xs font-bold text-[#243324] mb-1">
                    Founder Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#5A6B56] absolute left-3 top-3" />
                    <input
                      id="input_auth_name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Elena Rostova"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl text-xs bg-[#F7F4ED] border border-[#C7D3C0] text-[#243324] focus:outline-none focus:border-[#8FA28A]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#243324] mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#5A6B56] absolute left-3 top-3" />
                  <input
                    id="input_auth_email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="founder@companycraft.io"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl text-xs bg-[#F7F4ED] border border-[#C7D3C0] text-[#243324] focus:outline-none focus:border-[#8FA28A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#243324] mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#5A6B56] absolute left-3 top-3" />
                  <input
                    id="input_auth_password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl text-xs bg-[#F7F4ED] border border-[#C7D3C0] text-[#243324] focus:outline-none focus:border-[#8FA28A]"
                  />
                </div>
              </div>

              <button
                id="btn_auth_submit"
                type="submit"
                className="w-full py-3 rounded-xl bg-[#8FA28A] hover:bg-[#7D9178] text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
              >
                <span>{authMode === 'login' ? 'Sign In to Dashboard' : 'Create & Enter Simulation'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Quick 1-Click Demo Buttons Box */}
            <div className="p-3.5 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0] space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#5A6B56] block text-center">
                Instant 1-Click Demo Logins
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  id="btn_modal_demo_ceo"
                  type="button"
                  onClick={() => handleDemoLogin('ceo')}
                  className="p-2 rounded-xl bg-white hover:bg-[#ECE7DC] border border-[#C7D3C0] text-left transition-colors"
                >
                  <div className="font-bold text-xs text-[#243324]">👑 CEO Demo</div>
                  <div className="text-[10px] text-[#5A6B56]">Elena Rostova</div>
                </button>
                <button
                  id="btn_modal_demo_ops"
                  type="button"
                  onClick={() => handleDemoLogin('ops')}
                  className="p-2 rounded-xl bg-white hover:bg-[#ECE7DC] border border-[#C7D3C0] text-left transition-colors"
                >
                  <div className="font-bold text-xs text-[#243324]">⚡ Ops Demo</div>
                  <div className="text-[10px] text-[#5A6B56]">Marcus Chen</div>
                </button>
              </div>
            </div>

            <button
              id="btn_close_auth_modal"
              type="button"
              onClick={() => setIsAuthModalOpen(false)}
              className="w-full py-2 text-xs font-semibold text-[#5A6B56] hover:text-[#243324] transition-colors"
            >
              Cancel & Return
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
