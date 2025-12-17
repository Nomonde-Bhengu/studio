'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { buildLinkedInProfile, type LinkedInProfileOutput } from './actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { defaultLinkedInData } from '@/lib/data';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Clipboard, Linkedin, Loader2, Sparkles } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const initialState = { message: '' };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="animate-spin" /> : <><Sparkles className="mr-2" /> Generate Profile</>}
    </Button>
  );
}

function ProfileSection({ title, content }: { title: string; content?: string }) {
  const { toast } = useToast();
  if (!content) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    toast({ title: 'Copied!', description: `${title} copied to clipboard.` });
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">{title}</h3>
        <Button variant="ghost" size="icon" onClick={handleCopy} title={`Copy ${title}`}>
          <Clipboard className="h-4 w-4" />
        </Button>
      </div>
      <Textarea readOnly value={content} rows={Math.min(10, content.split('\n').length)} className="bg-muted/50 resize-none" />
    </div>
  );
}

export default function LinkedInProfilePage() {
  const [state, formAction] = useActionState(buildLinkedInProfile, initialState);
  const { toast } = useToast();
  const [generatedProfile, setGeneratedProfile] = useState<LinkedInProfileOutput | null>(null);

  useEffect(() => {
    if (state.message === 'success' && state.profile) {
      setGeneratedProfile(state.profile);
      toast({ title: 'Success!', description: 'Your LinkedIn profile has been generated.' });
    } else if (state.message && state.message !== 'success') {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <div className="container py-12">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Linkedin /> LinkedIn Profile Generator</CardTitle>
          <CardDescription>
            Craft a compelling LinkedIn profile optimized for AI/ML roles.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-8">
            <form action={formAction} className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" defaultValue={defaultLinkedInData.name} required />
              </div>
              <div>
                <Label htmlFor="currentRole">Current Role / Headline</Label>
                <Input id="currentRole" name="currentRole" defaultValue={defaultLinkedInData.currentRole} required />
              </div>
              <div>
                <Label htmlFor="aboutMe">About Me</Label>
                <Textarea id="aboutMe" name="aboutMe" rows={5} defaultValue={defaultLinkedInData.aboutMe} required />
              </div>
               <div>
                <Label htmlFor="careerObjectives">Career Objectives</Label>
                <Textarea id="careerObjectives" name="careerObjectives" defaultValue={defaultLinkedInData.careerObjectives} required />
              </div>
              <div>
                <Label htmlFor="skills">Skills (comma-separated)</Label>
                <Input id="skills" name="skills" defaultValue={defaultLinkedInData.skills.join(', ')} required />
              </div>
              <div>
                <Label htmlFor="projects">Projects (JSON format)</Label>
                <Textarea id="projects" name="projects" rows={8} defaultValue={JSON.stringify(defaultLinkedInData.projects, null, 2)} required />
              </div>
              <SubmitButton />
            </form>
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Generated Profile Sections</h2>
              {generatedProfile ? (
                 <Accordion type="multiple" className="w-full">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>Profile Summary</AccordionTrigger>
                      <AccordionContent>
                        <ProfileSection title="Profile Summary" content={generatedProfile.profileSummary} />
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                      <AccordionTrigger>Experience Section</AccordionTrigger>
                      <AccordionContent>
                        <ProfileSection title="Experience Section" content={generatedProfile.experienceSection} />
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                      <AccordionTrigger>Skills Section</AccordionTrigger>
                      <AccordionContent>
                        <ProfileSection title="Skills Section" content={generatedProfile.skillsSection} />
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                      <AccordionTrigger>Projects Section</AccordionTrigger>
                      <AccordionContent>
                        <ProfileSection title="Projects Section" content={generatedProfile.projectsSection} />
                      </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="item-5">
                      <AccordionTrigger>About Section</AccordionTrigger>
                      <AccordionContent>
                        <ProfileSection title="About Section" content={generatedProfile.aboutSection} />
                      </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="item-6">
                      <AccordionTrigger>Career Objectives Section</AccordionTrigger>
                      <AccordionContent>
                        <ProfileSection title="Career Objectives" content={generatedProfile.careerObjectivesSection} />
                      </AccordionContent>
                    </AccordionItem>
                </Accordion>
              ) : (
                <div className="flex items-center justify-center h-full border rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground p-4 text-center">Your generated profile sections will appear here.</p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
