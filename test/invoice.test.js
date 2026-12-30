import assert from 'node:assert/strict';
import { test } from 'node:test';
import { total } from '../src/invoice.js';

const base = `http://127.0.0.1:${process.env.PORT ?? 4100}`;
const carts = await (await fetch(`${base}/carts`)).json();
const cart = (id) => carts.find((each) => each.id === id);

test('the service has carts', () => assert.ok(carts.length > 0));

test('a cart costs the sum of its items', () => assert.equal(total(cart('c-1001')), 2500));

test('a voucher takes its part off', () => assert.ok(total(cart('c-1002')) < 1047));

test('every total is a whole number of cents', () => {
  for (const each of carts) assert.ok(Number.isInteger(total(each)), `${each.id} costs ${total(each)}`);
});
