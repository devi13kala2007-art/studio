"use client";

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Upload, X } from 'lucide-react';
import { AnalysisResult } from './analysis-result';
import type { AnalyzeImageContentOutput } from '@/ai/flows/analyze-image-content';
import { analyzeImageContent } from '@/ai/flows/analyze-image-content';
import { useToast } from '@/hooks/use-toast';

export function ImageAnalysisForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeImageContentOutput | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageData, setImageData] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit for Gemini
        toast({
          variant: 'destructive',
          title: 'Image Too Large',
          description: 'Please upload an image smaller than 4MB.',
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        setImagePreview(dataUrl);
        setImageData(dataUrl);
      };
      reader.readAsDataURL(file);
      setResult(null);
    }
  };

  const handleAnalyze = async () => {
    if (!imageData) return;
    setLoading(true);
    setResult(null);
    try {
      const analysisResult = await analyzeImageContent({ photoDataUri: imageData });
      setResult(analysisResult);
    } catch (error) {
      console.error('Image analysis failed:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Something went wrong while analyzing the image. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };
  
  const handleRemoveImage = () => {
    setImagePreview(null);
    setImageData(null);
    setResult(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Analyze Image Content</CardTitle>
        <CardDescription>Upload an image containing text to check for potential scams or fake news.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!imagePreview && (
            <div className="flex items-center justify-center w-full">
                <label htmlFor="image-upload" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-accent">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                        <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 4MB</p>
                    </div>
                    <Input id="image-upload" type="file" className="hidden" onChange={handleFileChange} accept="image/png, image/jpeg, image/gif" ref={fileInputRef}/>
                </label>
            </div> 
        )}
        
        {imagePreview && (
          <div className="space-y-4">
            <div className="relative w-full max-w-lg mx-auto rounded-lg overflow-hidden border">
              <Image src={imagePreview} alt="Image preview" width={600} height={400} className="object-contain w-full h-auto" />
              <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-8 w-8" onClick={handleRemoveImage}>
                  <X className="h-4 w-4" />
                  <span className="sr-only">Remove image</span>
              </Button>
            </div>
            <Button onClick={handleAnalyze} disabled={loading || !imageData} className="w-full md:w-auto">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                'Analyze Image'
              )}
            </Button>
          </div>
        )}
        
        {result && (
          <AnalysisResult 
            result={result} 
            originalContent={{ type: 'image', content: imagePreview! }} 
          />
        )}
      </CardContent>
    </Card>
  );
}
