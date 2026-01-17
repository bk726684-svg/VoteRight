import Link from 'next/link';
import { Vote } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm border-b sticky top-0 z-40">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Vote className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">VoteRight</span>
        </Link>
        <nav className="flex items-center gap-2 md:gap-4">
          <Button asChild variant="ghost">
            <Link href="/#polls">Polls</Link>
          </Button>
          <Button asChild>
            <Link href="/admin">Admin Panel</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
