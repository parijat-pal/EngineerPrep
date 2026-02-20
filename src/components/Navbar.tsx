
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Briefcase } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Briefcase className="h-6 w-6 text-primary" />
          <span className="text-xl font-headline font-bold text-primary">EngineerPrep</span>
        </Link>
        <div className="flex items-center space-x-4">
          <Link href="/interview">
            <Button variant="ghost">New Interview</Button>
          </Link>
          <Link href="/history">
            <Button variant="outline">Past Reviews</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
