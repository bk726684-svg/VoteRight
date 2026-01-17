import type { Poll } from './types';
import { PlaceHolderImages } from './placeholder-images';

// Use an in-memory Map to store data
const polls = new Map<string, Poll>();

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl;

const initialPolls: Poll[] = [
  {
    id: '1',
    question: 'What is your favorite programming language?',
    options: [
      { id: '1', text: 'JavaScript', votes: 15 },
      { id: '2', text: 'Python', votes: 25 },
      { id: '3', text: 'Rust', votes: 10 },
      { id: '4', text: 'Go', votes: 8 },
    ],
    totalVotes: 58,
    votedIPs: new Set(),
  },
  {
    id: '2',
    question: 'Which frontend framework do you prefer?',
    options: [
      { id: '1', text: 'React', votes: 30, imageUrl: getImage('react') },
      { id: '2', text: 'Vue', votes: 12, imageUrl: getImage('vue') },
      { id: '3', text: 'Svelte', votes: 18, imageUrl: getImage('svelte') },
      { id: '4', text: 'Angular', votes: 5, imageUrl: getImage('angular') },
    ],
    totalVotes: 65,
    votedIPs: new Set(),
  },
  {
    id: '3',
    question: 'Dark mode or light mode for your IDE?',
    options: [
      { id: '1', text: 'Dark Mode', votes: 99 },
      { id: '2', text: 'Light Mode', votes: 11 },
    ],
    totalVotes: 110,
    votedIPs: new Set(),
  },
];

initialPolls.forEach(poll => polls.set(poll.id, poll));

// In a real app, these would be async and interact with a database like Firestore.
export const getPolls = (): Poll[] => {
  return Array.from(polls.values());
};

export const getPollById = (id: string): Poll | undefined => {
  return polls.get(id);
};

export const createPoll = (question: string, options: { text: string; imageUrl?: string }[]): Poll => {
  const newPoll: Poll = {
    id: (polls.size + 1).toString(),
    question,
    options: options.map((opt, index) => ({
      id: (index + 1).toString(),
      text: opt.text,
      imageUrl: opt.imageUrl,
      votes: 0,
    })),
    totalVotes: 0,
    votedIPs: new Set(),
  };
  polls.set(newPoll.id, newPoll);
  return newPoll;
};

export const deletePoll = (id: string): boolean => {
  return polls.delete(id);
};

export const submitVote = (pollId: string, optionId: string, ip: string): { success: boolean, message: string } => {
  const poll = polls.get(pollId);
  if (!poll) {
    return { success: false, message: 'Poll not found.' };
  }

  if (poll.votedIPs.has(ip)) {
    return { success: false, message: 'You have already voted on this poll.' };
  }

  const option = poll.options.find(o => o.id === optionId);
  if (!option) {
    return { success: false, message: 'Invalid option.' };
  }

  option.votes += 1;
  poll.totalVotes += 1;
  poll.votedIPs.add(ip);
  polls.set(pollId, poll);

  return { success: true, message: 'Vote cast successfully!' };
};
