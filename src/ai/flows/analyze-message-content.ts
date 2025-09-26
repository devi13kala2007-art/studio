'use server';

/**
 * @fileOverview This file contains the Genkit flow for analyzing message content for fake news, scams, or malicious content.
 *
 * - analyzeMessageContent - A function that handles the message content analysis process.
 * - AnalyzeMessageContentInput - The input type for the analyzeMessageContent function.
 * - AnalyzeMessageContentOutput - The return type for the analyzeMessageContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeMessageContentInputSchema = z.object({
  messageContent: z
    .string()
    .describe('The content of the message to be analyzed.'),
  socialMediaPlatform: z
    .string()
    .describe(
      'The social media platform where the message was received (e.g., WhatsApp).'
    ),
});
export type AnalyzeMessageContentInput = z.infer<
  typeof AnalyzeMessageContentInputSchema
>;

const AnalyzeMessageContentOutputSchema = z.object({
  isPotentiallyHarmful: z
    .boolean()
    .describe(
      'Whether the message is potentially harmful (fake news, scam, etc.).'
    ),
  confidenceScore: z
    .number()
    .describe(
      'A score indicating the confidence level of the analysis (0-1).'
    ),
  reason: z
    .string()
    .describe('The reason for the analysis result.'),
});
export type AnalyzeMessageContentOutput = z.infer<
  typeof AnalyzeMessageContentOutputSchema
>;

export async function analyzeMessageContent(
  input: AnalyzeMessageContentInput
): Promise<AnalyzeMessageContentOutput> {
  return analyzeMessageContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeMessageContentPrompt',
  input: {schema: AnalyzeMessageContentInputSchema},
  output: {schema: AnalyzeMessageContentOutputSchema},
  prompt: `You are an AI expert in identifying fake news, scams, and malicious content in social media messages.
  Analyze the following message content from {{{socialMediaPlatform}}} and determine if it is potentially harmful.
  Provide a confidence score (0-1) and a reason for your analysis.

  Message Content: {{{messageContent}}}

  Respond in JSON format:
  {
    "isPotentiallyHarmful": boolean,
    "confidenceScore": number (0-1),
    "reason": string
  }`,
});

const analyzeMessageContentFlow = ai.defineFlow(
  {
    name: 'analyzeMessageContentFlow',
    inputSchema: AnalyzeMessageContentInputSchema,
    outputSchema: AnalyzeMessageContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
