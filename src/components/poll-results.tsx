'use client';

import type { Poll, PollOption } from '@/lib/types';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip as RechartsTooltip } from 'recharts';
import RecommendedPolls from './recommended-polls';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">Option</span>
            <span className="font-bold text-muted-foreground">{label}</span>
          </div>
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">Votes</span>
            <span className="font-bold text-foreground">{payload[0].value}</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};


const ResultBar = ({ option, totalVotes }: { option: PollOption; totalVotes: number }) => {
  const percentage = totalVotes > 0 ? (option.votes / totalVotes) * 100 : 0;
  return (
    <div key={option.id} className="space-y-2">
      <div className="flex justify-between items-baseline">
        <p className="font-medium">{option.text}</p>
        <p className="text-sm text-muted-foreground">
          {option.votes} votes ({percentage.toFixed(1)}%)
        </p>
      </div>
      <div className="w-full bg-muted rounded-full h-4">
        <div
          className="bg-primary h-4 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default function PollResults({ poll }: { poll: Poll }) {
  const chartData = poll.options.map(option => ({
    name: option.text.length > 15 ? option.text.substring(0, 12) + '...' : option.text,
    votes: option.votes,
  }));

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <p className="text-center text-muted-foreground">Total votes: {poll.totalVotes}</p>
        <div className="space-y-4">
          {poll.options
            .sort((a, b) => b.votes - a.votes)
            .map((option) => (
              <ResultBar key={option.id} option={option} totalVotes={poll.totalVotes} />
          ))}
        </div>
      </div>
      
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" tickLine={false} axisLine={false} />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
            <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--muted))' }} />
            <Bar dataKey="votes" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <RecommendedPolls currentPoll={poll} />
    </div>
  );
}
