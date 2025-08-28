"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Clipboard, ClipboardCheck, Percent, Scale, ScrollText } from "lucide-react";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface ResultDisplayProps {
  summary: string;
  bias: string;
  confidence: string;
  input: string;
}

export default function ResultDisplay({ summary, bias, confidence, input }: ResultDisplayProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState<'' | 'summary' | 'bias'>('');

  const handleCopy = (text: string, type: 'summary' | 'bias') => {
    navigator.clipboard.writeText(text).then(() => {
      toast({
        title: "Copied to clipboard!",
        description: `The ${type} has been copied.`,
      });
      setCopied(type);
      setTimeout(() => setCopied(''), 2000);
    });
  };

  const getBiasColor = () => {
    switch (bias.toLowerCase()) {
      case 'positive':
        return 'text-green-500';
      case 'negative':
        return 'text-red-500';
      default:
        return 'text-yellow-500';
    }
  };

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-xl flex items-center gap-2"><ScrollText className="text-accent" /> Generated Summary</CardTitle>
          <Button variant="ghost" size="icon" onClick={() => handleCopy(summary, 'summary')}>
            {copied === 'summary' ? <ClipboardCheck className="h-5 w-5 text-green-500" /> : <Clipboard className="h-5 w-5" />}
            <span className="sr-only">Copy Summary</span>
          </Button>
        </CardHeader>
        <CardContent>
          <p className="text-lg leading-relaxed">{summary}</p>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-xl flex items-center gap-2"><Scale className="text-accent" /> Bias Detection</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-center">
            <div className="p-4 bg-card-foreground/5 rounded-lg">
                <h3 className="text-sm font-medium text-muted-foreground">BIAS</h3>
                <p className={`text-3xl font-bold mt-1 ${getBiasColor()}`}>{bias}</p>
            </div>
            <div className="p-4 bg-card-foreground/5 rounded-lg">
                <h3 className="text-sm font-medium text-muted-foreground">CONFIDENCE</h3>
                <p className="text-3xl font-bold mt-1 flex items-center justify-center gap-1">
                    {confidence.replace('%', '')} <Percent className="h-6 w-6 text-muted-foreground"/>
                </p>
            </div>
        </CardContent>
      </Card>
      
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>View Original Text</AccordionTrigger>
          <AccordionContent>
            <div className="max-h-60 overflow-y-auto p-4 bg-muted/50 rounded-md text-muted-foreground">
                {input}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
