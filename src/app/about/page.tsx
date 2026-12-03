import type { Metadata } from "next";
import Link from "next/link";
import { TopNav } from "@/components/TopNav";
import { getAbout, getProjects } from "@/data/content";
import { CornerBrackets } from "@/components/Decoration";
import { PageLabel } from "@/components/PageLabel";

export const metadata: Metadata = {
  title: "About",
  description: "Sound, light and experience design studio founded in 2023 by Tekh Balance.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [about, projects] = await Promise.all([getAbout(), getProjects()]);
  return (
    <div className="flex flex-1 flex-col">
      <TopNav />
      <main className="relative mx-auto max-w-3xl px-6 py-16 lg:px-0">
        <CornerBrackets />

        <PageLabel>About</PageLabel>

        <h1 className="mt-6 text-3xl leading-snug text-foreground">
          {about.headline}
        </h1>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-foreground/90">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <section className="mt-14">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
            <span aria-hidden>+</span> Services
          </p>
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {about.services.map((s, i) => (
              <li key={s.name} className="grid grid-cols-[2.5rem_1fr] gap-x-2 py-4 sm:grid-cols-[2.5rem_16rem_1fr] sm:gap-x-6">
                <span className="pt-1 font-mono text-[10px] tracking-[0.15em] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-base text-foreground">{s.name}</span>
                {s.detail && (
                  <span className="col-start-2 mt-1 text-sm leading-relaxed text-muted sm:col-start-3 sm:mt-0 sm:text-base">
                    {s.detail}
                  </span>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.15em]">
            <Link href="/deploy" className="text-accent hover:underline">
              Kit list → Deploy
            </Link>
          </p>
        </section>

        <div className="mt-12">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
            <span aria-hidden>+</span> Creating
          </p>
          <ul className="mt-3 space-y-1.5">
            {about.creating.map((c) => (
              <li key={c} className="text-base text-foreground/90">
                {c}
              </li>
            ))}
          </ul>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-6 border-l-2 border-line pl-4 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">Founded</dt>
            <dd className="mt-1 text-foreground">{about.founded}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">Director</dt>
            <dd className="mt-1 text-foreground">{about.director}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">Based</dt>
            <dd className="mt-1 text-foreground">{about.based}</dd>
          </div>
        </dl>

        <div className="mt-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
            Selected clients
          </p>
          <p className="mt-3 text-lg leading-relaxed text-muted">
            {about.clients.map((name, i) => {
              const project = projects.find((p) => p.client === name);
              return (
                <span key={name}>
                  {i > 0 && " · "}
                  {project ? (
                    <Link href={`/${project.slug}`} className="text-foreground hover:text-accent hover:underline">
                      {name}
                    </Link>
                  ) : (
                    name
                  )}
                </span>
              );
            })}
          </p>
        </div>

        <div className="mt-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
            Certifications
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {about.certifications.map((b) => (
              <span
                key={b}
                className="border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted"
              >
                {b}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-14 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
          <Link href="/contact" className="text-accent hover:underline">
            Get in touch →
          </Link>
        </p>
      </main>
    </div>
  );
}
