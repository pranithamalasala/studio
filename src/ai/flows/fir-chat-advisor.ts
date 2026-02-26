'use server';
/**
 * @fileOverview This file implements a Genkit flow that provides a context-aware chat advisor for FIR analysis.
 *
 * - firChatAdvisor - A function that allows users to chat with an AI advisor based on FIR context.
 * - FIRChatAdvisorInput - The input type for the firChatAdvisor function.
 * - FIRChatAdvisorOutput - The return type for the firChatAdvisor function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input schema for the chat advisor
const FIRChatAdvisorInputSchema = z.object({
  firText: z.string().describe('The extracted and cleaned text of the FIR (First Information Report).'),
  chatHistory: z.array(
    z.object({
      role: z.enum(['user', 'model']),
      content: z.string(),
    })
  ).describe('The historical conversation turns between the user and the AI advisor.'),
  userQuery: z.string().describe('The user\'s current question or statement to the AI advisor.'),
});
export type FIRChatAdvisorInput = z.infer<typeof FIRChatAdvisorInputSchema>;

// Output schema for the chat advisor\'s response
const FIRChatAdvisorOutputSchema = z.string().describe('The AI advisor\'s response based on the FIR context and chat history.');
export type FIRChatAdvisorOutput = z.infer<typeof FIRChatAdvisorOutputSchema>;

// Wrapper function to call the Genkit flow
export async function firChatAdvisor(input: FIRChatAdvisorInput): Promise<FIRChatAdvisorOutput> {
  return firChatAdvisorFlow(input);
}

const chatAdvisorPrompt = ai.definePrompt({
  name: 'firChatAdvisorPrompt',
  input: { schema: FIRChatAdvisorInputSchema },
  output: { schema: FIRChatAdvisorOutputSchema },
  prompt: `You are an expert investigative advisor specializing in analyzing First Information Reports (FIRs).
Your primary task is to answer questions, provide insights, and offer suggestions relevant to an ongoing investigation, strictly based on the provided FIR text.
Do not invent information that is not present in the FIR. If you cannot find the answer in the FIR, state that the information is not available in the provided text.
Maintain a helpful and objective tone.

--- FIR Text ---
{{{firText}}}
--- End FIR Text ---

--- Conversation History ---
{{#each chatHistory}}
  {{#if (eq role "user")}}User: {{content}}
  {{else}}Advisor: {{content}}
  {{/if}}
{{/each}}
--- End Conversation History ---

--- Current User Query ---
User: {{{userQuery}}}
--- End Current User Query ---

Advisor:`,
});

// Define the Genkit flow
const firChatAdvisorFlow = ai.defineFlow(
  {
    name: 'firChatAdvisorFlow',
    inputSchema: FIRChatAdvisorInputSchema,
    outputSchema: FIRChatAdvisorOutputSchema,
  },
  async (input) => {
    // The prompt object takes the input and internally constructs the LLM prompt.
    const { output } = await chatAdvisorPrompt(input);

    if (!output || !output.text) {
      throw new Error('AI advisor failed to generate a response.');
    }

    return output.text;
  }
);
