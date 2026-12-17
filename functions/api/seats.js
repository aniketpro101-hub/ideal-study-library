// Cloudflare Pages Function: /api/seats
export async function onRequestGet(context) {
  const { env } = context;
  try {
    if (env.IDEAL_LIBRARY_KV) {
      const seats = await env.IDEAL_LIBRARY_KV.get('seat_status', 'json');
      return Response.json(seats || {});
    }
    return Response.json({ A: "available", B: "available", E: "limited" });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  try {
    const data = await request.json();
    if (env.IDEAL_LIBRARY_KV) {
      await env.IDEAL_LIBRARY_KV.put('seat_status', JSON.stringify(data));
    }
    return Response.json({ success: true, seats: data });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
