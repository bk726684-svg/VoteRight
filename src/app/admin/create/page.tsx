import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import CreatePollForm from '@/components/admin/create-poll-form';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function CreatePollPage() {
  return (
    <div className="space-y-6">
       <Button asChild variant="outline">
          <Link href="/admin"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard</Link>
       </Button>
      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle>Create a New Poll</CardTitle>
          <CardDescription>Fill out the details below to create your poll. You need at least two options.</CardDescription>
        </CardHeader>
        <CardContent>
          <CreatePollForm />
        </CardContent>
      </Card>
    </div>
  );
}
