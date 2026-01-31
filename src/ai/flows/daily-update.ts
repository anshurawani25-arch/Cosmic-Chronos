'use server';

/**
 * @fileOverview Generates a daily space event briefing.
 *
 * - getDailyUpdate - A function that returns a daily briefing.
 * - DailyUpdateInput - The input type for the getDailyUpdate function.
 * - DailyUpdateOutput - The return type for the getDailyUpdate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DailyUpdateInputSchema = z.object({
  eventsForToday: z.string().describe("A list of space events happening today."),
});
export type DailyUpdateInput = z.infer<typeof DailyUpdateInputSchema>;

const DailyUpdateOutputSchema = z.object({
  dailyUpdate: z.string().describe("A concise briefing of the day's space events. If no events, it should be a friendly message indicating so."),
});
export type DailyUpdateOutput = z.infer<typeof DailyUpdateOutputSchema>;

export async function getDailyUpdate(
  input: DailyUpdateInput
): Promise<DailyUpdateOutput> {
  return dailyUpdateFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dailyUpdatePrompt',
  input: {schema: DailyUpdateInputSchema},
  output: {schema: DailyUpdateOutputSchema},
  prompt: `You are Mission Control for Cosmic Chronos. Your task is to provide a daily briefing for space enthusiasts.
  
  Based on the events provided for today, generate a captivating and informative summary.
  - If there are events, start with an engaging headline and then summarize them. Mention the event type and key details.
  - If there are no events, simply state that it's "A quiet day on the cosmic front," and perhaps suggest users check the calendar for upcoming events.
  
  Today's Events:
  {{{eventsForToday}}}
  
  Your briefing:`,
});

const dailyUpdateFlow = ai.defineFlow(
  {
    name: 'dailyUpdateFlow',
    inputSchema: DailyUpdateInputSchema,
    outputSchema: DailyUpdateOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
