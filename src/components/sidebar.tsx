
'use client';
import Image from 'next/image';
import { professionalBio } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Linkedin, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import Link from 'next/link';

const Sidebar = () => {
    return (
        <aside className="hidden md:block w-[20rem] bg-secondary/30 p-8 border-r fixed h-full">
            <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                    <Image
                        src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500&h=500&fit=crop&crop=faces"
                        alt={professionalBio.name}
                        width={150}
                        height={150}
                        className="rounded-full object-cover border-4 border-primary/50"
                    />
                    <Badge className="absolute bottom-2 right-2">{professionalBio.title}</Badge>
                </div>
                <h1 className="text-2xl font-bold">{professionalBio.name}</h1>

                <div className="w-full my-8">
                  <Separator />
                </div>
                
                <div className="text-left space-y-4 text-sm w-full">
                  <div className="flex items-start gap-4">
                    <div className="bg-secondary p-3 rounded-lg text-primary"><Mail size={16}/></div>
                    <div>
                      <p className="text-muted-foreground text-xs">Email</p>
                      <a href={`mailto:${professionalBio.contact.email}`} className="hover:text-primary transition-colors">{professionalBio.contact.email}</a>
                    </div>
                  </div>
                   <div className="flex items-start gap-4">
                    <div className="bg-secondary p-3 rounded-lg text-primary"><Phone size={16}/></div>
                    <div>
                      <p className="text-muted-foreground text-xs">Phone</p>
                      <a href={`tel:${professionalBio.contact.phone}`} className="hover:text-primary transition-colors">{professionalBio.contact.phone}</a>
                    </div>
                  </div>
                   <div className="flex items-start gap-4">
                    <div className="bg-secondary p-3 rounded-lg text-primary"><Calendar size={16}/></div>
                    <div>
                      <p className="text-muted-foreground text-xs">Birthday</p>
                      <p>{professionalBio.contact.birthday}</p>
                    </div>
                  </div>
                   <div className="flex items-start gap-4">
                    <div className="bg-secondary p-3 rounded-lg text-primary"><MapPin size={16}/></div>
                    <div>
                      <p className="text-muted-foreground text-xs">Location</p>
                      <p>{professionalBio.contact.location}</p>
                    </div>
                  </div>
                </div>

                 <div className="w-full my-8">
                  <Separator />
                </div>

                <div className="flex justify-center gap-4">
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
                </div>

            </div>
        </aside>
    );
}

export default Sidebar;
