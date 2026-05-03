'use server';
/**
 * @fileOverview A Genkit flow for generating sustainability suggestions and an environmental impact report for an event.
 *
 * - generateSustainabilityReport - A function that handles the generation of the sustainability report.
 * - GenerateSustainabilityReportInput - The input type for the generateSustainabilityReport function.
 * - GenerateSustainabilityReportOutput - The return type for the generateSustainabilityReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSustainabilityReportInputSchema = z.object({
  eventName: z.string().describe('The name of the event.'),
  eventCategory: z.string().describe('The category of the event (e.g., conference, festival, sports).'),
  eventDate: z.string().describe('The date of the event in a human-readable format (e.g., "YYYY-MM-DD").'),
  eventDescription: z.string().optional().describe('A detailed description of the event, including activities, venue type, etc.'),
  attendeeCount: z.number().int().min(0).optional().describe('Estimated number of attendees.'),
  eventLocation: z.string().optional().describe('The location of the event (e.g., "New York City", "Convention Center").'),
});
export type GenerateSustainabilityReportInput = z.infer<typeof GenerateSustainabilityReportInputSchema>;

const GenerateSustainabilityReportOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('A list of actionable suggestions for improving the event\'s sustainability.'),
  impactSummary: z.string().describe('A concise summary of the event\'s potential environmental impact based on the provided details.'),
  environmentalScore: z.number().int().min(0).max(100).describe('A hypothetical score (0-100) indicating the event\'s overall environmental sustainability, where higher is better.'),
});
export type GenerateSustainabilityReportOutput = z.infer<typeof GenerateSustainabilityReportOutputSchema>;

export async function generateSustainabilityReport(input: GenerateSustainabilityReportInput): Promise<GenerateSustainabilityReportOutput> {
  return generateSustainabilityReportFlow(input);
}

const sustainabilityReportPrompt = ai.definePrompt({
  name: 'sustainabilityReportPrompt',
  input: {schema: GenerateSustainabilityReportInputSchema},
  output: {schema: GenerateSustainabilityReportOutputSchema},
  prompt: `You are an expert in sustainable event management and environmental impact assessment. Your goal is to help event organizers make their events more environmentally friendly.

Based on the following event details, generate a set of actionable sustainability suggestions and a concise summary of its potential environmental impact. Assign a hypothetical environmental score from 0-100, where a higher score indicates better sustainability.

Event Name: {{{eventName}}}
Event Category: {{{eventCategory}}}
Event Date: {{{eventDate}}}
{{#if eventDescription}}
Event Description: {{{eventDescription}}}
{{/if}}
{{#if attendeeCount}}
Estimated Attendees: {{{attendeeCount}}}
{{/if}}
{{#if eventLocation}}
Event Location: {{{eventLocation}}}
{{/if}}

Provide your response in the specified JSON format.`,
});

const generateSustainabilityReportFlow = ai.defineFlow(
  {
    name: 'generateSustainabilityReportFlow',
    inputSchema: GenerateSustainabilityReportInputSchema,
    outputSchema: GenerateSustainabilityReportOutputSchema,
  },
  async input => {
    const {output} = await sustainabilityReportPrompt(input);
    return output!;
  }
);
