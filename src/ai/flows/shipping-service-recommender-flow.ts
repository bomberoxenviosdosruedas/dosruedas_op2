'use server';
/**
 * @fileOverview An AI agent that recommends the optimal shipping service (Express or Low-Cost)
 * based on delivery details and user urgency.
 *
 * - recommendShippingService - A function that handles the shipping service recommendation process.
 * - ShippingServiceRecommenderInput - The input type for the recommendShippingService function.
 * - ShippingServiceRecommenderOutput - The return type for the recommendShippingService function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const EXPRESS_BASE_FARE = 150;
const EXPRESS_KM_RATE = 30;
const LOW_COST_BASE_FARE = 90;
const LOW_COST_KM_RATE = 15;

const ShippingServiceRecommenderInputSchema = z.object({
  distanceKm: z
    .number()
    .min(0)
    .describe('The calculated distance of the delivery route in kilometers.'),
  urgency: z
    .enum(['urgent', 'standard', 'flexible'])
    .describe(
      'The user-specified urgency for the delivery. "urgent" implies speed is paramount, "standard" implies a balance, "flexible" implies cost is paramount.'
    ),
  originAddress: z
    .string()
    .optional()
    .describe('The origin address of the delivery (optional, for context).'),
  destinationAddress: z
    .string()
    .optional()
    .describe('The destination address of the delivery (optional, for context).'),
});

export type ShippingServiceRecommenderInput = z.infer<
  typeof ShippingServiceRecommenderInputSchema
>;

const ShippingServiceRecommenderOutputSchema = z.object({
  recommendedService: z
    .enum(['express', 'low-cost'])
    .describe('The recommended shipping service, either "express" or "low-cost".'),
  justification: z
    .string()
    .describe('A detailed explanation of why this service is recommended, considering distance, urgency, and cost.'),
  estimatedCostExpress: z.number().describe('The estimated cost if using the Express service.'),
  estimatedCostLowCost: z.number().describe('The estimated cost if using the Low-Cost service.'),
});

export type ShippingServiceRecommenderOutput = z.infer<
  typeof ShippingServiceRecommenderOutputSchema
>;

export async function recommendShippingService(
  input: ShippingServiceRecommenderInput
): Promise<ShippingServiceRecommenderOutput> {
  return shippingServiceRecommenderFlow(input);
}

const serviceRecommenderPrompt = ai.definePrompt({
  name: 'shippingServiceRecommenderPrompt',
  input: {
    schema: ShippingServiceRecommenderInputSchema.extend({
      estimatedCostExpress: z.number(),
      estimatedCostLowCost: z.number(),
    }),
  },
  output: { schema: ShippingServiceRecommenderOutputSchema },
  prompt: `You are an AI assistant for "Envios DosRuedas" specializing in recommending the best shipping service.

Here are the available services and their pricing:
- Express Service: Base fare $${EXPRESS_BASE_FARE} + $${EXPRESS_KM_RATE} per kilometer.
- Low-Cost Service: Base fare $${LOW_COST_BASE_FARE} + $${LOW_COST_KM_RATE} per kilometer.

I need you to recommend the optimal shipping service (Express or Low-Cost) based on the following delivery details:

Delivery Details:
- Distance: {{{distanceKm}}} km
- Urgency: {{{urgency}}}
- Estimated Cost (Express): ${{{estimatedCostExpress}}}
- Estimated Cost (Low-Cost): ${{{estimatedCostLowCost}}}
{{#if originAddress}}- Origin: {{{originAddress}}}{{/if}}
{{#if destinationAddress}}- Destination: {{{destinationAddress}}}{{/if}}

Consider the user's stated urgency and the calculated costs. If urgency is 'urgent', prioritize speed over cost. If urgency is 'flexible', prioritize cost over speed. For 'standard' urgency, suggest the best balance.

Your recommendation should be one of the specified service types ('express' or 'low-cost') and include a clear justification based on the provided information, explicitly comparing costs and urgency.
`,
});

const shippingServiceRecommenderFlow = ai.defineFlow(
  {
    name: 'shippingServiceRecommenderFlow',
    inputSchema: ShippingServiceRecommenderInputSchema,
    outputSchema: ShippingServiceRecommenderOutputSchema,
  },
  async (input) => {
    const estimatedCostExpress =
      EXPRESS_BASE_FARE + input.distanceKm * EXPRESS_KM_RATE;
    const estimatedCostLowCost =
      LOW_COST_BASE_FARE + input.distanceKm * LOW_COST_KM_RATE;

    const { output } = await serviceRecommenderPrompt({
      ...input,
      estimatedCostExpress,
      estimatedCostLowCost,
    });
    return output!;
  }
);
