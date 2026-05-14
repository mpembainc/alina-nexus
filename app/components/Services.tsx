const Services = () => {
  return (
    <section className="py-section-gap px-margin-desktop max-w-7xl mx-auto relative">
      <div className="absolute top-0 right-0 w-64 h-64 border-r border-t border-secondary/20 -mr-12 -mt-12 pointer-events-none"></div>
      <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
        <div className="max-w-xl">
          <span className="font-hanken text-label-md uppercase tracking-widest text-secondary block mb-4">
            Our Specialization
          </span>
          <h2 className="font-bodoni text-headline-lg text-primary">
            Unrivaled Expertise in Occasions of Distinction
          </h2>
        </div>
        <p className="font-hanken text-body-md text-on-surface-variant max-w-sm">
          Every event is a unique narrative. We provide the architecture, the
          artistry, and the orchestration to ensure your story is told with
          absolute perfection.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {/* Weddings */}
        <div className="group">
          <div className="relative overflow-hidden mb-8 aspect-[3/4]">
            <img
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              alt="Exquisite Wedding"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3GMav65ZP-5JmvyZ9gITEh2tOSbBDtnsVQHDo5nqulaz7msMMOGy22zLw2IcQHfpBUCxwl3CWwhJnhdFESKYEn_UGMcnOINmo4M6fDQNDmYskS7Y2xtTUygP53j7Ym6jXF0pP1N0qq4CG_xlJyrNHLRR7K91O5EltTRgJeHwRsCsz4zzu3h09sO2qZfmP71vL_jWQhlwISY3ryhTtmhX6Ml4vue4QvY4KWjo8AiMeQnK0dPP4uWC5ycQEuifp0iIx24-QGc7OqzsW"
            />
          </div>
          <h3 className="font-bodoni text-headline-md text-primary mb-4">
            Exquisite Weddings
          </h3>
          <p className="font-hanken text-on-surface-variant mb-6">
            Atmospheric, deeply personal celebrations designed with architectural
            precision and a romantic soul.
          </p>
          <a
            className="font-hanken text-label-md uppercase tracking-widest text-primary border-b border-primary/20 pb-1 hover:border-secondary transition-colors"
            href="#"
          >
            Explore Services
          </a>
        </div>
        {/* Galas */}
        <div className="group md:mt-12">
          <div className="relative overflow-hidden mb-8 aspect-[3/4]">
            <img
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              alt="Corporate Gala"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZ8ggXezfYVVEn2tzXspbqF8TJwGPAWEpjESVjTSUoSIn1W4r0WuBy3sTqwlKLN-BkEewH2_A66JWZnnd7rfSo55azlxAPpqKQphdkVR3B4lFuFz0qiVD_A0iOklHLX0mIffpa2YkJp3lnuVyCc8kVZjrEAzq4w0qnDowtijAJf62I9zXdFjvr5FNpJ3uwkBzGhGk7HONKm0GAWH80jCBoC8ysKhSZvaN4sPZ1MP2rKu3zGbTJ-1YHnto4WysKrf8PXuDXVbDHuPN5"
            />
          </div>
          <h3 className="font-bodoni text-headline-md text-primary mb-4">
            Corporate Galas
          </h3>
          <p className="font-hanken text-on-surface-variant mb-6">
            Large-scale productions that command attention, reflecting corporate
            excellence through impeccable execution.
          </p>
          <a
            className="font-hanken text-label-md uppercase tracking-widest text-primary border-b border-primary/20 pb-1 hover:border-secondary transition-colors"
            href="#"
          >
            Explore Services
          </a>
        </div>
        {/* Soirées */}
        <div className="group">
          <div className="relative overflow-hidden mb-8 aspect-[3/4]">
            <img
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              alt="Private Soirée"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdScFZNH3uXQAH-uTIdQPuDGgZx_n9la-zoIpIlBL_Ck5cXAp7wvmEPz3uKgtfhPPWZsFrBEFpQP2aVJ1ZZG0mJ-_i0SlU8ktjFWnbgFad9q7O3Q74OpzHm5RPwuw7f754FDrBpKw0XMZ__SnuxM0iAaSJ1pFFGArhDgVMtCDRqBXEZq3wjdNBjfh02H1cUayJLPExS-cR-Nivvb3nQh6-_jQ-gsFQkJ0Wueu6tMa1koW2df07c0gaaD2gx13mrIKLb3RL8ha6xFBI"
            />
          </div>
          <h3 className="font-bodoni text-headline-md text-primary mb-4">
            Private Soirées
          </h3>
          <p className="font-hanken text-on-surface-variant mb-6">
            Intimate gatherings where detail is paramount and privacy is the
            ultimate luxury for the world's most discerning guests.
          </p>
          <a
            className="font-hanken text-label-md uppercase tracking-widest text-primary border-b border-primary/20 pb-1 hover:border-secondary transition-colors"
            href="#"
          >
            Explore Services
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
