import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlusCircle, Vote, Users } from 'lucide-react';
import { getPolls } from '@/lib/data';
import AdminPollsTable from '@/components/admin/polls-table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function AdminDashboard() {
  const polls = getPolls();
  const totalVotes = polls.reduce((sum, poll) => sum + poll.totalVotes, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your polls and view results.</p>
        </div>
        <Button asChild className="w-full sm:w-auto">
          <Link href="/admin/create">
            <PlusCircle className="mr-2 h-4 w-4" /> Create Poll
          </Link>
        </Button>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Polls</CardTitle>
            <Vote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{polls.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Votes Cast</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalVotes}</div>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>All Polls</CardTitle>
          <CardDescription>A list of all polls in the system.</CardDescription>
        </CardHeader>
        <CardContent>
          <AdminPollsTable polls={polls} />
        </CardContent>
      </Card>
    </div>
  );
}
