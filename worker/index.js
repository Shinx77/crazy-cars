export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/cars' && request.method === 'GET') {
      const result = await env.DB.prepare(
        'SELECT id, name, brand, price, specs, color, tint, tag FROM cars ORDER BY id'
      ).all();

      return Response.json(result.results);
    }

    if (url.pathname === '/api/sell-requests' && request.method === 'POST') {
      let body;
      try {
        body = await request.json();
      } catch {
        return Response.json({ error: 'Invalid JSON.' }, { status: 400 });
      }

      const make = String(body.make || '').trim();
      const year = String(body.year || '').trim();
      const km = String(body.km || '').trim();
      const phone = String(body.phone || '').replace(/\D/g, '');

      if (!make || !year || !km || !/^[6-9]\d{9}$/.test(phone)) {
        return Response.json({ error: 'Invalid sell request.' }, { status: 400 });
      }

      await env.DB.prepare(
        'INSERT INTO sell_requests (make, year, km, phone) VALUES (?, ?, ?, ?)'
      ).bind(make, year, km, phone).run();

      return Response.json({ ok: true }, { status: 201 });
    }

    if (url.pathname.startsWith('/api/') && request.method === 'OPTIONS') {
      return new Response(null, { status: 204 });
    }

    if (url.pathname.startsWith('/api/')) {
      return Response.json({ error: 'Not found.' }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
};
