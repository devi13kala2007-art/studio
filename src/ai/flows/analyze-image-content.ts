'use server';

/**
 * @fileOverview AI flow for analyzing image content for fake news indicators.
 *
 * - analyzeImageContent - Analyzes the content of an image for fake news.
 * - AnalyzeImageContentInput - The input type for the analyzeImageContent function.
 * - AnalyzeImageContentOutput - The return type for the analyzeImageContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeImageContentInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "An image of text, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeImageContentInput = z.infer<typeof AnalyzeImageContentInputSchema>;

const AnalyzeImageContentOutputSchema = z.object({
  isFakeNews: z.boolean().describe('Whether the image content indicates fake news.'),
  reason: z.string().describe('The reason for the fake news determination.'),
});
export type AnalyzeImageContentOutput = z.infer<typeof AnalyzeImageContentOutputSchema>;

export async function analyzeImageContent(
  input: AnalyzeImageContentInput
): Promise<AnalyzeImageContentOutput> {
  return analyzeImageContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeImageContentPrompt',
  input: {schema: AnalyzeImageContentInputSchema},
  output: {schema: AnalyzeImageContentOutputSchema},
  prompt: `You are an expert in detecting fake news and scams in images. Analyze the image provided to determine if it contains fake news, scam indicators, or malicious content.\n\nImage: {{media url=photoDataUri}}\n\nBased on the image, determine if it is fake news. Provide a reason for your determination. If the image seems safe, say that it does not contain fake news, and provide a reason why.\n\nOutput a JSON object that matches the schema.`,
});

const analyzeImageContentFlow = ai.defineFlow(
  {
    name: 'analyzeImageContentFlow',
    inputSchema: AnalyzeImageContentInputSchema,
    outputSchema: AnalyzeImageContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
