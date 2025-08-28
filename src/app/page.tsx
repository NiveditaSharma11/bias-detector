"use client";

import React, { useState } from 'react';
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { v4 as uuidv4 } from 'uuid';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { AlertTriangle, BookOpen, Info } from 'lucide-react';

import { detectBias } from '@/ai/flows/detect-bias';
import { generateSummary } from '@/ai/flows/generate-summary';

import type { DetectBiasOutput } from '@/ai/flows/detect-bias';
import type { GenerateSummaryOutput } from '@/ai/flows/generate-summary';

import LoadingSpinner from '@/components/loading-spinner';
import ResultDisplay from '@/components/result-display';
import HistoryPanel from '@/components/history-panel';
import { Logo } from '@/components/icons';
import { useLocalStorage } from '@/hooks/use-local-storage';

const formSchema = z.object({
  articleText: z.string().min(100, {
    message: "Article text must be at least 100 characters.",
  }),
  tone: z.enum(["Neutral", "Fact-only", "Explain-like-I'm-10"]),
});

type AnalysisResult = GenerateSummaryOutput & DetectBiasOutput;
export type HistoryItem = AnalysisResult & {
  id: string;
  input: string;
  timestamp: string;
};

export default function Home() {
  const [activeTab, setActiveTab] = useState("text");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<AnalysisResult & { input: string } | null>(null);
  const [history, setHistory] = useLocalStorage<HistoryItem[]>("news-summarizer-history", []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      articleText: "",
      tone: "Neutral",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setResults(null);

    try {
      const [summaryResponse, biasResponse] = await Promise.all([
        generateSummary({ text: values.articleText, tone: values.tone }),
        detectBias({ article: values.articleText }),
      ]);
      
      const newResult = {
        ...summaryResponse,
        ...biasResponse,
      };

      setResults({ ...newResult, input: values.articleText });
      
      const newHistoryItem: HistoryItem = {
        id: uuidv4(),
        input: values.articleText,
        ...newResult,
        timestamp: new Date().toISOString(),
      };
      setHistory([newHistoryItem, ...history].slice(0, 5));

    } catch (e) {
      console.error(e);
      setError("An error occurred during analysis. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  const handleSelectHistory = (item: HistoryItem) => {
    setResults(item);
    form.setValue("articleText", item.input);
  };
  
  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <Logo />
            <h1 className="text-2xl md:text-3xl font-bold text-accent tracking-wider font-headline [text-shadow:0_0_8px_hsl(var(--accent))]">
              NEWS SUMMARIZER AND BIAS DETECTOR
            </h1>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon">
                <Info className="h-5 w-5" />
                <span className="sr-only">About</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>About NEWS SUMMARIZER AND BIAS DETECTOR</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  This tool is an AI-powered application designed to help you critically analyze news articles and other texts.
                </p>
                <p>
                  It provides a concise summary in various tones and detects potential bias, offering a confidence score to help you gauge the sentiment.
                </p>
                <p>
                  This project utilizes modern AI models to deliver fast and relevant insights, promoting a more informed and nuanced understanding of information.
                </p>
              </div>
            </DialogContent>
          </Dialog>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2"><BookOpen className="text-accent" /> Analyze Content</CardTitle>
                <CardDescription>Paste an article or URL to generate a summary and detect bias.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="text">Article Text</TabsTrigger>
                        <TabsTrigger value="url" disabled>URL</TabsTrigger>
                      </TabsList>
                      <TabsContent value="text" className="mt-4">
                        <FormField
                          control={form.control}
                          name="articleText"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="sr-only">Article Text</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Paste your news article text here... (minimum 100 characters)"
                                  className="min-h-[200px] text-base"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </TabsContent>
                      <TabsContent value="url" className="mt-4">
                        <div className="space-y-2">
                           <Label htmlFor="url">Article URL</Label>
                           <Input id="url" type="url" placeholder="https://example.com/news-article" disabled />
                           <p className="text-xs text-muted-foreground">URL processing is coming soon.</p>
                        </div>
                      </TabsContent>
                    </Tabs>

                    <FormField
                      control={form.control}
                      name="tone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-accent font-headline text-xl">Summary Tone</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a summary tone" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Neutral">Neutral</SelectItem>
                              <SelectItem value="Fact-only">Fact-only</SelectItem>
                              <SelectItem value="Explain-like-I'm-10">Explain like I'm 10</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" size="lg" className="w-full font-bold text-lg" disabled={isLoading}>
                      {isLoading ? "Analyzing..." : "Analyze"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {isLoading && <LoadingSpinner />}

            {error && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {results && !isLoading && (
              <ResultDisplay
                summary={results.summary}
                bias={results.bias}
                confidence={results.confidence}
                input={results.input}
              />
            )}
          </div>

          <aside className="mt-8 lg:mt-0">
            <HistoryPanel 
              history={history}
              onSelectHistory={handleSelectHistory}
              onClearHistory={handleClearHistory}
            />
          </aside>
        </main>

        <footer className="mt-12 text-center text-muted-foreground text-sm">
          <Separator className="my-6" />
          <p>&copy; {new Date().getFullYear()} NEWS SUMMARIZER AND BIAS DETECTOR. Built with Next.js and Genkit.</p>
        </footer>
      </div>
    </div>
  );
}
