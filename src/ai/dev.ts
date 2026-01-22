import { config } from 'dotenv';
config();

import '@/ai/flows/generate-rescue-recommendations.ts';
import '@/ai/flows/compute-risk-score.ts';