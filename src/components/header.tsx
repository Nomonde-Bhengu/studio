
'use client';

import Link from 'next/link';
import { BrainCircuit, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from './ui/button';
import { useEffect, useState } from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';

const navLinks = [
    { name: 'Home', section: 'home' },
    { name: 'About', section: 'about' },
    { name: 'Resume', section: 'resume' },
    { name: 'Projects', section: 'projects' },
    { name: 'Contact', section: 'contact' },
    { name: 'AI Tools', section: 'ai-tools' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      let currentSection = 'home';
      navLinks.forEach(link => {
        const section = document.getElementById(link.section);
        if (section && window.scrollY >= section.offsetTop - 100) {
          currentSection = link.section;
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, section: string) => {
    e.preventDefault();
    setActiveSection(section);
    setIsOpen(false);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const renderNavLinks = (isMobile = false) => navLinks.map((item) => {
    if (item.section === 'ai-tools') {
      return (
        <DropdownMenu key={item.name}>
          <DropdownMenuTrigger
            className={cn(
              'transition-colors hover:text-primary',
              activeSection.startsWith('ai-') ? 'text-primary' : 'text-foreground/80',
              isMobile ? 'text-lg text-left w-full' : 'text-sm font-medium'
            )}
          >
            {item.name}
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem asChild>
              <Link href="/resume-builder">ATS Resume Builder</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/linkedin-profile">LinkedIn Profile Generator</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/presentation-generator">Presentation Generator</Link>
            </DropdownMenuItem>
             <DropdownMenuItem asChild>
              <Link href="/job-strategy">Job Application Strategy</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }
    return (
      <a
        key={item.name}
        href={`#${item.section}`}
        onClick={(e) => handleNavClick(e, item.section)}
        className={cn(
          'transition-colors hover:text-primary',
          activeSection === item.section ? 'text-primary' : 'text-foreground/80',
          isMobile && activeSection === item.section && 'font-semibold',
          isMobile && 'text-lg',
          !isMobile && 'text-sm font-medium'
        )}
      >
        {item.name}
      </a>
    );
  });

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-all duration-300",
      isScrolled ? "border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60" : "bg-transparent"
    )}>
      <div className="container flex h-20 max-w-screen-xl items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <BrainCircuit className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold sm:inline-block">Nomonde Bhengu</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          {renderNavLinks()}
        </nav>

        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <Link href="/" className="mr-6 flex items-center space-x-2 mb-8" onClick={() => setIsOpen(false)}>
                <BrainCircuit className="h-6 w-6 text-primary" />
                <span className="font-bold">Nomonde Bhengu</span>
              </Link>
              <nav className="flex flex-col gap-6">
                {renderNavLinks(true)}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

    