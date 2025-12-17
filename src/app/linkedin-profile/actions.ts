'use server';

import { generateLinkedInProfile, LinkedInProfileInput } from '@/ai/flows/linkedin-profile-generator';
import { z } from 'zod';

const LinkedInProfileInputSchema = z.object({
  name: z.string().min(1, 'Name is required.'),
  currentRole: z.string().min(1, 'Current role is required.'),
  skills: z.string().min(1, 'Skills are required.'),
  projects: z.string().min(1, 'Projects are required.'),
  aboutMe: z.string().min(1, 'About me is required.'),
  careerObjectives: z.string().min(1, 'Career objectives are required.'),
});

export type LinkedInProfileOutput = Awaited<ReturnType<typeof generateLinkedInProfile>>;

type FormState = {
  message: string;
  profile?: LinkedInProfileOutput;
  fields?: Record<string, string>;
  issues?: string[];
};

export async function buildLinkedInProfile(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = LinkedInProfileInputSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: 'Please fix the errors below.',
      fields: Object.fromEntries(formData.entries()),
      issues: validatedFields.error.issues.map((issue) => issue.message),
    };
  }

  let projectsData;
  try {
    projectsData = JSON.parse(validatedFields.data.projects);
  } catch (error) {
    return {
      message: 'Projects field must be valid JSON.',
      fields: Object.fromEntries(formData.entries()),
    };
  }
  
  const data: LinkedInProfileInput = {
    ...validatedFields.data,
    skills: validatedFields.data.skills.split(',').map(s => s.trim()),
    projects: projectsData,
  };

  try {
    const result = await generateLinkedInProfile(data);
    if (result) {
      return { message: 'success', profile: result };
    } else {
      return { message: 'Failed to generate profile. Please try again.' };
    }
  } catch (error) {
    console.error(error);
    return { message: 'An unexpected error occurred.' };
  }
}
