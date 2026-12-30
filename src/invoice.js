/** What a cart costs, in cents. A voucher takes its percentage off the whole cart. */
export function total(cart) {
  const sum = cart.items.reduce((all, { cents, quantity }) => all + cents * quantity, 0);
  return Math.round(sum * (1 - (cart.voucher ?? 0) / 100));
}
