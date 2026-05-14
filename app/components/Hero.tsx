const Hero = () => {
  return (
    <header className="relative h-screen min-h-[800px] w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover"
          alt="Luxury gala background"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaf4hV7aweDhxfnWuCLckFutj9VK1eB7fR81puvHF8G9FYwl2E1yP7wPyO-zRj2INspLiA6QcxLZN6rvua83vkAi3QjRJavYX0Sh4UABTGfTIckdz5uh2fBODkrIkGZBZZVcwv-MRzX9o2wVn2U2xmmCVcegv6j4VcjK46bqY1P6SQux_uPK4n8KBfV8xeiBN53Ww_USWzaauov98SONgbapumJg97KjsovG0A1YISOcozsahW4MN2Jt-xhGp2h5MQWnJ-1WHR91Pg"
        />
        <div className="absolute inset-0 bg-primary/20 backdrop-brightness-75"></div>
      </div>
      <div className="relative z-10 text-center max-w-4xl px-margin-mobile">
        <span className="font-hanken text-label-md uppercase tracking-[0.4em] text-secondary-fixed mb-6 block">
          The Master of Extraordinary
        </span>
        <h1 className="font-bodoni text-display-lg md:text-[80px] text-on-primary mb-10 leading-tight">
          ALINA EVENT NEXUS
        </h1>
        <p className="font-hanken text-body-lg text-on-primary/90 max-w-2xl mx-auto mb-12">
          Curating bespoke experiences for the world's most discerning clientele.
          Where architectural precision meets atmospheric magic.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <a
            href="mailto:tehamasob@gmail.com"
            className="w-full md:w-auto bg-primary text-on-primary px-12 py-5 font-hanken text-label-md uppercase tracking-widest hover:bg-primary-container transition-all duration-300 text-center"
          >
            Inquire Now
          </a>
          <button className="w-full md:w-auto border border-secondary text-secondary-fixed px-12 py-5 font-hanken text-label-md uppercase tracking-widest hover:bg-secondary/10 transition-all duration-300">
            Our Portfolio
          </button>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="font-hanken text-[10px] uppercase tracking-widest text-on-primary">
          Scroll
        </span>
        <div className="w-px h-12 bg-on-primary/50"></div>
      </div>
    </header>
  );
};

export default Hero;
