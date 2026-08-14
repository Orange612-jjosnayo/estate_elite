export default function ProductDetail() {
  return (
    <main className="w-full max-w-container-max mx-auto pb-32">
      {/* Hero Gallery */}
      <section className="w-full relative h-[614px] md:h-[819px] overflow-hidden mb-16">
        <div className="flex h-full overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth w-full" id="gallery-container">
          <div className="w-full flex-shrink-0 snap-center h-full relative group">
            <img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtXYjkl_fVC-YPdjnXUeYYhi4QYkcl72OVE2FHVy1E8N5k1wUlDqze_t2jjcV_629QasEj_ORq-PmFYPBiLk_W1m3lplg7C9LGKx49CldYhzITkVChevvCjWNbQAx-2vtOl_KxvqXYcx4BV-z0YurdJuAGMJgQSoemL-nSesROr_ax_8gkRiRjmYyCaWbBEVeZ7ikgXm7ERnsQea28NKHEONPJuSpeKAq1L6z5fNyydM2vaHzrt8LLnA"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
          </div>
          <div className="w-full flex-shrink-0 snap-center h-full relative group">
            <img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRsF9elUzZSjRebbc9rsW-lnb_VTUVmKKSI-Pjhe5cc_cMfEtGbwHHD3pR2V68uQAhF-2fSG89iSc58bSrD-v6EMMHFdsD0lHUpXt02CnwhgzfNXfSL9jEPBxmR00CFbst81DGAXwPWadt47ntL48b-BkKn7P5MmGFoCxgspP0654dzlU6nbh1h8Qiwz9WHMvNPZBsKGoOpPv76GDgQcavTxSLzR12ihhM8Pw00TcmcOR340MToDcilw"/>
          </div>
          <div className="w-full flex-shrink-0 snap-center h-full relative group">
            <img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQPaXXfkBFDlgJp4_nNzRv6rtthOOjPzHQKG3dTMtnOyzhjvSW8NxjJI0LaOBVmeaiZFOC8bL7nJG0T4PG9wGKc3tFPGaYjq8EOfGPY4tvt2hU8RZVowgt-lSqjUlY2KFY7qTouty5gLkkqMUiDGhh-cp8kHVV38DCFwlSfVsMsw0SUqEUIpVs9wZ0bO3F5kmrbJC4HCvyZ3V_jvcrzK3Njtc-gSbEZORxOD9pQiOPr8bAOv7OnY-_2A"/>
          </div>
        </div>
        <div className="absolute bottom-8 right-8 flex gap-4">
          <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors border border-white/20" onClick={() => document.getElementById('gallery-container').scrollBy({left: -window.innerWidth, behavior: 'smooth'})}>
            <span className="material-symbols-outlined" data-icon="chevron_left">chevron_left</span>
          </button>
          <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors border border-white/20" onClick={() => document.getElementById('gallery-container').scrollBy({left: window.innerWidth, behavior: 'smooth'})}>
            <span className="material-symbols-outlined" data-icon="chevron_right">chevron_right</span>
          </button>
        </div>
        <div className="absolute top-8 left-8">
          <span className="bg-primary text-secondary-fixed font-label-caps text-label-caps uppercase tracking-widest px-4 py-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px] filled" data-icon="star">star</span>
            Exclusive Listing
          </span>
        </div>
      </section>

      {/* Content & Sidebar Layout */}
      <div className="px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        <div className="lg:col-span-8 flex flex-col gap-16">
          <div className="border-b border-outline-variant/30 pb-12">
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6">Modern Architectural Masterpiece</h1>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-on-surface-variant font-label-caps text-label-caps uppercase tracking-widest">
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]" data-icon="location_on">location_on</span>
                Beverly Hills, CA
              </span>
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]" data-icon="bed">bed</span>
                5 Beds
              </span>
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]" data-icon="shower">shower</span>
                7 Baths
              </span>
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]" data-icon="square_foot">square_foot</span>
                12,500 Sq Ft
              </span>
            </div>
            <div className="mt-8">
              <span className="font-headline-lg text-headline-lg text-primary">$28,500,000</span>
            </div>
          </div>

          <section>
            <h2 className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant mb-8">The Property</h2>
            <div className="font-display-lg text-headline-md text-primary leading-relaxed space-y-6">
              <p>Perched on a private promontory, this architectural triumph redefines luxury living. Designed by a world-renowned architect, the residence offers sweeping, unobstructed views from downtown to the ocean.</p>
              <p>Every detail has been meticulously curated, from the custom Italian cabinetry to the seamless integration of indoor and outdoor spaces. The expansive master suite is a sanctuary unto itself, featuring dual spa-like bathrooms and a private terrace overlooking the infinity pool.</p>
            </div>
          </section>

          <section>
            <h2 className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant mb-8">Exceptional Amenities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
              <div className="flex items-start gap-4 p-6 bg-surface-container-lowest ambient-shadow transition-transform duration-300 hover:-translate-y-1">
                <span className="material-symbols-outlined text-secondary text-[24px]" data-icon="wine_bar">wine_bar</span>
                <div>
                  <h3 className="font-body-lg text-body-lg text-primary mb-1">Temperature-Controlled Wine Cellar</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">Capacity for 2,000 bottles with tasting area.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-6 bg-surface-container-lowest ambient-shadow transition-transform duration-300 hover:-translate-y-1">
                <span className="material-symbols-outlined text-secondary text-[24px]" data-icon="theaters">theaters</span>
                <div>
                  <h3 className="font-body-lg text-body-lg text-primary mb-1">Dolby Atmos Home Theater</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">Tiered seating for 12 with acoustic treatments.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-6 bg-surface-container-lowest ambient-shadow transition-transform duration-300 hover:-translate-y-1">
                <span className="material-symbols-outlined text-secondary text-[24px]" data-icon="fitness_center">fitness_center</span>
                <div>
                  <h3 className="font-body-lg text-body-lg text-primary mb-1">Wellness Center & Spa</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">Includes dry sauna, steam room, and massage room.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-6 bg-surface-container-lowest ambient-shadow transition-transform duration-300 hover:-translate-y-1">
                <span className="material-symbols-outlined text-secondary text-[24px]" data-icon="directions_car">directions_car</span>
                <div>
                  <h3 className="font-body-lg text-body-lg text-primary mb-1">Auto Gallery</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">Showcase garage accommodating up to 8 vehicles.</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant mb-8">Location</h2>
            <div className="w-full h-[400px] bg-surface-container-high relative overflow-hidden thin-border">
              <img className="w-full h-full object-cover grayscale opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaKWR-UYnWDWn6wRjXVG-As0JXSt-Or4QerNIBd8c3MFD6FBVwRHNXIGSrXUZligwJpxiFd6DbDg9K6wXFj5qSWbj3Nx8_7QXKZVv1PC9cykTorO5XNpKDEJ4GjvQe80U6ve0r75p1lPQGlXU9Gt1eUSyrX70_j1OUM3Ou52mb97hzLIAZ8uU5EBqIkvxTt8sQJbmxpVGDcggul7vlsHxFKRHPESc67klZVf2qd4TkcuGXgXZaxHcSmQ"/>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center ambient-shadow relative">
                  <span className="material-symbols-outlined text-secondary-fixed filled text-[24px]" data-icon="location_on">location_on</span>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-primary"></div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-4 relative mt-16 lg:mt-0">
          <div className="sticky top-32 bg-surface-container-lowest ambient-shadow p-8 flex flex-col gap-8 thin-border">
            <div>
              <h3 className="font-headline-md text-headline-md text-primary mb-2">Private Viewing</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Schedule an exclusive tour with our lead broker.</p>
            </div>
            <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest block mb-2" htmlFor="name">Full Name</label>
                <input className="w-full input-underline text-body-lg text-primary focus:ring-0" id="name" placeholder="John Doe" type="text"/>
              </div>
              <div className="relative">
                <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest block mb-2" htmlFor="phone">Phone Number</label>
                <input className="w-full input-underline text-body-lg text-primary focus:ring-0" id="phone" placeholder="+1 (555) 000-0000" type="tel"/>
              </div>
              <div className="relative">
                <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest block mb-2" htmlFor="date">Preferred Date</label>
                <input className="w-full input-underline text-body-lg text-primary focus:ring-0 text-on-surface-variant" id="date" type="date"/>
              </div>
              <button className="w-full bg-primary text-on-primary py-4 px-8 font-label-caps text-label-caps uppercase tracking-widest hover:bg-inverse-surface transition-colors duration-300 flex items-center justify-center gap-2 mt-4" type="submit">
                Request Private Tour
                <span className="material-symbols-outlined text-secondary-fixed text-[18px]" data-icon="arrow_forward">arrow_forward</span>
              </button>
              <div className="text-center">
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">Or contact directly:</p>
                <a className="font-headline-md text-headline-md text-primary hover:text-secondary transition-colors" href="tel:+18005550199">1.800.ELITE.RE</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
