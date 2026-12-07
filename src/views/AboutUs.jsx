import { Link } from "react-router-dom";
import SiteLayout from "../components/company/SiteLayout";
import { COMPANY, JOBS_URL } from "../site/company";

const PRINCIPLES = [
  {
    title: "Reliable before clever",
    text: "Software that people depend on has to work every day. We choose proven tools, test what we build and watch it after launch.",
  },
  {
    title: "Honest with users",
    text: "We ask for as little personal data as possible, explain what we collect, and never sell it. J-Tech Jobs works without an account for that reason.",
  },
  {
    title: "Simple to run",
    text: "We keep systems small enough for a small team to understand, so they stay affordable to host and easy to change.",
  },
];

export default function AboutUs() {
  return (
    <SiteLayout>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h1 className="text-4xl font-bold">About {COMPANY.name}</h1>
        <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {COMPANY.name} is a technology company based in Lagos, Nigeria. We build reliable software and AI-driven
          systems for businesses, and we build and run our own products.
        </p>

        <h2 className="mt-12 text-2xl font-semibold">What we do</h2>
        <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
          Our client work covers custom applications, web platforms, integrations between existing systems, and
          automation that removes repetitive tasks. We work closely with each client to understand how their business
          runs, then build software that fits it rather than forcing a new way of working.
        </p>
        <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
          Our own product is{" "}
          <a href={JOBS_URL} className="text-blue-700 dark:text-sky-300 underline">
            J-Tech Jobs
          </a>
          , a free global job board. It collects open roles that companies publish through their hiring software,
          checks them every few hours and sends job seekers straight to the employer to apply. Advertising pays for
          it, so it stays free for job seekers.
        </p>

        <h2 className="mt-12 text-2xl font-semibold">How we think about software</h2>
        <div className="mt-6 space-y-6">
          {PRINCIPLES.map((principle) => (
            <div key={principle.title}>
              <h3 className="text-lg font-semibold">{principle.title}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">{principle.text}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-12 text-2xl font-semibold">Company details</h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-[10rem_1fr] text-slate-600 dark:text-slate-300">
          <dt className="font-semibold text-slate-900 dark:text-white">Registered name</dt>
          <dd>{COMPANY.legalName}</dd>
          <dt className="font-semibold text-slate-900 dark:text-white">Address</dt>
          <dd>{COMPANY.address}</dd>
          <dt className="font-semibold text-slate-900 dark:text-white">Email</dt>
          <dd>
            <a href={`mailto:${COMPANY.email}`} className="text-blue-700 dark:text-sky-300 underline break-all">
              {COMPANY.email}
            </a>
          </dd>
        </dl>

        <p className="mt-12">
          <Link to="/contact-us" className="font-semibold text-blue-700 dark:text-sky-300 hover:underline">
            Get in touch
          </Link>
        </p>
      </article>
    </SiteLayout>
  );
}
