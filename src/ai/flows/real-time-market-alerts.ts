'use server';

/**
 * @fileOverview An AI agent that provides real-time alerts about significant pharma market events, ranked by impact, novelty, and relevance.
 *
 * - generateMarketAlert - A function that generates real-time market alerts.
 * - MarketAlertInput - The input type for the generateMarketAlert function.
 * - MarketAlertOutput - The return type for the generateMarketAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MarketAlertInputSchema = z.object({
  query: z
    .string()
    .describe(
      'The search query for pharma market events.'
    ),
});

export type MarketAlertInput = z.infer<typeof MarketAlertInputSchema>;

const MarketAlertOutputSchema = z.object({
  alert: z.string().describe('A real-time alert about a significant market event, ranked by impact, novelty, and relevance.'),
  impactScore: z.number().describe('A score indicating the potential impact of the event.'),
  noveltyScore: z.number().describe('A score indicating the novelty of the event.'),
  relevanceScore: z.number().describe('A score indicating the relevance of the event.'),
});

export type MarketAlertOutput = z.infer<typeof MarketAlertOutputSchema>;

export async function generateMarketAlert(input: MarketAlertInput): Promise<MarketAlertOutput> {
  return generateMarketAlertFlow(input);
}

const generateMarketAlertPrompt = ai.definePrompt({
  name: 'generateMarketAlertPrompt',
  input: {schema: MarketAlertInputSchema},
  output: {schema: MarketAlertOutputSchema},
  prompt: `You are an AI Market Intelligence Agent that continuously monitors the pharma market for significant events.
  Based on the following search query: {{{query}}}, generate a real-time alert, and rank it by impact, novelty and relevance.
  Output the alert as a string, and also provide impactScore, noveltyScore, and relevanceScore as numbers between 0 and 1.
  Use the provided Zod output schema to format your output.
  `,
});

const generateMarketAlertFlow = ai.defineFlow(
  {
    name: 'generateMarketAlertFlow',
    inputSchema: MarketAlertInputSchema,
    outputSchema: MarketAlertOutputSchema,
  },
  async input => {
    const {output} = await generateMarketAlertPrompt(input);
    return output!;
  }
);
