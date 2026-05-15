import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md border-b border-secondary/10">
      <div className="flex justify-between items-center px-margin-desktop py-6 max-w-7xl mx-auto w-full">
        <Link href="/" className="flex items-center gap-4">
          <img
            alt="Alina Event Nexus Logo"
            className="h-10 w-auto"
            src="/images/alina.png"
          />
          <span className="font-bodoni text-headline-md font-semibold text-primary tracking-tighter">
            ALINA EVENT NEXUS
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link
            className="font-hanken text-label-md uppercase tracking-widest text-on-surface hover:text-secondary transition-colors duration-300"
            href="/weddings"
          >
            Weddings
          </Link>
          <a
            className="font-hanken text-label-md uppercase tracking-widest text-on-surface hover:text-secondary transition-colors duration-300"
            href="#"
          >
            Galas
          </a>
          <a
            className="font-hanken text-label-md uppercase tracking-widest text-on-surface hover:text-secondary transition-colors duration-300"
            href="#"
          >
            Soirées
          </a>
          <Link
            className="font-hanken text-label-md uppercase tracking-widest text-on-surface hover:text-secondary transition-colors duration-300"
            href="/gallery"
          >
            Gallery
          </Link>
          <Link
            className="font-hanken text-label-md uppercase tracking-widest text-on-surface hover:text-secondary transition-colors duration-300"
            href="/team"
          >
            The Team
          </Link>
        </div>
        <a
          href="mailto:tehamasob@gmail.com"
          className="bg-primary text-on-primary px-8 py-3 font-hanken text-label-md uppercase tracking-widest hover:bg-primary-container transition-all duration-300 transform hover:scale-95 inline-block"
        >
          Inquire
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
