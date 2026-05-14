'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CTA from '../components/CTA';
import { Star, Sparkles, Calendar } from 'lucide-react';

export default function WeddingPlanningPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  } as const;

  const services = [
    {
      title: "Design & Scenography",
      icon: <Sparkles />,
      desc: "We don't just decorate; we build worlds. From custom floor plans to bespoke floral installations, every visual element is curated to tell your unique love story."
    },
    {
      title: "Logistics & Planning",
      icon: <Calendar />,
      desc: "Flawless execution requires precision. We manage every contract, vendor, and timeline detail so you can remain fully present in your celebration."
    },
    {
      title: "Guest Experience",
      icon: <Star />,
      desc: "The magic is in the details. From personalized welcome gifts to seamless transportation, we ensure your guests feel as celebrated as you are."
    }
  ];

  return (
    <div ref={containerRef} className="bg-surface selection:bg-secondary/30">
      <Navbar />
      
      <main>
        {/* Immersive Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <motion.div 
            style={{ scale: heroScale, opacity: heroOpacity }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img 
              src="/images/wedding_ballroom.png" 
              alt="Opulent Wedding Reception"
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          <div className="relative z-20 text-center px-margin-desktop max-w-5xl">
            <motion.span 
              initial={{ opacity: 0, letterSpacing: "0.2em" }}
              animate={{ opacity: 1, letterSpacing: "0.5em" }}
              transition={{ duration: 1 }}
              className="font-hanken text-label-md uppercase text-on-primary mb-8 block"
            >
              The Art of Celebration
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="font-bodoni text-display-lg md:text-[100px] text-on-primary leading-tight mb-8 tracking-tighter"
            >
              Bespoke Wedding <br /> <span className="italic">Planning & Design</span>
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex justify-center"
            >
              <div className="w-px h-24 bg-secondary-fixed/50 animate-pulse" />
            </motion.div>
          </div>
        </section>

        {/* Narrative Section */}
        <section className="px-margin-desktop py-section-gap">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 space-y-12">
              <motion.div {...fadeIn}>
                <h2 className="font-bodoni text-headline-lg font-semibold text-2xl text-primary mb-8 leading-tight">
                  Elegance delivered flawlessly
                </h2>
                <p className="font-hanken text-body-lg text-on-surface-variant leading-loose mb-8">
                  Alina Luxury Events are the planners of choice for clients who desire a genuinely bespoke event. 
                  We believe that luxury is not just what you see, but how you feel throughout the journey.
                </p>
                <div className="flex gap-16 border-t border-secondary/10 pt-12">
                  <div className="space-y-2">
                    <span className="block font-bodoni text-display-sm text-secondary">01</span>
                    <span className="font-hanken text-[10px] uppercase tracking-widest opacity-50">Consultation</span>
                  </div>
                  <div className="space-y-2">
                    <span className="block font-bodoni text-display-sm text-secondary">02</span>
                    <span className="font-hanken text-[10px] uppercase tracking-widest opacity-50">Design</span>
                  </div>
                  <div className="space-y-2">
                    <span className="block font-bodoni text-display-sm text-secondary">03</span>
                    <span className="font-hanken text-[10px] uppercase tracking-widest opacity-50">Execution</span>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <div className="lg:col-span-7 grid grid-cols-2 gap-8">
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="aspect-3/4 rounded-full overflow-hidden mt-20"
              >
                <img src="/images/wedding_hero.png" alt="Wedding Portrait" className="w-full h-full object-cover" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: -40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="aspect-[3/4] rounded-full overflow-hidden"
              >
                <img src="/images/wedding_detail.png" alt="Table Setting" className="w-full h-full object-cover" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pillars Section */}
        <section className="bg-surface-container-low py-section-gap px-margin-desktop">
          <div className="max-w-7xl mx-auto">
            <motion.div {...fadeIn} className="text-center mb-24">
              <span className="font-hanken text-label-md uppercase tracking-[0.4em] text-secondary mb-4 block">Our Service Pillars</span>
              <h2 className="font-bodoni text-headline-lg text-primary tracking-tighter">Crafting Every Moment</h2>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {services.map((service, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-surface p-12 rounded-4xl border border-on-surface/5 hover:border-secondary/20 transition-all duration-500 group shadow-sm hover:shadow-2xl"
                >
                  <div className="w-16 h-16 bg-secondary/5 text-secondary rounded-2xl flex items-center justify-center mb-8 group-hover:bg-secondary group-hover:text-on-primary transition-colors duration-500">
                    {service.icon}
                  </div>
                  <h3 className="font-bodoni text-headline-sm text-primary mb-4">{service.title}</h3>
                  <p className="font-hanken text-on-surface-variant leading-relaxed">{service.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Honeymoon Masterpiece */}
        <section className="py-section-gap relative overflow-hidden">
          <div className="px-margin-desktop max-w-7xl mx-auto">
            <div className="bg-primary rounded-[60px] p-12 md:p-24 overflow-hidden relative">
              {/* Abstract background shape */}
              <div className="absolute top-0 right-0 w-[50%] h-full bg-on-primary/5 blur-[120px] pointer-events-none" />
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                <motion.div {...fadeIn} className="space-y-8">
                  <span className="font-hanken text-label-md uppercase tracking-[0.4em] text-secondary-fixed">The Final Flourish</span>
                  <h2 className="font-bodoni text-display-sm text-on-primary leading-tight">
                    Luxury Honeymoons <br /> <span className="italic">& City Palace Escapes</span>
                  </h2>
                  <p className="font-hanken text-body-lg text-on-primary/70 leading-relaxed">
                    We provide a unique service of booking on your behalf a luxurious five-star hotel 
                    within the country, and the massive City Palace for your honeymoon on a day that 
                    you'll never forget.
                  </p>
                  <button className="px-10 py-4 border border-secondary text-secondary-fixed font-hanken text-label-md uppercase tracking-[0.3em] hover:bg-secondary hover:text-primary transition-all duration-300">
                    Explore Honeymoons
                  </button>
                </motion.div>
                
                <motion.div 
                   initial={{ scale: 1.2, opacity: 0 }}
                   whileInView={{ scale: 1, opacity: 1 }}
                   transition={{ duration: 1.5 }}
                   className="aspect-video lg:aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl"
                >
                  <img src="/images/honeymoon_suite.png" alt="Luxury Suite" className="w-full h-full object-cover" />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </div>
  );
}
