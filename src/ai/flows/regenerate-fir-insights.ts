'use server';
/**
 * @fileOverview This file defines a Genkit flow to regenerate AI-powered investigative insights
 * (questions, profiles, locations, roadmap) based on manually corrected FIR text.
 *
 * - regenerateFIRInsights - A function that triggers the regeneration of all insights.
 * - RegenerateFIRInsightsInput - The input type for the regenerateFIRInsights function.
 * - RegenerateFIRInsightsOutput - The return type for the regenerateFIRInsights function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const RegenerateFIRInsightsInputSchema = z.object({
  correctedFIRText: z
    .string()
    .describe('The manually corrected text extracted from the FIR image.'),
});
export type RegenerateFIRInsightsInput = z.infer<
  typeof RegenerateFIRInsightsInputSchema
>;

const CharacterQuestionSchema = z
  .string()
  .describe('An investigative question related to the FIR content.');
const PartyProfileSchema = z.object({
  name: z.string().describe('The name of the individual or entity.'),
  role:
    z.string()
    .describe(
      'Their role or relation to the FIR incident (e.g., Victim, Accused, Witness, Investigating Officer).'
    ),
  details:
    z.string()
    .describe(
      'Key details or observations about this individual/entity based on the FIR text.'
    ),
});
const LocationSchema = z.object({
  name:
    z.string()
    .describe(
      'The name of the location (e.g., "Crime Scene", "Residence of Accused").'
    ),
  type:
    z.string()
    .describe(
      'The type of location (e.g., "Crime Scene", "Residence", "Workplace", "Police Station").'
    ),
  description:
    z.string()
    .describe('A brief description of the location and its relevance to the FIR.'),
});
const RoadmapStepSchema = z.object({
  step: z.string().describe('A concise title for the investigation step.'),
  description:
    z.string()
    .describe('A detailed description of the action to be taken in this step.'),
  estimatedTime:
    z.string()
    .describe(
      'An estimated timeframe or duration for this step (e.g., "Immediate", "Within 24 hours", "Ongoing").'
    ),
});

const RegenerateFIRInsightsOutputSchema = z.object({
  questions:
    z.array(CharacterQuestionSchema)
    .describe('A list of investigative questions generated from the FIR.'),
  profiles:
    z.array(PartyProfileSchema)
    .describe('Profiles of individuals and entities mentioned in the FIR.'),
  locations:
    z.array(LocationSchema)
    .describe('Relevant locations identified in the FIR.'),
  roadmapSteps:
    z.array(RoadmapStepSchema)
    .describe('A chronological roadmap for the investigation.'),
});
export type RegenerateFIRInsightsOutput = z.infer<
  typeof RegenerateFIRInsightsOutputSchema
>;

// Prompt to generate investigative questions
const generateCharacterQuestionsPrompt = ai.definePrompt({
  name: 'generateCharacterQuestionsPrompt',
  input: { schema: RegenerateFIRInsightsInputSchema },
  output: { schema: z.object({ questions: z.array(CharacterQuestionSchema) }) },
  prompt: `Based on the following FIR text, generate a list of 5-10 key investigative questions that an investigator should ask to gather more information or clarify ambiguities.\nFIR Text:\n{{{correctedFIRText}}}`,
});

// Prompt to generate profiles for involved parties
const generatePartyProfilesPrompt = ai.definePrompt({
  name: 'generatePartyProfilesPrompt',
  input: { schema: RegenerateFIRInsightsInputSchema },
  output: { schema: z.object({ profiles: z.array(PartyProfileSchema) }) },
  prompt:
    `Based on the following FIR text, identify all individuals and entities involved and create a concise profile for each. For each profile, include their name, their role in the incident, and any key details or observations mentioned in the FIR.\nFIR Text:\n{{{correctedFIRText}}}`,
});

// Prompt to identify relevant locations
const identifyLocationsPrompt = ai.definePrompt({
  name: 'identifyLocationsPrompt',
  input: { schema: RegenerateFIRInsightsInputSchema },
  output: { schema: z.object({ locations: z.array(LocationSchema) }) },
  prompt:
    `Based on the following FIR text, identify all relevant locations related to the incident. For each location, provide its name, type (e.g., Crime Scene, Residence, Workplace), and a brief description of its relevance.\nFIR Text:\n{{{correctedFIRText}}}`,
});

// Prompt to generate a chronological investigation roadmap
const generateInvestigationRoadmapPrompt = ai.definePrompt({
  name: 'generateInvestigationRoadmapPrompt',
  input: { schema: RegenerateFIRInsightsInputSchema },
  output: { schema: z.object({ roadmapSteps: z.array(RoadmapStepSchema) }) },
  prompt:
    `Based on the following FIR text, generate a chronological investigation roadmap consisting of 5-10 key steps. For each step, provide a concise title, a detailed description of the action to be taken, and an estimated timeframe or urgency.\nFIR Text:\n{{{correctedFIRText}}}`,
});

export async function regenerateFIRInsights(
  input: RegenerateFIRInsightsInput
): Promise<RegenerateFIRInsightsOutput> {
  return regenerateFIRInsightsFlow(input);
}

const regenerateFIRInsightsFlow = ai.defineFlow(
  {
    name: 'regenerateFIRInsightsFlow',
    inputSchema: RegenerateFIRInsightsInputSchema,
    outputSchema: RegenerateFIRInsightsOutputSchema,
  },
  async (input) => {
    const { correctedFIRText } = input;

    // Concurrently generate all insights
    const [
      questionsOutput,
      profilesOutput,
      locationsOutput,
      roadmapStepsOutput,
    ] = await Promise.all([
      generateCharacterQuestionsPrompt({ correctedFIRText }),
      generatePartyProfilesPrompt({ correctedFIRText }),
      identifyLocationsPrompt({ correctedFIRText }),
      generateInvestigationRoadmapPrompt({ correctedFIRText }),
    ]);

    return {
      questions: questionsOutput.output!.questions,
      profiles: profilesOutput.output!.profiles,
      locations: locationsOutput.output!.locations,
      roadmapSteps: roadmapStepsOutput.output!.roadmapSteps,
    };
  }
);
