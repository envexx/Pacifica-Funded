'use client';

import { ScrollArea } from '@/components/ui/scroll-area';
import { useUIStore } from '@/store/ui';
import { cn } from '@/lib/utils';

export function CoachMessages() {
  const { coachMessages, isCoachStreaming } = useUIStore();

  if (coachMessages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-center p-4">
        <div>
          <p className="text-muted-foreground text-sm">Ask me anything about your challenge</p>
          <p className="text-xs text-muted-foreground mt-1">I have real-time access to your metrics</p>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="flex-1 p-3">
      <div className="space-y-3">
        {coachMessages.map((msg, i) => (
          <div
            key={i}
            className={cn(
              'flex',
              msg.role === 'user' ? 'justify-end' : 'justify-start'
            )}
          >
            <div
              className={cn(
                'max-w-[85%] rounded-xl px-3 py-2 text-sm',
                msg.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-accent text-foreground'
              )}
            >
              {msg.content}
              {isCoachStreaming && i === coachMessages.length - 1 && msg.role === 'assistant' && (
                <span className="inline-block w-1 h-4 bg-current ml-0.5 animate-pulse" />
              )}
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
