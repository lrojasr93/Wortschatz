// Wortschatz Pro: Polar calls this when a customer's subscriptions change (event customer.state_changed).
// Active subscription → plan 'pro' until the end of the paid period + 3 days of grace.
// No active subscription → back to 'free' (a running 7-day trial is left alone).
// Deploy without JWT check (Polar has no Supabase login): supabase functions deploy polar-webhook --no-verify-jwt
// Secret: POLAR_WEBHOOK_SECRET (the one shown when creating the webhook in Polar).
import { createClient } from "npm:@supabase/supabase-js@2";
import { webhooks } from "npm:@polar-sh/sdk@1.9.0/2026-10";

const GRACE_MS = 3 * 864e5;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("", { status: 405 });
  const raw = await req.text();
  let event: any;
  try {
    event = await webhooks.validateEvent(raw, Object.fromEntries(req.headers), Deno.env.get("POLAR_WEBHOOK_SECRET") ?? "");
  } catch (e) {
    // Unknown event types are fine (202 so Polar doesn't retry); a bad signature is refused.
    if ((e as Error).name === "PolarWebhookUnknownTypeError") return new Response("", { status: 202 });
    console.error("webhook refused", (e as Error).message);
    return new Response("", { status: 403 });
  }
  if (event.type !== "customer.state_changed") return new Response("", { status: 202 });

  const st = event.data;
  const uid = st.external_id;
  if (!uid || !UUID.test(uid)) return new Response("", { status: 202 });

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });
  const subs: any[] = st.active_subscriptions ?? [];
  const ends = subs.map((s) => Date.parse(s.current_period_end)).filter(Number.isFinite);
  let row: Record<string, unknown>;
  if (subs.length) {
    const until = ends.length ? Math.max(...ends) + GRACE_MS : Date.now() + 31 * 864e5;
    row = { plan: "pro", pro_until: new Date(until).toISOString() };
  } else {
    const { data: cur } = await db.from("plans").select("plan, pro_until").eq("user_id", uid).maybeSingle();
    const trialRunning = cur?.plan === "trial" && Date.parse(cur.pro_until) > Date.now();
    row = trialRunning ? {} : { plan: "free", pro_until: null };
  }
  const { error } = await db.from("plans").upsert(
    { user_id: uid, polar_customer_id: st.id, updated_at: new Date().toISOString(), ...row },
    { onConflict: "user_id" },
  );
  if (error) {
    console.error("plans upsert", error.message);
    return new Response("", { status: 500 }); // Polar retries
  }
  return new Response("", { status: 200 });
});
