export type PollOption = {
  id: string;
  text: string;
  imageUrl?: string;
  votes: number;
};

export type Poll = {
  id:string;
  question: string;
  options: PollOption[];
  totalVotes: number;
  votedIPs: Set<string>; // In a real app, this would be in a separate collection/table
};
