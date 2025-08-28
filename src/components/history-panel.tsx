"use client";

import type { HistoryItem } from '@/app/page';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { History, Trash2 } from 'lucide-react';

interface HistoryPanelProps {
  history: HistoryItem[];
  onSelectHistory: (item: HistoryItem) => void;
  onClearHistory: () => void;
}

export default function HistoryPanel({ history, onSelectHistory, onClearHistory }: HistoryPanelProps) {
  
  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString(undefined, {
      dateStyle: 'short',
      timeStyle: 'short',
    });
  };

  return (
    <Card className="shadow-lg h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1.5">
          <CardTitle className="text-xl flex items-center gap-2"><History className="text-accent"/> Analysis History</CardTitle>
          <CardDescription>Your last 5 analyses.</CardDescription>
        </div>
        {history.length > 0 && (
          <Button variant="ghost" size="icon" onClick={onClearHistory} aria-label="Clear history">
            <Trash2 className="h-5 w-5 text-destructive" />
          </Button>
        )}
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px]">
          {history.length === 0 ? (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              <p>No analyses yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelectHistory(item)}
                  className="w-full text-left p-3 rounded-lg border hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <p className="font-semibold truncate text-primary-foreground">{item.summary}</p>
                  <p className="text-xs text-muted-foreground mt-1 truncate">
                    Input: {item.input.substring(0, 60)}...
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {formatTimestamp(item.timestamp)}
                  </p>
                </button>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
