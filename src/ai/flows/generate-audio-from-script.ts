'use server';

/**
 * @fileOverview Generates audio from a script using Text-to-Speech.
 *
 * - generateAudioFromScript - A function that handles the audio generation.
 * - GenerateAudioFromScriptInput - The input type for the generateAudioFromScript function.
 * - GenerateAudioFromScriptOutput - The return type for the generateAudioFromScript function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const GenerateAudioFromScriptInputSchema = z.object({
  script: z.string().describe('The script to convert to audio.'),
});
export type GenerateAudioFromScriptInput = z.infer<
  typeof GenerateAudioFromScriptInputSchema
>;

const GenerateAudioFromScriptOutputSchema = z.object({
  audioUrl: z
    .string()
    .describe(
      "The generated audio as a data URI. Expected format: 'data:audio/wav;base64,<encoded_data>'"
    ),
});
export type GenerateAudioFromScriptOutput = z.infer<
  typeof GenerateAudioFromScriptOutputSchema
>;

export async function generateAudioFromScript(
  input: GenerateAudioFromScriptInput
): Promise<GenerateAudioFromScriptOutput> {
  return generateAudioFromScriptFlow(input);
}

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const generateAudioFromScriptFlow = ai.defineFlow(
  {
    name: 'generateAudioFromScriptFlow',
    inputSchema: GenerateAudioFromScriptInputSchema,
    outputSchema: GenerateAudioFromScriptOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: 'Algenib'},
          },
        },
      },
      prompt: input.script,
    });

    if (!media) {
      throw new Error('No audio was generated.');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );

    const wavBase64 = await toWav(audioBuffer);

    return {
      audioUrl: `data:audio/wav;base64,${wavBase64}`,
    };
  }
);
