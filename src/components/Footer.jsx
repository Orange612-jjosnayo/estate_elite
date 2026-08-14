import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary dark:bg-surface-container-lowest text-secondary-fixed dark:text-secondary grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop py-16 w-full full-width relative flat no shadows">
      <div className="col-span-1 md:col-span-1 flex flex-col justify-between h-full">
        <Link className="font-display-lg text-headline-md text-secondary-fixed opacity-80 hover:opacity-100 transition-opacity mb-8 md:mb-0" to="/">
          ESTATE ELITE
        </Link>
        <p className="font-body-md text-label-caps text-on-primary-container uppercase tracking-widest mt-auto">
          © 2024 ESTATE ELITE. ALL RIGHTS RESERVED.
        </p>
      </div>
      
      <div className="hidden md:block col-span-2"></div>
      
      <div className="col-span-1 md:col-span-1 flex flex-col space-y-4">
        <a className="font-body-md text-body-md text-on-primary-container hover:text-secondary-container transition-colors opacity-80 hover:opacity-100" href="#">
          Privacy Policy
        </a>
        <a className="font-body-md text-body-md text-on-primary-container hover:text-secondary-container transition-colors opacity-80 hover:opacity-100" href="#">
          Terms of Service
        </a>
        <a className="font-body-md text-body-md text-on-primary-container hover:text-secondary-container transition-colors opacity-80 hover:opacity-100" href="#">
          Cookie Policy
        </a>
        <a className="font-body-md text-body-md text-on-primary-container hover:text-secondary-container transition-colors opacity-80 hover:opacity-100" href="#">
          Accessibility
        </a>
      </div>
    </footer>
  );
}
