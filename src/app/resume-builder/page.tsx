'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { buildResume } from './actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { defaultResumeData } from '@/lib/data';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Clipboard, Download, Loader2, Sparkles, FileText } from 'lucide-react';

const initialState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="animate-spin" /> : <><Sparkles className="mr-2" /> Generate Resume</>}
    </Button>
  );
}

export default function ResumeBuilderPage() {
  const [state, formAction] = useActionState(buildResume, initialState);
  const { toast } = useToast();
  const [generatedResume, setGeneratedResume] = useState('');

  useEffect(() => {
    if (state.message === 'success' && state.resume) {
      setGeneratedResume(state.resume);
      toast({ title: 'Success!', description: 'Your ATS-optimized resume has been generated.' });
    } else if (state.message && state.message !== 'success') {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  const handleCopy = () => {
    if (!generatedResume) return;
    navigator.clipboard.writeText(generatedResume);
    toast({ title: 'Copied!', description: 'Resume content copied to clipboard.' });
  };

  const handleDownload = () => {
    if (!generatedResume) return;
    const blob = new Blob([generatedResume], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ats-resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container py-12">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><FileText /> ATS Resume Builder</CardTitle>
          <CardDescription>
            Fill in your details and let our AI generate an ATS-optimized resume tailored for AI/ML roles.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-8">
            <form action={formAction} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" defaultValue={defaultResumeData.name} required />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" defaultValue={defaultResumeData.email} required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phoneNumber">Phone Number</Label>
                  <Input id="phoneNumber" name="phoneNumber" defaultValue={defaultResumeData.phoneNumber} required />
                </div>
                <div>
                  <Label htmlFor="linkedinProfile">LinkedIn Profile URL</Label>
                  <Input id="linkedinProfile" name="linkedinProfile" defaultValue={defaultResumeData.linkedinProfile} required />
                </div>
              </div>
              <div>
                <Label htmlFor="githubProfile">GitHub Profile URL</Label>
                <Input id="githubProfile" name="githubProfile" defaultValue={defaultResumeData.githubProfile} required />
              </div>
              <div>
                <Label htmlFor="careerObjectives">Career Objectives</Label>
                <Textarea id="careerObjectives" name="careerObjectives" defaultValue={defaultResumeData.careerObjectives} required />
              </div>
              <div>
                <Label htmlFor="skills">Skills (comma-separated)</Label>
                <Input id="skills" name="skills" defaultValue={defaultResumeData.skills.join(', ')} required />
              </div>
              <div>
                <Label htmlFor="experience">Experience (JSON format)</Label>
                <Textarea id="experience" name="experience" rows={8} defaultValue={JSON.stringify(defaultResumeData.experience, null, 2)} required />
              </div>
              <div>
                <Label htmlFor="projects">Projects (JSON format)</Label>
                <Textarea id="projects" name="projects" rows={8} defaultValue={JSON.stringify(defaultResumeData.projects, null, 2)} required />
              </div>
              <SubmitButton />
            </form>
            <div className="flex flex-col">
              <Label>Generated Resume</Label>
              <div className="relative flex-grow mt-2">
                <Textarea
                  readOnly
                  value={generatedResume || 'Your generated resume will appear here...'}
                  className="h-full resize-none bg-muted/50"
                  aria-label="Generated Resume"
                />
                {generatedResume && (
                  <div className="absolute top-2 right-2 flex gap-2">
                    <Button variant="ghost" size="icon" onClick={handleCopy} title="Copy to clipboard">
                      <Clipboard className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={handleDownload} title="Download as .txt">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
