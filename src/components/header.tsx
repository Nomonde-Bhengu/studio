'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from './ui/button';
import { Menu } from 'lucide-react';
import { useState } from 'react';

export default function Header({ navLinks, activeSection, setActiveSection }: { navLinks: {name: string, section: string}[], activeSection: string, setActiveSection: (section: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <BrainCircuit className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block">CareerCraft AI</span>
        </Link>
        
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
                <span className="font-bold">CareerCraft AI</span>
              </Link>
              <nav className="flex flex-col gap-6 text-lg">
                {navLinks.map((item) => (
                  <a
                    key={item.name}
                    href={`#${item.section}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveSection(item.section);
                      setIsOpen(false);
                      document.getElementById(item.section)?.scrollIntoView({ behavior: 'smooth' });
                    }}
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
