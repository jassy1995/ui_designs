import { Link } from "react-router-dom";
import SiteLayout from "../components/company/SiteLayout";

const STEPS = [
  {
    title: "Discovery and requirements",
    text: "We start by learning how your business works today: who does what, which tools you use, and where time or money is lost. Together we agree the outcome the project must deliver and what is out of scope.",
    result: "A short written brief you can share with your team.",
  },
  {
    title: "Planning and design",
    text: "We choose the technology, sketch the screens and plan the data the system will hold. Where it helps, we build a clickable prototype so you can try the flow before anything is built.",
    result: "A plan with milestones, and screens you have approved.",
  },
  {
    title: "Building in small steps",
    text: "We build the most important part first and show it to you early, then add to it in regular releases. Each release is tested, and your feedback shapes the next one.",
    result: "Working software you can use and review throughout.",
  },
  {
    title: "Launch and support",
    text: "We put the system live, move any existing data across and show your team how to use it. After launch we monitor errors and performance, fix problems and keep the software up to date and secure.",
    result: "A live system, documentation, and a team to contact when you need changes.",
  },
];

export default function HowWeWork() {
  return (
    <SiteLayout>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h1 className="text-4xl font-bold">How we work</h1>
        <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          We follow a clear, open process so you always know what is being built, why, and what comes next. We run our
          own product, J-Tech Jobs, the same way.
        </p>

        <ol className="mt-12 space-y-10">
          {STEPS.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-4">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 text-white font-bold"
              >
                {index + 1}
              </span>
              <div>
                <h2 className="text-xl font-semibold">{step.title}</h2>
                <p className="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">{step.text}</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  <strong>You get:</strong> {step.result}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="mt-14 text-2xl font-semibold">Working together</h2>
        <ul className="mt-4 space-y-3 text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-5">
          <li>One point of contact for the whole project.</li>
          <li>Regular updates in plain language, with working software to look at.</li>
          <li>Clear scope and milestones agreed before work starts.</li>
        </ul>

        <p className="mt-12">
          <Link to="/contact-us" className="font-semibold text-blue-700 dark:text-sky-300 hover:underline">
            Start a conversation
          </Link>
        </p>
      </article>
    </SiteLayout>
  );
}
