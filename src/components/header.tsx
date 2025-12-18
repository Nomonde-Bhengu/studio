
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
import { usePathname } from 'next/navigation';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';

const mainNavLinks = [
    { name: 'Home', section: 'home' },
    { name: 'About', section: 'about' },
    { name: 'Resume', section: 'resume' },
    { name: 'Projects', section: 'projects' },
    { name: 'Contact', section: 'contact' },
];

const aiToolsLinks = [
  { name: 'Resume Builder', href: '/resume-builder' },
  { name: 'LinkedIn Profile', href: '/linkedin-profile' },
  { name: 'Presentation Generator', href: '/presentation-generator' },
  { name: 'Job Strategy', href: '/job-strategy' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isMainPage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      if (isMainPage) {
        let currentSection = 'home';
        mainNavLinks.forEach(link => {
          const section = document.getElementById(link.section);
          if (section && window.scrollY >= section.offsetTop - 100) {
            currentSection = link.section;
          }
        });
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMainPage]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, section: string) => {
    e.preventDefault();
    setActiveSection(section);
    setIsOpen(false);
    if (isMainPage) {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `/#${section}`;
    }
  };
  
  const renderMainLinks = (isMobile = false) => mainNavLinks.map((item) => {
    return (
      <a
        key={item.name}
        href={`#${item.section}`}
        onClick={(e) => handleNavClick(e, item.section)}
        className={cn(
          'transition-colors hover:text-primary',
          isMainPage && activeSection === item.section ? 'text-primary' : 'text-foreground/80',
          isMobile && 'text-lg',
          !isMobile && 'text-sm font-medium'
        )}
      >
        {item.name}
      </a>
    );
  });

  const renderAIToolsLinks = (isMobile = false) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className={cn(
          'transition-colors hover:text-primary',
           !isMainPage && pathname.startsWith('/#') ? 'text-primary' : 'text-foreground/80',
           isMobile && 'text-lg w-full justify-start',
           !isMobile && 'text-sm font-medium'
        )}>AI Tools</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {aiToolsLinks.map(link => (
          <DropdownMenuItem key={link.name} asChild>
            <Link href={link.href}>{link.name}</Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );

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
          {renderMainLinks()}
          {renderAIToolsLinks()}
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
                {renderMainLinks(true)}
                {renderAIToolsLinks(true)}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
