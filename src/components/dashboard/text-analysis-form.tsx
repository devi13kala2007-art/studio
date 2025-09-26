"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2, Send } from 'lucide-react';
import { AnalysisResult } from './analysis-result';
import type { AnalyzeMessageContentOutput } from '@/ai/flows/analyze-message-content';
import { analyzeMessageContent } from '@/ai/flows/analyze-message-content';
import { useToast } from '@/hooks/use-toast';

const FormSchema = z.object({
  messageContent: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
  socialMediaPlatform: z.string().min(1, { message: 'Social media platform is required.' }),
});

export function TextAnalysisForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeMessageContentOutput | null>(null);
  const [analyzedContent, setAnalyzedContent] = useState<string>("");
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      messageContent: '',
      socialMediaPlatform: 'WhatsApp',
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setLoading(true);
    setResult(null);
    setAnalyzedContent(data.messageContent);
    try {
      const analysisResult = await analyzeMessageContent(data);
      setResult(analysisResult);
    } catch (error) {
      console.error('Analysis failed:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Something went wrong while analyzing the message. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Analyze Message Content</CardTitle>
        <CardDescription>Paste the message you want to analyze into the text box below.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="messageContent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Message Content</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'Congratulations! You've won a new car...'"
                      className="min-h-[150px] resize-y"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading} className="w-full md:w-auto">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Analyze Message
                </>
              )}
            </Button>
          </form>
        </Form>
        {result && (
           <AnalysisResult 
             result={result} 
             originalContent={{ type: 'text', content: analyzedContent, platform: form.getValues('socialMediaPlatform')}}
           />
        )}
      </CardContent>
    </Card>
  );
}
