
'use client';

import { defaultResumeData } from '@/lib/data';
import { generateATSResume } from '@/ai/flows/ats-resume-generator';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useState } from 'react';
import jsPDF from 'jspdf';
import { Loader2, Download, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ResumePage() {
  const [loading, setLoading] = useState(true);
  const [resumeText, setResumeText] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    async function fetchResume() {
      try {
        const result = await generateATSResume(defaultResumeData);
        if (result && result.resume) {
          setResumeText(result.resume);
        } else {
          toast({
            title: 'Error',
            description: 'Failed to generate resume content.',
            variant: 'destructive',
          });
        }
      } catch (error) {
        console.error(error);
        toast({
          title: 'Error',
          description: 'An unexpected error occurred while generating the resume.',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    }
    fetchResume();
  }, [toast]);

  const handleDownloadPdf = () => {
    if (!resumeText) return;
    const doc = new jsPDF();
    
    // Set properties
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(10);
    
    // Add content
    const lines = doc.splitTextToSize(resumeText, 180); // 180 is the width of the text block
    doc.text(lines, 15, 20);
    
    // Save the PDF
    doc.save('Nomonde-Bhengu-Resume.pdf');
  };

  return (
    <div className="container py-12">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText /> Download Your Resume
          </CardTitle>
          <CardDescription>
            Your ATS-optimized resume is ready. Click the button below to download it as a PDF.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-4 min-h-[200px]">
          {loading ? (
            <>
              <Loader2 className="h-8 w-8 animate-spin" />
              <p className="text-muted-foreground">Generating your resume...</p>
            </>
          ) : (
            <Button onClick={handleDownloadPdf} size="lg">
              <Download className="mr-2" /> Download PDF
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
