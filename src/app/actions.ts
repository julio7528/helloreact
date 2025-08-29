"use server";

import {
  suggestAlternativeGreeting,
  type SuggestAlternativeGreetingOutput,
} from "@/ai/flows/suggest-alternative-greeting";

export async function getAISuggestion(
  currentGreeting: string
): Promise<SuggestAlternativeGreetingOutput> {
  const result = await suggestAlternativeGreeting({ currentGreeting });
  return result;
}
