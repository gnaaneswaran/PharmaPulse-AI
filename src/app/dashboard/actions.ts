'use server';

import { generateMarketAlert } from '@/ai/flows/real-time-market-alerts';
import { z } from 'zod';

const MarketAlertInputSchema = z.object({
  query: z.string().min(3, 'Query must be at least 3 characters long.'),
});

type State = {
  message?: string | null;
  data?: {
    alert: string;
    impactScore: number;
    noveltyScore: number;
    relevanceScore: number;
  } | null;
  issues?: string[];
};

export async function getMarketAlert(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = MarketAlertInputSchema.safeParse({
    query: formData.get('query'),
  });

  if (!validatedFields.success) {
    return {
      issues: validatedFields.error.flatten().fieldErrors.query,
      message: 'Missing Fields. Failed to Generate Alert.',
    };
  }

  const { query } = validatedFields.data;

  try {
    const result = await generateMarketAlert({ query });
    return { message: 'success', data: result };
  } catch (error) {
    console.error(error);
    return { message: 'An error occurred while generating the alert.' };
  }
}
