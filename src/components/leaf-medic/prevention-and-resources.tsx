import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Shield, ExternalLink } from "lucide-react";

const preventionTips = [
    {
        title: "Proper Watering",
        content: "Avoid overwatering or underwatering. Water at the base of the plant to keep foliage dry, which helps prevent fungal diseases. Water in the morning so leaves can dry during the day."
    },
    {
        title: "Good Air Circulation",
        content: "Ensure plants are not overcrowded. Good air circulation around plants helps prevent the development of many leaf diseases."
    },
    {
        title: "Use Healthy Soil",
        content: "Start with disease-free soil. If you're using pots, make sure they are cleaned thoroughly before planting."
    },
    {
        title: "Prune and Remove Diseased Parts",
        content: "Regularly remove any dead or diseased leaves, stems, or branches. This prevents diseases from spreading to healthy parts of the plant."
    },
    {
        title: "Clean Your Tools",
        content: "Disinfect pruning shears and other tools between each plant to avoid spreading pathogens."
    }
];

const resources = [
    {
        title: "Your Local Agricultural Extension Service",
        description: "Often run by state universities, these services provide research-based information and expert advice for your specific region.",
        link: "https://www.almanac.com/cooperative-extension-services"
    },
    {
        title: "University of Minnesota Extension - Plant Diseases",
        description: "A comprehensive guide to identifying and managing plant diseases in your garden.",
        link: "https://extension.umn.edu/plant-diseases"
    },
    {
        title: "The Old Farmer's Almanac - Pests & Diseases",
        description: "A trusted source for tips on controlling common garden pests and diseases naturally.",
        link: "https://www.almanac.com/gardening/pests-and-diseases"
    }
];

export function PreventionAndResources() {
  return (
    <div className="space-y-6">
        <Card className="w-full shadow-lg">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Shield className="text-primary" />
                    General Prevention Tips
                </CardTitle>
                <CardDescription>
                    Keep your plants healthy and disease-free with these best practices.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {preventionTips.map((tip, index) => (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger>{tip.title}</AccordionTrigger>
                            <AccordionContent className="text-base">{tip.content}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>

        <Card className="w-full shadow-lg">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BookOpen className="text-accent" />
                    Further Reading & Resources
                </CardTitle>
                <CardDescription>
                    Explore these external resources for more in-depth information.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {resources.map((resource, index) => (
                        <a 
                            href={resource.link} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            key={index} 
                            className="block rounded-lg border p-4 transition-colors hover:bg-muted"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="font-semibold">{resource.title}</p>
                                    <p className="text-sm text-muted-foreground">{resource.description}</p>
                                </div>
                                <ExternalLink className="mt-1 h-4 w-4 flex-shrink-0 text-muted-foreground" />
                            </div>
                        </a>
                    ))}
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
