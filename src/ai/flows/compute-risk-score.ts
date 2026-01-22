'use server';

/**
 * @fileOverview This file defines a Genkit flow to compute a risk score for a given zone based on distress signals and sensor breaches.
 *
 * - computeRiskScore - A function that calculates the risk score for a zone.
 * - ComputeRiskScoreInput - The input type for the computeRiskScore function.
 * - ComputeRiskScoreOutput - The return type for the computeRiskScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ComputeRiskScoreInputSchema = z.object({
  distressSignalCount: z.number().describe('The number of distress signals in the zone.'),
  sensorBreachCount: z.number().describe('The number of sensor threshold breaches in the zone.'),
});
export type ComputeRiskScoreInput = z.infer<typeof ComputeRiskScoreInputSchema>;

const ComputeRiskScoreOutputSchema = z.object({
  riskScore: z.number().describe('The calculated risk score for the zone.'),
  explanation: z.string().describe('Explanation of how the risk score was determined'),
});
export type ComputeRiskScoreOutput = z.infer<typeof ComputeRiskScoreOutputSchema>;

export async function computeRiskScore(input: ComputeRiskScoreInput): Promise<ComputeRiskScoreOutput> {
  return computeRiskScoreFlow(input);
}

const prompt = ai.definePrompt({
  name: 'computeRiskScorePrompt',
  input: {schema: ComputeRiskScoreInputSchema},
  output: {schema: ComputeRiskScoreOutputSchema},
  prompt: `You are an AI assistant that calculates a risk score for a zone based on the number of distress signals and sensor breaches.

  Distress Signal Count: {{{distressSignalCount}}}
  Sensor Breach Count: {{{sensorBreachCount}}}

  Calculate a risk score between 0 and 100. Higher scores indicate higher risk.
  Explain how the risk score was determined referencing the counts of distress signals and sensor breaches.
`,
});

const computeRiskScoreFlow = ai.defineFlow(
  {
    name: 'computeRiskScoreFlow',
    inputSchema: ComputeRiskScoreInputSchema,
    outputSchema: ComputeRiskScoreOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
