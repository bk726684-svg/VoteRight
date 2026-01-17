import { getPollById } from '@/lib/data';
import PollResults from '@/components/poll-results';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function AdminPollResultsPage({ params }: { params: { id: string } }) {
  const poll = getPollById(params.id);

  if (!poll) {
    return (
      <div>
        <h1 className="text-2xl font-bold">Poll not found</h1>
        <p className="text-muted-foreground">The poll you are looking for does not exist or may have been deleted.</p>
        <Button asChild variant="outline" className="mt-4">
          <Link href="/admin"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
       <Button asChild variant="outline">
          <Link href="/admin"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard</Link>
       </Button>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">{poll.question}</CardTitle>
          <CardDescription>Detailed vote breakdown.</CardDescription>
        </CardHeader>
        <CardContent>
          <PollResults poll={poll} />
        </CardContent>
      </Card>
    </div>
  );
}
