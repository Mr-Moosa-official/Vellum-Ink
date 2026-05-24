'use server';
/**
 * @fileOverview A Genkit flow that rephrases an email based on a specified tone.
 *
 * - toneRephrasing - A function that rephrases an email according to a given tone.
 * - ToneRephrasingInput - The input type for the toneRephrasing function.
 * - ToneRephrasingOutput - The return type for the toneRephrasing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ToneRephrasingInputSchema = z.object({
  emailBody: z.string().describe('The original body of the email to be rephrased.'),
  tone: z
    .enum(['empathetic', 'technical', 'executive'])
    .describe('The desired tone for the rephrased email (empathetic, technical, or executive).'),
});
export type ToneRephrasingInput = z.infer<typeof ToneRephrasingInputSchema>;

const ToneRephrasingOutputSchema = z.object({
  rephrasedEmail: z.string().describe('The email body rephrased according to the specified tone.'),
});
export type ToneRephrasingOutput = z.infer<typeof ToneRephrasingOutputSchema>;

export async function toneRephrasing(
  input: ToneRephrasingInput
): Promise<ToneRephrasingOutput> {
  return toneRephrasingFlow(input);
}

const rephraseEmailPrompt = ai.definePrompt({
  name: 'rephraseEmailPrompt',
  input: {schema: ToneRephrasingInputSchema},
  output: {schema: ToneRephrasingOutputSchema},
  prompt: `You are an expert copywriter. Rephrase the following email body to adopt a {{tone}} tone.

Original Email Body:
\`\`\`
{{{emailBody}}}
\`\`\`

Rephrased Email Body:`,
});

const toneRephrasingFlow = ai.defineFlow(
  {
    name: 'toneRephrasingFlow',
    inputSchema: ToneRephrasingInputSchema,
    outputSchema: ToneRephrasingOutputSchema,
  },
  async input => {
    const {output} = await rephraseEmailPrompt(input);
    return output!;
  }
);
