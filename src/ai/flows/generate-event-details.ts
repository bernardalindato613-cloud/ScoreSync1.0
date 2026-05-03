'use server';
/**
 * @fileOverview A Genkit flow for generating event details such as description and categories based on keywords.
 *
 * - generateEventDetails - A function that generates event details.
 * - GenerateEventDetailsInput - The input type for the generateEventDetails function.
 * - GenerateEventDetailsOutput - The return type for the generateEventDetails function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateEventDetailsInputSchema = z.object({
  keywords: z.string().describe('Keywords describing the event (e.g., "music festival, outdoor, summer, rock bands").'),
});
export type GenerateEventDetailsInput = z.infer<typeof GenerateEventDetailsInputSchema>;

const GenerateEventDetailsOutputSchema = z.object({
  description: z.string().describe('A comprehensive and engaging event description.'),
  categories: z.array(z.string()).describe('A list of suggested categories for the event.'),
});
export type GenerateEventDetailsOutput = z.infer<typeof GenerateEventDetailsOutputSchema>;

export async function generateEventDetails(input: GenerateEventDetailsInput): Promise<GenerateEventDetailsOutput> {
  return generateEventDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEventDetailsPrompt',
  input: { schema: GenerateEventDetailsInputSchema },
  output: { schema: GenerateEventDetailsOutputSchema },
  prompt: `You are an expert event planner and copywriter. Your task is to generate a comprehensive and engaging event description and suggest suitable categories based on the provided keywords.

Keywords: {{{keywords}}}`,
});

const generateEventDetailsFlow = ai.defineFlow(
  {
    name: 'generateEventDetailsFlow',
    inputSchema: GenerateEventDetailsInputSchema,
    outputSchema: GenerateEventDetailsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
