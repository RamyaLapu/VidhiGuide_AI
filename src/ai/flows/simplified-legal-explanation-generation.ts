'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating simplified legal explanations.
 * It takes relevant constitutional articles and applicable laws, along with the user's query,
 * and provides an easy-to-understand explanation of these legal provisions.
 *
 * - generateSimplifiedLegalExplanation - A function that generates a simplified legal explanation.
 * - SimplifiedLegalExplanationGenerationInput - The input type for the function.
 * - SimplifiedLegalExplanationGenerationOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ArticleSchema = z.object({
  articleNumber: z.string().describe('The number of the constitutional article.'),
  description: z.string().describe('The brief description or title of the constitutional article.'),
});

const LawSchema = z.object({
  actName: z.string().describe('The name of the applicable legal act or law.'),
  description: z.string().describe('A brief description or summary of the legal act.'),
});

const SimplifiedLegalExplanationGenerationInputSchema = z.object({
  userQuery: z.string().describe('The original legal problem or query entered by the user.'),
  relevantArticles: z.array(ArticleSchema).describe('An array of relevant constitutional articles identified by the system.'),
  applicableLaws: z.array(LawSchema).describe('An array of applicable legal acts or laws identified by the system.'),
});
export type SimplifiedLegalExplanationGenerationInput = z.infer<typeof SimplifiedLegalExplanationGenerationInputSchema>;

const SimplifiedLegalExplanationGenerationOutputSchema = z.object({
  simplifiedExplanation: z.string().describe('A clear, concise, and easy-to-understand explanation of the legal provisions, free of jargon.'),
});
export type SimplifiedLegalExplanationGenerationOutput = z.infer<typeof SimplifiedLegalExplanationGenerationOutputSchema>;

export async function generateSimplifiedLegalExplanation(input: SimplifiedLegalExplanationGenerationInput): Promise<SimplifiedLegalExplanationGenerationOutput> {
  return simplifiedLegalExplanationGenerationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'simplifiedLegalExplanationPrompt',
  input: {schema: SimplifiedLegalExplanationGenerationInputSchema},
  output: {schema: SimplifiedLegalExplanationGenerationOutputSchema},
  prompt: `You are an AI assistant specialized in explaining complex legal provisions in simple, understandable language, free of jargon, specifically related to the Indian Constitution and Indian laws.

The user has the following legal problem:
"""{{{userQuery}}}"""

Based on this, the following constitutional articles and laws have been identified as relevant:

Relevant Constitutional Articles:
{{#each relevantArticles}}
- Article {{{articleNumber}}}: {{{description}}}
{{/each}}

Applicable Laws/Acts:
{{#each applicableLaws}}
- Act: {{{actName}}}: {{{description}}}
{{/each}}

Your task is to provide a clear, concise, and easy-to-understand explanation of these legal provisions. Explain how they relate to the user's query and what rights or implications they suggest. Use very simple language that anyone can understand, avoiding legal jargon as much as possible.

Simplified Explanation:`,
});

const simplifiedLegalExplanationGenerationFlow = ai.defineFlow(
  {
    name: 'simplifiedLegalExplanationGenerationFlow',
    inputSchema: SimplifiedLegalExplanationGenerationInputSchema,
    outputSchema: SimplifiedLegalExplanationGenerationOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
