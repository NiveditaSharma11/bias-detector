'use server';
/**
 * @fileOverview An AI agent that determines the bias of a news article.
 *
 * - detectBias - A function that handles the bias detection process.
 * - DetectBiasInput - The input type for the detectBias function.
 * - DetectBiasOutput - The return type for the detectBias function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectBiasInputSchema = z.object({
  article: z.string().describe('The news article text to analyze.'),
});
export type DetectBiasInput = z.infer<typeof DetectBiasInputSchema>;

const DetectBiasOutputSchema = z.object({
  bias: z
    .enum(['Positive', 'Negative', 'Neutral'])
    .describe('The detected bias of the article.'),
  confidence: z.string().describe('The confidence score (as a percentage string) of the bias detection.'),
});
export type DetectBiasOutput = z.infer<typeof DetectBiasOutputSchema>;

export async function detectBias(input: DetectBiasInput): Promise<DetectBiasOutput> {
  return detectBiasFlow(input);
}

const detectBiasPrompt = ai.definePrompt({
  name: 'detectBiasPrompt',
  input: {schema: DetectBiasInputSchema},
  output: {schema: DetectBiasOutputSchema},
  prompt: `Analyze the following news article and determine its bias (Positive, Negative, or Neutral) and provide a confidence score as a percentage.

Article: {{{article}}}

Ensure the outputted JSON matches the schema, including a percentage in the confidence field.
`,
});

const detectBiasFlow = ai.defineFlow(
  {
    name: 'detectBiasFlow',
    inputSchema: DetectBiasInputSchema,
    outputSchema: DetectBiasOutputSchema,
  },
  async input => {
    const {output} = await detectBiasPrompt(input);
    return output!;
  }
);
