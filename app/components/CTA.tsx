const CTA = () => {
  return (
    <section className="py-section-gap px-margin-desktop text-center bg-primary text-on-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          <path d="M0 0 L100 100 M100 0 L0 100" stroke="#ffdea5" strokeWidth="0.1"></path>
        </svg>
      </div>
      <div className="relative z-10 max-w-3xl mx-auto">
        <h2 className="font-bodoni text-headline-lg md:text-[64px] mb-8 leading-tight">
          Ready to orchestrate your masterpiece?
        </h2>
        <p className="font-hanken text-body-lg text-on-primary/70 mb-12">
          Limited availability for 2025/2026. Begin your journey with a private consultation.
        </p>
        <a
          href="mailto:tehamasob@gmail.com"
          className="bg-secondary text-on-secondary px-16 py-6 font-hanken text-label-md uppercase tracking-widest hover:bg-secondary-fixed transition-all duration-300 shadow-xl inline-block"
        >
          Begin Inquiry
        </a>
      </div>
    </section>
  );
};

export default CTA;
