// Company facts shown across the site. Keep them in step with the J-Tech Jobs site (job-website src/lib/site-info.ts).
export const COMPANY = {
  name: "J-Tech Innovations",
  legalName: "J-TECH INNOVATIONS",
  url: "https://jotechinnovations.com",
  email: "hello@jotechinnovations.com",
  phone: "+234 814 327 4300",
  phoneHref: "tel:+2348143274300",
  address: "4 Kate Gada Street, off Ekoro Road, Abule Egba, Lagos, Nigeria",
  hours: "Monday to Friday, 9:00 to 18:00 WAT",
};

export const JOBS_URL = "https://jobs.jotechinnovations.com";

export const SERVICES = [
  {
    title: "Custom software development",
    text: "Software built around how your business already works: internal tools, customer portals, dashboards and back-office systems that replace spreadsheets and manual steps.",
  },
  {
    title: "Web application development",
    text: "Fast, accessible web applications that work on phones first. We handle the interface, the server, the database and hosting, so you have one team responsible for the whole product.",
  },
  {
    title: "API and system integration",
    text: "Connecting the tools you already pay for. We build and document APIs, link payment, messaging and accounting services, and move data between systems reliably.",
  },
  {
    title: "Business automation",
    text: "Repetitive work such as reports, reminders, reconciliations and data entry, handled by software on a schedule, with clear logs so you can see what ran and when.",
  },
  {
    title: "AI automation",
    text: "Practical uses of AI where they save real time: sorting and summarising documents, drafting replies, and extracting data, always with a person able to check the result.",
  },
];

// Served pages: path, browser title and search description. The prerender script and the sitemap use this list.
export const PAGES = [
  {
    path: "/",
    title: "J-Tech Innovations | Software and AI solutions from Lagos",
    description:
      "J-Tech Innovations builds reliable software, web applications, integrations and AI automation for businesses, and runs J-Tech Jobs, a free global job board.",
  },
  {
    path: "/about-us",
    title: "About J-Tech Innovations",
    description:
      "Who we are, what we build and how we think about software: a Lagos-based technology company behind J-Tech Jobs and custom software for businesses.",
  },
  {
    path: "/how-we-work",
    title: "How we work | J-Tech Innovations",
    description:
      "Our process from first conversation to support after launch: discovery, planning, building in small steps, and looking after what we ship.",
  },
  {
    path: "/contact-us",
    title: "Contact J-Tech Innovations",
    description: "Email, phone, address and business hours for J-Tech Innovations in Lagos, Nigeria.",
  },
  {
    path: "/privacy-policy",
    title: "Privacy policy | J-Tech Innovations",
    description: "How J-Tech Innovations collects, uses and protects personal information.",
  },
  {
    path: "/terms-and-conditions",
    title: "Terms and conditions | J-Tech Innovations",
    description: "The terms that apply when you use the J-Tech Innovations website and services.",
  },
];

export const pageMeta = (path) => PAGES.find((page) => page.path === path);
