'use server';

/**
 * @fileOverview A poll recommendation AI agent.
 *
 * - recommendPolls - A function that recommends polls based on trends.
 * - RecommendPollsInput - The input type for the recommendPolls function.
 * - RecommendPollsOutput - The return type for the recommendPolls function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendPollsInputSchema = z.object({
  pollTopics: z
    .array(z.string())
    .describe('List of topics related to the current polls.'),
  userVotingHistory: z
    .array(z.string())
    .optional()
    .describe('Optional list of user voting history topics.'),
  currentEvents: z
    .string()
    .optional()
    .describe('Optional description of current event data.'),
  numberOfRecommendations: z
    .number()
    .default(3)
    .describe('Number of poll recommendations to return.'),
});
export type RecommendPollsInput = z.infer<typeof RecommendPollsInputSchema>;

const RecommendPollsOutputSchema = z.object({
  recommendedPolls: z
    .array(z.string())
    .describe('List of recommended poll topics.'),
});
export type RecommendPollsOutput = z.infer<typeof RecommendPollsOutputSchema>;

export async function recommendPolls(input: RecommendPollsInput): Promise<RecommendPollsOutput> {
  return recommendPollsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendPollsPrompt',
  input: {schema: RecommendPollsInputSchema},
  output: {schema: RecommendPollsOutputSchema},
  prompt: `You are an AI assistant specializing in recommending polls.

  Based on the following information, recommend {{numberOfRecommendations}} poll topics that the user might find engaging.

  Poll Topics: {{pollTopics}}
  {{#if userVotingHistory}}
  User Voting History: {{userVotingHistory}}
  {{/if}}
  {{#if currentEvents}}
  Current Events: {{currentEvents}}
  {{/if}}

  Ensure that the recommendations are diverse and cover a range of interests.

  Return only the list of recommended poll topics.
  Do not include any other text.`,
});

const recommendPollsFlow = ai.defineFlow(
  {
    name: 'recommendPollsFlow',
    inputSchema: RecommendPollsInputSchema,
    outputSchema: RecommendPollsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
