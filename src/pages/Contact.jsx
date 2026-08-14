export default function Contact() {
  return (
    <main className="flex-grow relative flex items-center justify-center py-24 px-margin-mobile md:px-margin-desktop">
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-cover bg-center opacity-20 mix-blend-multiply" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC0tw5hFyR8rY_Zo99O7XZgP0ZUR3pruXsM0PtKzNk_eIpe1huvFt1lPPaDUS9RmNxLVQRN8cDbWB2pPcxljtAjFXZeTie3WrI-40qswd_6uAdbhc1h7RA8aPZBnmQssDmmHgsqtzIbI9cEWcypF_4fcn6fxYPokfjA_GHfw82A-aP0aKTflTwJueewIVFLwRMHAija8__kq-e9gauFmFmt8Q_lAGpJP9mOhlRPaMBBhaNtWxCESuOZBw')" }}></div>
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
      </div>
      <div className="relative z-10 w-full max-w-2xl bg-surface-container-lowest p-8 md:p-12 shadow-[0_10px_40px_rgba(26,26,26,0.05)]">
        <div className="text-center mb-12">
          <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest mb-4 block">Exclusive Membership</span>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-4">Join the Inner Circle</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Request private access to off-market portfolios and bespoke concierge services.</p>
        </div>
        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative">
              <label className="block font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest mb-2" htmlFor="fullName">Full Name</label>
              <input className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-secondary focus:ring-0 px-0 py-2 font-body-md text-body-md text-primary transition-colors" id="fullName" placeholder="e.g. Eleanor Vance" type="text"/>
            </div>
            <div className="relative">
              <label className="block font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest mb-2" htmlFor="email">Email Address</label>
              <input className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-secondary focus:ring-0 px-0 py-2 font-body-md text-body-md text-primary transition-colors" id="email" placeholder="eleanor@example.com" type="email"/>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative">
              <label className="block font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest mb-2" htmlFor="phone">Phone Number</label>
              <input className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-secondary focus:ring-0 px-0 py-2 font-body-md text-body-md text-primary transition-colors" id="phone" placeholder="+1 (555) 000-0000" type="tel"/>
            </div>
            <div className="relative">
              <label className="block font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest mb-2" htmlFor="investment">Preferred Investment Range</label>
              <select className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-secondary focus:ring-0 px-0 py-2 font-body-md text-body-md text-primary transition-colors" id="investment" defaultValue="">
                <option disabled value="">Select Range</option>
                <option value="5-10">$5M - $10M</option>
                <option value="10-25">$10M - $25M</option>
                <option value="25-50">$25M - $50M</option>
                <option value="50+">$50M+</option>
              </select>
            </div>
          </div>
          <div className="relative">
            <label className="block font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest mb-2" htmlFor="message">Message (Optional)</label>
            <textarea className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-secondary focus:ring-0 px-0 py-2 font-body-md text-body-md text-primary transition-colors resize-none" id="message" placeholder="Briefly describe your requirements..." rows="4"></textarea>
          </div>
          <div className="pt-6 text-center">
            <button className="inline-flex items-center justify-center bg-secondary text-on-secondary px-8 py-4 font-label-caps text-label-caps uppercase tracking-widest hover:bg-on-secondary-fixed transition-colors duration-300" type="submit">
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
