import SiteLayout from "../components/company/SiteLayout";
import { COMPANY, JOBS_URL } from "../site/company";

export default function ContactUs() {
  return (
    <SiteLayout>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h1 className="text-4xl font-bold">Contact us</h1>
        <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          For a new project, a question about our services, or anything about J-Tech Jobs, email us. It helps to say
          what you want to achieve and roughly when you need it.
        </p>

        <dl className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800">
            <dt className="font-semibold">Email</dt>
            <dd className="mt-2">
              <a href={`mailto:${COMPANY.email}`} className="text-blue-700 dark:text-sky-300 underline break-all">
                {COMPANY.email}
              </a>
            </dd>
          </div>
          <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800">
            <dt className="font-semibold">Phone</dt>
            <dd className="mt-2">
              <a href={COMPANY.phoneHref} className="text-blue-700 dark:text-sky-300 underline">
                {COMPANY.phone}
              </a>
            </dd>
          </div>
          <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800">
            <dt className="font-semibold">Address</dt>
            <dd className="mt-2 text-slate-600 dark:text-slate-300">{COMPANY.address}</dd>
          </div>
          <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800">
            <dt className="font-semibold">Business hours</dt>
            <dd className="mt-2 text-slate-600 dark:text-slate-300">{COMPANY.hours}. Closed at weekends.</dd>
          </div>
        </dl>

        <h2 className="mt-12 text-2xl font-semibold">Looking for a job?</h2>
        <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
          We are not the employer for the roles on J-Tech Jobs. To apply, open the job on{" "}
          <a href={JOBS_URL} className="text-blue-700 dark:text-sky-300 underline">
            jobs.jotechinnovations.com
          </a>{" "}
          and use the Apply button, which takes you to the employer&apos;s own site.
        </p>
      </article>
    </SiteLayout>
  );
}
