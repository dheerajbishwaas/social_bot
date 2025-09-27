'use server';

/**
 * @fileOverview Generates a background image for a video based on a script.
 *
 * - generateVideoBackground - A function that handles the image generation.
 * - GenerateVideoBackgroundInput - The input type for the generateVideoBackground function.
 * - GenerateVideoBackgroundOutput - The return type for the generateVideoBackground function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateVideoBackgroundInputSchema = z.object({
  script: z.string().describe('The video script to use as a prompt for image generation.'),
});
export type GenerateVideoBackgroundInput = z.infer<typeof GenerateVideoBackgroundInputSchema>;

const GenerateVideoBackgroundOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated background image.'),
});
export type GenerateVideoBackgroundOutput = z.infer<typeof GenerateVideoBackgroundOutputSchema>;

export async function generateVideoBackground(
  input: GenerateVideoBackgroundInput
): Promise<GenerateVideoBackgroundOutput> {
  return generateVideoBackgroundFlow(input);
}

const generateVideoBackgroundFlow = ai.defineFlow(
  {
    name: 'generateVideoBackgroundFlow',
    inputSchema: GenerateVideoBackgroundInputSchema,
    outputSchema: GenerateVideoBackgroundOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a background image for a video with the following script, the image should be visually appealing and relevant to the script's topic. Do not include any text in the image. Script: ${input.script}`,
    });

    return {
      imageUrl: media.url!,
    };
  }
);
