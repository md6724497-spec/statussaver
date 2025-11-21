'use server';

/**
 * @fileOverview An AI agent that automatically tags saved media files based on content recognition.
 *
 * - tagMedia - A function that handles the media tagging process.
 * - TagMediaInput - The input type for the tagMedia function.
 * - TagMediaOutput - The return type for the tagMedia function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TagMediaInputSchema = z.object({
  mediaDataUri: z
    .string()
    .describe(
      "The media file (image or video) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'"
    ),
});
export type TagMediaInput = z.infer<typeof TagMediaInputSchema>;

const TagMediaOutputSchema = z.object({
  tags: z.array(z.string()).describe('An array of tags describing the content of the media.'),
});
export type TagMediaOutput = z.infer<typeof TagMediaOutputSchema>;

export async function tagMedia(input: TagMediaInput): Promise<TagMediaOutput> {
  return tagMediaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tagMediaPrompt',
  input: {schema: TagMediaInputSchema},
  output: {schema: TagMediaOutputSchema},
  prompt: `You are an AI expert in media content recognition.  Given a media file, you will identify the key objects, scenes, and concepts present in the media.  Based on this analysis, generate a list of relevant tags that can be used to categorize and search for the media. Return only tags.

Media: {{media url=mediaDataUri}}`,
});

const tagMediaFlow = ai.defineFlow(
  {
    name: 'tagMediaFlow',
    inputSchema: TagMediaInputSchema,
    outputSchema: TagMediaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
