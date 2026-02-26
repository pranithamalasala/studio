'use server';
/**
 * @fileOverview This file defines a Genkit flow for extracting and cleaning text
 * from an OCR-processed First Information Report (FIR) image.
 *
 * - extractFirText - A function that handles the text extraction and cleanup process.
 * - ExtractFirTextInput - The input type for the extractFirText function.
 * - ExtractFirTextOutput - The return type for the extractFirText function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExtractFirTextInputSchema = z.object({
  ocrText: z
    .string()
    .describe(
      'The raw text extracted from a First Information Report (FIR) image via OCR, potentially containing errors.'
    ),
});
export type ExtractFirTextInput = z.infer<typeof ExtractFirTextInputSchema>;

const ExtractFirTextOutputSchema = z.object({
  cleanedText: z
    .string()
    .describe(
      'The cleaned and corrected version of the OCR text, with errors resolved and formatting improved.'
    ),
});
export type ExtractFirTextOutput = z.infer<typeof ExtractFirTextOutputSchema>;

export async function extractFirText(input: ExtractFirTextInput):
  Promise<ExtractFirTextOutput> {
  return extractFirTextFlow(input);
}

const extractFirTextPrompt = ai.definePrompt({
  name: 'extractFirTextPrompt',
  input: { schema: ExtractFirTextInputSchema },
  output: { schema: ExtractFirTextOutputSchema },
  prompt: `You are an expert text correction AI specializing in legal and police documents. Your task is to meticulously review the provided raw OCR text from a First Information Report (FIR) and correct any grammatical errors, spelling mistakes, formatting inconsistencies (e.g., incorrect line breaks, missing spaces), or other inaccuracies that typically arise from OCR processes.

The goal is to produce a clean, accurate, and highly readable version of the FIR text while preserving its original meaning, all factual information, and the overall structure as much as possible. Do not add or remove any content that changes the factual information or narrative.

Raw OCR Text:
{{ocrText}}`,
});

const extractFirTextFlow = ai.defineFlow(
  {
    name: 'extractFirTextFlow',
    inputSchema: ExtractFirTextInputSchema,
    outputSchema: ExtractFirTextOutputSchema,
  },
  async (input) => {
    const { output } = await extractFirTextPrompt(input);
    if (!output) {
      throw new Error('Failed to extract and clean FIR text.');
    }
    return output;
  }
);
