'use client';

import React, { useState } from 'react';
import { CompanyState, Employee, EmployeeRole, EmployeeTrait } from '@/types/game';
import { EMPLOYEE_TRAITS, ROLE_INFO } from '@/lib/constants';
import {
  UserPlus,
  Search,
  Filter,
  DollarSign,
  Zap,
  Shield,
  Award,
  Sparkles,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  Scale
} from 'lucide-react';
import { playSound } from '@/lib/sound';

interface HiringViewProps {
  state: CompanyState;
  onHireCandidate: (candidate: Omit<Employee, 'id' | 'assignedTaskId' | 'assignedDeskId' | 'status' | 'x' | 'y' | 'targetX' | 'targetY' | 'tasksCompletedCount' | 'totalRevenueGenerated' | 'daysAtCompany'>) => void;
}

// Generate pool of candidate resumes
const CANDIDATE_NAMES = [
  'Alex Chen', 'Samantha Fox', 'David Kim', 'Elena Rostova', 'Marcus Brody',
  'Priya Patel', 'Liam O\'Connor', 'Zoe Martinez', 'Tariq Al-Mansoor', 'Chloe Bennett',
  'Kenji Sato', 'Ingrid Lindqvist', 'Devon Vance', 'Maya Lin', 'Carlos Vega'
];

const AVATAR_COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f97316', '#10b981', '#06b6d4', '#6366f1'];

