import 'dotenv/config';
import { googleAI } from '@genkit-ai/google-genai';
import { genkit, z } from 'genkit';

// configureGenkit({
//   plugins: [googleAI()],
//   logLevel: 'debug',
//   enableTracingAndMetrics: true,
// });

const ai = genkit({
  plugins: [googleAI()],
  // plugins: [vertexAI()],
  model: 'vertexAI/gemini-2.5-flash', //'gemini15Flash', // Automatically uses GOOGLE_GENAI_API_KEY
});

const opSchema = z.object({
  suggestions: z.array(
    z.object({
      name: z.string(),
      category: z.string(),
      priority: z.enum(['high', 'medium', 'low']),
      quantity: z.number().min(1).optional(),
      reason: z.string(),
      unit: z.string().optional(),
    })
  ),
});

const ipSchema = z.object({
  items: z.array(z.string()),
});

export const smartSuggestionsFlow = ai.defineFlow(
  {
    name: 'smartGrocerySuggestions',
    inputSchema: ipSchema,
    outputSchema: opSchema,
  },
  async (input) => {
    const prompt = ` you are a grocery shopping assistant. Based on the following list of grocery items: ${input.items.join(
      ', '
    )},
    please suggest additional grocery items that might be needed. For each suggestion, provide: 
    name: the item name 
    category: one item from each category : fruit, vegetable, meat, dairy, produce, bakery
    priority: (high, medium, low), 
    quantity:  optional and unit if applicable
    reason: brief reason for the suggestion (essential, complementary etc.)`;
try {
    const { output } = await ai.generate({
      prompt: prompt,
      output: {
        format: 'json',
        schema: opSchema ,
      }, 
    });
    return output || { suggestions: [] };
  }
    catch (error) {
      console.error('Error generating suggestions:', error);
      return { suggestions: [] };
    } 
  },
);

export function initializeGenkit() {
  console.log('Genkit initialized with Google GenAI plugin');
}

