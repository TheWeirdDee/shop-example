/** What a cart costs, in cents. */
export function total(cart) {
  return cart.items.reduce((sum, { cents, quantity }) => sum + cents * quantity, 0);
}
