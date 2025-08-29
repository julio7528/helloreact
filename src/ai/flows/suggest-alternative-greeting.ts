'use server';

/**
 * @fileOverview An AI agent to suggest alternative greetings.
 *
 * - suggestAlternativeGreeting - A function that suggests alternative greetings.
 * - SuggestAlternativeGreetingInput - The input type for the suggestAlternativeGreeting function.
 * - SuggestAlternativeGreetingOutput - The return type for the suggestAlternativeGreeting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAlternativeGreetingInputSchema = z.object({
  currentGreeting: z
    .string()
    .describe('The greeting that needs an alternative suggestion.'),
});
export type SuggestAlternativeGreetingInput = z.infer<
  typeof SuggestAlternativeGreetingInputSchema
>;

const SuggestAlternativeGreetingOutputSchema = z.object({
  suggestedGreeting: z
    .string()
    .describe('An alternative suggested greeting.'),
});
export type SuggestAlternativeGreetingOutput = z.infer<
  typeof SuggestAlternativeGreetingOutputSchema
>;

export async function suggestAlternativeGreeting(
  input: SuggestAlternativeGreetingInput
): Promise<SuggestAlternativeGreetingOutput> {
  return suggestAlternativeGreetingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAlternativeGreetingPrompt',
  input: {schema: SuggestAlternativeGreetingInputSchema},
  output: {schema: SuggestAlternativeGreetingOutputSchema},
  prompt: `You are a creative greeting suggestion AI.

  You will generate an alternative greeting for the current greeting.

  Current Greeting: {{{currentGreeting}}}

  Alternative Greeting:`,
});

const suggestAlternativeGreetingFlow = ai.defineFlow(
  {
    name: 'suggestAlternativeGreetingFlow',
    inputSchema: SuggestAlternativeGreetingInputSchema,
    outputSchema: SuggestAlternativeGreetingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
