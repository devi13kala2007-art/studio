'use server';

/**
 * @fileOverview A flow to report fake messages and improve the detection knowledge base.
 *
 * - reportFakeMessage - A function that handles the reporting of fake messages.
 * - ReportFakeMessageInput - The input type for the reportFakeMessage function.
 * - ReportFakeMessageOutput - The return type for the reportFakeMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReportFakeMessageInputSchema = z.object({
  messageContent: z.string().describe('The content of the message being reported.'),
  reason: z.string().describe('The reason why the message is considered fake.'),
  socialMedia: z
    .string()
    .optional()
    .describe('The social media platform where the message was received.'),
});

export type ReportFakeMessageInput = z.infer<typeof ReportFakeMessageInputSchema>;

const ReportFakeMessageOutputSchema = z.object({
  success: z.boolean().describe('Whether the report was successfully processed.'),
  message: z.string().describe('A message indicating the status of the report.'),
});

export type ReportFakeMessageOutput = z.infer<typeof ReportFakeMessageOutputSchema>;

export async function reportFakeMessage(input: ReportFakeMessageInput): Promise<ReportFakeMessageOutput> {
  return reportFakeMessageFlow(input);
}

const reportFakeMessagePrompt = ai.definePrompt({
  name: 'reportFakeMessagePrompt',
  input: {schema: ReportFakeMessageInputSchema},
  output: {schema: ReportFakeMessageOutputSchema},
  prompt: `You are an AI assistant designed to process reports of fake messages.
  A user has reported the following message as fake:

  Message Content: {{{messageContent}}}
  Reason: {{{reason}}}
  Social Media Platform: {{{socialMedia}}}

  Analyze the provided information and determine if the report can be successfully processed.
  Return a JSON object indicating the success status and a message.

  Ensure that the success field is true if the report is valid and can be used to improve the knowledge base.
  Otherwise, set it to false and provide a descriptive message.
  `,
});

const reportFakeMessageFlow = ai.defineFlow(
  {
    name: 'reportFakeMessageFlow',
    inputSchema: ReportFakeMessageInputSchema,
    outputSchema: ReportFakeMessageOutputSchema,
  },
  async input => {
    const {output} = await reportFakeMessagePrompt(input);
    return output!;
  }
);
