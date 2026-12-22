const BOT = 'https://t.me/ronda32games_bot';
const PAGES = 'https://ronda-32-games.github.io';

/** Keeps a channel tag to letters, digits and "-": "_" would switch on the games' test keys. */
export function cleanTag(tag) {
  return (tag ?? '').toLowerCase().replace(/[^a-z0-9-]/g, '').replace(/^-+|-+$/g, '').slice(0, 20);
}

/** Channel that brought the player here: Telegram's startapp, or ?from= in a browser. */
export function channelOf(startParam, search) {
  return cleanTag(startParam || new URLSearchParams(search).get('from'));
}

/**
 * Inside Telegram a card opens the game's Mini App; in a browser it opens the web version.
 * The channel travels along (hub-<channel>) so each game still knows where the player came from.
 */
export function gameUrl({ app, page }, inTelegram, channel) {
  const tag = channel ? `hub-${channel}` : 'hub';
  return inTelegram ? `${BOT}/${app}?startapp=${tag}` : `${PAGES}/${page}/?from=${tag}`;
}