export const HiringView: React.FC<HiringViewProps> = ({ state, onHireCandidate }) => {
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<string>('all');
  const [comparedCandidates, setComparedCandidates] = useState<any[]>([]);
  const [candidates] = useState<any[]>(() => {
    // Generate initial 8 candidate pool
    return CANDIDATE_NAMES.slice(0, 8).map((name, idx) => {
      const roles: EmployeeRole[] = ['developer', 'designer', 'marketer', 'sales_rep', 'product_manager', 'accountant', 'support_agent', 'operations_lead'];
      const role = roles[idx % roles.length];
      const roleMeta = ROLE_INFO[role];
      const baseSkill = 35 + Math.floor(Math.random() * 50);
      const baseSpeed = 40 + Math.floor(Math.random() * 45);
      const reliability = 50 + Math.floor(Math.random() * 45);
      const trait1 = EMPLOYEE_TRAITS[Math.floor(Math.random() * EMPLOYEE_TRAITS.length)];
      const traits = [trait1];

      const salary = Math.round(roleMeta.baseSalary * (baseSkill / 50) * (baseSpeed / 50) * (trait1.salaryMod || 1.0));

      return {
        candidateId: `cand_${idx}_${Date.now()}`,
        name,
        role,
        roleTitle: roleMeta.title,
        avatar: '',
        avatarColor: AVATAR_COLORS[idx % AVATAR_COLORS.length],
        departmentId: roleMeta.deptId,
        skillLevel: baseSkill,
        speed: baseSpeed,
        reliability,
        salary,
        stress: 0,
        morale: 85 + Math.floor(Math.random() * 15),
        energy: 100,
        traits
      };
    });
  });

  const [hiredIds, setHiredIds] = useState<string[]>([]);

  // Filtering
  const filteredCandidates = candidates.filter((cand) => {
    if (selectedRoleFilter !== 'all' && cand.role !== selectedRoleFilter) return false;
    return true;
  });

  const handleHire = (candidate: any) => {
    if (state.cash < candidate.salary * 10) {
      if (state.soundEnabled) playSound('error');
      alert(`Warning: Hiring ${candidate.name} requires at least $${(candidate.salary * 10).toLocaleString()} cash runway!`);
    }

    if (state.soundEnabled) playSound('hire');
    onHireCandidate({
      name: candidate.name,
      avatar: candidate.avatar,
      avatarColor: candidate.avatarColor,
      role: candidate.role,
      roleTitle: candidate.roleTitle,
      departmentId: candidate.departmentId,
      skillLevel: candidate.skillLevel,
      speed: candidate.speed,
      reliability: candidate.reliability,
      salary: candidate.salary,
      stress: 0,
      morale: candidate.morale,
      energy: 100,
      traits: candidate.traits
    });
    setHiredIds((prev) => [...prev, candidate.candidateId]);
    setComparedCandidates((prev) => prev.filter((c) => c.candidateId !== candidate.candidateId));
  };

  const toggleCompare = (candidate: any) => {
    if (comparedCandidates.find((c) => c.candidateId === candidate.candidateId)) {
      setComparedCandidates((prev) => prev.filter((c) => c.candidateId !== candidate.candidateId));
    } else {
      if (comparedCandidates.length >= 3) {
        alert('You can compare up to 3 candidates simultaneously.');
        return;
      }
      setComparedCandidates((prev) => [...prev, candidate]);
    }
  };

  return (
    <div id="hiring_view_container" className="p-6 max-w-7xl mx-auto space-y-6 select-none">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#7D9178] via-[#8FA28A] to-[#7D9178] p-6 rounded-2xl text-white shadow-md border border-[#7D9178]">
        <div>
          <div className="flex items-center gap-2 font-bold text-[#F7F4ED]/90 text-xs uppercase tracking-wider">
            <UserPlus className="w-4 h-4 text-[#C8A96B]" />
            <span>Talent Acquisition Hub</span>
          </div>
          <h2 className="text-2xl font-extrabold mt-1 text-white">Recruitment Market</h2>
          <p className="text-[#F7F4ED]/90 text-xs mt-1 max-w-xl">
            Hire skilled specialists tailored to your business needs. Check their skill rating, turnaround speed, and personality traits before extending offers.
          </p>
        </div>

        {/* Quick Budget Pill */}
        <div className="flex items-center gap-3 bg-[#243324]/25 backdrop-blur-md p-3.5 rounded-xl border border-[#C7D3C0]/40">
          <div>
            <div className="text-[11px] text-[#F7F4ED]/80 font-semibold">Available Capital</div>
            <div className="text-xl font-bold text-white">${state.cash.toLocaleString()}</div>
          </div>
          <div className="h-8 w-px bg-[#C7D3C0]/30" />
          <div>
            <div className="text-[11px] text-[#F7F4ED]/80 font-semibold">Current Team</div>
            <div className="text-xl font-bold text-white">{state.employees.length} Staff</div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-[#C7D3C0]">
        <button
          onClick={() => setSelectedRoleFilter('all')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
            selectedRoleFilter === 'all'
              ? 'bg-[#8FA28A] text-white border-[#8FA28A] shadow-xs'
              : 'bg-[#F7F4ED] text-[#243324] border-[#C7D3C0] hover:bg-[#eae5d8]'
          }`}
        >
          All Applicants ({candidates.length})
        </button>
        {Object.entries(ROLE_INFO).map(([roleKey, info]) => (
          <button
            key={roleKey}
            onClick={() => setSelectedRoleFilter(roleKey)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
              selectedRoleFilter === roleKey
                ? 'bg-[#8FA28A] text-white border-[#8FA28A] shadow-xs'
                : 'bg-[#F7F4ED] text-[#243324] border-[#C7D3C0] hover:bg-[#eae5d8]'
            }`}
          >
            <span>{info.icon}</span>
            <span>{info.title}</span>
          </button>
        ))}
      </div>

      {/* Candidate Comparison Drawer (Screen 5 Requirement) */}
      {comparedCandidates.length > 0 && (
        <div className="p-4 bg-[#243324] text-[#F7F4ED] rounded-2xl shadow-xl border border-[#8FA28A] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#C8A96B]" />
              <h3 className="font-bold text-sm text-white">Side-by-Side Candidate Comparison</h3>
            </div>
            <button
              onClick={() => setComparedCandidates([])}
              className="text-xs text-[#C7D3C0] hover:text-white"
            >
              Clear Comparison
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {comparedCandidates.map((cand) => (
              <div key={cand.candidateId} className="bg-[#2D3E2D] p-3.5 rounded-xl border border-[#8FA28A]/40 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-white">{cand.name}</h4>
                    <p className="text-xs text-[#C7D3C0]">{cand.roleTitle}</p>
                  </div>
                  <span className="font-bold text-[#C8A96B] text-sm">${cand.salary}/day</span>
                </div>

                <div className="grid grid-cols-3 gap-1.5 text-center text-xs py-1 bg-[#243324]/80 rounded-lg">
                  <div>
                    <div className="text-[10px] text-[#C7D3C0]">Skill</div>
                    <div className="font-bold text-white">{cand.skillLevel}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#C7D3C0]">Speed</div>
                    <div className="font-bold text-[#C8A96B]">{cand.speed}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#C7D3C0]">Reliability</div>
                    <div className="font-bold text-[#8FA28A]">{cand.reliability}%</div>
                  </div>
                </div>

                <button
                  onClick={() => handleHire(cand)}
                  disabled={hiredIds.includes(cand.candidateId)}
                  className="w-full py-1.5 rounded-lg bg-[#8FA28A] hover:bg-[#7d9178] text-white font-bold text-xs shadow-xs"
                >
                  {hiredIds.includes(cand.candidateId) ? 'Hired ✓' : 'Hire This Candidate'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Candidate Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredCandidates.map((cand) => {
          const isHired = hiredIds.includes(cand.candidateId);
          const isCompared = !!comparedCandidates.find((c) => c.candidateId === cand.candidateId);

          return (
            <div
              key={cand.candidateId}
              id={`candidate_card_${cand.candidateId}`}
              className={`p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                isHired
                  ? 'bg-[#F7F4ED]/50 border-[#C7D3C0] opacity-60'
                  : 'bg-white border-[#C7D3C0] hover:border-[#8FA28A] shadow-sm hover:shadow-md'
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black text-white shadow-xs"
                      style={{ backgroundColor: cand.avatarColor || '#8FA28A' }}
                    >
                      {ROLE_INFO[cand.role as EmployeeRole]?.icon || '👤'}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-[#243324] leading-tight">
                        {cand.name}
                      </h3>
                      <p className="text-xs text-[#8FA28A] font-semibold mt-0.5">
                        {cand.roleTitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Radar Scores */}
                <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                  <div className="p-2 rounded-xl bg-[#F7F4ED] border border-[#C7D3C0]">
                    <div className="text-[10px] text-[#5A6B56] font-bold uppercase">Skill</div>
                    <div className="text-sm font-extrabold text-[#8FA28A]">{cand.skillLevel}</div>
                  </div>
                  <div className="p-2 rounded-xl bg-[#F7F4ED] border border-[#C7D3C0]">
                    <div className="text-[10px] text-[#5A6B56] font-bold uppercase">Speed</div>
                    <div className="text-sm font-extrabold text-[#C8A96B]">{cand.speed}</div>
                  </div>
                  <div className="p-2 rounded-xl bg-[#F7F4ED] border border-[#C7D3C0]">
                    <div className="text-[10px] text-[#5A6B56] font-bold uppercase">Reliability</div>
                    <div className="text-sm font-extrabold text-[#5A6B56]">{cand.reliability}%</div>
                  </div>
                </div>

                {/* Traits */}
                <div className="mt-3.5 space-y-1.5">
                  {cand.traits.map((trait: EmployeeTrait) => (
                    <div
                      key={trait.id}
                      className="p-2 rounded-xl bg-[#F7F4ED] border border-[#C7D3C0] text-xs"
                    >
                      <div className="flex items-center justify-between font-bold text-[#243324]">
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

              {/* Bottom Actions */}
              <div className="mt-5 pt-3.5 border-t border-[#C7D3C0] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#5A6B56]">Daily Salary:</span>
                  <span className="text-base font-extrabold text-[#243324]">
                    ${cand.salary}<span className="text-xs font-normal text-[#5A6B56]">/day</span>
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => toggleCompare(cand)}
                    className={`p-2 rounded-xl border text-xs font-semibold transition-colors ${
                      isCompared
                        ? 'bg-[#243324] text-white border-[#243324]'
                        : 'border-[#C7D3C0] text-[#243324] hover:bg-[#F7F4ED]'
                    }`}
                    title="Compare side by side"
                  >
                    <Scale className="w-4 h-4" />
                  </button>

                  <button
                    id={`btn_hire_${cand.candidateId}`}
                    onClick={() => handleHire(cand)}
                    disabled={isHired}
                    className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs ${
                      isHired
                        ? 'bg-[#C7D3C0]/50 text-[#243324] cursor-default border border-[#C7D3C0]'
                        : 'bg-[#8FA28A] hover:bg-[#7d9178] text-white shadow-sm'
                    }`}
                  >
                    {isHired ? (
                      <>
                        <CheckCircle className="w-3.5 h-3.5 text-[#8FA28A]" />
                        <span>Hired & Working</span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-3.5 h-3.5" />
                        <span>Extend Offer</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
