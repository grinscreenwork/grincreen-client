import { supabase } from "./supabase";
import type { CaseStudy, Client, Job, Photo, Poster, Reel, Stat, Testimonial, Visual } from "./content-types";

/* ─── Row → UI mapping ────────────────────────────────────────── */

type Row = Record<string, unknown>;
const s = (v: unknown) => (typeof v === "string" && v.length ? v : undefined);
const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

function toReel(r: Row): Reel {
  return {
    id: String(r.id),
    title: String(r.title),
    tagline: s(r.description),
    src: String(r.video_url),
    poster: s(r.poster_url) ?? "",
    client: s(r.client_name),
    aspect: s(r.aspect_ratio) ?? "9:16",
  };
}

function toPoster(r: Row): Poster {
  return {
    id: String(r.id),
    title: String(r.title),
    description: s(r.description),
    images: arr<{ url?: string }>(r.images).map((i) => i.url).filter((u): u is string => !!u),
  };
}

function toCaseStudy(r: Row, index: number): CaseStudy {
  const brand = String(r.brand);
  return {
    id: String(r.id),
    slug: String(r.slug),
    eyebrow: `Case Study ${String(index + 1).padStart(2, "0")}`,
    brand,
    logo: s(r.logo_url) ? { src: String(r.logo_url), alt: brand } : undefined,
    tagline: String(r.tagline),
    description: String(r.description),
    campaign: s(r.campaign),
    duration: s(r.duration),
    pillars: arr<string>(r.pillars),
    pillarsTitle: s(r.pillars_title),
    problem: s(r.problem),
    idea: s(r.idea),
    community: s(r.community),
    stats: arr<Stat>(r.stats),
    insight: s(r.insight),
    visuals: arr<Row>(r.visuals).flatMap((v): Visual[] => {
      const alt = s(v.alt) ?? brand;
      if (v.kind === "reel" && s(v.url)) return [{ kind: "reel", src: String(v.url), poster: s(v.poster_url) ?? "", alt }];
      if (s(v.url)) return [{ kind: "image", src: String(v.url), alt }];
      return [];
    }),
  };
}

function toTestimonial(r: Row): Testimonial {
  return {
    id: String(r.id),
    name: String(r.client_name),
    role: s(r.role),
    organization: String(r.organization),
    quote: String(r.quote),
    image: s(r.image_url),
  };
}

function toClient(r: Row): Client {
  return { id: String(r.id), name: String(r.name), logo: String(r.logo_url) };
}

function toPhoto(r: Row): Photo {
  const n = (v: unknown) => (typeof v === "number" && v > 0 ? v : undefined);
  return { id: String(r.id), title: s(r.title), src: String(r.image_url), width: n(r.width), height: n(r.height) };
}

function toJob(r: Row): Job {
  const mode = r.work_mode === "remote" || r.work_mode === "hybrid" ? r.work_mode : "onsite";
  return {
    id: String(r.id),
    title: String(r.title),
    workMode: mode,
    jobType: s(r.job_type),
    location: s(r.location),
    applyUrl: String(r.apply_url),
  };
}

/* ─── Fetchers (server-side; empty list if the database is unreachable) ── */

async function rows(table: string, featuredOnly: boolean): Promise<Row[]> {
  const sb = supabase();
  if (!sb) return [];
  let q = sb.from(table).select("*").eq("published", true);
  if (featuredOnly) q = q.eq("featured", true);
  const { data, error } = await q.order("sort_order", { ascending: true }).order("created_at", { ascending: false });
  if (error) {
    console.error(`[content] ${table}: ${error.message}`);
    return [];
  }
  return (data ?? []) as Row[];
}

export async function getReels(): Promise<Reel[]> {
  return (await rows("gs_reels", false)).map(toReel);
}

/** Reels the admin marked "featured on home". Falls back to the first few if none are marked. */
export async function getFeaturedReels(limit = 6): Promise<Reel[]> {
  const featured = (await rows("gs_reels", true)).map(toReel);
  if (featured.length) return featured.slice(0, limit);
  return (await getReels()).slice(0, limit);
}

export async function getPosters(): Promise<Poster[]> {
  return (await rows("gs_posters", false)).map(toPoster).filter((p) => p.images.length > 0);
}

export async function getCaseStudies(featuredOnly = false): Promise<CaseStudy[]> {
  return (await rows("gs_case_studies", featuredOnly)).map(toCaseStudy);
}

export async function getClients(): Promise<Client[]> {
  return (await rows("gs_clients", false)).map(toClient);
}

export async function getPhotos(): Promise<Photo[]> {
  return (await rows("gs_photos", false)).map(toPhoto);
}

export async function getJobs(): Promise<Job[]> {
  return (await rows("gs_jobs", false))
    .map(toJob)
    .filter((j) => /^https:\/\//i.test(j.applyUrl)); // defence in depth: only ever link to https
}

export async function getTestimonials(featuredOnly = false): Promise<Testimonial[]> {
  return (await rows("gs_testimonials", featuredOnly)).map(toTestimonial);
}
