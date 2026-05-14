const Processes = () => {
  return (
    <section className="bg-surface-container-low py-section-gap relative overflow-hidden">
      <div className="nexus-line h-px w-full top-1/4 left-0 -rotate-6"></div>
      <div className="nexus-line h-px w-full top-3/4 right-0 rotate-6"></div>
      <div className="max-w-7xl mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
        <div>
          <span className="font-hanken text-label-md uppercase tracking-widest text-secondary block mb-6">
            The Alina Process
          </span>
          <h2 className="font-bodoni text-headline-lg text-primary mb-8">
            Orchestrated with Meticulous Precision
          </h2>
          <p className="font-hanken text-body-lg text-on-surface-variant mb-12">
            Our process is as refined as the events we produce. We act as your
            concierge, architect, and artist, ensuring a seamless journey from
            the initial vision to the final, unforgettable moment.
          </p>
          <div className="space-y-10">
            <div className="flex gap-6 group">
              <div className="w-14 h-14 shrink-0 flex items-center justify-center border border-secondary/30 text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-all duration-300">
                <span className="material-symbols-outlined">architecture</span>
              </div>
              <div>
                <h4 className="font-hanken text-label-md uppercase tracking-widest text-primary mb-2">
                  Discovery & Ideation
                </h4>
                <p className="font-hanken text-body-md text-on-surface-variant">
                  Defining the core essence of your event and establishing the creative blueprint.
                </p>
              </div>
            </div>
            <div className="flex gap-6 group">
              <div className="w-14 h-14 shrink-0 flex items-center justify-center border border-secondary/30 text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-all duration-300">
                <span className="material-symbols-outlined">auto_fix_high</span>
              </div>
              <div>
                <h4 className="font-hanken text-label-md uppercase tracking-widest text-primary mb-2">
                  Bespoke Design
                </h4>
                <p className="font-hanken text-body-md text-on-surface-variant">
                  Visualizing every detail, from atmospheric lighting to custom-built installations.
                </p>
              </div>
            </div>
            <div className="flex gap-6 group">
              <div className="w-14 h-14 shrink-0 flex items-center justify-center border border-secondary/30 text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-all duration-300">
                <span className="material-symbols-outlined">verified</span>
              </div>
              <div>
                <h4 className="font-hanken text-label-md uppercase tracking-widest text-primary mb-2">
                  Flawless Execution
                </h4>
                <p className="font-hanken text-body-md text-on-surface-variant">
                  On-site orchestration led by our elite team to ensure absolute perfection.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="border border-secondary/20 p-4">
            <img
              className="w-full grayscale hover:grayscale-0 transition-all duration-1000"
              alt="Meticulous planning"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD63Ha_rMh4CfWbQ7qxUH0CjBqoQGGaum0NBqGwAeF2-nu3sRKfazOAJXuqqmbuZrsfTGpbSm6jRFQ-oqIKqLLMg_pmQTgDXDoECxjS8T8TdEMHtvQQ8cULBZogHMqn9T-KOdBDLKHkl0TdtqTaNsiZ-wiWZLy0T7rctrHIqru7_gRTPTRoedbAmoKxmURh0cKr667zMEZ-pqPAjWwLKZzqjlJeQg1nDae3L9pwo_iJzUoo1mv5UJ1QLkUObYWPD_3onJs_vGV4xe4h"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 bg-primary p-12 hidden md:block">
            <p className="font-bodoni text-headline-md text-on-primary italic mb-2">
              &quot;Beyond every detail lies a soul.&quot;
            </p>
            <span className="font-hanken text-secondary-fixed uppercase tracking-widest">
              — Alina V., Founder
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Processes;
