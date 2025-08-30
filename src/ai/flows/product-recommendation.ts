'use server';

/**
 * @fileOverview Provides personalized skincare and cosmetics recommendations based on a selfie.
 *
 * - productRecommendation - A function that accepts a selfie and returns tailored product recommendations.
 * - ProductRecommendationInput - The input type for the productRecommendation function.
 * - ProductRecommendationOutput - The return type for the productRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductRecommendationInputSchema = z.object({
  selfieDataUri: z
    .string()
    .describe(
      "A selfie photo of the user, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ProductRecommendationInput = z.infer<typeof ProductRecommendationInputSchema>;

const ProductRecommendationOutputSchema = z.object({
  skinType: z.string().describe('The identified skin type of the user.'),
  recommendations: z
    .array(z.string())
    .describe('A list of recommended skincare and cosmetic products.'),
});
export type ProductRecommendationOutput = z.infer<typeof ProductRecommendationOutputSchema>;

export async function productRecommendation(input: ProductRecommendationInput): Promise<ProductRecommendationOutput> {
  return productRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'productRecommendationPrompt',
  input: {schema: ProductRecommendationInputSchema},
  output: {schema: ProductRecommendationOutputSchema},
  prompt: `You are a skincare and cosmetics expert. Analyze the user's selfie and provide personalized product recommendations based on their skin type.

Selfie: {{media url=selfieDataUri}}

Consider factors such as skin tone, visible imperfections, and any signs of skin conditions. Recommend specific products from Shiseido's product line.

Ensure that the outputted JSON conforms to the schema, especially providing a skin type and an array of product recommendations. Be very specific with the list of product recommendations.
`,
});

const productRecommendationFlow = ai.defineFlow(
  {
    name: 'productRecommendationFlow',
    inputSchema: ProductRecommendationInputSchema,
    outputSchema: ProductRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
