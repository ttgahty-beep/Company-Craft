'use client';

import React, { useState, useRef, useEffect } from 'react';
import { CompanyState, AdvisorChatMessage } from '@/types/game';
import {
  Bot,
  Send,
  Sparkles,
  Zap,
  TrendingUp,
  AlertCircle,
  HelpCircle,
  Clock,
  History,
  CheckCircle
} from 'lucide-react';
import { playSound } from '@/lib/sound';

interface AIAdvisorViewProps {
  state: CompanyState;
  onTriggerScenario: () => void;
}

let msgCounter = 0;

export const AIAdvisorView: React.FC<AIAdvisorViewProps> = ({
  state,
  onTriggerScenario,
}) => {
  const [messages, setMessages] = useState<AdvisorChatMessage[]>([
    {
      id: 'msg_welcome',
      sender: 'advisor',
      text: `Hello ${state.founderName || 'Founder'}! I'm CraftAI, your executive advisor. I analyze your team productivity, financial burn, and market opportunities in real-time. How can I help steer ${state.name || 'your company'} today?`,
      timestamp: 'Just now',
      actionSuggestions: [
        'Run full company diagnostic',
        'How can I boost my revenue?',
        'How to prevent employee burnout?',
        'Trigger new business scenario'
      ]
    }
  ]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (customText?: string) => {
    const text = customText || inputPrompt;
    if (!text.trim() || isLoading) return;

    msgCounter++;
    const playerMsg: AdvisorChatMessage = {
      id: `msg_p_${msgCounter}`,
      sender: 'player',
      text,
      timestamp: 'Just now'
    };

    setMessages((prev) => [...prev, playerMsg]);
    setInputPrompt('');
    setIsLoading(true);

    if (state.soundEnabled) playSound('click');

    // If asking to trigger scenario
    if (text.toLowerCase().includes('scenario') || text.toLowerCase().includes('dilemma')) {
      onTriggerScenario();
    }

    try {
      const res = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage: text,
          companyState: {
            name: state.name,
            founderName: state.founderName,
            category: state.category,
            day: state.day,
            cash: state.cash,
            reputation: state.reputation,
            employees: state.employees.map((e) => ({
              name: e.name,
              role: e.role,
              morale: e.morale,
              stress: e.stress,
              salary: e.salary,
              status: e.status
            })),
            tasks: state.tasks.map((t) => ({
              title: t.title,
              status: t.status,
              priority: t.priority
            }))
          }
        })
      });

      const data = await res.json();
      msgCounter++;
      const aiReply: AdvisorChatMessage = {
        id: `msg_a_${msgCounter}`,
        sender: 'advisor',
        text: data.reply || 'Ensure task priorities match employee skills, and always monitor your cash burn rate.',
        timestamp: 'Just now',
        actionSuggestions: data.actionSuggestions || ['Check Task Board', 'Review Department Upgrades']
      };

      setMessages((prev) => [...prev, aiReply]);
      if (state.soundEnabled) playSound('task_complete');
    } catch (e) {
      console.error('Advisor error:', e);
      msgCounter++;
      const fallbackReply: AdvisorChatMessage = {
        id: `msg_fallback_${msgCounter}`,
        sender: 'advisor',
        text: "Keep employees resting when stress exceeds 60% and ensure at least 2 weeks of runway in cash reserves.",
        timestamp: 'Just now',
        actionSuggestions: ['Run full company diagnostic', 'How to prevent employee burnout?']
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="ai_advisor_container" className="p-6 max-w-6xl mx-auto space-y-6 select-none">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#7D9178] via-[#8FA28A] to-[#7D9178] p-6 rounded-3xl text-white shadow-md border border-[#7D9178]">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#243324]/20 backdrop-blur-md flex items-center justify-center text-3xl border border-white/20">
            🤖
          </div>
          <div>
            <div className="flex items-center gap-2 text-[#F7F4ED]/90 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#C8A96B]" />
              <span>AI Executive Consultant</span>
            </div>
            <h2 className="text-2xl font-extrabold mt-0.5 text-white">CraftAI Advisor</h2>
            <p className="text-[#F7F4ED]/90 text-xs mt-0.5">
              Live intelligence engine powered by Gemini to coach you on business decisions and trade-offs.
            </p>
          </div>
        </div>

        <button
          id="btn_trigger_ai_scenario_hub"
          onClick={onTriggerScenario}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#F7F4ED] text-[#243324] font-extrabold text-xs shadow-md hover:bg-white transition-all shrink-0 border border-[#C7D3C0]"
        >
          <Sparkles className="w-4 h-4 text-[#8FA28A]" />
          <span>Generate New Dilemma</span>
        </button>
      </div>

      {/* Main Chat and Scenario History Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Chat Window */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-[#C7D3C0] shadow-sm flex flex-col h-[560px] overflow-hidden">
          {/* Chat Messages */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'player' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'advisor' && (
                  <div className="w-8 h-8 rounded-xl bg-[#8FA28A] text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-xs">
                    AI
                  </div>
                )}

                <div
                  className={`max-w-[85%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'player'
                      ? 'bg-[#8FA28A] text-white rounded-tr-xs shadow-xs'
                      : 'bg-[#F7F4ED] text-[#243324] rounded-tl-xs border border-[#C7D3C0]'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {/* Action Suggestion Chips */}
                  {msg.actionSuggestions && msg.actionSuggestions.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-[#C7D3C0]/60 flex flex-wrap gap-1.5">
                      {msg.actionSuggestions.map((suggestion, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSendMessage(suggestion)}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white text-[#243324] border border-[#C7D3C0] hover:bg-[#F7F4ED] transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {msg.sender === 'player' && (
                  <div className="w-8 h-8 rounded-xl bg-[#243324] text-[#F7F4ED] flex items-center justify-center text-xs font-bold shrink-0 shadow-xs">
                    CEO
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 justify-start items-center text-xs text-[#5A6B56]">
                <div className="w-8 h-8 rounded-xl bg-[#8FA28A] text-white flex items-center justify-center text-xs font-bold animate-pulse">
                  AI
                </div>
                <span>CraftAI is analyzing company data...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <div className="p-3.5 border-t border-[#C7D3C0] bg-[#F7F4ED]/50">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask CraftAI about cashflow, hiring strategy, or productivity..."
                value={inputPrompt}
                onChange={(e) => setInputPrompt(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-2xl text-xs sm:text-sm bg-white border border-[#C7D3C0] text-[#243324] focus:outline-none focus:border-[#8FA28A] shadow-2xs"
              />
              <button
                type="submit"
                disabled={!inputPrompt.trim() || isLoading}
                className="p-2.5 rounded-2xl bg-[#8FA28A] hover:bg-[#7d9178] disabled:opacity-50 text-white shadow-md transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Right Col: Scenario Decision Log */}
        <div className="bg-white p-5 rounded-3xl border border-[#C7D3C0] shadow-sm flex flex-col justify-between h-[560px]">
          <div>
            <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-[#5A6B56] mb-3">
              <History className="w-4 h-4 text-[#8FA28A]" />
              <span>Executive Decision Log</span>
            </div>

            <div className="space-y-2.5 overflow-y-auto max-h-[460px] pr-1">
              {state.scenarioHistory.length > 0 ? (
                state.scenarioHistory.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0] text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#243324] truncate">
                        {item.scenario.title}
                      </span>
                      <span className="text-[10px] font-semibold text-[#5A6B56]">
                        Day {item.day}
                      </span>
                    </div>
                    <div className="text-[11px] font-semibold text-[#8FA28A]">
                      Choice: {item.chosenOption.label}
                    </div>
                    <p className="text-[10px] text-[#5A6B56] line-clamp-2">
                      {item.chosenOption.outcomeStory}
                    </p>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-[#5A6B56] text-xs italic">
                  No scenarios resolved yet. Scenarios will automatically trigger during daily simulation, or click &ldquo;Generate New Dilemma&rdquo;.
                </div>
              )}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0] text-xs text-[#243324]">
            <strong>Pro Tip:</strong> Business dilemmas test your long-term vision. Sometimes sacrificing short-term profit for higher reputation or lower employee stress pays 10x in retention.
          </div>
        </div>
      </div>
    </div>
  );
};
