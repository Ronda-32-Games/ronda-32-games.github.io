import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { channelOf, cleanTag, gameUrl } from '../site/links.js';

const html = readFileSync(new URL('../site/index.html', import.meta.url), 'utf8');
const sky = { app: 'skyfest', page: 'sky-fest' };

test('Telegram cards open the Mini App and keep the channel', () => {
  assert.equal(gameUrl(sky, true, ''), 'https://t.me/ronda32games_bot/skyfest?startapp=hub');
  assert.equal(gameUrl(sky, true, 'tgapp'), 'https://t.me/ronda32games_bot/skyfest?startapp=hub-tgapp');
});

test('browser cards open the web version', () => {
  assert.equal(gameUrl(sky, false, 'reddit'), 'https://ronda-32-games.github.io/sky-fest/?from=hub-reddit');
});

test('channel comes from startapp first, then ?from=, cleaned', () => {
  assert.equal(channelOf('findmini', '?from=x'), 'findmini');
  assert.equal(channelOf('', '?from=Reddit'), 'reddit');
  assert.equal(channelOf(undefined, ''), '');
  assert.equal(cleanTag('test_seed32'), 'testseed32');
  assert.ok(`hub-${cleanTag('a'.repeat(90))}`.length <= 32, 'servers keep 32 characters');
});

test('the page lists the six games once, each with an existing image', () => {
  const cards = [...html.matchAll(/data-app="([^"]+)" data-page="([^"]+)"/g)].map(m => `${m[1]} ${m[2]}`);
  assert.deepEqual(cards.sort(), ['floerush floe-rush', 'lick lick', 'orbithop orbit-hop', 'skyfest sky-fest', 'slicestack slice-stack', 'sum32 sum32']);
  const imgs = [...html.matchAll(/<img src="([^"]+)"/g)].map(m => m[1]);
  assert.equal(imgs.length, 6);
  for (const i of imgs) assert.ok(existsSync(new URL(`../site/${i}`, import.meta.url)), i);
});

test('Telegram script loads before the page script', () => {
  const tag = html.match(/<script[^>]*telegram-web-app\.js[^>]*>/)?.[0];
  assert.ok(tag);
  assert.doesNotMatch(tag, /async|defer/);
});
