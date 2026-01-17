'use server';

import { z } from 'zod';
import { headers } from 'next/headers';
import * as data from './data';
import { revalidatePath } from 'next/cache';
import { recommendPolls } from '@/ai/flows/poll-recommendation';
import type { Poll } from './types';

// In a real app, you'd use a more robust method to get the user's IP,
// considering proxies and other headers.
function getIP() {
  const forwardedFor = headers().get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }
  return headers().get('x-real-ip') || '127.0.0.1'; // Fallback for local dev
}

export async function submitVote(pollId: string, optionId: string) {
  const ip = getIP();
  // We'll just use the raw IP for this mock setup. In production, you'd hash it.
  const result = data.submitVote(pollId, optionId, ip);
  
  if (result.success) {
    revalidatePath(`/poll/${pollId}`);
    revalidatePath(`/admin/poll/${pollId}`);
    revalidatePath('/admin');
    revalidatePath('/');
  }

  return result;
}

const CreatePollSchema = z.object({
  question: z.string().min(5, 'Question must be at least 5 characters long.'),
  options: z.array(z.object({
    text: z.string().min(1, 'Option text cannot be empty.'),
    imageUrl: z.string().url().optional().or(z.literal('')),
  })).min(2, 'Must have at least two options.'),
});

export async function createPollAction(values: z.infer<typeof CreatePollSchema>) {
  try {
    const validatedData = CreatePollSchema.parse(values);
    data.createPoll(validatedData.question, validatedData.options);
    revalidatePath('/admin');
    revalidatePath('/');
    return { success: true, message: 'Poll created successfully.' };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, message: 'Validation failed.', errors: error.flatten().fieldErrors };
    }
    return { success: false, message: 'An unexpected error occurred.' };
  }
}

export async function deletePollAction(pollId: string) {
  data.deletePoll(pollId);
  revalidatePath('/admin');
  revalidatePath('/');
  return { success: true, message: 'Poll deleted.' };
}

export async function getPollRecommendations(currentPoll: Poll) {
  try {
    const pollTopics = data.getPolls().map(p => p.question);
    const recommendations = await recommendPolls({
      pollTopics: pollTopics,
      numberOfRecommendations: 3,
    });
    return { success: true, recommendations: recommendations.recommendedPolls };
  } catch (error) {
    console.error('Error getting poll recommendations:', error);
    return { success: false, recommendations: [] };
  }
}
