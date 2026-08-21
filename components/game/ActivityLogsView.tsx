'use client';

import React from 'react';
import { CompanyState } from '@/types/game';
import { History, DollarSign, UserCheck, CheckCircle2, AlertTriangle, Sparkles, Building } from 'lucide-react';

interface ActivityLogsViewProps {
  state: any;
}

export const ActivityLogsView: React.FC<ActivityLogsViewProps> = ({ state }) => {
  const getLogIcon = (type: string) => {
    switch (type) {
      case 'revenue':
      case 'success':
        return <DollarSign className="w-4 h-4 text-[#8FA28A]" />;
      case 'hire':
        return <UserCheck className="w-4 h-4 text-[#8FA28A]" />;
      case 'task':
      case 'info':
        return <CheckCircle2 className="w-4 h-4 text-[#8FA28A]" />;
      case 'scenario':
        return <Sparkles className="w-4 h-4 text-[#C8A96B]" />;
      case 'upgrade':
        return <Building className="w-4 h-4 text-[#8FA28A]" />;
      case 'warning':
      case 'danger':
        return <AlertTriangle className="w-4 h-4 text-rose-500" />;
      default:
        return <History className="w-4 h-4 text-[#5A6B56]" />;
    }
  };

  return (
    <div id="activity_logs_container" className="p-6 max-w-5xl mx-auto space-y-6 select-none">
      <div>
        <div className="flex items-center gap-2 font-bold text-[#8FA28A] text-xs uppercase tracking-wider">
          <History className="w-4 h-4 text-[#C8A96B]" />
          <span>Audit Trail</span>
        </div>
        <h2 className="text-2xl font-extrabold text-[#243324] mt-1">
          Company Activity Timeline
        </h2>
        <p className="text-[#5A6B56] text-xs mt-0.5">
          Comprehensive log of all financial transactions, staffing actions, and milestone unlocks.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-[#C7D3C0] p-5 shadow-sm">
        <div className="space-y-3">
          {state.logs && state.logs.length > 0 ? (
            state.logs.map((log: any) => (
              <div
                key={log.id}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0] text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center border border-[#C7D3C0] shrink-0 shadow-2xs">
                    {getLogIcon(log.type)}
                  </div>
                  <div>
                    <p className="font-semibold text-[#243324]">
                      {log.message || log.text}
                    </p>
                    <span className="text-[10px] text-[#5A6B56]">
                      Day {log.day} · {log.timestamp || log.time}
                    </span>
                  </div>
                </div>

                {log.amount !== undefined && (
                  <span
                    className={`font-extrabold text-xs ${
                      log.amount >= 0 ? 'text-[#8FA28A]' : 'text-rose-600'
                    }`}
                  >
                    {log.amount >= 0 ? `+$${log.amount.toLocaleString()}` : `-$${Math.abs(log.amount).toLocaleString()}`}
                  </span>
                )}
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-[#5A6B56] text-xs italic">
              No activity logs recorded yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
