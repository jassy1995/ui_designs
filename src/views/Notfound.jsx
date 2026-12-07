import { Link } from "react-router-dom";
import SiteLayout from "../components/company/SiteLayout";

export default function Notfound() {
  return (
    <SiteLayout>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-24">
        <h1 className="text-4xl font-bold">Page not found</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">This page doesn&apos;t exist or has moved.</p>
        <Link to="/" className="mt-6 inline-block font-semibold text-blue-700 dark:text-sky-300 hover:underline">
          Go to the home page
        </Link>
      </section>
    </SiteLayout>
  );
}
