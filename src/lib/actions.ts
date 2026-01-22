'use server';

import { z } from 'zod';

const formSchema = z.object({
  dataType: z.enum(['image', 'audio', 'text', 'sensor']),
  file: z.any().optional(),
  text: z.string().optional(),
  location: z.string().min(2),
  timestamp: z.string().min(1),
  urgency: z.enum(['Low', 'Medium', 'High']),
});

export async function ingestData(values: z.infer<typeof formSchema>) {
  const validatedFields = formSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: 'Invalid fields!' };
  }

  // Simulate backend processing
  console.log('Ingesting data:', validatedFields.data);
  await new Promise(resolve => setTimeout(resolve, 1000));

  // In a real app, you would:
  // 1. Preprocess data (e.g., get embeddings for images/text)
  // 2. Store the vector and metadata in Qdrant

  return { message: `Successfully ingested ${validatedFields.data.dataType} data for ${validatedFields.data.location}.` };
}
