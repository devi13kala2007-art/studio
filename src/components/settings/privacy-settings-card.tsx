'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import useLocalStorage from '@/hooks/use-local-storage';
import { ShieldHalf } from 'lucide-react';

export default function PrivacySettingsCard() {
  const [isPrivacyMode, setPrivacyMode] = useLocalStorage('privacyMode', false);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start gap-4">
            <div className="bg-primary/10 p-2 rounded-lg">
                <ShieldHalf className="h-6 w-6 text-primary" />
            </div>
            <div>
                <CardTitle>Privacy Mode</CardTitle>
                <CardDescription>Enhanced privacy to protect personal information.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
          <Label htmlFor="privacy-mode" className="flex flex-col space-y-1">
            <span>Enable Privacy Mode</span>
            <span className="font-normal leading-snug text-muted-foreground">
              Masks potential personal information like phone numbers or emails in analysis results.
            </span>
          </Label>
          <Switch
            id="privacy-mode"
            checked={isPrivacyMode}
            onCheckedChange={() => setPrivacyMode(!isPrivacyMode)}
          />
        </div>
      </CardContent>
    </Card>
  );
}
