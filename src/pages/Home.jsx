import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <header className="relative w-full h-[870px] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-b after:from-black/40 after:via-black/20 after:to-background">
          <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBv66GUCDjpgBObaoyOo1BEG6StBR3iApS7Wq0wSFwPIGtehyHRcozi_XgfmwlukM5nDgHpeSjlNkdhJZtpfR8-l2QcCi4Ams8BMCJLK_oo5SMaCxkAcWFHqUy8H9J3Ud_N6dKJji-mzuqQ-mMpxnELf7nbckbiroVWGyv6cGvau2rODkU9214xqldLN4VVob33jqPdpxfImEZbj1pQ9L-lsJSPiDF8WFoowktXcx4Thc7InCGJyhDfxg')" }}></div>
        </div>
        <div className="relative z-10 w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center mt-12">
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary mb-6 text-shadow-sm max-w-4xl mx-auto">
            Curated <span className="text-secondary-fixed">Excellence</span> in Real Estate
          </h1>
          <p className="font-body-lg text-body-lg text-surface-variant mb-12 max-w-2xl mx-auto text-shadow-sm">
            Discover exceptional properties worldwide, tailored for the discerning few. Experience unparalleled service and discretion.
          </p>
          <div className="max-w-3xl mx-auto bg-surface-container-lowest backdrop-blur-md p-2 flex flex-col md:flex-row items-center gap-2 shadow-[0_10px_40px_rgba(26,26,26,0.1)] border border-outline-variant/20">
            <div className="w-full md:w-1/2 flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-outline-variant/30">
              <span className="material-symbols-outlined text-outline mr-3" data-icon="location_on">location_on</span>
              <input className="w-full bg-transparent border-none outline-none font-body-md text-body-md text-on-background placeholder:text-outline focus:ring-0 px-0" placeholder="Location, City, or ZIP" type="text"/>
            </div>
            <div className="w-full md:w-1/3 flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-outline-variant/30">
              <span className="material-symbols-outlined text-outline mr-3" data-icon="home_work">home_work</span>
              <select className="w-full bg-transparent border-none outline-none font-body-md text-body-md text-on-background focus:ring-0 px-0 appearance-none cursor-pointer" defaultValue="">
                <option disabled value="">Property Type</option>
                <option value="estate">Estate</option>
                <option value="penthouse">Penthouse</option>
                <option value="villa">Villa</option>
              </select>
            </div>
            <button className="w-full md:w-auto px-8 py-4 bg-primary text-on-primary font-label-caps text-label-caps uppercase hover:bg-secondary hover:text-on-secondary transition-colors duration-300 flex items-center justify-center">
              <span className="material-symbols-outlined mr-2 text-[18px]" data-icon="search">search</span>
              Explore
            </button>
          </div>
        </div>
      </header>
      
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-surface max-w-container-max mx-auto">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-primary mb-2">Exclusive Listings</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">Our handpicked selection of the most extraordinary homes currently available on the global market.</p>
          </div>
          <Link className="font-label-caps text-label-caps uppercase text-secondary hover:text-primary transition-colors flex items-center group" to="/gallery">
            View All Properties 
            <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-unit auto-rows-[300px] md:auto-rows-[400px]">
          <Link to="/detail" className="md:col-span-8 group relative overflow-hidden bg-white shadow-[0_10px_40px_rgba(26,26,26,0.05)] hover:-translate-y-1 transition-transform duration-500 flex flex-col">
            <div className="relative flex-grow overflow-hidden">
              <div className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDAMejE_WrCjcIz3RxoHCAGTr55J9h4r8NSEqA3iJubvXMO82sNlLtU0_cGL71d1Jamkp9TAE0FVrKGBjIsdpTMuoWZpKa-eJato3jGcnWoU8ZCHJFgrABVrg8Qn8nYZDotj6alazDwfB1zBX72YA6o0JyCif95LIOzKBz6OdQso75cLi_v71wtQ98PdO5Nh_aa1BNsUkxOOQigjuPx7PNegTx6wVgNE4r4ohPWILNAIMhHthsT0GQRcQ')" }}></div>
              <div className="absolute top-4 left-4 bg-primary px-3 py-1">
                <span className="font-label-caps text-label-caps text-secondary-fixed uppercase tracking-wider">Exclusive</span>
              </div>
            </div>
            <div className="p-6 bg-surface-container-lowest absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent pt-20">
              <h3 className="font-headline-md text-headline-md text-on-primary mb-1">$24,500,000</h3>
              <p className="font-body-md text-body-md text-surface-variant flex items-center">
                <span className="material-symbols-outlined text-[16px] mr-1" data-icon="location_on">location_on</span>
                Côte d'Azur, France
              </p>
            </div>
          </Link>
        </div>
      </section>
      
      <section className="py-32 px-margin-mobile md:px-margin-desktop bg-surface-container-low relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-50"></div>
        <div className="max-w-container-max mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="relative h-[600px] w-full max-w-md mx-auto lg:mx-0">
              <div className="absolute top-0 right-0 w-4/5 h-4/5 shadow-[0_20px_60px_rgba(26,26,26,0.1)]">
                <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDPP5M3CNUwDczQpf_a0ZnNKmrUio5WFZ7fig7l7hdnCot-MW6_fhnXcsyQiFFgCrLpKIANk2azU7zQE2cJ_0uFn8wYdgC5ZHNz5C0F7XGztxuLsuiYfIY7AnN6lCVwx6086szpGAPZCFBBEPI5JIABxdjVB9lnJ5x3R5vzSlyZPIdy0pxM_rtH3maBnAgUMBoZ8yMrH0KAbHU9uXu7gq-_GUYNRK4EyHL4ipK4o1IYamjplcDhqnMTRQ')" }}></div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h4 className="font-label-caps text-label-caps text-secondary mb-4 uppercase tracking-widest">The Estate Elite Difference</h4>
            <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-8 leading-tight">Beyond Real Estate. <br/>A Private Concierge.</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-6 leading-relaxed">
              We do not merely broker transactions; we curate lifestyles.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
