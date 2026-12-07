import { Link } from "react-router-dom";
import SiteLayout from "../components/company/SiteLayout";
import { COMPANY, JOBS_URL, SERVICES } from "../site/company";

const JOBS_POINTS = [
  "Open roles from hundreds of companies, collected from their own hiring pages and checked every few hours.",
  "Search by role, country, category or remote work, without creating an account.",
  "Apply directly on the employer's site. We never ask for your CV and never take applications.",
  "A free weekly email with new jobs, which you can leave in one click.",
];

export default function CompanyHome() {
  return (
    <SiteLayout>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-300">
          Software company, Lagos, Nigeria
        </p>
        <h1 className="mt-4 text-4xl sm:text-5xl font-bold leading-tight max-w-3xl">
          We build reliable software and AI tools that help businesses run better.
        </h1>
        <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          {COMPANY.name} designs, builds and looks after software for businesses, and runs its own products. Our
          first public product is J-Tech Jobs, a free job board that gathers open roles from around the world.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href={JOBS_URL} className="px-6 py-3 rounded-md bg-blue-700 text-white font-semibold hover:bg-blue-800">
            Visit J-Tech Jobs
          </a>
          <Link
            to="/contact-us"
            className="px-6 py-3 rounded-md border border-slate-300 dark:border-slate-700 font-semibold hover:border-blue-700"
          >
            Talk to us about a project
          </Link>
        </div>
      </section>

      <section aria-labelledby="product" className="bg-slate-50 dark:bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid gap-10 md:grid-cols-2 items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-300">Our product</p>
            <h2 id="product" className="mt-3 flex items-center gap-3 text-3xl font-bold">
              <img src="/jtech-jobs-logo.png" alt="" width="48" height="48" className="rounded-lg" />
              J-Tech Jobs
            </h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
              Job hunting means checking dozens of career pages. J-Tech Jobs does that work for you: it reads the
              public job listings that companies publish through their hiring software, removes closed roles, and puts
              everything in one place you can search.
            </p>
            <a href={JOBS_URL} className="mt-6 inline-block font-semibold text-blue-700 dark:text-sky-300 hover:underline">
              Browse jobs at jobs.jotechinnovations.com
            </a>
          </div>
          <ul className="space-y-4">
            {JOBS_POINTS.map((point) => (
              <li key={point} className="p-5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="services" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-300">What we do</p>
        <h2 id="services" className="mt-3 text-3xl font-bold">
          Services for businesses
        </h2>
        <p className="mt-4 text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          We take on focused projects where software can remove manual work or open a new channel for a business.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {SERVICES.map((service) => (
            <div key={service.title} className="p-6 rounded-lg border border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="approach" className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <h2 id="approach" className="text-3xl font-bold">
          How we approach a project
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3 text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            <strong className="text-slate-900 dark:text-white">Start with the problem.</strong> Before any code, we
            agree what should be easier, faster or cheaper once the work is done, and how we will know.
          </p>
          <p>
            <strong className="text-slate-900 dark:text-white">Ship in small steps.</strong> You see working software
            early and often, so feedback shapes the product while changes are still cheap.
          </p>
          <p>
            <strong className="text-slate-900 dark:text-white">Look after it afterwards.</strong> We monitor what we
            launch, fix problems quickly and keep it secure as the business grows.
          </p>
        </div>
        <Link to="/how-we-work" className="mt-6 inline-block font-semibold text-blue-700 dark:text-sky-300 hover:underline">
          Read how we work
        </Link>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16">
        <div className="rounded-xl bg-blue-700 text-white p-8 sm:p-12">
          <h2 className="text-2xl sm:text-3xl font-bold">Have a project in mind?</h2>
          <p className="mt-3 text-blue-100 max-w-xl leading-relaxed">
            Tell us what you want to build or improve, and roughly when you need it. We read every message.
          </p>
          <a
            href={`mailto:${COMPANY.email}?subject=New%20project`}
            className="mt-6 inline-block px-6 py-3 rounded-md bg-white text-blue-800 font-semibold hover:bg-blue-50"
          >
            Email {COMPANY.email}
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}
