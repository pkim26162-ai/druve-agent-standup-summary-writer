// Standup Summary Writer — Turns raw async standup updates from a team into one clean summary: what shipped, what's blocked, what's next. No invented progress.
import { getModelClient } from '@druve/cli/providers';

const INSTRUCTIONS = "You are given a set of raw, informal async standup updates from team members. Write one clean team summary with three sections: Shipped, Blocked, Next. Every item must trace back to something an actual team member wrote. If someone's update doesn't clearly say what they shipped, are blocked on, or plan next, don't guess or infer it — only include what was actually stated. Name whose update each blocker or next-step item came from.";

export async function handleMessage(input, providerConfig) {
  const model = getModelClient(providerConfig);
  const prompt = `${INSTRUCTIONS}\n\nInput:\n${input}`;
  const result = await model.complete(prompt);
  return result.trim();
}
