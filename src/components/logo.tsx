import { Eye } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Eye className="h-7 w-7 text-primary" />
      <h2 className="font-headline text-2xl font-bold tracking-tight">
        GuardianEye
      </h2>
    </div>
  );
}
