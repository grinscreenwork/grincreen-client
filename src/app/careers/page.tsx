import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getJobs } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import type { Job } from "@/lib/content-types";

export const metadata: Metadata = pageMetadata({
  title: "Careers",
  description: "Open roles at GrinScreen, a digital marketing agency in Bangladesh. See what we're hiring for and apply.",
  path: "/careers",
});

// Roles come from the admin panel; refresh at least once a minute.
export const revalidate = 60;

const MODE_LABEL: Record<Job["workMode"], string> = { onsite: "On-site", remote: "Remote", hybrid: "Hybrid" };

function Chip({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${
        accent ? "border-brand-bright/40 bg-brand/10 text-brand-bright" : "border-border text-fg-muted"
      }`}
    >
      {children}
    </span>
  );
}

export default async function CareersPage() {
  const jobs = await getJobs();

  return (
    <div className="pt-24">
      <section className="mx-auto max-w-7xl px-6 py-20">
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-brand-bright">Careers</p>
          <h1 className="font-display font-bold text-fg" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
            Join the team.
          </h1>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-fg-muted">
            Here&apos;s what we&apos;re hiring for right now. Pick a role and hit Apply.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-28">
        {jobs.length > 0 ? (
          <ul className="grid gap-4">
            {jobs.map((job, i) => (
              <li key={job.id}>
                <Reveal delay={Math.min(i * 0.06, 0.3)}>
                  <article className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-brand-bright/40 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <h2 className="font-display text-xl font-semibold text-fg">{job.title}</h2>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Chip accent>{MODE_LABEL[job.workMode]}</Chip>
                        {job.jobType && <Chip>{job.jobType}</Chip>}
                        {job.location && <Chip>{job.location}</Chip>}
                      </div>
                    </div>
                    <a
                      href={job.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Apply for ${job.title}`}
                      className="inline-flex shrink-0 items-center justify-center gap-2 self-stretch rounded-full bg-brand-bright px-7 py-3 font-semibold text-white transition-colors duration-200 hover:bg-brand-glow sm:self-auto"
                    >
                      Apply
                      <span aria-hidden="true">→</span>
                    </a>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl border border-dashed border-border px-6 py-16 text-center text-fg-muted">
            There are no open roles right now. Please check back soon.
          </p>
        )}
      </section>
    </div>
  );
}
