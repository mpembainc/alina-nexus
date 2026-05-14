const Collections = () => {
  return (
    <section className="py-section-gap px-margin-desktop max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <span className="font-hanken text-label-md uppercase tracking-widest text-secondary block mb-4">
          The Nexus Collections
        </span>
        <h2 className="font-bodoni text-headline-lg text-primary">
          Signature Portfolio
        </h2>
      </div>
      <div className="grid grid-cols-12 grid-rows-2 gap-6 h-[1000px] md:h-[1200px]">
        {/* Main Feature */}
        <div className="col-span-12 md:col-span-7 row-span-2 relative group overflow-hidden">
          <img
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            alt="The L'Aube Grand Gala"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuACnGKz09Nrrg8Ubkg184ktNufgtKo4YBpSdilV6253805O_YF2TJ5qwQSS0VRjmiPt9wTy7YyArXkGTI3Gv7lX62y4UYhKmvX_h3YACvTJ_PDmckY-x9QQ1HrdMObLfuVepXusHhjiOwfMy8AMdRiEZd-tSbDUhY_nEkRvRbf2csZu-mfSg3PtPagRaHxoyRLgFxMQozSfaDrBRGZ2M2uI8u12YIvfYYQMm1wOIdfcdSEucVCm1qIAYDm7InoIHzZ9mBULenMFE9J0"
          />
          <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-12">
            <span className="text-on-primary font-hanken text-label-md uppercase tracking-widest mb-2">
              Paris, 2023
            </span>
            <h4 className="text-on-primary font-bodoni text-headline-md">
              The L&apos;Aube Grand Gala
            </h4>
          </div>
        </div>
        {/* Secondary pieces */}
        <div className="col-span-12 md:col-span-5 row-span-1 relative group overflow-hidden">
          <img
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            alt="Villa Serbelloni Soirée"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQp4QPuplCu1UHfQgaqVxk45S7mXrU8RCoWFDDvz03dP7H_UF-WiRs-m_GFeCQlu4L6fS7fmS0uwUI7euVphedJ68sUWSvmEBPqVeAXPELw1HtN1Qf5bIj-xiN5zM3y3nsW47dLf3Cjyktyw_Ea5khgQO5IQ_6uYG4g5Pp6voNymeM3SCjp9eT23D0CWFt3STeMW45biyp4rqEG6ob8Gfh_cz_f9CB3qftWrCyBgpDVx5xwsnSmGF_9qrGcpJbm9Jkh4rk7UGi808w"
          />
          <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
            <span className="text-on-primary font-hanken text-label-md uppercase tracking-widest mb-2">
              Como, 2024
            </span>
            <h4 className="text-on-primary font-bodoni text-headline-md">
              Villa Serbelloni Soirée
            </h4>
          </div>
        </div>
        <div className="col-span-12 md:col-span-5 row-span-1 grid grid-cols-2 gap-6">
          <div className="relative group overflow-hidden">
            <img
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              alt="Meticulous details"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhMKWdUhC8HJyXNNoKrN3qOW1J10aLzNkOwIHKZm27HNiqs2ZFy9KTniOy3Tj5HZOhZc5HYhIZUieR2BFPcSnN7nukUqLNkjHIwjRj73QRAKHNruUvGdA-WZvkE7gbg4l5OlL76oI4QOSWVA4YyvQYgKm-EGIocYEld0BCnpdUg7L_EXXEhDm3VOO1kgwP71PES0FqPBzgI6Sw00wywwaNycyCpq8cHb9UoPSq8AIA3WNl_K-faQmc_GKs4uMD0GwebbkqybU4ehwn"
            />
          </div>
          <div className="relative group overflow-hidden">
            <img
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              alt="Modern luxury setup"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD31aq3jsCGpFXdHMM-Vjj9QnaTEssU5OQtue-uBWGFTHZllvAsLVuaZ0NVniYWOR-M7BmfnkOwygqsSz2P_CDYUDcx3MPZjZaO0cHUpxv_Y1tY_VSsUulUgCqtcdH3n3rllqEX0XTXVr-1ERwPPHT3mYoQKlDWSRDu9k1dTtmAO_YcevzjiYkFKcGqR8ey9vCfR1PhDjohrpD_HLSpyJe92e_RWSr_f9GnRA5aJw1jGpg8Vvc9II0I6EVAOLcGCG8OykbKx5eERlM_"
            />
          </div>
        </div>
      </div>
      <div className="mt-16 text-center">
        <button className="border border-secondary text-secondary px-12 py-5 font-hanken text-label-md uppercase tracking-widest hover:bg-secondary/5 transition-all duration-300">
          View Full Portfolio
        </button>
      </div>
    </section>
  );
};

export default Collections;
