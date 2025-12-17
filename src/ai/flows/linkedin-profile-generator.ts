'use server';

/**
 * @fileOverview A LinkedIn profile generator AI agent.
 *
 * - generateLinkedInProfile - A function that handles the LinkedIn profile generation process.
 * - LinkedInProfileInput - The input type for the generateLinkedInProfile function.
 * - LinkedInProfileOutput - The return type for the generateLinkedInProfile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LinkedInProfileInputSchema = z.object({
  name: z.string().describe('The full name of the user.'),
  currentRole: z.string().describe('The current job title of the user.'),
  skills: z
    .array(z.string())
    .describe('A list of relevant skills for AI/ML positions.'),
  projects: z
    .array(
      z.object({
        title: z.string().describe('The title of the project.'),
        description: z.string().describe('A brief description of the project.'),
        link: z.string().optional().describe('Link to the project (e.g., GitHub repository).'),
      })
    )
    .describe('A list of projects to showcase on the LinkedIn profile.'),
  aboutMe: z.string().describe('A brief personal summary about the user.'),
  careerObjectives: z.string().describe('The career objectives of the user.'),
});

export type LinkedInProfileInput = z.infer<typeof LinkedInProfileInputSchema>;

const LinkedInProfileOutputSchema = z.object({
  profileSummary: z
    .string()
    .describe('A professionally formatted LinkedIn profile summary.'),
  experienceSection: z
    .string()
    .describe('A professionally formatted experience section.'),
  skillsSection: z.string().describe('A list of skills formatted for LinkedIn.'),
  projectsSection: z
    .string()
    .describe('A list of projects formatted for LinkedIn.'),
  aboutSection: z.string().describe('About me section for LinkedIn'),
  careerObjectivesSection: z.string().describe('Career objectives formatted for LinkedIn'),
});

export type LinkedInProfileOutput = z.infer<typeof LinkedInProfileOutputSchema>;

export async function generateLinkedInProfile(
  input: LinkedInProfileInput
): Promise<LinkedInProfileOutput> {
  return linkedInProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'linkedInProfilePrompt',
  input: {schema: LinkedInProfileInputSchema},
  output: {schema: LinkedInProfileOutputSchema},
  prompt: `You are a professional career coach specializing in crafting compelling LinkedIn profiles for AI/ML professionals. Generate a LinkedIn profile using the information below.

Name: {{{name}}}
Current Role: {{{currentRole}}}
Skills: {{#each skills}}{{{this}}}, {{/each}}
Projects:
{{#each projects}}
  - Title: {{{title}}}
    Description: {{{description}}}
    Link: {{{link}}}
{{/each}}
About me: {{{aboutMe}}}
Career Objectives: {{{careerObjectives}}}


Create a professional LinkedIn profile with the following sections:

1.  Profile Summary: A concise and engaging summary highlighting key skills and experience.
2.  Experience Section: Details about current role and responsibilities.
3. Skills Section: A list of skills relevant to AI/ML positions.
4. Projects Section: Showcase projects with descriptions and links.
5. About me section
6. Career Objectives Section

Format the output as a well-structured LinkedIn profile.
`,
});

const linkedInProfileFlow = ai.defineFlow(
  {
    name: 'linkedInProfileFlow',
    inputSchema: LinkedInProfileInputSchema,
    outputSchema: LinkedInProfileOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
