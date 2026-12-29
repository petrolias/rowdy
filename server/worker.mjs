// The one piece of Rowdy that runs on Cloudflare: it joins phones on one Wi-Fi. The page itself is a static file.
import { createHub } from './hub.mjs';

export class Together {
  constructor() { this.hub = createHub(); }
  async fetch(request) {
    const pair = new WebSocketPair(), socket = pair[1];
    socket.accept();
    const client = this.hub.connect(request.headers.get('CF-Connecting-IP') || '', text => socket.send(text));
    socket.addEventListener('message', e => client.message(e.data));
    socket.addEventListener('close', () => client.close());
    socket.addEventListener('error', () => client.close());
    return new Response(null, { status: 101, webSocket: pair[0] });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/together') return new Response('Not found', { status: 404 });
    if (request.headers.get('Upgrade') !== 'websocket') return new Response('Expected a WebSocket', { status: 426 });
    // only our own page may use it, and the Android app, whose page is served from localhost on the phone
    const from = request.headers.get('Origin');
    if (from && ![url.host, 'localhost'].includes(new URL(from).host)) return new Response('Forbidden', { status: 403 });
    return env.TOGETHER.get(env.TOGETHER.idFromName('all')).fetch(request);
  }
};
