'use server';

import { generateATSResume, ATSResumeInput } from '@/ai/flows/ats-resume-generator';
import { z } from 'zod';

const ATSResumeInputSchema = z.object({
  name: z.string().min(1, 'Name is required.'),
  email: z.string().email('Invalid email address.'),
  phoneNumber: z.string().min(1, 'Phone number is required.'),
  linkedinProfile: z.string().url('Invalid LinkedIn URL.'),
  githubProfile: z.string().url('Invalid GitHub URL.'),
  careerObjectives: z.string().min(1, 'Career objectives are required.'),
  skills: z.string().min(1, 'Skills are required.'),
  experience: z.string().min(1, 'Experience is required.'),
  projects: z.string().min(1, 'Projects are required.'),
});

type FormState = {
  message: string;
  resume?: string;
  fields?: Record<string, string>;
  issues?: string[];
};

export async function buildResume(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = ATSResumeInputSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: 'Please fix the errors below.',
      fields: Object.fromEntries(formData.entries()),
      issues: validatedFields.error.issues.map((issue) => issue.message),
    };
  }

  let experienceData, projectsData;
  try {
    experienceData = JSON.parse(validatedFields.data.experience);
    projectsData = JSON.parse(validatedFields.data.projects);
  } catch (error) {
    return {
      message: 'Experience and Projects fields must be valid JSON.',
      fields: Object.fromEntries(formData.entries()),
    };
  }

  const data: ATSResumeInput = {
    ...validatedFields.data,
    skills: validatedFields.data.skills.split(',').map(s => s.trim()),
    experience: experienceData,
    projects: projectsData,
  };

  try {
    const result = await generateATSResume(data);
    if (result && result.resume) {
      return { message: 'success', resume: result.resume };
    } else {
      return { message: 'Failed to generate resume. Please try again.' };
    }
  } catch (error) {
    console.error(error);
    return { message: 'An unexpected error occurred.' };
  }
}
