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

const navLinks = [
    { name: 'Home', section: 'home' },
    { name: 'About', section: 'about' },
    { name: 'Resume', section: 'resume' },
    { name: 'Portfolio', section: 'portfolio' },
    { name: 'AI Tools', section: 'ai-tools' },
    { name: 'Contact', section: 'contact' },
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
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={`#${item.section}`}
              onClick={(e) => handleNavClick(e, item.section)}
              className={cn(
                'transition-colors hover:text-primary',
                 activeSection === item.section ? 'text-primary' : 'text-foreground/80'
              )}
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Mobile Navigation */}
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
              <nav className="flex flex-col gap-6 text-lg">
                {navLinks.map((item) => (
                  <a
                    key={item.name}
                    href={`#${item.section}`}
                    onClick={(e) => handleNavClick(e, item.section)}
                    className={cn(
                      'transition-colors hover:text-primary',
                       activeSection === item.section ? 'text-primary font-semibold' : 'text-foreground/80'
                    )}
                  >
                    {item.name}
                  </a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
