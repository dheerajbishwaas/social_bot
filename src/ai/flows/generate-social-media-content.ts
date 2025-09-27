'use server';

/**
 * @fileOverview AI-powered content generation for social media.
 *
 * This file defines a Genkit flow that helps users generate video scripts, captions, and hashtags
 * for their social media channels using AI. The flow takes a topic and optional style/tone
 * as input and returns suggested video scripts, captions, and hashtags.
 *
 * @exports generateSocialMediaContent - The main function to trigger the content generation flow.
 * @exports GenerateSocialMediaContentInput - The input type for the generateSocialMediaContent function.
 * @exports GenerateSocialMediaContentOutput - The output type for the generateSocialMediaContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSocialMediaContentInputSchema = z.object({
  topic: z.string().describe('The main topic for the social media content.'),
  style: z.string().optional().describe('The desired style for the content (e.g., humorous, professional).'),
  tone: z.string().optional().describe('The desired tone for the content (e.g., informative, persuasive).'),
});
export type GenerateSocialMediaContentInput = z.infer<typeof GenerateSocialMediaContentInputSchema>;

const GenerateSocialMediaContentOutputSchema = z.object({
  videoScript: z.string().describe('A suggested script for a video on the given topic.'),
  caption: z.string().describe('A suggested caption for the social media post.'),
  hashtags: z.array(z.string()).describe('A list of suggested hashtags for the social media post.'),
});
export type GenerateSocialMediaContentOutput = z.infer<typeof GenerateSocialMediaContentOutputSchema>;

export async function generateSocialMediaContent(
  input: GenerateSocialMediaContentInput
): Promise<GenerateSocialMediaContentOutput> {
  return generateSocialMediaContentFlow(input);
}

const generateSocialMediaContentPrompt = ai.definePrompt({
  name: 'generateSocialMediaContentPrompt',
  input: {schema: GenerateSocialMediaContentInputSchema},
  output: {schema: GenerateSocialMediaContentOutputSchema},
  prompt: `You are a social media expert. Generate engaging content based on the topic.

Topic: {{{topic}}}

{{#if style}}
Style: {{{style}}}
{{/if}}

{{#if tone}}
Tone: {{{tone}}}
{{/if}}


Generate a video script, a caption, and a list of hashtags appropriate for the content. The video script should be less than 200 words.

Output:
Video Script:
Caption:
Hashtags:`,
});

const generateSocialMediaContentFlow = ai.defineFlow(
  {
    name: 'generateSocialMediaContentFlow',
    inputSchema: GenerateSocialMediaContentInputSchema,
    outputSchema: GenerateSocialMediaContentOutputSchema,
  },
  async input => {
    const {output} = await generateSocialMediaContentPrompt(input);
    return output!;
  }
);
