import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { isValidEmail } from "@/lib/utils";

const UNIQUE_VIOLATION = "23505";

export async function POST(request: Request) {
  let body: { email?: unknown; source?: unknown; company?: unknown };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field, bots usually do.
  if (typeof body.company === "string" && body.company.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const source = typeof body.source === "string" ? body.source.slice(0, 64) : "unknown";

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const supabase = getSupabaseServerClient();

  if (!supabase) {
    // Local/dev fallback when SUPABASE_URL / SUPABASE_ANON_KEY aren't configured.
    console.warn("early-access: Supabase is not configured; signup was not persisted", {
      email,
      source,
    });
    return NextResponse.json({ ok: true });
  }

  const { error } = await supabase.from("early_access_signups").insert({ email, source });

  if (error && error.code !== UNIQUE_VIOLATION) {
    console.error("early-access: failed to persist signup", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
