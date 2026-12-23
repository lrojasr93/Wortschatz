// Wortschatz Pro: opens Polar's checkout or the customer's subscription page for the signed-in user.
// POST { "action": "checkout", "period": "month" | "year" }  → { "url": checkout page }
// POST { "action": "portal" }                                  → { "url": manage subscription page }
// The Polar customer is tied to the Supabase user id (external_customer_id), so polar-webhook knows whom to give Pro.
//
// Secrets (Supabase → Edge Functions → Secrets): POLAR_ACCESS_TOKEN, POLAR_PRODUCT_MONTH, POLAR_PRODUCT_YEAR,
// optional POLAR_SERVER=sandbox for tests and SITE_URL (default https://rumboalemania.com).
import { createClient } from "npm:@supabase/supabase-js@2";

const SITE = Deno.env.get("SITE_URL") ?? "https://rumboalemania.com";
const POLAR = Deno.env.get("POLAR_SERVER") === "sandbox" ? "https://sandbox-api.polar.sh" : "https://api.polar.sh";
const cors = {
  "Access-Control-Allow-Origin": SITE,
  "Access-Control-Allow-Headers": "authorization, content-type, apikey, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

async function polar(path: string, body: unknown) {
  const r = await fetch(POLAR + path, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + Deno.env.get("POLAR_ACCESS_TOKEN"),
      "Polar-Version": "2026-10",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error("Polar " + r.status + " " + JSON.stringify(data).slice(0, 300));
  return data;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "method" }, 405);

  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });
  const { data: { user } } = await admin.auth.getUser(token);
  if (!user) return json({ error: "login" }, 401);

  const body = await req.json().catch(() => ({}));
  try {
    if (body.action === "portal") {
      const s = await polar("/v1/customer-sessions/", { external_customer_id: user.id, return_url: SITE + "/app/" });
      return json({ url: s.customer_portal_url });
    }
    const product = Deno.env.get(body.period === "year" ? "POLAR_PRODUCT_YEAR" : "POLAR_PRODUCT_MONTH");
    if (!product) return json({ error: "product not configured" }, 500);
    const c = await polar("/v1/checkouts/", {
      products: [product],
      external_customer_id: user.id,
      customer_email: user.email,
      success_url: SITE + "/app/?pro=ok&checkout_id={CHECKOUT_ID}",
    });
    return json({ url: c.url });
  } catch (e) {
    console.error(e);
    // No customer yet (never paid): nothing to manage.
    if (body.action === "portal") return json({ error: "no subscription" }, 404);
    return json({ error: "polar" }, 502);
  }
});
