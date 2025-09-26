import { AnalysisTabs } from '@/components/dashboard/analysis-tabs';

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 p-4 md:p-8">
        <header className="mb-8">
          <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">
            GuardianEye Analyzer
          </h1>
          <p className="text-muted-foreground mt-2">
            Select an analysis method to detect fake news, scams, or malicious content.
          </p>
        </header>
        <AnalysisTabs />
      </main>
    </div>
  );
}
