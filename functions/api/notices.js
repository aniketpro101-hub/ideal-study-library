// Cloudflare Pages Function: /api/notices
export async function onRequestGet(context) {
  const { env } = context;
  try {
    if (env.IDEAL_LIBRARY_KV) {
      const notice = await env.IDEAL_LIBRARY_KV.get('notice_ticker', 'json');
      return Response.json(notice || { active: false });
    }
    return Response.json({ text: "Welcome to Ideal Study Library!", active: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  try {
    const data = await request.json();
    if (env.IDEAL_LIBRARY_KV) {
      await env.IDEAL_LIBRARY_KV.put('notice_ticker', JSON.stringify(data));
    }
    return Response.json({ success: true, updated: data });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
