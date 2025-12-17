'use client';
import Image from 'next/image';
import { professionalBio, skills, experience, projects } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Book, Briefcase, Code, Eye, Github, Linkedin, Mail, Send, FileText, Phone, MapPin, Sparkles, Presentation, FileCheck2 } from 'lucide-react';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

  return (
    <div className="p-4 sm:p-6 md:p-12 md:py-8 max-w-[75rem] mx-auto">
      <article>
        <section id="home" className="flex flex-col md:flex-row items-center justify-between min-h-[calc(100vh-80px)] py-16">
          <div className="md:w-1/2 space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold">
              Hi, I'm <span className="text-primary">{professionalBio.name}</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">{professionalBio.title}</p>
            <p className="text-lg text-muted-foreground">
              {professionalBio.brandingStatement}
            </p>
            <div className="flex gap-4 pt-4">
              <Button asChild>
                <Link href="#contact">
                  Contact Me <Mail className="ml-2"/>
                </Link>
              </Button>
               <Button asChild variant="outline">
                <Link href="#resume">
                  My Resume <FileText className="ml-2"/>
                </Link>
              </Button>
            </div>
            <div className="flex pt-6 gap-4">
                <Button asChild variant="outline" size="icon">
                  <Link href={professionalBio.contact.linkedin} target="_blank">
                    <Linkedin size={18} />
                  </Link>
                </Button>
                 <Button asChild variant="outline" size="icon">
                  <Link href={professionalBio.contact.github} target="_blank">
                    <Github size={18} />
                  </Link>
                </Button>
                 <Button asChild variant="outline" size="icon">
                    <a href={`mailto:${professionalBio.contact.email}`}>
                      <Mail size={18} />
                    </a>
                  </Button>
              </div>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
            <div className="relative">
                <div className="w-[250px] h-[250px] md:w-[400px] md:h-[400px] rounded-full bg-primary/20 border-8 border-primary/50 flex items-center justify-center overflow-hidden">
                    <span className="text-8xl md:text-9xl font-bold text-primary">{professionalBio.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-16">
          <h2 className="text-3xl font-bold mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="font-semibold text-xl mb-2">Who am I?</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {professionalBio.about}
              </p>
              <h3 className="font-semibold text-xl mb-2">My Career Objectives</h3>
              <p className="text-muted-foreground leading-relaxed">
                {professionalBio.careerObjectives}
              </p>
            </div>
            <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-4">
                  <Code className="text-primary"/> Skills
                </h3>
                <ul className="flex flex-wrap gap-4">
                  {skills.map((skill, index) => (
                    <li key={index}>
                      <Badge variant="secondary" className="text-md px-4 py-2 rounded-lg">{skill.name}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
          </div>
        </section>
        
        <section id="resume" className="py-16">
            <h2 className="text-3xl font-bold mb-12 text-center">Resume</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-4">
                  <Briefcase className="text-primary"/> Experience
                </h3>
                <ol className="relative border-l-2 border-primary/20 space-y-12">
                  {experience.map((exp, index) => (
                    <li key={index} className="ml-8">
                       <span className="absolute flex items-center justify-center w-6 h-6 bg-primary/20 rounded-full -left-3 ring-4 ring-background">
                        <Briefcase className="w-4 h-4 text-primary"/>
                      </span>
                      <h4 className="font-semibold text-lg">{exp.role}</h4>
                      <p className="text-sm text-primary font-medium">{exp.company}</p>
                      <p className="text-xs text-muted-foreground my-1">{exp.period}</p>
                      <p className="text-muted-foreground text-sm">{exp.description}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-4">
                  <Book className="text-primary"/> Education
                </h3>
                <ol className="relative border-l-2 border-primary/20 space-y-12">
                    <li className="ml-8">
                       <span className="absolute flex items-center justify-center w-6 h-6 bg-primary/20 rounded-full -left-3 ring-4 ring-background">
                        <Book className="w-4 h-4 text-primary"/>
                      </span>
                      <h4 className="font-semibold text-lg">Software Engineering</h4>
                      <p className="text-sm text-primary font-medium">WeThinkCode__</p>
                      <p className="text-xs text-muted-foreground my-1">2023 - 2024</p>
                    </li>
                    <li className="ml-8">
                       <span className="absolute flex items-center justify-center w-6 h-6 bg-primary/20 rounded-full -left-3 ring-4 ring-background">
                        <Book className="w-4 h-4 text-primary"/>
                      </span>
                      <h4 className="font-semibold text-lg">BSC(Microbiology, BioChemisty & Genetics)</h4>
                      <p className="text-sm text-primary font-medium">University Of Kwa-Zulu Natal</p>
                      <p className="text-xs text-muted-foreground my-1">2016 - Pending</p>
                    </li>
                </ol>
              </div>
            </div>
          </section>

        <section id="portfolio" className="py-16">
          <h2 className="text-3xl font-bold mb-12 text-center">Portfolio</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => {
              const projectImage = getImage(project.imagePlaceholderId);
              return (
                <Card key={project.id} className="bg-secondary/50 group flex flex-col overflow-hidden">
                  <div className="relative overflow-hidden">
                     {projectImage && (
                      <Image
                        src={projectImage.imageUrl}
                        alt={project.title}
                        width={600}
                        height={400}
                        className="rounded-t-lg object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={projectImage.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 gap-4">
                      <Button asChild variant="outline">
                        <Link href={project.liveDemoUrl} target='_blank'>
                          <Eye className="mr-2"/> View
                        </Link>
                      </Button>
                       <Button asChild variant="outline">
                        <Link href={project.githubUrl} target='_blank'>
                          <Github className="mr-2"/> Source
                        </Link>
                      </Button>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map(tag => <Badge key={tag} variant="outline">{tag}</Badge>)}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription>{project.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section id="ai-tools" className="py-16">
          <h2 className="text-3xl font-bold mb-12 text-center">AI Tools</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-secondary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><FileText /> ATS Resume Builder</CardTitle>
                <CardDescription>Generate an ATS-optimized resume tailored for AI/ML roles.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild><Link href="/resume-builder">Get Started</Link></Button>
              </CardContent>
            </Card>
            <Card className="bg-secondary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Linkedin /> LinkedIn Profile Generator</CardTitle>
                <CardDescription>Craft a compelling LinkedIn profile optimized for AI/ML roles.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild><Link href="/linkedin-profile">Get Started</Link></Button>
              </CardContent>
            </Card>
            <Card className="bg-secondary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Presentation /> Presentation Generator</CardTitle>
                <CardDescription>Generate a 7-minute presentation with voice-over from your notes.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild><Link href="/presentation-generator">Get Started</Link></Button>
              </CardContent>
            </Card>
             <Card className="bg-secondary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><FileCheck2 /> Job Application Strategy</CardTitle>
                <CardDescription>Track and analyze your job application performance.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild><Link href="/job-strategy">View Dashboard</Link></Button>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="contact" className="py-16">
          <h2 className="text-3xl font-bold mb-12 text-center">Contact Me</h2>
          <Card className="max-w-3xl mx-auto p-8 bg-secondary/50">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-center">
                <div className="flex flex-col items-center">
                  <MapPin className="text-primary mb-2"/>
                  <h4 className="font-semibold">Location</h4>
                  <p className="text-sm text-muted-foreground">{professionalBio.contact.location}</p>
                </div>
                <div className="flex flex-col items-center">
                  <Mail className="text-primary mb-2"/>
                  <h4 className="font-semibold">Email</h4>
                  <a href={`mailto:${professionalBio.contact.email}`} className="text-sm text-muted-foreground hover:text-primary">{professionalBio.contact.email}</a>
                </div>
                <div className="flex flex-col items-center">
                  <Phone className="text-primary mb-2"/>
                  <h4 className="font-semibold">Phone</h4>
                  <a href={`tel:${professionalBio.contact.phone}`} className="text-sm text-muted-foreground hover:text-primary">{professionalBio.contact.phone}</a>
                </div>
            </div>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" placeholder="Full name" className="bg-background p-4 rounded-lg focus:ring-primary focus:ring-2 outline-none" required />
              <input type="email" placeholder="Email address" className="bg-background p-4 rounded-lg focus:ring-primary focus:ring-2 outline-none" required />
              <textarea placeholder="Your message" rows={5} className="md:col-span-2 bg-background p-4 rounded-lg focus:ring-primary focus:ring-2 outline-none" required></textarea>
              <div className="md:col-span-2 flex justify-end">
                 <Button type="submit" size="lg">
                  <Send className="mr-2"/> Send Message
                </Button>
              </div>
            </form>
          </Card>
        </section>
      </article>
    </div>
  );
}
