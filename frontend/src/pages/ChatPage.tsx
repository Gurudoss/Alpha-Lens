import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Send, Sparkles, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useChatThreads } from '@/hooks/useData';
import { sleep } from '@/utils/format';
import type { ChatMessage, Citation } from '@/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';

const SUGGESTED_PROMPTS = [
  'Analyze my portfolio risk exposure',
  'What are the top performing sectors this quarter?',
  'Compare NVDA and AMD as AI investments',
  'Generate an investment thesis for Costco',
];

const SAMPLE_RESPONSE =
  'Based on your current portfolio, here are my key observations:\n\n1. Your Technology allocation is at 40.7%, which exceeds the recommended 30% sector limit. Consider rebalancing.\n\n2. Your Sharpe ratio of 1.84 indicates strong risk-adjusted returns.\n\n3. NVIDIA has been your best performer with +162.6% unrealized gains.';

const SAMPLE_CITATIONS: Citation[] = [
  {
    id: 'cit_sample_1',
    source: 'Portfolio Analytics',
    title: 'AlphaLens Risk Model Output',
    snippet: 'Sector concentration in Technology exceeds the 30% recommended limit.',
  },
];

export default function ChatPage() {
  const { data: threads } = useChatThreads();
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (threads && threads.length > 0 && !activeThreadId) {
      setActiveThreadId(threads[0].id);
      setMessages(threads[0].messages);
    }
  }, [threads, activeThreadId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSelectThread = (threadId: string) => {
    const thread = threads?.find((t) => t.id === threadId);
    if (thread) {
      setActiveThreadId(threadId);
      setMessages(thread.messages);
    }
  };

  const handleNewChat = () => {
    setActiveThreadId(null);
    setMessages([]);
  };

  const handleSend = async () => {
    if (!input.trim() || isStreaming) return;

    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsStreaming(true);

    const assistantId = `msg_${Date.now() + 1}`;
    const assistantMessage: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: new Date().toISOString(),
      isStreaming: true,
    };
    setMessages((prev) => [...prev, assistantMessage]);

    const words = SAMPLE_RESPONSE.split(' ');
    for (let i = 0; i < words.length; i++) {
      await sleep(30);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? { ...m, content: words.slice(0, i + 1).join(' ') }
            : m,
        ),
      );
    }

    setMessages((prev) =>
      prev.map((m) =>
        m.id === assistantId
          ? { ...m, isStreaming: false, citations: SAMPLE_CITATIONS }
          : m,
      ),
    );
    setIsStreaming(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-4">
      <Card className="hidden w-64 shrink-0 flex-col p-3 lg:flex">
        <Button onClick={handleNewChat} className="mb-3 w-full">
          <Plus className="mr-2 h-4 w-4" />
          New Chat
        </Button>
        <ScrollArea className="flex-1">
          <div className="flex flex-col gap-1">
            {(threads ?? []).map((thread) => (
              <button
                key={thread.id}
                onClick={() => handleSelectThread(thread.id)}
                className={cn(
                  'rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-accent',
                  activeThreadId === thread.id && 'bg-accent',
                )}
              >
                <p className="truncate font-medium">{thread.title}</p>
              </button>
            ))}
          </div>
        </ScrollArea>
      </Card>

      <Card className="flex flex-1 flex-col">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-6">
              <div className="flex flex-col items-center gap-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-semibold">AI Investment Assistant</h3>
                  <p className="text-sm text-muted-foreground">
                    Ask me about your portfolio, specific stocks, or market trends
                  </p>
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => setInput(prompt)}
                    className="rounded-md border border-border p-3 text-left text-sm hover:bg-accent"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    'flex',
                    msg.role === 'user' ? 'justify-end' : 'justify-start',
                  )}
                >
                  <div
                    className={cn(
                      'max-w-[80%] rounded-lg px-4 py-2 text-sm',
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted',
                    )}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                    {msg.isStreaming && (
                      <span className="ml-1 inline-block h-3 w-1 animate-pulse bg-current" />
                    )}
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="mt-3 border-t border-border/30 pt-2">
                        <p className="mb-1 text-xs font-medium text-muted-foreground">
                          Citations
                        </p>
                        <div className="flex flex-col gap-1">
                          {msg.citations.map((cit) => (
                            <div
                              key={cit.id}
                              className="flex items-start gap-2 rounded-md bg-background/50 p-2 text-xs"
                            >
                              <FileText className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground" />
                              <div>
                                <p className="font-medium">{cit.title}</p>
                                <p className="text-muted-foreground">{cit.snippet}</p>
                                <p className="mt-0.5 text-muted-foreground/70">{cit.source}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-border p-4">
          <div className="flex gap-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about your portfolio, stocks, or market trends..."
              className="min-h-24 flex-1 resize-none"
              disabled={isStreaming}
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isStreaming}
              size="icon"
              className="h-10 w-10 self-end"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            AI responses are informational only and should not be considered investment advice.
          </p>
        </div>
      </Card>
    </div>
  );
}
