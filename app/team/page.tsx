'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CTA from '../components/CTA';
import { Users, Loader2 } from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string | null;
  order: number;
}

export default function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/team')
      .then(res => res.json())
      .then(data => {
        setMembers(Array.isArray(data) ? data : []);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8 }
  } as const;

  return (
    <div className="bg-surface selection:bg-secondary/30">
      <Navbar />
      
      <main className="pt-32">
        {/* Hero Section */}
        <section className="px-margin-desktop mb-24">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.span 
              initial={{ opacity: 0, letterSpacing: "0.2em" }}
              animate={{ opacity: 1, letterSpacing: "0.5em" }}
              className="font-hanken text-label-md uppercase text-secondary block"
            >
              The Artisans
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-bodoni text-display-lg text-primary tracking-tighter"
            >
              Meet the Visionaries Behind Alina Event
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="font-hanken text-body-lg text-on-surface-variant leading-relaxed"
            >
              A collective of dreamers, designers, and logistics masters dedicated to 
              turning your most ambitious visions into breathtaking realities.
            </motion.p>
          </div>
        </section>

        {/* Team Grid */}
        <section className="px-margin-desktop py-section-gap bg-surface-container-low relative overflow-hidden">
           {/* Decorative elements */}
           <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/5 skew-x-12 transform origin-top translate-x-1/2 pointer-events-none" />

          <div className="max-w-7xl mx-auto">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-32 space-y-4">
                <Loader2 size={48} className="text-secondary animate-spin" />
                <p className="font-hanken text-label-md uppercase tracking-widest opacity-50">Gathering the team...</p>
              </div>
            ) : members.length === 0 ? (
              <div className="text-center py-32 space-y-4">
                <p className="font-hanken text-on-surface-variant opacity-50 italic">Our team is currently preparing for the next grand event.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {members.map((member, index) => (
                  <motion.div 
                    key={member.id}
                    {...fadeIn}
                    transition={{ ...fadeIn.transition, delay: index * 0.1 }}
                    className="group"
                  >
                    <div className="relative aspect-[3/4] rounded-[40px] overflow-hidden mb-8 shadow-xl group-hover:shadow-2xl transition-all duration-500">
                      {member.imageUrl ? (
                        <img 
                          src={member.imageUrl} 
                          alt={member.name}
                          className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full bg-primary/5 flex items-center justify-center text-primary/20">
                          <Users size={64} />
                        </div>
                      )}
                      
                      {/* Overlay on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10 text-on-primary">
                        <p className="font-hanken text-sm leading-relaxed line-clamp-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          {member.bio}
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-2 px-4">
                      <h3 className="font-bodoni text-headline-md text-primary">{member.name}</h3>
                      <p className="font-hanken text-label-md uppercase tracking-widest text-secondary font-bold">
                        {member.role}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </div>
  );
}
