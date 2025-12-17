'use server';
/**
 * @fileOverview Generates a 7-minute showcase presentation with voice synthesis.
 *
 * - generatePresentation - A function that generates the presentation content.
 * - PresentationInput - The input type for the generatePresentation function.
 * - PresentationOutput - The return type for the generatePresentation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const PresentationInputSchema = z.object({
  personalIntroduction: z
    .string()
    .describe('A brief introduction of yourself and your background.'),
  projectHighlights: z.string().describe('Highlights of your featured projects.'),
  capstoneFunctionality: z
    .string()
    .describe('A demonstration of your capstone project functionality.'),
  futureLearningPlans: z.string().describe('Your plans for future learning and development.'),
});

export type PresentationInput = z.infer<typeof PresentationInputSchema>;

const PresentationOutputSchema = z.object({
  presentationScript: z.string().describe('The full script of the presentation.'),
  audioDataUri: z.string().describe('The audio data URI of the presentation narration.'),
});

export type PresentationOutput = z.infer<typeof PresentationOutputSchema>;

export async function generatePresentation(
  input: PresentationInput
): Promise<PresentationOutput> {
  return generatePresentationFlow(input);
}

const presentationPrompt = ai.definePrompt({
  name: 'presentationPrompt',
  input: {schema: PresentationInputSchema},
  output: {schema: PresentationOutputSchema},
  prompt: `You are an AI assistant designed to create compelling 7-minute showcase presentations.

  Based on the following information, generate a presentation script:

  Personal Introduction: {{{personalIntroduction}}}
  Project Highlights: {{{projectHighlights}}}
  Capstone Functionality: {{{capstoneFunctionality}}}
  Future Learning Plans: {{{futureLearningPlans}}}

  The presentation should cover all provided aspects within a 7-minute timeframe. Be concise and engaging.`,
});

const generatePresentationFlow = ai.defineFlow(
  {
    name: 'generatePresentationFlow',
    inputSchema: PresentationInputSchema,
    outputSchema: PresentationOutputSchema,
  },
  async input => {
    const {output} = await presentationPrompt(input);

    // Generate audio from the presentation script
    if (!output || !output.presentationScript) {
      throw new Error('Presentation script generation failed.');
    }

    const ttsOutput = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: 'Algenib'},
          },
        },
      },
      prompt: output.presentationScript,
    });

    if (!ttsOutput.media) {
      throw new Error('Text-to-speech conversion failed.');
    }

    const audioBuffer = Buffer.from(
      ttsOutput.media.url.substring(ttsOutput.media.url.indexOf(',') + 1),
      'base64'
    );

    const audioDataUri = 'data:audio/wav;base64,' + (await toWav(audioBuffer));

    return {presentationScript: output.presentationScript, audioDataUri};
  }
);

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

    let bufs = [] as any[];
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
