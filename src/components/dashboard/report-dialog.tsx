"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { reportFakeMessage } from '@/ai/flows/report-fake-message';

interface ReportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  messageContent: string;
  platform?: string;
}

const ReportSchema = z.object({
  reason: z.string().min(10, { message: 'Please provide a reason of at least 10 characters.' }),
});

export function ReportDialog({ open, onOpenChange, messageContent, platform }: ReportDialogProps) {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof ReportSchema>>({
    resolver: zodResolver(ReportSchema),
    defaultValues: { reason: '' },
  });

  async function onSubmit(data: z.infer<typeof ReportSchema>) {
    setLoading(true);
    try {
      const result = await reportFakeMessage({
        messageContent,
        reason: data.reason,
        socialMedia: platform,
      });

      if (result.success) {
        toast({
          title: 'Report Submitted',
          description: 'Thank you for helping improve our detection knowledge base.',
        });
        form.reset();
        onOpenChange(false);
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      console.error('Report submission failed:', error);
      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: 'Could not submit your report. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Report Fake Message</DialogTitle>
          <DialogDescription>
            Help us improve our detection by providing more details about this message.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reason for reporting</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., This is a known phishing scam asking for personal details." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit Report
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
