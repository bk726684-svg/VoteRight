'use client';

import { useState, useEffect } from 'react';
import { getPollById } from '@/lib/data';
import type { Poll } from '@/lib/types';
import Header from '@/components/header';
import PollVoteForm from '@/components/poll-vote-form';
import PollResults from '@/components/poll-results';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function PollPage({ params }: { params: { id: string } }) {
  const [poll, setPoll] = useState<Poll | null | undefined>(undefined);
  const [hasVoted, setHasVoted] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const pollData = getPollById(params.id);
    setPoll(pollData);

    const votedState = localStorage.getItem(`voted_${params.id}`);
    if (votedState === 'true') {
      setHasVoted(true);
    }
  }, [params.id]);

  const handleVoteSuccess = () => {
    localStorage.setItem(`voted_${params.id}`, 'true');
    setHasVoted(true);
    // Refetch poll data to show updated results
    const pollData = getPollById(params.id);
    setPoll(pollData);
  };

  if (!isClient || poll === undefined) {
    return (
      <>
        <Header />
        <div className="container mx-auto px-4 py-12 md:px-6">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <Skeleton className="h-8 w-3/4" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </CardContent>
          </Card>
        </div>
      </>
    );
  }

  if (poll === null) {
    return (
      <>
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold">Poll not found</h1>
          <p className="text-muted-foreground mb-4">The poll you are looking for does not exist or may have been deleted.</p>
          <Button asChild>
            <Link href="/">Back to Polls</Link>
          </Button>
        </div>
      </>
    );
  }

  return (
    <div className="bg-secondary/50 min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-12 md:px-6">
        <Card className="max-w-2xl mx-auto shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl md:text-3xl font-headline text-center">{poll.question}</CardTitle>
          </CardHeader>
          <CardContent>
            {hasVoted ? (
              <PollResults poll={poll} />
            ) : (
              <PollVoteForm poll={poll} onVoteSuccess={handleVoteSuccess} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
