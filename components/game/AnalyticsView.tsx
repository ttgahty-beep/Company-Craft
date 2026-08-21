'use client';

import React from 'react';
import { CompanyState } from '@/types/game';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  Heart,
  Flame,
  Award,
  Sparkles,
  PieChart as PieIcon,
  ShieldCheck
} from 'lucide-react';

interface AnalyticsViewProps {
  state: CompanyState;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ state }) => {
  // Compute chart data from financialHistory or synthesized fallback
  const chartData = (state.financialHistory && state.financialHistory.length > 0)
    ? state.financialHistory.map((f) => ({
        day: f.day,
        cash: f.cashEnding,
        revenue: f.revenue,
        expenses: f.expenses,
        morale: f.moraleAverage,
        stress: f.stressAverage
      }))
    : [
        { day: 1, cash: state.cash - 2000, revenue: 1500, expenses: 800, morale: 85, stress: 15 },
        { day: Math.max(1, state.day), cash: state.cash, revenue: state.lifetimeRevenue, expenses: 800, morale: 80, stress: 25 }
      ];

  const totalSalaries = state.employees.reduce((acc, e) => acc + e.salary, 0);
  const dailyTotalExpenses = totalSalaries + state.dailyRent;
  const lifetimeExpenses = state.financialHistory?.reduce((acc, f) => acc + f.expenses, 0) || 0;
  const netProfit = state.lifetimeRevenue - lifetimeExpenses;

  // Department output breakdown
  const deptBreakdown = state.departments.map((dept) => {
    const employeesInDept = state.employees.filter((e) => e.departmentId === dept.id || e.role === dept.role);
    const revenueGen = employeesInDept.reduce((acc, e) => acc + (e.totalRevenueGenerated || 0), 0);
    const completedTasks = employeesInDept.reduce((acc, e) => acc + (e.tasksCompletedCount || 0), 0);
    return {
      name: dept.name.split(' ')[0],
      revenue: revenueGen,
      tasks: completedTasks,
      headcount: employeesInDept.length
    };
  });

  return (
    <div id="analytics_view_container" className="p-6 max-w-6xl mx-auto space-y-6 select-none">
      {/* Top Header */}
      <div>
        <div className="flex items-center gap-2 font-bold text-[#8FA28A] text-xs uppercase tracking-wider">
          <BarChart3 className="w-4 h-4 text-[#C8A96B]" />
          <span>Executive Intelligence</span>
        </div>
        <h2 className="text-2xl font-extrabold text-[#243324] mt-1">
          Financial & Operational Analytics
        </h2>
        <p className="text-[#5A6B56] text-xs mt-0.5">
          Real-time metrics on cash runway, profit margins, team stress loads, and departmental ROI.
        </p>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-[#C7D3C0] shadow-sm">
          <div className="flex items-center justify-between text-[#5A6B56] text-xs">
            <span>Liquid Cash</span>
            <DollarSign className="w-4 h-4 text-[#8FA28A]" />
          </div>
          <div className="text-2xl font-black text-[#243324] mt-1">
            ${state.cash.toLocaleString()}
          </div>
          <div className="text-[10px] text-[#8FA28A] font-semibold mt-1">
            ~{Math.max(1, Math.floor(state.cash / (dailyTotalExpenses || 1)))} days runway
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#C7D3C0] shadow-sm">
          <div className="flex items-center justify-between text-[#5A6B56] text-xs">
            <span>Cumulative Revenue</span>
            <TrendingUp className="w-4 h-4 text-[#C8A96B]" />
          </div>
          <div className="text-2xl font-black text-[#243324] mt-1">
            ${state.lifetimeRevenue.toLocaleString()}
          </div>
          <div className="text-[10px] text-[#8FA28A] font-semibold mt-1">
            {state.tasks.filter((t) => t.status === 'done').length} Delivered Deliverables
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#C7D3C0] shadow-sm">
          <div className="flex items-center justify-between text-[#5A6B56] text-xs">
            <span>Daily Burn Rate</span>
            <Flame className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-black text-rose-600 mt-1">
            ${dailyTotalExpenses.toLocaleString()}/day
          </div>
          <div className="text-[10px] text-[#5A6B56] mt-1">
            ${totalSalaries} payroll + ${state.dailyRent} rent
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#C7D3C0] shadow-sm">
          <div className="flex items-center justify-between text-[#5A6B56] text-xs">
            <span>Market Reputation</span>
            <Award className="w-4 h-4 text-[#C8A96B]" />
          </div>
          <div className="text-2xl font-black text-[#C8A96B] mt-1">
            {state.reputation}/100
          </div>
          <div className="text-[10px] text-[#5A6B56] mt-1">
            Level {state.officeLevel} Headquarters
          </div>
        </div>
      </div>

      {/* Primary Financial Trajectory Chart */}
      <div className="bg-white p-5 rounded-3xl border border-[#C7D3C0] shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-sm text-[#243324]">
              Cash & Revenue Trajectory
            </h3>
            <p className="text-[10px] text-[#5A6B56]">
              Tracking cash reserves vs daily revenue generation over time
            </p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCash" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8FA28A" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#8FA28A" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C8A96B" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#C8A96B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} stroke="#C7D3C0" />
              <XAxis dataKey="day" tickFormatter={(val) => `Day ${val}`} fontSize={11} stroke="#5A6B56" />
              <YAxis fontSize={11} tickFormatter={(val) => `$${val}`} stroke="#5A6B56" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#243324',
                  borderRadius: '12px',
                  border: '1px solid #8FA28A',
                  color: '#F7F4ED',
                  fontSize: '12px'
                }}
              />
              <Legend />
              <Area type="monotone" dataKey="cash" name="Liquid Cash" stroke="#8FA28A" strokeWidth={2} fillOpacity={1} fill="url(#colorCash)" />
              <Area type="monotone" dataKey="revenue" name="Daily Revenue" stroke="#C8A96B" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Two Column Section: Morale/Stress Curve + Department Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Team Morale vs Stress */}
        <div className="bg-white p-5 rounded-3xl border border-[#C7D3C0] shadow-sm space-y-3">
          <div>
            <h3 className="font-extrabold text-sm text-[#243324]">
              Team Morale vs Stress Index
            </h3>
            <p className="text-[10px] text-[#5A6B56]">
              Maintain high morale and keep stress under 50% to prevent fatigue
            </p>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} stroke="#C7D3C0" />
                <XAxis dataKey="day" fontSize={11} stroke="#5A6B56" />
                <YAxis fontSize={11} domain={[0, 100]} stroke="#5A6B56" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#243324',
                    borderRadius: '12px',
                    border: '1px solid #8FA28A',
                    color: '#F7F4ED',
                    fontSize: '12px'
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="morale" name="Morale" stroke="#8FA28A" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="stress" name="Stress" stroke="#C8A96B" strokeWidth={2} strokeDasharray="4 4" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Output */}
        <div className="bg-white p-5 rounded-3xl border border-[#C7D3C0] shadow-sm space-y-3">
          <div>
            <h3 className="font-extrabold text-sm text-[#243324]">
              Department Output & Deliverables
            </h3>
            <p className="text-[10px] text-[#5A6B56]">
              Revenue contribution across operational departments
            </p>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptBreakdown} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} stroke="#C7D3C0" />
                <XAxis dataKey="name" fontSize={11} stroke="#5A6B56" />
                <YAxis fontSize={11} tickFormatter={(val) => `$${val}`} stroke="#5A6B56" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#243324',
                    borderRadius: '12px',
                    border: '1px solid #8FA28A',
                    color: '#F7F4ED',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="revenue" name="Revenue Generated ($)" fill="#8FA28A" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
