"use client";

import { useEffect, type FC } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { Leaf, Bot, ShieldCheck, BookOpen } from "lucide-react";

import { useToast } from "@/hooks/use-toast";
import type { DetectPlantDiseaseOutput } from "@/ai/flows/detect-plant-disease-from-image";

import { analyzeImageAction } from "@/app/actions";
import { Logo } from "@/components/logo";
import { AnalysisResults } from "@/components/leaf-medic/analysis-results";
import { ImageUploader } from "@/components/leaf-medic/image-uploader";
import { LoadingSkeleton } from "@/components/leaf-medic/loading-skeleton";
import { PreventionAndResources } from "@/components/leaf-medic/prevention-and-resources";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type AnalysisState = {
  analysis: DetectPlantDiseaseOutput | null;
  error: string | null;
};

const SubmitButton: FC = () => {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Bot className="mr-2 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Leaf className="mr-2" />
          Analyze Leaf
        </>
      )}
    </Button>
  );
};

export default function Home() {
  const { toast } = useToast();
  const initialState: AnalysisState = { analysis: null, error: null };
  const [state, formAction] = useFormState(analyzeImageAction, initialState);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: state.error,
      });
    }
  }, [state.error, toast]);

  const { pending } = useFormStatus();

  return (
    <div className="flex min-h-dvh w-full flex-col">
      <header className="flex h-16 items-center justify-center border-b bg-card px-4 md:px-6">
        <Logo />
      </header>
      <main className="flex-1 bg-background">
        <div className="container mx-auto grid max-w-4xl grid-cols-1 gap-12 px-4 py-8 md:py-12">
          <section className="space-y-4 text-center">
            <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Your Personal Plant Pathologist
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Snap a picture of a plant leaf, and our AI will identify potential diseases and suggest remedies to help you keep your plants healthy.
            </p>
          </section>

          <Card className="w-full shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="text-primary" />
                Disease Detection
              </CardTitle>
              <CardDescription>
                Upload a clear image of a single plant leaf for the most accurate results.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form action={formAction} className="space-y-6">
                <ImageUploader />
                <SubmitButton />
              </form>
            </CardContent>
          </Card>

          {pending && <LoadingSkeleton />}

          {state.analysis && <AnalysisResults analysis={state.analysis} />}
          
          {!pending && <PreventionAndResources />}
        </div>
      </main>
      <footer className="flex w-full items-center justify-center p-4 text-center">
        <p className="text-sm text-muted-foreground">
          Built with AI by Leaf Medic. For educational purposes only.
        </p>
      </footer>
    </div>
  );
}
