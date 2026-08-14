import { Link } from 'react-router-dom';

export default function Gallery() {
  return (
    <main className="flex-grow flex flex-col md:flex-row w-full max-w-container-max mx-auto relative pt-12 pb-24">
      {/* Header / Hero Section */}
      <header className="w-full px-margin-mobile md:px-margin-desktop mb-12 md:mb-16 md:absolute md:top-12 md:left-0 md:z-10 pointer-events-none">
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-4">The Collection</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">A curated portfolio of the world's most exceptional properties. Explore our global exclusive listings, defined by unparalleled luxury and architectural brilliance.</p>
      </header>

      {/* Sidebar Filters */}
      <aside className="w-full md:w-1/4 lg:w-1/5 px-margin-mobile md:pl-margin-desktop md:pr-8 flex-shrink-0 pt-4 md:pt-48 border-b md:border-b-0 md:border-r border-outline-variant/30 mb-8 md:mb-0">
        <div className="sticky top-28 space-y-10">
          <div className="filter-group">
            <h3 className="font-label-caps text-label-caps text-primary uppercase tracking-widest mb-6">Price Range</h3>
            <div className="space-y-4">
              <input className="w-full" max="50000000" min="1000000" type="range" defaultValue="25000000"/>
              <div className="flex justify-between font-body-md text-body-md text-on-surface-variant">
                <span>$1M</span>
                <span>$50M+</span>
              </div>
            </div>
          </div>

          <div className="filter-group">
            <h3 className="font-label-caps text-label-caps text-primary uppercase tracking-widest mb-6">Property Type</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input defaultChecked className="custom-checkbox" type="checkbox"/>
                <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Estate</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input className="custom-checkbox" type="checkbox"/>
                <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Penthouse</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input className="custom-checkbox" type="checkbox"/>
                <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Villa</span>
              </label>
            </div>
          </div>

          <div className="filter-group">
            <h3 className="font-label-caps text-label-caps text-primary uppercase tracking-widest mb-6">Amenities</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input defaultChecked className="custom-checkbox" type="checkbox"/>
                <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Infinity Pool</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input className="custom-checkbox" type="checkbox"/>
                <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Wine Cellar</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input className="custom-checkbox" type="checkbox"/>
                <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Private Spa</span>
              </label>
            </div>
          </div>

          <button className="w-full py-4 border border-primary text-primary font-label-caps text-label-caps uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors duration-300">
            Apply Filters
          </button>
        </div>
      </aside>

      {/* Gallery Grid */}
      <section className="flex-grow w-full px-margin-mobile md:pr-margin-desktop md:pl-8 md:pt-48">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-gutter gap-y-16">
          <Link to="/detail" className="property-card-hover bg-surface-container-lowest flex flex-col group cursor-pointer relative">
            <div className="absolute top-4 left-4 z-10 bg-primary px-3 py-1">
              <span className="font-label-caps text-label-caps text-secondary-fixed tracking-widest uppercase">Exclusive</span>
            </div>
            <div className="image-zoom-container w-full aspect-[4/3] bg-surface-variant">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMNeBM7fbgjRFW4DqCaSssAdbPRAKuJN89Pi8HOUvu6i8G78ZF3sYOmvSWL7DSubGgKSiI_IOha3XSrl7LIMY1xgavMJw3C1fRiLKMGVctLBT6tXxaMK8B4V9TgQWdbXatIQDqSoVFFxtOgKnoFl015EaFQ2AA9anRrURIzXGgSvyDUAiCiwsBQT3UJlnw9sFvxfztdn_DlmtbCdIgHaemjd4oktdm4JJiLjSnZP9sZ_vLcJICjqdYEA"/>
            </div>
            <div className="p-6 md:p-8 flex flex-col gap-2">
              <h2 className="font-headline-md text-headline-md text-primary group-hover:text-secondary transition-colors">$24,500,000</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">1240 Bel Air Road, Los Angeles, CA</p>
              <div className="flex gap-4 mt-4 border-t border-outline-variant/30 pt-4">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px]" data-icon="bed">bed</span>
                  <span className="font-label-caps text-label-caps">6 BEDS</span>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px]" data-icon="shower">shower</span>
                  <span className="font-label-caps text-label-caps">8 BATHS</span>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px]" data-icon="square_foot">square_foot</span>
                  <span className="font-label-caps text-label-caps">12,500 SQ FT</span>
                </div>
              </div>
            </div>
          </Link>

          <Link to="/detail" className="property-card-hover bg-surface-container-lowest flex flex-col group cursor-pointer relative md:mt-16">
            <div className="image-zoom-container w-full aspect-[4/3] bg-surface-variant">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7h0NYGt2OQHVHvwba_DXUEbJzpmiGMrhHygblMxh_5PPyyi0jZnAGMxNdh_R7tA4DnS_a5l9lEi7lDvpfJQJ1-pzPnxUAyi5EdfquS5xecxUuaZQ-4fW6nkHaKdGslQqSojeUv5qPOq-RJiV_bIQ0BBkFWKJdx3mHxybuF0G4RlLMr5THNY0WXfGqwOh9YUBnexsnMQrlL2Msi4qMXytAldWBrEpwLHYYxl-0B8bnec_27CundMrFEA"/>
            </div>
            <div className="p-6 md:p-8 flex flex-col gap-2">
              <h2 className="font-headline-md text-headline-md text-primary group-hover:text-secondary transition-colors">$18,200,000</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">Villa Fiorentina, Tuscany, Italy</p>
              <div className="flex gap-4 mt-4 border-t border-outline-variant/30 pt-4">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px]" data-icon="bed">bed</span>
                  <span className="font-label-caps text-label-caps">8 BEDS</span>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px]" data-icon="shower">shower</span>
                  <span className="font-label-caps text-label-caps">7 BATHS</span>
                </div>
              </div>
            </div>
          </Link>

          <Link to="/detail" className="property-card-hover bg-surface-container-lowest flex flex-col group cursor-pointer relative">
            <div className="image-zoom-container w-full aspect-[4/3] bg-surface-variant">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJA6JeGdAPLBHNneZ2giYBeNwFOhfFqWmg_2QRAnh5xYJpko2c68wjo21CvfZJFnC9K2EsIsJrz-ofGMAARAEKfSvnd8td1E4Cr6ngociPqzGB15DNw__R2pFpW1e4ke57LCZrDU1eMBxL-1va_Yc24wMyDVUfaYAFxPa36UvtuZ-xtDXKM156BqP251rT9eYpuEKTkyouB2vGNnCbLJ0keedb5yE7GBH_0i7MElaRpy86fgomiAhxaA"/>
            </div>
            <div className="p-6 md:p-8 flex flex-col gap-2">
              <h2 className="font-headline-md text-headline-md text-primary group-hover:text-secondary transition-colors">$32,000,000</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">432 Park Avenue, Penthouse 82, NY</p>
              <div className="flex gap-4 mt-4 border-t border-outline-variant/30 pt-4">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px]" data-icon="bed">bed</span>
                  <span className="font-label-caps text-label-caps">4 BEDS</span>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px]" data-icon="shower">shower</span>
                  <span className="font-label-caps text-label-caps">5 BATHS</span>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px]" data-icon="square_foot">square_foot</span>
                  <span className="font-label-caps text-label-caps">8,000 SQ FT</span>
                </div>
              </div>
            </div>
          </Link>
        </div>

        <div className="w-full flex justify-center mt-24">
          <button className="px-12 py-4 border border-outline-variant text-primary font-label-caps text-label-caps uppercase tracking-widest hover:bg-primary hover:text-on-primary hover:border-primary transition-all duration-300">
            Load More Properties
          </button>
        </div>
      </section>
    </main>
  );
}
