'use server';

import { generatePresentation } from '@/ai/flows/presentation-generator';
import { z } from 'zod';

const PresentationInputSchema = z.object({
  personalIntroduction: z.string().min(1, 'Personal introduction is required.'),
  projectHighlights: z.string().min(1, 'Project highlights are required.'),
  capstoneFunctionality: z.string().min(1, 'Capstone functionality is required.'),
  futureLearningPlans: z.string().min(1, 'Future learning plans are required.'),
});

type FormState = {
  message: string;
  presentation?: {
    script: string;
    audio: string;
  };
  fields?: Record<string, string>;
  issues?: string[];
};

export async function buildPresentation(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = PresentationInputSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: 'Please fix the errors below.',
      fields: Object.fromEntries(formData.entries()),
      issues: validatedFields.error.issues.map((issue) => issue.message),
    };
  }

  try {
    const result = await generatePresentation(validatedFields.data);
    if (result && result.presentationScript && result.audioDataUri) {
      return { 
        message: 'success', 
        presentation: {
          script: result.presentationScript,
          audio: result.audioDataUri,
        }
      };
    } else {
      return { message: 'Failed to generate presentation. Please try again.' };
    }
  } catch (error) {
    console.error(error);
    return { message: 'An unexpected error occurred.' };
  }
}
