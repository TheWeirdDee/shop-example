/** Puts a few carts into the running service. Prices are in cents. */
const base = `http://127.0.0.1:${process.env.PORT ?? 4100}`;
const CARTS = [
  { id: 'c-1001', items: [{ sku: 'mug', cents: 1250, quantity: 2 }] },
  { id: 'c-1002', items: [{ sku: 'pen', cents: 199, quantity: 3 }, { sku: 'pad', cents: 450, quantity: 1 }], voucher: 10 },
  { id: 'c-1003', items: [{ sku: 'sticker', cents: 0, quantity: 5 }] },
];

for (let tries = 0; ; tries += 1) {
  try {
    if ((await fetch(`${base}/health`)).ok) break;
  } catch (error) {
    if (tries === 50) throw error;
  }
  await new Promise((resolve) => setTimeout(resolve, 100));
}
for (const cart of CARTS) {
  const answer = await fetch(`${base}/carts`, { method: 'POST', body: JSON.stringify(cart) });
  if (!answer.ok) throw new Error(`cart ${cart.id}: ${answer.status}`);
}
console.log(await (await fetch(`${base}/health`)).json());
