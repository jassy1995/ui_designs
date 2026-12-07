import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Link, NavLink, useLocation } from "react-router-dom";
import { COMPANY, JOBS_URL, pageMeta } from "../../site/company";

const NAV = [
  { to: "/about-us", label: "About" },
  { to: "/how-we-work", label: "How we work" },
  { to: "/contact-us", label: "Contact" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const navClass = ({ isActive }) =>
    `block py-2 hover:text-blue-700 dark:hover:text-sky-300 ${isActive ? "text-blue-700 dark:text-sky-300 font-semibold" : ""}`;

  return (
    <header className="border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3 font-news font-medium text-[23px] tracking-tight text-slate-900 dark:text-white">
          <img src="/icon-192.png" alt="" width="36" height="36" />
          {COMPANY.name}
        </Link>
        <nav aria-label="Main" className="hidden sm:flex items-center gap-6 text-slate-700 dark:text-slate-300">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className={navClass}>
              {item.label}
            </NavLink>
          ))}
          <a href={JOBS_URL} className="py-2 px-4 rounded-md bg-blue-700 text-white hover:bg-blue-800">
            J-Tech Jobs
          </a>
        </nav>
        <button
          type="button"
          className="sm:hidden p-2 -mr-2 text-slate-800 dark:text-slate-200"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="sm:hidden px-4 pb-4 text-slate-700 dark:text-slate-300">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className={navClass} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
          <a href={JOBS_URL} className="block py-2 text-blue-700 dark:text-sky-300 font-semibold">
            J-Tech Jobs
          </a>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-10 sm:grid-cols-2 md:grid-cols-4 text-slate-600 dark:text-slate-400">
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">{COMPANY.name}</p>
          <p className="mt-3 leading-relaxed">
            Reliable software and AI solutions for businesses, built in Lagos, Nigeria.
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">Products</p>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={JOBS_URL} className="hover:text-blue-700 dark:hover:text-sky-300">
                J-Tech Jobs
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">Company</p>
          <ul className="mt-3 space-y-2">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-blue-700 dark:hover:text-sky-300">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/privacy-policy" className="hover:text-blue-700 dark:hover:text-sky-300">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link to="/terms-and-conditions" className="hover:text-blue-700 dark:hover:text-sky-300">
                Terms and conditions
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">Contact</p>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={`mailto:${COMPANY.email}`} className="hover:text-blue-700 dark:hover:text-sky-300 break-all">
                {COMPANY.email}
              </a>
            </li>
            <li>
              <a href={COMPANY.phoneHref} className="hover:text-blue-700 dark:hover:text-sky-300">
                {COMPANY.phone}
              </a>
            </li>
            <li>{COMPANY.address}</li>
          </ul>
        </div>
      </div>
      <p className="max-w-6xl mx-auto px-4 sm:px-6 pb-10 text-sm text-slate-500">
        © {COMPANY.legalName}. All rights reserved.
      </p>
    </footer>
  );
}

export default function SiteLayout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = pageMeta(pathname);
    document.title = meta ? meta.title : `Page not found | ${COMPANY.name}`;
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-white text-blue-700 p-2 rounded">
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

SiteLayout.propTypes = {
  children: PropTypes.node.isRequired,
};
