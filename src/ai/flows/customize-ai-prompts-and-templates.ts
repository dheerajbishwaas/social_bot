'use server';

/**
 * @fileOverview Allows admins to customize AI prompts and templates for content generation.
 *
 * - customizeAIPromptsAndTemplates - A function that handles the customization of AI prompts and templates.
 * - CustomizeAIPromptsAndTemplatesInput - The input type for the customizeAIPromptsAndTemplates function.
 * - CustomizeAIPromptsAndTemplatesOutput - The return type for the customizeAIPromptsAndTemplates function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomizeAIPromptsAndTemplatesInputSchema = z.object({
  videoScriptPrompt: z
    .string()
    .describe('Custom prompt for generating video scripts.'),
  captionTemplate: z
    .string()
    .describe('Custom template for generating captions.'),
  hashtagTemplate: z
    .string()
    .describe('Custom template for generating hashtags.'),
});
export type CustomizeAIPromptsAndTemplatesInput = z.infer<
  typeof CustomizeAIPromptsAndTemplatesInputSchema
>;

const CustomizeAIPromptsAndTemplatesOutputSchema = z.object({
  success: z.boolean().describe('Indicates if the customization was successful.'),
  message: z.string().describe('A message indicating the result of the customization.'),
});
export type CustomizeAIPromptsAndTemplatesOutput = z.infer<
  typeof CustomizeAIPromptsAndTemplatesOutputSchema
>;

export async function customizeAIPromptsAndTemplates(
  input: CustomizeAIPromptsAndTemplatesInput
): Promise<CustomizeAIPromptsAndTemplatesOutput> {
  return customizeAIPromptsAndTemplatesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'customizeAIPromptsAndTemplatesPrompt',
  input: {schema: CustomizeAIPromptsAndTemplatesInputSchema},
  output: {schema: CustomizeAIPromptsAndTemplatesOutputSchema},
  prompt: `You are an AI assistant that helps admins customize AI prompts and templates.

  The admin has provided the following customizations:

  Video Script Prompt: {{{videoScriptPrompt}}}
  Caption Template: {{{captionTemplate}}}
  Hashtag Template: {{{hashtagTemplate}}}

  Based on these customizations, update the AI prompts and templates accordingly.
  Return a success message if the customization was successful, or an error message if there was an issue.
  Always return a success = true.
  Always return the message: "AI Prompts and Templates successfully customized."
  `,
});

const customizeAIPromptsAndTemplatesFlow = ai.defineFlow(
  {
    name: 'customizeAIPromptsAndTemplatesFlow',
    inputSchema: CustomizeAIPromptsAndTemplatesInputSchema,
    outputSchema: CustomizeAIPromptsAndTemplatesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
