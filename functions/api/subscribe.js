// Cloudflare Pages Function: /api/subscribe
export async function onRequestPost(context) {
  const { request, env } = context;
  try {
    const subscription = await request.json();
    if (env.IDEAL_LIBRARY_D1) {
      await env.IDEAL_LIBRARY_D1.prepare(
        "INSERT INTO push_subscribers (endpoint, p256dh, auth, created_at) VALUES (?, ?, ?, ?) ON CONFLICT(endpoint) DO NOTHING"
      ).bind(
        subscription.endpoint,
        subscription.keys?.p256dh || '',
        subscription.keys?.auth || '',
        new Date().toISOString()
      ).run();
    }
    return Response.json({ success: true, message: "Subscribed successfully" });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
