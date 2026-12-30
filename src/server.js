import { createServer } from 'node:http';

/** Carts live in this process and nowhere else. When it ends, they are gone. */
const carts = new Map();
const started = new Date().toISOString();
const PORT = Number(process.env.PORT ?? 4100);

async function body(request) {
  let text = '';
  for await (const chunk of request) text += chunk;
  return JSON.parse(text);
}

const server = createServer(async (request, response) => {
  const send = (status, value) => response.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(value));
  const [, name, id] = new URL(request.url, 'http://localhost').pathname.split('/');
  try {
    if (name === 'health') return send(200, { ok: true, started, carts: carts.size });
    if (name !== 'carts') return send(404, { error: 'not found' });
    if (request.method === 'POST') {
      const cart = await body(request);
      carts.set(cart.id, cart);
      return send(201, cart);
    }
    if (id === undefined) return send(200, [...carts.values()]);
    const cart = carts.get(id);
    return cart === undefined ? send(404, { error: 'no such cart' }) : send(200, cart);
  } catch {
    return send(400, { error: 'bad request' });
  }
});
server.listen(PORT, '127.0.0.1', () => console.log(`carts on http://127.0.0.1:${PORT} since ${started}`));
