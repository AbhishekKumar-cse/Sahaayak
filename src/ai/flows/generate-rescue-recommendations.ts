'use server';

/**
 * @fileOverview Generates rescue zone recommendations with explanation text based on search results.
 *
 * - generateRescueRecommendations - A function that generates rescue zone recommendations.
 * - GenerateRescueRecommendationsInput - The input type for the generateRescueRecommendations function.
 * - GenerateRescueRecommendationsOutput - The return type for the generateRescueRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRescueRecommendationsInputSchema = z.object({
  searchResults: z.array(z.any()).describe('The search results from Qdrant.'),
});
export type GenerateRescueRecommendationsInput = z.infer<typeof GenerateRescueRecommendationsInputSchema>;

const GenerateRescueRecommendationsOutputSchema = z.object({
  priorityZones: z.array(z.object({
    location: z.string().describe('The location of the zone.'),
    riskScore: z.number().describe('The risk score of the zone.'),
    evidence: z.array(z.string()).describe('The evidence supporting the recommendation.'),
    recommendationText: z.string().describe('The AI-generated recommendation text.'),
  })).describe('The ranked priority zones with explanation text.'),
});
export type GenerateRescueRecommendationsOutput = z.infer<typeof GenerateRescueRecommendationsOutputSchema>;

export async function generateRescueRecommendations(input: GenerateRescueRecommendationsInput): Promise<GenerateRescueRecommendationsOutput> {
  return generateRescueRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRescueRecommendationsPrompt',
  input: {schema: GenerateRescueRecommendationsInputSchema},
  output: {schema: GenerateRescueRecommendationsOutputSchema},
  prompt: `You are an AI assistant specialized in disaster response.
  Based on the search results provided, you will generate rescue zone recommendations with explanation text.
  The search results contain multimodal data (images, audio, text, sensor data) related to the disaster.

  Your goal is to identify priority zones for rescue operations based on the evidence available in the search results.
  Compute a risk score for each zone based on the count of distress signals and sensor threshold breaches.
  Provide a recommendation text for each zone, referencing the retrieved evidence.

  Search Results:
  {{#each searchResults}}
  - Location: {{this.metadata.location}}, Timestamp: {{this.metadata.timestamp}}, Modality: {{this.metadata.modality}}, Urgency: {{this.metadata.urgency}}
  {{/each}}

  Output the priority zones with location, risk score, evidence, and recommendation text.
  Ensure the risk score is calculated based on distress signals (urgency level) and sensor data (threshold breaches).
  Reference specific pieces of evidence from the search results in the recommendation text.
  Consider flood indicators from images and SOS calls from audio transcripts when generating the recommendation text.
  `, // Changed to backticks for multiline string
});

const generateRescueRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateRescueRecommendationsFlow',
    inputSchema: GenerateRescueRecommendationsInputSchema,
    outputSchema: GenerateRescueRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
