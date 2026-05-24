'use server';
/**
 * @fileOverview A Genkit flow for extracting personalized context from URLs.
 *
 * - personalizedContextExtraction - A function that analyzes recipient LinkedIn profiles or company URLs
 *   to identify meaningful milestones for a personalized reach-out.
 * - PersonalizedContextExtractionInput - The input type for the personalizedContextExtraction function.
 * - PersonalizedContextExtractionOutput - The return type for the personalizedContextExtraction function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

/**
 * Tool to fetch the text content of a given URL.
 * It makes a network request using global fetch and returns the cleaned plain text.
 */
const fetchWebPageContent = ai.defineTool(
  {
    name: 'fetchWebPageContent',
    description: 'Fetches the text content of a given URL, strips HTML tags, and returns the plain text. Limits content to 5000 characters.',
    inputSchema: z.object({
      url: z.string().url().describe('The URL of the web page to fetch.'),
    }),
    outputSchema: z.string().describe('The plain text content of the web page.'),
  },
  async (input) => {
    try {
      const response = await fetch(input.url);
      if (!response.ok) {
        return `Failed to fetch URL ${input.url}: ${response.statusText}`;
      }
      const text = await response.text();
      const cleanedText = text.replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim();
      return cleanedText.substring(0, 5000);
    } catch (error: any) {
      return `Error fetching URL ${input.url}: ${error.message}`;
    }
  }
);

const PersonalizedContextExtractionInputSchema = z
  .object({
    linkedinProfileUrl: z
      .string()
      .url()
      .optional()
      .describe('Optional: The LinkedIn profile URL of the recipient.'),
    companyUrl: z
      .string()
      .url()
      .optional()
      .describe('Optional: The company website URL.'),
  })
  .refine(
    (data) => data.linkedinProfileUrl || data.companyUrl,
    'Either linkedinProfileUrl or companyUrl must be provided.'
  );
export type PersonalizedContextExtractionInput = z.infer<
  typeof PersonalizedContextExtractionInputSchema
>;

const PersonalizedContextExtractionOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of key insights for personalized outreach.'),
  milestones: z
    .array(z.string())
    .describe(
      'A list of significant achievements, career changes, or company events relevant for an icebreaker.'
    ),
});
export type PersonalizedContextExtractionOutput = z.infer<
  typeof PersonalizedContextExtractionOutputSchema
>;

const personalizedContextPrompt = ai.definePrompt({
  name: 'personalizedContextExtractionPrompt',
  input: { schema: PersonalizedContextExtractionInputSchema },
  output: { schema: PersonalizedContextExtractionOutputSchema },
  tools: [fetchWebPageContent],
  system: `You are an AI assistant specialized in extracting relevant information from web pages to help craft personalized cold emails. Your goal is to identify key milestones, achievements, recent news, or any data points that can be used to create a highly personalized and impactful icebreaker.

  When you are given URLs, you MUST use the 'fetchWebPageContent' tool to retrieve their content. After fetching, analyze the content thoroughly. Do NOT make up information.`, 
  prompt: `Analyze the following context to extract meaningful information for a personalized cold email.

{{#if linkedinProfileUrl}}
LinkedIn Profile URL: {{linkedinProfileUrl}}
{{/if}}

{{#if companyUrl}}
Company Website URL: {{companyUrl}}
{{/if}}

Please provide a concise summary of your findings and a list of significant milestones from the provided web pages.`,
});

const personalizedContextExtractionFlow = ai.defineFlow(
  {
    name: 'personalizedContextExtractionFlow',
    inputSchema: PersonalizedContextExtractionInputSchema,
    outputSchema: PersonalizedContextExtractionOutputSchema,
  },
  async (input) => {
    const { output } = await personalizedContextPrompt(input);
    return output!;
  }
);

export async function personalizedContextExtraction(
  input: PersonalizedContextExtractionInput
): Promise<PersonalizedContextExtractionOutput> {
  return personalizedContextExtractionFlow(input);
}
