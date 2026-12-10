import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    n: "01",
    title: "Wizzo AI (ADHUD)",
    tag: "Enterprise SaaS · AI & RAG",
    year: "2025",
    desc: "Multi-tenant AI booking & automation platform integrating Meta WhatsApp Cloud API with Google Gemini, pgvector RAG, and an intelligent resource constraint engine.",
    stack: ["React 19", "Node.js", "pgvector", "WhatsApp API", "Gemini AI"],
    link: "https://adhud.io",
    image: "/wizzo-project.jpg",
  },
  {
    n: "02",
    title: "BookiFY",
    tag: "Full Stack · AI",
    year: "2025",
    desc: "Transform your books into interactive AI conversations. Upload PDFs or documents and chat with them using voice commands.",
    stack: ["Next.js", "TypeScript", "AI Integration"],
    link: "https://github.com/mvsiyad/BookiFY",
    image: "/bookify-project.png",
  },
  {
    n: "03",
    title: "RhythmTracker",
    tag: "Full Stack · MERN",
    year: "2024",
    desc: "A premium behavioral tracking platform allowing users to monitor rhythmic activities, analyze personal habits, and view visual analytics.",
    stack: ["React", "Node.js", "Express"],
    link: "https://github.com/mvsiyad/RhythmTracker",
    image: "/dashboard-project.png",
  },
  {
    n: "04",
    title: "Wheel-Deal",
    tag: "Frontend App",
    year: "2024",
    desc: "A dynamic automotive trading and leasing portal showcasing product listings, customized search parameters, and an elegant interface.",
    stack: ["React.js", "Tailwind CSS", "Context API"],
    link: "https://github.com/mvsiyad/Wheel-Deal",
    image: "/wheel-deal-project.png",
  },
  {
    n: "05",
    title: "E-Commerce",
    tag: "Full Stack · MERN",
    year: "2024",
    desc: "A comprehensive online shopping portal featuring secure checkout, interactive product catalogs, cart state persistence, and user profiles.",
    stack: ["React", "Node.js", "MongoDB"],
    link: "https://github.com/mvsiyad/e-commerce",
    image: "/ecommerce-project.png",
  },
];

function ProjectRow({ p }: { p: (typeof projects)[number] }) {
  return (
    <li className="group relative reveal">
      <a
        href={p.link}
        target="_blank"
        rel="noopener noreferrer"
        className="relative grid grid-cols-12 items-center gap-x-6 gap-y-5 overflow-hidden py-8 transition-colors duration-500 hover:text-primary-foreground md:px-4"
      >
        {/* Red slide-in bg */}
        <span className="absolute inset-0 -z-20 origin-bottom scale-y-0 bg-primary transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:origin-top group-hover:scale-y-100" />

        <span className="col-span-2 font-display text-xl text-primary transition-colors duration-500 group-hover:text-primary-foreground md:col-span-1">
          {p.n}
        </span>
        <h3 className="col-span-10 font-display text-3xl tracking-tight md:hidden">{p.title}</h3>

        <div className="relative col-span-12 aspect-video overflow-hidden rounded-lg border border-border md:order-last md:col-span-4">
          <Image
            src={p.image}
            alt={`${p.title} preview`}
            fill
            sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 100vw"
            className="object-cover object-left-top"
          />
        </div>

        <div className="col-span-12 md:col-span-7">
          <h3 className="hidden font-display text-4xl tracking-tight md:block lg:text-5xl">{p.title}</h3>
          <p className="text-base text-foreground/80 transition-colors duration-500 group-hover:text-primary-foreground md:mt-3 md:max-w-xl">
            {p.desc}
          </p>
          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {p.stack.slice(0, 3).map((s) => (
                <span key={s} className="rounded-full border border-current/30 px-3 py-1 text-xs">
                  {s}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm">{p.year}</span>
              <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:rotate-45" />
            </div>
          </div>
        </div>
      </a>
    </li>
  );
}

export default function Projects() {
  return (
    <section id="work" className="scroll-mt-16 md:scroll-mt-0 border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-40">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary reveal">02 — Selected work</p>
            <h2 className="mt-6 font-display text-5xl leading-[0.95] md:text-7xl reveal">
              Recent projects.
            </h2>
          </div>
          <p className="max-w-sm text-foreground/70 reveal">
            A curated glimpse of what I&apos;ve been building — full stack products, tools, and
            experiments.
          </p>
        </div>

        <ul className="mt-12 md:mt-20 divide-y divide-border border-y border-border">
          {projects.map((p) => (
            <ProjectRow key={p.n} p={p} />
          ))}
        </ul>
      </div>
    </section>
  );
}
