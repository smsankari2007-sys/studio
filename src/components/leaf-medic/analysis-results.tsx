import type { DetectPlantDiseaseOutput } from "@/ai/flows/detect-plant-disease-from-image";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, CheckCircle, HeartPulse, Stethoscope } from "lucide-react";

type AnalysisResultsProps = {
  analysis: DetectPlantDiseaseOutput;
};

export function AnalysisResults({ analysis }: AnalysisResultsProps) {
  const confidencePercent = Math.round(analysis.confidence * 100);
  const remedies = analysis.remedySuggestions
    .split('\n')
    .map(s => s.trim())
    .filter(s => s.length > 0 && !s.toLowerCase().includes('remedies:'))
    .map(s => s.replace(/^- /, ''));

  const isHealthy = analysis.diseaseDetected.toLowerCase().includes("healthy") || analysis.diseaseDetected.toLowerCase().includes("no disease");

  if (isHealthy) {
    return (
      <Card className="w-full animate-fade-in shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <CheckCircle />
            All Clear!
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg">
            Good news! Your plant appears to be healthy.
          </p>
          <p className="text-muted-foreground">
            {analysis.remedySuggestions || "Keep up the great work with your plant care routine."}
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in-0 duration-500">
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Stethoscope className="text-primary" />
            Analysis Results
          </CardTitle>
          <CardDescription>
            Here is the diagnosis for your plant leaf.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p className="font-medium text-muted-foreground">Detected Condition</p>
            <Badge variant="destructive" className="text-lg">
              <AlertCircle className="mr-2 h-4 w-4" />
              {analysis.diseaseDetected}
            </Badge>
          </div>
          <div className="space-y-2">
            <p className="font-medium text-muted-foreground">Confidence Level</p>
            <div className="flex items-center gap-4">
              <Progress value={confidencePercent} className="w-full" />
              <span className="font-mono text-lg font-semibold text-foreground">
                {confidencePercent}%
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HeartPulse className="text-accent" />
            Treatment Plan
          </CardTitle>
          <CardDescription>
            Follow these suggestions to help your plant recover.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
            {remedies.map((remedy, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger>Remedy Suggestion {index + 1}</AccordionTrigger>
                <AccordionContent className="text-base">
                  {remedy}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
