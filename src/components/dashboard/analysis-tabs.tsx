import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TextAnalysisForm } from './text-analysis-form';
import { ImageAnalysisForm } from './image-analysis-form';
import { ScanText, ScanImage } from 'lucide-react';

export function AnalysisTabs() {
  return (
    <Tabs defaultValue="text" className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
        <TabsTrigger value="text">
          <ScanText className="mr-2 h-4 w-4" />
          Text Analysis
        </TabsTrigger>
        <TabsTrigger value="image">
          <ScanImage className="mr-2 h-4 w-4" />
          Image Analysis
        </TabsTrigger>
      </TabsList>
      <TabsContent value="text" className="mt-6">
        <TextAnalysisForm />
      </TabsContent>
      <TabsContent value="image" className="mt-6">
        <ImageAnalysisForm />
      </TabsContent>
    </Tabs>
  );
}
