'use client';

import { usePrivy } from '@privy-io/react-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ArrowRight, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface GetStartedButtonProps {
  variant?: 'primary' | 'outline' | 'nav';
  label?: string;
  className?: string;
  size?: 'default' | 'sm' | 'lg';
}

export function GetStartedButton({
  variant = 'primary',
  label,
  className,
  size = 'default',
}: GetStartedButtonProps) {
  const { ready, authenticated, login } = usePrivy();
  const router = useRouter();

  useEffect(() => {
    if (ready && authenticated) router.push('/dashboard');
  }, [ready, authenticated, router]);

  if (variant === 'nav') {
    return (
      <Button
        onClick={login}
        disabled={!ready}
        size="sm"
        className={cn(
          'bg-gradient-to-r from-teal-500 to-cyan-500 text-black font-semibold hover:opacity-90 shadow-teal-sm hover:shadow-teal-md transition-all duration-200',
          className
        )}
      >
        {label ?? 'Get Started'} <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
      </Button>
    );
  }

  if (variant === 'outline') {
    return (
      <Button
        onClick={login}
        disabled={!ready}
        size={size}
        variant="outline"
        className={cn('border-white/10 text-foreground hover:bg-white/5 text-base px-8', className)}
      >
        <Users className="mr-2 w-4 h-4" />
        {label ?? 'View Leaderboard'}
      </Button>
    );
  }

  return (
    <Button
      onClick={login}
      disabled={!ready}
      size={size}
      className={cn(
        'relative bg-gradient-to-r from-teal-500 to-cyan-500 text-black font-700 text-base px-8 hover:opacity-90 shadow-teal-md hover:shadow-teal-lg transition-all duration-300 group',
        className
      )}
    >
      {label ?? 'Start a Challenge'}
      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
    </Button>
  );
}
