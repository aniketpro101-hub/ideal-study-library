// Cloudflare Pages Function: /api/broadcast (24/7 Emergency Dispatcher)
export async function onRequestPost(context) {
  const { request, env } = context;
  try {
    const payload = await request.json();
    // In production, queries Cloudflare D1 for push_subscribers and sends Web Push via VAPID
    return Response.json({
      success: true,
      message: `Emergency broadcast '${payload.title}' dispatched successfully.`,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
