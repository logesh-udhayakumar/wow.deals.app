'use server';
/**
 * @fileOverview This file defines a Genkit flow that suggests improvements to product titles using AI to increase click-through rates and sales.
 *
 * - improveProductTitle - A function that takes a product title and returns AI-suggested improvements.
 * - ImproveProductTitleInput - The input type for the improveProductTitle function.
 * - ImproveProductTitleOutput - The return type for the improveProductTitle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveProductTitleInputSchema = z.object({
  productTitle: z.string().describe('The current product title to be improved.'),
});
export type ImproveProductTitleInput = z.infer<typeof ImproveProductTitleInputSchema>;

const ImproveProductTitleOutputSchema = z.object({
  improvedTitleSuggestions: z
    .array(z.string())
    .describe('An array of AI-suggested improvements to the product title.'),
});
export type ImproveProductTitleOutput = z.infer<typeof ImproveProductTitleOutputSchema>;

export async function improveProductTitle(input: ImproveProductTitleInput): Promise<ImproveProductTitleOutput> {
  return improveProductTitleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'improveProductTitlePrompt',
  input: {schema: ImproveProductTitleInputSchema},
  output: {schema: ImproveProductTitleOutputSchema},
  prompt: `You are an expert marketing copywriter specializing in improving product titles to increase click-through rates and sales.

  I will provide you with a product title, and you will provide me with an array of 3 AI-suggested improvements to the product title.
  These titles should be concise, appealing, and optimized for search engines.

  Original Product Title: {{{productTitle}}}
  Suggestions:`,
});

const improveProductTitleFlow = ai.defineFlow(
  {
    name: 'improveProductTitleFlow',
    inputSchema: ImproveProductTitleInputSchema,
    outputSchema: ImproveProductTitleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
