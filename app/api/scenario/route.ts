import { NextResponse } from 'next/server';
import { getGeminiClient, RECOMMENDED_TEXT_MODELS, waitDelay } from '@/lib/gemini';
import { BUILTIN_SCENARIOS } from '@/lib/constants';
import { Type, ThinkingLevel } from '@google/genai';

function getPersonalizedBuiltinScenario(companyName: string, category: string, cash: number, day: number) {
  const template = BUILTIN_SCENARIOS[Math.floor(Math.random() * BUILTIN_SCENARIOS.length)];
  const name = companyName || 'your company';
  const customSummary = template.summary.replace(/your company/gi, name);
  return {
    ...template,
    id: `sc_dyn_${Date.now()}`,
    title: template.title,
    summary: customSummary,
    aiGenerated: false
  };
}

export async function POST(req: Request) {
  let companyName = 'Apex Corp';
  let category = 'software_startup';
  let cash = 20000;
  let employeesCount = 2;
  let day = 1;
  let avgMorale = 80;
  let avgStress = 20;
  let tasksCompleted = 3;

  try {
    const body = await req.json();
    const state = body.companyState || body;
    companyName = state.name || state.companyName || companyName;
    category = state.category || category;
    cash = typeof state.cash === 'number' ? state.cash : cash;
    employeesCount = Array.isArray(state.employees) ? state.employees.length : (state.employeesCount || employeesCount);
    day = typeof state.day === 'number' ? state.day : day;
    avgMorale = typeof state.avgMorale === 'number' ? state.avgMorale : avgMorale;
    avgStress = typeof state.avgStress === 'number' ? state.avgStress : avgStress;
    tasksCompleted = typeof state.tasksCompleted === 'number' ? state.tasksCompleted : tasksCompleted;
  } catch {
    // proceed with defaults
  }

  const ai = getGeminiClient();
  if (!ai) {
    return NextResponse.json({
      scenario: getPersonalizedBuiltinScenario(companyName, category, cash, day)
    });
  }

  const prompt = `You are a business simulation game master for CompanyCraft.
Generate an engaging, realistic business decision scenario for a company with the following current state:
- Company Name: ${companyName}
- Business Type: ${category}
- Current Day: ${day}
- Cash Balance: $${cash}
- Team Size: ${employeesCount} employees
- Average Morale: ${avgMorale}/100
- Average Stress: ${avgStress}/100
- Tasks Completed: ${tasksCompleted}

Create a dilemma that presents real business trade-offs (e.g., short-term profit vs long-term quality, employee well-being vs client crunch, risky expansion vs safe consolidation, automating vs hiring).
Provide 2 to 3 distinct actionable choices. Each choice must have balanced consequence numerical predictions and an outcome story.`;

  // Attempt models in sequence with retry to withstand transient 503 high-demand or rate limits
  for (const model of RECOMMENDED_TEXT_MODELS) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            systemInstruction: 'You are an expert MBA business professor and game designer creating fun, educational company scenarios with clear tradeoffs.',
            thinkingConfig: {
              thinkingLevel: model === 'gemini-3.1-flash-lite' ? ThinkingLevel.MINIMAL : ThinkingLevel.LOW
            },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: 'Scenario title with emoji' },
                category: { type: Type.STRING, description: 'one of: client, team, market, finance, technology, growth' },
                urgency: { type: Type.STRING, description: 'one of: normal, high, critical' },
                summary: { type: Type.STRING, description: '2 sentence summary of situation' },
                contextWhy: { type: Type.STRING, description: 'Why this dilemma matters in real business' },
                riskAssessment: { type: Type.STRING, description: 'What could go wrong if mismanaged' },
                icon: { type: Type.STRING, description: 'Single emoji representation' },
                options: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      label: { type: Type.STRING, description: 'Concise action title' },
                      description: { type: Type.STRING, description: 'Description of what this action does' },
                      previewEffects: {
                        type: Type.OBJECT,
                        properties: {
                          cash: { type: Type.NUMBER, description: 'Change in cash (e.g. +2000 or -1500)' },
                          morale: { type: Type.NUMBER, description: 'Change in team morale (-20 to +20)' },
                          stress: { type: Type.NUMBER, description: 'Change in team stress (-25 to +25)' },
                          reputation: { type: Type.NUMBER, description: 'Change in reputation (-10 to +15)' },
                          productivity: { type: Type.NUMBER, description: 'Change in productivity % (-10 to +20)' }
                        }
                      },
                      outcomeStory: { type: Type.STRING, description: 'Educational outcome narrative shown after choosing' }
                    },
                    required: ['id', 'label', 'description', 'previewEffects', 'outcomeStory']
                  }
                }
              },
              required: ['title', 'category', 'urgency', 'summary', 'contextWhy', 'riskAssessment', 'options', 'icon']
            }
          }
        });

        if (response.text) {
          const parsed = JSON.parse(response.text);
          return NextResponse.json({
            scenario: {
              ...parsed,
              id: `sc_ai_${Date.now()}`,
              aiGenerated: true
            }
          });
        }
      } catch {
        if (attempt === 0) {
          await waitDelay(300);
        }
      }
    }
  }

  // Graceful fallback if all models in the tier encounter temporary high demand
  return NextResponse.json({
    scenario: getPersonalizedBuiltinScenario(companyName, category, cash, day)
  });
}

