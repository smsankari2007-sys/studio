import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-remedies-for-detected-disease.ts';
import '@/ai/flows/detect-plant-disease-from-image.ts';