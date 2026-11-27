// Shapes the UI works with (kept free of server-only imports so client components can use them).

export type Reel = {
  id: string;
  title: string; // brand / project name shown as the caption title
  tagline?: string; // one-line caption
  src: string;
  poster: string;
  client?: string;
  /** Preferred dimension from the admin, e.g. "9:16". */
  aspect: string;
};

export type Poster = {
  id: string;
  title: string;
  description?: string;
  images: string[];
};

export type Stat = { value: string; label: string; sub?: string };

export type Visual =
  | { kind: "image"; src: string; alt: string }
  | { kind: "reel"; src: string; poster: string; alt: string };

export type CaseStudy = {
  id: string;
  slug: string;
  eyebrow: string;
  brand: string;
  logo?: { src: string; alt: string };
  tagline: string;
  description: string;
  campaign?: string;
  duration?: string;
  pillars: string[];
  pillarsTitle?: string;
  problem?: string;
  idea?: string;
  community?: string;
  stats: Stat[];
  insight?: string;
  visuals: Visual[];
};

export type Client = {
  id: string;
  name: string;
  logo: string;
};

export type Photo = {
  id: string;
  title?: string;
  src: string;
  width?: number;
  height?: number;
};

export type Job = {
  id: string;
  title: string;
  workMode: "onsite" | "remote" | "hybrid";
  jobType?: string;
  location?: string;
  applyUrl: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role?: string;
  organization: string;
  quote: string;
  image?: string;
};

/** "9:16" -> CSS aspect-ratio value. */
export function aspectCss(aspect: string | undefined): string {
  const m = /^(\d+):(\d+)$/.exec(aspect ?? "");
  return m ? `${m[1]} / ${m[2]}` : "9 / 16";
}
