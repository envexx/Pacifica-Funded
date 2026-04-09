'use client';

import { useState, useRef } from 'react';
import { Bot, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CoachMessages } from './CoachMessages';
import { useUIStore } from '@/store/ui';
import { useChallengeStore } from '@/store/challenge';
import { usePacificaPositions } from '@/hooks/usePacificaPositions';
import { motion, AnimatePresence } from 'framer-motion';

const SUGGESTED_PROMPTS = [
  'Am I on track?',
  'Drawdown risk?',
  'Analyze my trades',
];

export function CoachWidget() {
  const { coachOpen, toggleCoach, addCoachMessage, appendToLastCoachMessage, setIsCoachStreaming } = useUIStore();
  const { activeChallenge } = useChallengeStore();
  const { data: positions } = usePacificaPositions();
  const [input, setInput] = useState('');
  const { coachMessages, isCoachStreaming } = useUIStore();
  const inputRef = useRef<HTMLInputElement>(null);

  const sendMessage = async (text?: string) => {
    const message = text ?? input.trim();
    if (!message || isCoachStreaming) return;
    setInput('');

    addCoachMessage({ role: 'user', content: message });
    addCoachMessage({ role: 'assistant', content: '' });
    setIsCoachStreaming(true);

    try {
      const prevMessages = coachMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch('/api/ai/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...prevMessages, { role: 'user', content: message }],
          challenge: activeChallenge,
          positions: positions ?? [],
        }),
      });

      if (!res.body) throw new Error('No response body');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        appendToLastCoachMessage(decoder.decode(value));
      }
    } catch {
      appendToLastCoachMessage('Sorry, I encountered an error. Please try again.');
    } finally {
      setIsCoachStreaming(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {coachOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-80 h-[480px] bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-3 border-b border-border bg-accent/30">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">AI Trading Coach</p>
                  <p className="text-xs text-muted-foreground">Powered by Claude</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={toggleCoach}>
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Messages */}
            <CoachMessages />

            {/* Suggested prompts */}
            {coachMessages.length === 0 && (
              <div className="px-3 pb-2 flex gap-1 flex-wrap">
                {SUGGESTED_PROMPTS.map((p) => (
                  <button
                    key={p}
                    onClick={() => sendMessage(p)}
                    className="text-xs bg-accent hover:bg-accent/80 px-2 py-1 rounded-full transition-colors"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-border flex gap-2">
              <Input
                ref={inputRef}
                placeholder="Ask your coach..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                className="text-sm"
              />
              <Button
                size="icon"
                onClick={() => sendMessage()}
                disabled={!input.trim() || isCoachStreaming}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <Button
        onClick={toggleCoach}
        size="lg"
        className="rounded-full w-14 h-14 shadow-lg"
      >
        <Bot className="w-6 h-6" />
      </Button>
    </div>
  );
}
