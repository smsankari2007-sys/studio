import { Leaf } from 'lucide-react';

import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)}>
      <div className="flex items-center justify-center rounded-full bg-primary p-2">
        <Leaf className="h-6 w-6 text-primary-foreground" />
      </div>
      <span className="font-headline text-2xl font-bold tracking-tight text-foreground">
        Leaf Medic
      </span>
    </div>
  );
}
