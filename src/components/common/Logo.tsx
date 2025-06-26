import Link from 'next/link';
import { Fish } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center space-x-2", className)}>
      <Fish className="h-6 w-6 text-primary" />
      <span className="font-bold text-lg font-headline text-primary">AquaConnect</span>
    </Link>
  );
}
