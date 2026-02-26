'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating a comprehensive investigative briefing from FIR (First Information Report) text.
 *
 * - generateInvestigativeBriefing - A function that generates an investigative briefing.
 * - GenerateInvestigativeBriefingInput - The input type for the generateInvestigativeBriefing function.
 * - GenerateInvestigativeBriefingOutput - The return type for the generateInvestigativeBriefing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const GenerateInvestigativeBriefingInputSchema = z.object({
  firText: z
    .string()
    .describe('The cleaned and extracted text content of the First Information Report (FIR).'),
});
export type GenerateInvestigativeBriefingInput = z.infer<
  typeof GenerateInvestigativeBriefingInputSchema
>;

// Output Schema
const CharacterProfileSchema = z.object({
  name: z.string().describe("The full name of the character mentioned in the FIR."),
  role: z.string().describe("The role of the character in the FIR (e.g., 'Complainant', 'Victim', 'Accused', 'Witness')."),
  description: z.string().describe("A brief description of the character's involvement and key details from the FIR."),
});

const LocationSchema = z.object({
  name: z.string().describe("The name or primary identifier of the location (e.g., 'Crime Scene', 'Police Station', 'Witness Residence')."),
  description: z.string().optional().describe("A brief description of the location's relevance or specific address details mentioned in the FIR."),
});

const RoadmapStepSchema = z.object({
  step: z.string().describe("A concise title for the investigation step (e.g., 'Interview Complainant', 'Collect Evidence')."),
  description: z.string().describe("A detailed description of the actions to be taken for this step."),
  estimatedTimeframe: z.string().optional().describe("An estimated timeframe or priority for completing this step (e.g., 'Immediate', 'Within 24 hours', 'Next week')."),
});

const GenerateInvestigativeBriefingOutputSchema = z.object({
  characterProfiles: z
    .array(CharacterProfileSchema)
    .describe('A list of profiles for all significant characters identified in the FIR.'),
  investigativeQuestions: z
    .array(z.string())
    .describe('A list of critical questions that need to be answered to further the investigation.'),
  keyLocations: z
    .array(LocationSchema)
    .describe('A list of all important locations mentioned in the FIR, with their relevance.'),
  investigationRoadmap: z
    .array(RoadmapStepSchema)
    .describe('A chronological list of actionable steps for the investigation based on the FIR details.'),
});
export type GenerateInvestigativeBriefingOutput = z.infer<
  typeof GenerateInvestigativeBriefingOutputSchema
>;

// Prompt definition
const generateFirBriefingPrompt = ai.definePrompt({
  name: 'generateFirBriefingPrompt',
  input: {schema: GenerateInvestigativeBriefingInputSchema},
  output: {schema: GenerateInvestigativeBriefingOutputSchema},
  prompt: `You are an AI assistant specialized in analyzing First Information Reports (FIRs) and generating comprehensive investigative briefings.
Your task is to extract key information from the provided FIR text and structure it into character profiles, investigative questions, key locations, and a chronological investigation roadmap.

Carefully read the FIR text below and populate the structured output. Ensure all generated information is directly derived from or logically inferred from the FIR text.

FIR Text:
{{{firText}}}`,
});

// Flow definition
const generateFirBriefingFlow = ai.defineFlow(
  {
    name: 'generateFirBriefingFlow',
    inputSchema: GenerateInvestigativeBriefingInputSchema,
    outputSchema: GenerateInvestigativeBriefingOutputSchema,
  },
  async input => {
    const {output} = await generateFirBriefingPrompt(input);
    if (!output) {
      throw new Error('Failed to generate investigative briefing output.');
    }
    return output;
  }
);

// Wrapper function
export async function generateInvestigativeBriefing(
  input: GenerateInvestigativeBriefingInput
): Promise<GenerateInvestigativeBriefingOutput> {
  return generateFirBriefingFlow(input);
}
