'use client';
import Image from 'next/image';
import { professionalBio, skills, experience } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Book, Briefcase, Eye, Github, Linkedin, Mail, Send, SquareArrowOutUpRight, FileText, BotMessageSquare, BarChart3 } from 'lucide-react';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';
import { useState } from 'react';
import Header from '@/components/header';
import { projects } from '@/lib/data';

export default function Home() {
  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);
  const [activeSection, setActiveSection] = useState('about');
  
  const navLinks = [
    { name: 'About', section: 'about', href: '#about' },
    { name: 'Resume', section: 'resume', href: '#resume' },
    { name: 'Portfolio', section: 'portfolio', href: '#portfolio' },
    { name: 'Contact', section: 'contact', href: '#contact' },
    { name: 'AI Tools', section: 'ai-tools', href: '#ai-tools' },
  ]

  const aiTools = [
    {
      title: 'ATS Resume Builder',
      description: 'Generate an ATS-friendly resume to get past automated screening.',
      href: '/resume-builder',
      icon: <FileText size={24} className="text-primary"/>
    },
    {
      title: 'LinkedIn Profile Generator',
      description: 'Craft a compelling LinkedIn profile that stands out to recruiters.',
      href: '/linkedin-profile',
      icon: <Linkedin size={24} className="text-primary"/>
    },
    {
      title: 'Presentation AI',
      description: 'Create engaging presentations with AI-generated scripts and narration.',
      href: '/presentation-generator',
      icon: <BotMessageSquare size={24} className="text-primary"/>
    },
    {
      title: 'Job Strategy Dashboard',
      description: 'Track your application progress and analyze your job search strategy.',
      href: '/job-strategy',
      icon: <BarChart3 size={24} className="text-primary"/>
    }
  ];

  return (
    <>
      <Header navLinks={navLinks} activeSection={activeSection} setActiveSection={setActiveSection}/>
      <div className="p-4 sm:p-6 md:p-12 md:py-8 max-w-[75rem] mx-auto">
        <article>
          <section id="about" className="py-8 mb-16">
            <h2 className="text-3xl font-bold mb-6 text-primary relative inline-block">
              About Me
              <span className="absolute bottom-[-5px] left-0 w-1/2 h-1 bg-primary"></span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
              {professionalBio.about}
            </p>
             <h3 className="text-2xl font-semibold mb-4">Career Objectives</h3>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {professionalBio.careerObjectives}
            </p>
          </section>
          
          <section id="resume" className="py-8 mb-16">
            <h2 className="text-3xl font-bold mb-12 text-primary relative inline-block">
              Resume
              <span className="absolute bottom-[-5px] left-0 w-1/2 h-1 bg-primary"></span>
            </h2>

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
                  <Book className="text-primary"/> Skills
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

          <section id="portfolio" className="py-8 mb-16">
            <h2 className="text-3xl font-bold mb-12 text-primary relative inline-block">
              Portfolio
              <span className="absolute bottom-[-5px] left-0 w-1/2 h-1 bg-primary"></span>
            </h2>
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
          
           <section id="ai-tools" className="py-8 mb-16">
            <h2 className="text-3xl font-bold mb-12 text-primary relative inline-block">
              AI Career Tools
              <span className="absolute bottom-[-5px] left-0 w-1/2 h-1 bg-primary"></span>
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {aiTools.map((tool) => (
                <Link key={tool.title} href={tool.href}>
                  <Card className="bg-secondary/50 hover:bg-secondary/70 transition-colors h-full">
                    <CardHeader className="flex flex-row items-center gap-4">
                      {tool.icon}
                      <CardTitle className='text-xl'>{tool.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{tool.description}</CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          <section id="contact" className="py-8 mb-16">
            <h2 className="text-3xl font-bold mb-12 text-primary relative inline-block">
              Contact
              <span className="absolute bottom-[-5px] left-0 w-1/2 h-1 bg-primary"></span>
            </h2>
            <Card className="p-8 bg-secondary/50">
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
    </>
  );
}
