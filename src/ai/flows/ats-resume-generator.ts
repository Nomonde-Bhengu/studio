'use server';

/**
 * @fileOverview ATS Resume Generator AI agent.
 *
 * - generateATSResume - A function that generates an ATS-optimized resume.
 * - ATSResumeInput - The input type for the generateATSResume function.
 * - ATSResumeOutput - The return type for the generateATSResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ATSResumeInputSchema = z.object({
  name: z.string().describe('The full name of the user.'),
  email: z.string().email().describe('The email address of the user.'),
  phoneNumber: z.string().describe('The phone number of the user.'),
  linkedinProfile: z.string().url().describe('The LinkedIn profile URL of the user.'),
  githubProfile: z.string().url().describe('The GitHub profile URL of the user.'),
  skills: z.array(z.string()).describe('A list of technical skills.'),
  experience: z.array(
    z.object({
      title: z.string().describe('Job title.'),
      company: z.string().describe('Company name.'),
      startDate: z.string().describe('Start date (e.g., Jan 2020).'),
      endDate: z.string().describe('End date (e.g., Dec 2022) or Present.'),
      description: z.string().describe('Job description and responsibilities.'),
    })
  ).describe('A list of work experiences.'),
  projects: z.array(
    z.object({
      name: z.string().describe('Project name.'),
      description: z.string().describe('Project description.'),
      technologies: z.array(z.string()).describe('List of technologies used in the project.'),
    })
  ).describe('A list of portfolio projects.'),
  careerObjectives: z.string().describe('A summary of career objectives'),
});

export type ATSResumeInput = z.infer<typeof ATSResumeInputSchema>;

const ATSResumeOutputSchema = z.object({
  resume: z.string().describe('The generated ATS-optimized resume in text format.'),
});

export type ATSResumeOutput = z.infer<typeof ATSResumeOutputSchema>;

export async function generateATSResume(input: ATSResumeInput): Promise<ATSResumeOutput> {
  return atsResumeFlow(input);
}

const atsResumePrompt = ai.definePrompt({
  name: 'atsResumePrompt',
  input: {schema: ATSResumeInputSchema},
  output: {schema: ATSResumeOutputSchema},
  prompt: `You are an expert resume writer specializing in creating ATS-optimized resumes for AI/ML positions.

  Given the following information, create a resume that is tailored for AI/ML positions and is optimized to pass through Applicant Tracking Systems (ATS).
  Ensure the resume is well-structured, highlights relevant skills and experience, and uses keywords that are commonly found in AI/ML job descriptions.

  Name: {{{name}}}
  Email: {{{email}}}
  Phone Number: {{{phoneNumber}}}
  LinkedIn Profile: {{{linkedinProfile}}}
  GitHub Profile: {{{githubProfile}}}
  Career Objectives: {{{careerObjectives}}}

  Skills:
  {{#each skills}}
  - {{{this}}}
  {{/each}}

  Experience:
  {{#each experience}}
  - Title: {{{title}}}
    Company: {{{company}}}
    Dates: {{{startDate}}} - {{{endDate}}}
    Description: {{{description}}}
  {{/each}}

  Projects:
  {{#each projects}}
  - Name: {{{name}}}
    Description: {{{description}}}
    Technologies: {{{technologies}}}
  {{/each}}
  `,
});

const atsResumeFlow = ai.defineFlow(
  {
    name: 'atsResumeFlow',
    inputSchema: ATSResumeInputSchema,
    outputSchema: ATSResumeOutputSchema,
  },
  async input => {
    const {output} = await atsResumePrompt(input);
    return output!;
  }
);
