'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { buildPresentation } from './actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { defaultPresentationData } from '@/lib/data';
import { useEffect, useState, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Presentation as PresentationIcon, Sparkles, Volume2 } from 'lucide-react';

const initialState = { message: '' };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="animate-spin" /> : <><Sparkles className="mr-2" /> Generate Presentation</>}
    </Button>
  );
}

export default function PresentationGeneratorPage() {
  const [state, formAction] = useActionState(buildPresentation, initialState);
  const { toast } = useToast();
  const [generatedScript, setGeneratedScript] = useState('');
  const [audioDataUri, setAudioDataUri] = useState('');
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (state.message === 'success' && state.presentation) {
      setGeneratedScript(state.presentation.script);
      setAudioDataUri(state.presentation.audio);
      toast({ title: 'Success!', description: 'Your presentation script and audio have been generated.' });
    } else if (state.message && state.message !== 'success') {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  useEffect(() => {
    if (audioDataUri && audioRef.current) {
      audioRef.current.src = audioDataUri;
    }
  }, [audioDataUri]);

  return (
    <div className="container py-12">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><PresentationIcon /> Presentation AI</CardTitle>
          <CardDescription>
            Generate a script and synthesized voiceover for your 7-minute capstone showcase presentation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-8">
            <form action={formAction} className="space-y-4">
              <div>
                <Label htmlFor="personalIntroduction">Personal Introduction & Technical Background</Label>
                <Textarea id="personalIntroduction" name="personalIntroduction" rows={4} defaultValue={defaultPresentationData.personalIntroduction} required />
              </div>
              <div>
                <Label htmlFor="projectHighlights">Project Highlights & Technical Deep-Dives</Label>
                <Textarea id="projectHighlights" name="projectHighlights" rows={5} defaultValue={defaultPresentationData.projectHighlights} required />
              </div>
              <div>
                <Label htmlFor="capstoneFunctionality">Demonstration of Capstone Functionality</Label>
                <Textarea id="capstoneFunctionality" name="capstoneFunctionality" rows={5} defaultValue={defaultPresentationData.capstoneFunctionality} required />
              </div>
              <div>
                <Label htmlFor="futureLearningPlans">Future Learning & Development Plans</Label>
                <Textarea id="futureLearningPlans" name="futureLearningPlans" rows={4} defaultValue={defaultPresentationData.futureLearningPlans} required />
              </div>
              <SubmitButton />
            </form>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold flex items-center gap-2 mb-2"><Volume2 /> Audio Narration</h3>
                <div className="bg-muted/50 p-4 rounded-lg">
                  {audioDataUri ? (
                    <audio ref={audioRef} controls className="w-full">
                      Your browser does not support the audio element.
                    </audio>
                  ) : (
                    <p className="text-sm text-muted-foreground text-center">Generated audio will appear here.</p>
                  )}
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Generated Script</h3>
                <Textarea
                  readOnly
                  value={generatedScript || 'Your generated script will appear here...'}
                  rows={18}
                  className="resize-none"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
