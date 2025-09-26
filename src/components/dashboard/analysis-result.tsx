"use client";

import { useEffect, useState } from 'react';
import type { AnalyzeMessageContentOutput } from '@/ai/flows/analyze-message-content';
import type { AnalyzeImageContentOutput } from '@/ai/flows/analyze-image-content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Shield, ShieldAlert, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ReportDialog } from './report-dialog';
import { useAlarm } from '@/hooks/use-alarm';
import useLocalStorage from '@/hooks/use-local-storage';

type AnalysisResultProps = {
  result: AnalyzeMessageContentOutput | AnalyzeImageContentOutput;
  originalContent: { type: 'text'; content: string, platform?: string } | { type: 'image'; content: string };
};

export function AnalysisResult({ result, originalContent }: AnalysisResultProps) {
  const [showReportDialog, setShowReportDialog] = useState(false);
  const { play: playAlarm } = useAlarm();
  const [isPrivacyMode] = useLocalStorage('privacyMode', false);

  const isTextResult = 'isPotentiallyHarmful' in result;
  const isHarmful = isTextResult ? result.isPotentiallyHarmful : result.isFakeNews;
  const confidence = isTextResult ? result.confidenceScore * 100 : (isHarmful ? 85 : 15); // mock confidence for images
  const reason = result.reason;

  useEffect(() => {
    if (isHarmful && confidence > 80) {
      playAlarm();
    }
  }, [isHarmful, confidence, playAlarm]);

  const getStatus = () => {
    if (!isHarmful) {
      return {
        title: 'Likely Safe',
        icon: <ShieldCheck className="h-8 w-8 text-green-500" />,
        cardClass: 'border-green-500/50',
        progressClass: 'bg-green-500',
        textColor: 'text-green-500',
      };
    }
    if (confidence > 80) {
      return {
        title: 'High Threat Detected',
        icon: <ShieldAlert className="h-8 w-8 text-destructive" />,
        cardClass: 'border-destructive/50 bg-destructive/5 animate-pulse',
        progressClass: 'bg-destructive',
        textColor: 'text-destructive',
      };
    }
    return {
      title: 'Potentially Harmful',
      icon: <Shield className="h-8 w-8 text-yellow-500" />,
      cardClass: 'border-yellow-500/50',
      progressClass: 'bg-yellow-500',
      textColor: 'text-yellow-500',
    };
  };

  const status = getStatus();

  const renderContent = () => {
    if (originalContent.type === 'image') return 'Uploaded image content.';
    
    if (isPrivacyMode) {
        return originalContent.content.replace(/\b\d{4,}\b/g, '****').replace(/(\S+@\S+\.\S+)/g, '****@****.***');
    }
    return `"${originalContent.content}"`;
  }

  return (
    <>
      <Card className={`mt-6 ${status.cardClass}`}>
        <CardHeader>
          <div className="flex items-center gap-4">
            {status.icon}
            <CardTitle className={`text-2xl ${status.textColor}`}>
              {status.title}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-2">Confidence Score: {confidence.toFixed(0)}%</p>
            <Progress value={confidence} className="h-2" indicatorclassname={status.progressClass} />
          </div>
          <div>
            <h4 className="font-semibold">Reason:</h4>
            <p className="text-muted-foreground">{reason}</p>
          </div>
          {isHarmful && (
            <Button variant="destructive" onClick={() => setShowReportDialog(true)}>
              Report as Fake Message
            </Button>
          )}
        </CardContent>
      </Card>

      <ReportDialog
        open={showReportDialog}
        onOpenChange={setShowReportDialog}
        messageContent={renderContent()}
        platform={originalContent.type === 'text' ? originalContent.platform : 'Image Upload'}
      />
    </>
  );
}
