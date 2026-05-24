'use server';
/**
 * @fileOverview A Genkit flow for generating three unique and context-aware introductory icebreakers for cold emails.
 *
 * - generateIcebreakers - A function that generates icebreakers based on prospect context.
 * - IcebreakerGenerationInput - The input type for the generateIcebreakers function.
 * - IcebreakerGenerationOutput - The return type for the generateIcebreakers function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const IcebreakerGenerationInputSchema = z.object({
  prospectContext: z
    .string()
    .describe(
      "A summary of the prospect's recent achievements, company milestones, or relevant contextual information extracted from their profile or company data."
    ),
});
export type IcebreakerGenerationInput = z.infer<
  typeof IcebreakerGenerationInputSchema
>;

const IcebreakerGenerationOutputSchema = z.object({
  icebreakers: z
    .array(z.string())
    .min(3)
    .max(3)
    .describe(
      'An array of exactly three unique and context-aware introductory icebreakers.'
    ),
});
export type IcebreakerGenerationOutput = z.infer<
  typeof IcebreakerGenerationOutputSchema
>;

export async function generateIcebreakers(
  input: IcebreakerGenerationInput
): Promise<IcebreakerGenerationOutput> {
  return icebreakerGenerationFlow(input);
}

const icebreakerGenerationPrompt = ai.definePrompt({
  name: 'icebreakerGenerationPrompt',
  input: { schema: IcebreakerGenerationInputSchema },
  output: { schema: IcebreakerGenerationOutputSchema },
  prompt: `You are an expert cold email writer. Your task is to generate exactly three unique and compelling introductory icebreakers for a cold email.
These icebreakers should be highly personalized and context-aware, drawing specifically from the provided prospect data. Aim for engagement, relevance, and a professional yet approachable tone.

Prospect Data: {{prospectContext}}

Generate exactly three distinct icebreakers.`,
});

const icebreakerGenerationFlow = ai.defineFlow(
  {
    name: 'icebreakerGenerationFlow',
    inputSchema: IcebreakerGenerationInputSchema,
    outputSchema: IcebreakerGenerationOutputSchema,
  },
  async (input) => {
    const { output } = await icebreakerGenerationPrompt(input);
    return output!;
  }
);
