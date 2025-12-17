import Image from 'next/image';
import { professionalBio, skills, projects } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

  return (
    <div className="flex flex-col gap-12 md:gap-20 py-12">
      <section id="hero" className="container text-center">
        <Badge variant="outline" className="mb-4 text-sm">AI/ML Engineer</Badge>
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter mb-4">
          {professionalBio.name}
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8">
          {professionalBio.brandingStatement}
        </p>
        <div className="flex justify-center items-center gap-4">
          <Button asChild>
            <Link href="#projects">View My Work <ArrowRight className="ml-2" /></Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/resume-builder">Generate CV <ArrowRight className="ml-2" /></Link>
          </Button>
        </div>
      </section>

      <section id="about" className="container grid md:grid-cols-5 gap-12 items-start">
        <div className="md:col-span-3">
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            {professionalBio.about}
          </p>
          <h3 className="text-xl font-semibold mb-2">Career Objectives</h3>
          <p className="text-muted-foreground leading-relaxed">
            {professionalBio.careerObjectives}
          </p>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-3xl font-bold mb-4">Skills</h2>
          <div className="space-y-4">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-sm text-muted-foreground">{skill.level}%</span>
                </div>
                <Progress value={skill.level} aria-label={`${skill.name} proficiency`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="container">
        <h2 className="text-3xl font-bold text-center mb-8">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const projectImage = getImage(project.imagePlaceholderId);
            return (
              <Card key={project.id} className="flex flex-col">
                {projectImage && (
                  <Image
                    src={projectImage.imageUrl}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="rounded-t-lg object-cover"
                    data-ai-hint={projectImage.imageHint}
                  />
                )}
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{project.description}</CardDescription>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" asChild>
                    <Link href={project.liveDemoUrl} target="_blank">Live Demo</Link>
                  </Button>
                  <Button variant="ghost" asChild>
                    <Link href={project.githubUrl} target="_blank">
                      <Github className="mr-2"/> GitHub
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>

      <section id="contact" className="container text-center py-16">
        <Card className="max-w-2xl mx-auto p-8">
            <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
            <p className="max-w-xl mx-auto text-muted-foreground mb-8">
              I'm currently seeking new opportunities. Feel free to reach out for collaborations or just to say hi!
            </p>
            <div className="flex justify-center items-center flex-wrap gap-6">
              <a href={`mailto:${professionalBio.contact.email}`} className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail /> {professionalBio.contact.email}
              </a>
              <a href={professionalBio.contact.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Linkedin /> LinkedIn
              </a>
              <a href={professionalBio.contact.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Github /> GitHub
              </a>
            </div>
        </Card>
      </section>
    </div>
  );
}
