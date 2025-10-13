import Link from 'next/link';
import { Fish } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLocale } from 'next-intl';

export function Logo({ className }: { className?: string }) {
  const locale = useLocale();
  return (
    <Link href={`/${locale}`} className={cn("flex items-center space-x-2", className)}>
      <Fish className="h-6 w-6 text-primary" />
      <span className="font-bold text-lg font-headline text-primary">AquaConnect</span>
    </Link>
  );
}
