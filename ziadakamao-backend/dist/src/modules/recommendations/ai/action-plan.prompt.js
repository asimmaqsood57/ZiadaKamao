"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildActionPlanPrompt = void 0;
const buildActionPlanPrompt = (profile, incomeStream) => `
You are ZiadaKamao's AI coach creating a 30-day action plan.

USER: ${profile.jobTitle}, ${profile.freeHoursPerWeek} free hours/week, target PKR ${profile.monthlyIncomeTargetPkr.toLocaleString()}/mo
INCOME STREAM: ${incomeStream.name}
DESCRIPTION: ${incomeStream.description}
PLATFORMS: ${(incomeStream.platforms || []).join(', ')}

Create 4 weeks of daily tasks. Each week has exactly 3 tasks total (not per day — 3 tasks for the entire week, shown on specific days).
Tasks must be SPECIFIC, ACTIONABLE, completable in 15–30 minutes.
Write task titles in Roman Urdu/English mix.
Points: easy task=50, medium=75, hard=100.

Week themes:
- Week 1: Setup & Foundation
- Week 2: First Client/Customer Outreach
- Week 3: Delivery & First Earning
- Week 4: Scale & Optimize

RESPOND IN VALID JSON ONLY — no markdown, no explanation:
{
  "weeks": [
    {
      "weekNumber": 1,
      "theme": "string",
      "goal": "string",
      "tasks": [
        {
          "day": 1,
          "title": "string",
          "description": "string",
          "points": 50,
          "estimatedMinutes": 20
        }
      ]
    }
  ]
}
`.trim();
exports.buildActionPlanPrompt = buildActionPlanPrompt;
//# sourceMappingURL=action-plan.prompt.js.map