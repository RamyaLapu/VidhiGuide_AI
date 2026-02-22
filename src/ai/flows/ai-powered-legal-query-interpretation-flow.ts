'use server';
/**
 * @fileOverview This file implements a Genkit flow for interpreting user legal queries.
 * It extracts the core legal intent and identifies relevant constitutional articles and legal acts.
 *
 * - interpretLegalQuery: An asynchronous function to process user legal queries.
 * - AiPoweredLegalQueryInterpretationInput: The input type for the interpretLegalQuery function.
 * - AiPoweredLegalQueryInterpretationOutput: The return type for the interpretLegalQuery function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiPoweredLegalQueryInterpretationInputSchema = z.object({
  userQuery: z.string().describe('The user\'s legal problem described in natural language.'),
});

export type AiPoweredLegalQueryInterpretationInput = z.infer<typeof AiPoweredLegalQueryInterpretationInputSchema>;

const AiPoweredLegalQueryInterpretationOutputSchema = z.object({
  legalIntent: z.string().describe('A summary of the core legal intent extracted from the user\'s query.'),
  relevantConstitutionalArticleNumbers: z.array(z.string()).describe('An array of relevant Indian Constitutional Article numbers (e.g., "Article 14", "Article 21").'),
  relevantLegalActNames: z.array(z.string()).describe('An array of relevant Indian Legal Act names (e.g., "Payment of Wages Act, 1936", "Indian Penal Code (IPC)").'),
});

export type AiPoweredLegalQueryInterpretationOutput = z.infer<typeof AiPoweredLegalQueryInterpretationOutputSchema>;

/**
 * Interprets a user's legal problem in natural language, extracts legal intent,
 * and identifies relevant Indian constitutional articles and legal acts.
 * @param input The user's legal query.
 * @returns The extracted legal intent and lists of relevant articles and acts.
 */
export async function interpretLegalQuery(
  input: AiPoweredLegalQueryInterpretationInput
): Promise<AiPoweredLegalQueryInterpretationOutput> {
  return aiPoweredLegalQueryInterpretationFlow(input);
}

const aiPoweredLegalQueryInterpretationPrompt = ai.definePrompt({
  name: 'aiPoweredLegalQueryInterpretationPrompt',
  input: { schema: AiPoweredLegalQueryInterpretationInputSchema },
  output: { schema: AiPoweredLegalQueryInterpretationOutputSchema },
  prompt: `You are an AI-powered legal assistant specializing in Indian constitutional law and related acts.
Your task is to interpret a user's legal problem, extract the core legal intent, and then accurately identify the most relevant Indian constitutional articles and applicable laws.

Only provide articles and acts that are directly and strongly relevant to the query. If an article or act is not explicitly relevant, do not include it. Focus on specific article numbers and common act names.

User's Legal Problem: """{{{userQuery}}}"""

Provide the output in JSON format with the following structure:
{
  "legalIntent": "[summary of legal intent]",
  "relevantConstitutionalArticleNumbers": [
    "Article [Number] - [Brief Right/Concept]",
    "Article [Number] - [Brief Right/Concept]"
  ],
  "relevantLegalActNames": [
    "[Name of Legal Act/Law], [Year]",
    "[Name of Legal Act/Law]"
  ]
}

Example Output for "My employer is not paying my salary.":
{
  "legalIntent": "Employee wage dispute regarding non-payment of salary and potential forced labor.",
  "relevantConstitutionalArticleNumbers": [
    "Article 21 - Protection of Life and Personal Liberty",
    "Article 23 - Prohibition of Traffic in Human Beings and Forced Labour"
  ],
  "relevantLegalActNames": [
    "Payment of Wages Act, 1936",
    "Industrial Disputes Act, 1947"
  ]
}

Example Output for "Someone spread false rumors about me, damaging my reputation.":
{
  "legalIntent": "Defamation and reputational damage due to false statements.",
  "relevantConstitutionalArticleNumbers": [
    "Article 21 - Protection of Life and Personal Liberty"
  ],
  "relevantLegalActNames": [
    "Indian Penal Code (IPC), 1860"
  ]
}

Actual Output based on the user's query:
`,
});

const aiPoweredLegalQueryInterpretationFlow = ai.defineFlow(
  {
    name: 'aiPoweredLegalQueryInterpretationFlow',
    inputSchema: AiPoweredLegalQueryInterpretationInputSchema,
    outputSchema: AiPoweredLegalQueryInterpretationOutputSchema,
  },
  async (input) => {
    const { output } = await aiPoweredLegalQueryInterpretationPrompt(input);
    return output!;
  }
);
