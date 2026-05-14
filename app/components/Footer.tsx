import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-primary border-t border-secondary/20">
      <div className="flex flex-col items-center gap-12 px-margin-desktop py-section-gap max-w-7xl mx-auto text-center">
        <Link href="/" className="flex flex-col items-center gap-4 group">
          <img
            alt="Alina Event Nexus Logo"
            className="h-12 w-auto transition-transform duration-500 group-hover:scale-110"
            src="/images/alina.png"
          />
          <span className="font-bodoni text-headline-md text-on-primary tracking-tighter">
            ALINA EVENT NEXUS
          </span>
        </Link>
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
          <a
            className="font-hanken text-label-md uppercase tracking-widest text-on-primary/70 hover:text-secondary transition-colors duration-300"
            href="#"
          >
            Privacy Policy
          </a>
          <a
            className="font-hanken text-label-md uppercase tracking-widest text-on-primary/70 hover:text-secondary transition-colors duration-300"
            href="#"
          >
            Terms of Service
          </a>
          <a
            className="font-hanken text-label-md uppercase tracking-widest text-on-primary/70 hover:text-secondary transition-colors duration-300"
            href="#"
          >
            Press Kit
          </a>
          <a
            className="font-hanken text-label-md uppercase tracking-widest text-on-primary/70 hover:text-secondary transition-colors duration-300"
            href="#"
          >
            Global Offices
          </a>
        </div>
        <div className="flex gap-8">
          <a className="text-on-primary/50 hover:text-secondary transition-colors" href="#">
            <span className="material-symbols-outlined">share</span>
          </a>
          <a className="text-on-primary/50 hover:text-secondary transition-colors" href="#">
            <span className="material-symbols-outlined">mail</span>
          </a>
          <a className="text-on-primary/50 hover:text-secondary transition-colors" href="https://maps.app.goo.gl/hYhdF1zTdn6z8Bwu7" target="_blank">
            <span className="material-symbols-outlined">pin_drop</span>
          </a>
        </div>
        <p className="font-hanken text-body-md text-on-primary/40">
          © {new Date().getFullYear()} Alina Event Nexus. All rights reserved. Meticulously crafted for the extraordinary.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
