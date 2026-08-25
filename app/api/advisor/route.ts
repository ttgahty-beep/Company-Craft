import { NextResponse } from 'next/server';
import { getGeminiClient, RECOMMENDED_TEXT_MODELS, waitDelay } from '@/lib/gemini';
import { Type, ThinkingLevel } from '@google/genai';

interface CompanyStateSummary {
  name?: string;
  category?: string;
  day?: number;
  cash?: number;
  reputation?: number;
  employees?: Array<{ name: string; role: string; stress: number; morale: number; salary: number; status?: string }>;
  tasks?: Array<{ title: string; status: string; priority: string }>;
}

function getSmartHeuristicAdvice(companyState: CompanyStateSummary) {
  const cash = companyState?.cash ?? 20000;
  const employees = companyState?.employees || [];
  const highStressEmps = employees.filter((e) => (e.stress || 0) > 60);
  const unassignedTasks = companyState?.tasks?.filter((t) => t.status === 'backlog' || t.status === 'ready') || [];

  if (cash < 5000) {
    return {
      reply: `⚠️ Urgent Cash Runway Alert: You have $${cash.toLocaleString()} in liquid reserves. Prioritize completing high-value tasks immediately and avoid department upgrade expenses until cashflow stabilizes above $15,000.`,
      actionSuggestions: ['Assign High-Value Tasks', 'Pause Upgrades', 'Check Daily Burn']
    };
  }

  if (highStressEmps.length > 0) {
    return {
      reply: `⚠️ Burnout Warning: ${highStressEmps.length} team member(s) are reaching critical stress levels (>60%). Send them to the Break Room to rest or consider upgrading facilities to prevent turnover.`,
      actionSuggestions: ['Send Staff to Break Room', 'Upgrade Break Room', 'Review Workloads']
    };
  }

  if (unassignedTasks.length >= 3 && employees.some((e) => e.status === 'idle')) {
    return {
      reply: `⚡ Idle Capacity Detected: You have ${unassignedTasks.length} pending projects in your task board and idle team members. Assigning specialists to matching task roles boosts delivery speed by +25%!`,
      actionSuggestions: ['Assign Backlog Tasks', 'Check Specialist Roles', 'Review Kanban Board']
    };
  }

  return {
    reply: `📊 Operational Status: ${companyState?.name || 'Your company'} is operating with healthy margins and steady team morale. Consider investing profits into department tools to permanently accelerate output.`,
    actionSuggestions: ['Explore Department Upgrades', 'Hire Specialists', 'Trigger Business Dilemma']
  };
}

export async function POST(req: Request) {
  let userMessage = 'Give me a diagnostic overview of my company health.';
  let companyState: CompanyStateSummary = {};

  try {
    const body = await req.json();
    userMessage = body.userMessage || userMessage;
    companyState = body.companyState || {};
  } catch {
    // proceed with defaults
  }

  const ai = getGeminiClient();
  if (!ai) {
    return NextResponse.json(getSmartHeuristicAdvice(companyState));
  }

  const systemPrompt = `You are "CraftAI", the executive business advisor in CompanyCraft — a 2D company management simulation game.
You speak with professional warmth, clarity, tactical precision, and real-world business acumen.
Your advice should directly reference the player's live metrics:
- Company: ${companyState?.name || 'Your Company'} (${companyState?.category || 'Software'})
- Day: ${companyState?.day || 1}
- Cash: $${typeof companyState?.cash === 'number' ? companyState.cash.toLocaleString() : 20000}
- Team Size: ${companyState?.employees?.length || 2} employees
- Tasks In Progress: ${companyState?.tasks?.filter((t) => t.status === 'in_progress')?.length || 0}
- Reputation: ${companyState?.reputation || 50}/100

Always give direct, actionable advice with 1-2 bullet points and 2-3 quick action suggestions. Keep response concise (under 120 words).`;

  for (const model of RECOMMENDED_TEXT_MODELS) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: userMessage,
          config: {
            systemInstruction: systemPrompt,
            thinkingConfig: {
              thinkingLevel: model === 'gemini-3.1-flash-lite' ? ThinkingLevel.MINIMAL : ThinkingLevel.LOW
            },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                reply: { type: Type.STRING, description: 'Direct, insightful advice for the player' },
                actionSuggestions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '2 to 3 short follow-up action buttons or questions'
                }
              },
              required: ['reply', 'actionSuggestions']
            }
          }
        });

        if (response.text) {
          const parsed = JSON.parse(response.text);
          return NextResponse.json(parsed);
        }
      } catch {
        // If first attempt failed on transient demand spike, wait briefly before retrying or switching models
        if (attempt === 0) {
          await waitDelay(300);
        }
      }
    }
  }

  // Graceful fallback with contextual diagnostics
  return NextResponse.json(getSmartHeuristicAdvice(companyState));
}

