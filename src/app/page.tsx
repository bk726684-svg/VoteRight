import Header from '@/components/header';
import { getPolls } from '@/lib/data';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart, Users } from 'lucide-react';

export default function Home() {
  const polls = getPolls();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-secondary/50">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none font-headline">
                  Engaging Polls for Everyone
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Cast your vote on a variety of topics and see results in real-time. Share with friends and see what they think!
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="polls" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12 font-headline">
              Active Polls
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {polls.map((poll) => (
                <Card key={poll.id} className="flex flex-col bg-card hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle>{poll.question}</CardTitle>
                    <CardDescription>
                      {poll.options.length} options available.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground">
                      Join the conversation and make your voice heard.
                    </p>
                  </CardContent>
                  <CardFooter className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{poll.totalVotes} votes</span>
                    </div>
                    <Button asChild>
                      <Link href={`/poll/${poll.id}`}>
                        <BarChart className="mr-2 h-4 w-4" /> Vote Now
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-background">
      <p className="text-xs text-muted-foreground">&copy; 2024 VoteRight. All rights reserved.</p>
      <nav className="sm:ml-auto flex gap-4 sm:gap-6">
        <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
          Terms of Service
        </Link>
        <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
          Privacy
        </Link>
      </nav>
    </footer>
  )
}
