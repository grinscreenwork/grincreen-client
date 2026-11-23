import { NextResponse, after, type NextRequest } from "next/server";
import { randomUUID } from "node:crypto";
import { supabase } from "@/lib/supabase";

// Meeting requests from /book. Validated here, then inserted with the
// publishable key: row-level security only lets this key INSERT bookings
// (never read, change or delete them).

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s\-().]{6,30}$/;

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real people never fill this hidden field. Pretend success to bots.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const notes = typeof body.notes === "string" ? body.notes.trim() : "";

  if (!name || name.length > 120) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!EMAIL.test(email) || email.length > 200) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (!PHONE.test(phone)) return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  if (notes.length > 2000) return NextResponse.json({ error: "Notes are too long (2000 characters max)." }, { status: 400 });

  const sb = supabase();
  if (!sb) return NextResponse.json({ error: "Booking is temporarily unavailable. Please email us instead." }, { status: 503 });

  const id = randomUUID();
  const { error } = await sb.from("gs_bookings").insert({ id, name, email, phone, notes: notes || null });
  if (error) {
    console.error("[book] insert failed:", error.message);
    return NextResponse.json({ error: "Couldn't save your request. Please try again or email us." }, { status: 500 });
  }

  // Ask the admin app to send the confirmation + owner emails. Runs after the visitor already
  // got their response, so a slow or down mail server never makes the form feel broken.
  const adminUrl = process.env.ADMIN_URL;
  const secret = process.env.NOTIFY_SECRET;
  if (adminUrl && secret) {
    after(async () => {
      try {
        const res = await fetch(new URL("/api/notify/booking", adminUrl), {
          method: "POST",
          headers: { "content-type": "application/json", "x-notify-secret": secret },
          body: JSON.stringify({ id }),
          signal: AbortSignal.timeout(20_000),
        });
        if (!res.ok) console.error("[book] notify responded", res.status);
      } catch (e) {
        console.error("[book] notify failed:", e instanceof Error ? e.message : e);
      }
    });
  }

  return NextResponse.json({ ok: true });
}
