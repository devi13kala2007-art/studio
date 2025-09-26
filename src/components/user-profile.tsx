import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function UserProfile() {
  return (
    <div className="flex items-center gap-3">
      <Avatar className="h-10 w-10 border">
        <AvatarImage src="https://picsum.photos/seed/user-avatar/100/100" data-ai-hint="avatar" />
        <AvatarFallback>U</AvatarFallback>
      </Avatar>
      <div className="flex flex-col">
        <span className="text-sm font-medium leading-none">User</span>
        <span className="text-xs text-muted-foreground">user@guardianeye.com</span>
      </div>
    </div>
  );
}
