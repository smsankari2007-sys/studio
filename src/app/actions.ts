'use server';

import { detectPlantDisease } from "@/ai/flows/detect-plant-disease-from-image";

export async function analyzeImageAction(
    prevState: {
        analysis: any;
        error: string | null;
    },
    formData: FormData
) {
    const file = formData.get('image') as File;
    if (!file || file.size === 0) {
        return {
            analysis: null,
            error: 'Please select an image file to analyze.',
        };
    }
    
    if (file.size > 4 * 1024 * 1024) { // 4MB limit
        return {
            analysis: null,
            error: 'Image file is too large. Please upload an image smaller than 4MB.',
        }
    }

    try {
        const buffer = await file.arrayBuffer();
        const base64 = Buffer.from(buffer).toString('base64');
        const photoDataUri = `data:${file.type};base64,${base64}`;

        const result = await detectPlantDisease({ photoDataUri });

        return {
            analysis: result,
            error: null,
        };
    } catch (error) {
        console.error('Error analyzing image:', error);
        return {
            analysis: null,
            error: 'Failed to analyze the image. The AI model may be temporarily unavailable. Please try again later.',
        };
    }
}
