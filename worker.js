// OfficeTalk on Cloudflare (free plan).
//  - Website files in /public are served directly by Cloudflare (free, unlimited).
//  - /ws        -> the live room (Durable Object, in-memory only)
//  - /api/*     -> translation, notes download, AI minutes
//  - /healthz   -> simple status check
import { Room } from './room.js';
import { handleApi } from './api.js';

export { Room };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/ws') {
      if (request.headers.get('Upgrade') !== 'websocket') {
        return new Response('Expected a WebSocket upgrade', { status: 426 });
      }
      // One shared office room. Channels (Tech, Design, ...) are handled inside it.
      const stub = env.ROOM.get(env.ROOM.idFromName('office-main'));
      return stub.fetch(request);
    }

    if (url.pathname.startsWith('/api/')) {
      return handleApi(request, url);
    }

    if (url.pathname === '/healthz' || url.pathname === '/ping-health') {
      return new Response('OK', { headers: { 'Cache-Control': 'no-store' } });
    }

    return env.ASSETS.fetch(request);
  }
};
