// The blends: 48 real portmanteaus in three tiers, each with the two
// ingredient words, a short gloss for each, and the meaning of the blend.
// Every entry is a genuine, well-known blend — nothing invented.
export const BLENDS = [
  // Tier 1 — easy, everyday blends.
  { a: 'SMOKE', ag: 'grey city air', b: 'FOG', bg: 'low cloud on the ground', blend: 'SMOG', gloss: 'grey, dirty air over a city', tier: 1 },
  { a: 'BREAKFAST', ag: 'the morning meal', b: 'LUNCH', bg: 'the midday meal', blend: 'BRUNCH', gloss: 'a late-morning meal', tier: 1 },
  { a: 'MOTOR', ag: 'an engine', b: 'HOTEL', bg: 'a place to sleep', blend: 'MOTEL', gloss: 'a roadside hotel for drivers', tier: 1 },
  { a: 'SPOON', ag: 'for soup', b: 'FORK', bg: 'for spearing food', blend: 'SPORK', gloss: 'one tool that is both', tier: 1 },
  { a: 'WEB', ag: 'the internet', b: 'LOG', bg: 'a diary', blend: 'BLOG', gloss: 'an online diary', tier: 1 },
  { a: 'PICTURE', ag: 'an image', b: 'ELEMENT', bg: 'a tiny part', blend: 'PIXEL', gloss: 'the tiniest dot on a screen', tier: 1 },
  { a: 'MODULATOR', ag: 'it shapes a signal', b: 'DEMODULATOR', bg: 'it reads a signal back', blend: 'MODEM', gloss: 'the box that gets you online', tier: 1 },
  { a: 'WEB', ag: 'the internet', b: 'SEMINAR', bg: 'a teaching class', blend: 'WEBINAR', gloss: 'a class held on the internet', tier: 1 },
  { a: 'IPOD', ag: "Apple's music player", b: 'BROADCAST', bg: 'a show sent out', blend: 'PODCAST', gloss: 'a show you listen to any time', tier: 1 },
  { a: 'GLAMOUR', ag: 'fancy and stylish', b: 'CAMPING', bg: 'sleeping outdoors', blend: 'GLAMPING', gloss: 'camping with a real bed', tier: 1 },
  { a: 'HUNGRY', ag: 'needing food', b: 'ANGRY', bg: 'mad', blend: 'HANGRY', gloss: 'mad because you need food', tier: 1 },
  { a: 'FRIEND', ag: 'someone you like', b: 'ENEMY', bg: 'someone against you', blend: 'FRENEMY', gloss: 'a friend who acts like a rival', tier: 1 },
  { a: 'MOCK', ag: 'pretend', b: 'COCKTAIL', bg: 'a mixed drink', blend: 'MOCKTAIL', gloss: 'a cocktail with no alcohol', tier: 1 },
  { a: 'CHILL', ag: 'calm', b: 'RELAX', bg: 'take it easy', blend: 'CHILLAX', gloss: 'calm down and take it easy', tier: 1 },
  { a: 'BINARY', ag: 'two states, 0 and 1', b: 'DIGIT', bg: 'a single number', blend: 'BIT', gloss: 'the smallest piece of data', tier: 1 },
  { a: 'BRITISH', ag: 'from Britain', b: 'EXIT', bg: 'leaving', blend: 'BREXIT', gloss: 'Britain leaving the EU', tier: 1 },
  // Tier 2 — medium, familiar once you see them.
  { a: 'EMOTION', ag: 'a feeling', b: 'ICON', bg: 'a small picture', blend: 'EMOTICON', gloss: 'a face made of punctuation :-)', tier: 2 },
  { a: 'INFORMATION', ag: 'facts to learn', b: 'COMMERCIAL', bg: 'an advert', blend: 'INFOMERCIAL', gloss: 'a long ad that teaches', tier: 2 },
  { a: 'CYBERNETIC', ag: 'machine-controlled', b: 'ORGANISM', bg: 'a living body', blend: 'CYBORG', gloss: 'part human, part machine', tier: 2 },
  { a: 'TELEVISION', ag: 'TV', b: 'MARATHON', bg: 'a very long event', blend: 'TELETHON', gloss: 'a long TV fundraiser', tier: 2 },
  { a: 'WORK', ag: 'your job', b: 'ALCOHOLIC', bg: 'addicted', blend: 'WORKAHOLIC', gloss: 'someone addicted to working', tier: 2 },
  { a: 'ROMANTIC', ag: 'about love', b: 'COMEDY', bg: 'a funny film', blend: 'ROMCOM', gloss: 'a funny love film', tier: 2 },
  { a: 'DOCUMENTARY', ag: 'a true film', b: 'SERIES', bg: 'a show in episodes', blend: 'DOCUSERIES', gloss: 'a true story in episodes', tier: 2 },
  { a: 'ATHLETIC', ag: 'sporty', b: 'LEISURE', bg: 'free time', blend: 'ATHLEISURE', gloss: 'sporty clothes worn all day', tier: 2 },
  { a: 'MAN', ag: 'a man', b: 'EXPLAIN', bg: 'to tell how it works', blend: 'MANSPLAIN', gloss: 'explaining down to someone', tier: 2 },
  { a: 'VIDEO', ag: 'moving pictures', b: 'BLOG', bg: 'an online diary', blend: 'VLOG', gloss: 'a video diary', tier: 2 },
  { a: 'BRO', ag: 'a close male friend', b: 'ROMANCE', bg: 'a love story', blend: 'BROMANCE', gloss: 'a close friendship between men', tier: 2 },
  { a: 'GIANT', ag: 'huge', b: 'ENORMOUS', bg: 'very big', blend: 'GINORMOUS', gloss: 'really, really big', tier: 2 },
  { a: 'DRAMA', ag: 'a serious story', b: 'COMEDY', bg: 'a funny story', blend: 'DRAMEDY', gloss: 'funny and sad at once', tier: 2 },
  { a: 'GUESS', ag: 'a stab in the dark', b: 'ESTIMATE', bg: 'a careful number', blend: 'GUESSTIMATE', gloss: 'a rough guess at a number', tier: 2 },
  { a: 'NETWORK', ag: 'the internet', b: 'ETIQUETTE', bg: 'good manners', blend: 'NETIQUETTE', gloss: 'good manners online', tier: 2 },
  { a: 'SIMULTANEOUS', ag: 'at the same time', b: 'BROADCAST', bg: 'sent out on air', blend: 'SIMULCAST', gloss: 'aired everywhere at once', tier: 2 },
  // Tier 3 — hard, for word nerds.
  { a: 'QUASI', ag: 'almost, as if', b: 'STELLAR', bg: 'of the stars', blend: 'QUASAR', gloss: 'a super-bright faraway object', tier: 3 },
  { a: 'TANGERINE', ag: 'a small orange fruit', b: 'POMELO', bg: 'a big citrus fruit', blend: 'TANGELO', gloss: 'a citrus fruit, half and half', tier: 3 },
  { a: 'LION', ag: 'king of the jungle', b: 'TIGER', bg: 'striped big cat', blend: 'LIGER', gloss: 'a lion–tiger hybrid', tier: 3 },
  { a: 'ZEBRA', ag: 'striped horse', b: 'HORSE', bg: 'a riding animal', blend: 'ZORSE', gloss: 'a zebra–horse hybrid', tier: 3 },
  { a: 'CHANNEL', ag: 'the sea between England and France', b: 'TUNNEL', bg: 'a passage underground', blend: 'CHUNNEL', gloss: 'the tunnel under the sea', tier: 3 },
  { a: 'EDUCATION', ag: 'learning', b: 'ENTERTAINMENT', bg: 'fun', blend: 'EDUTAINMENT', gloss: 'learning that feels like play', tier: 3 },
  { a: 'ADVERTISEMENT', ag: 'an ad', b: 'EDITORIAL', bg: 'an article', blend: 'ADVERTORIAL', gloss: 'an ad dressed as an article', tier: 3 },
  { a: 'BIOGRAPHICAL', ag: 'about a real life', b: 'PICTURE', bg: 'a film', blend: 'BIOPIC', gloss: 'a film about a real life', tier: 3 },
  { a: 'CAMERA', ag: 'it takes pictures', b: 'RECORDER', bg: 'it records', blend: 'CAMCORDER', gloss: 'a camera that films video', tier: 3 },
  { a: 'ELECTRIC', ag: 'powered', b: 'EXECUTE', bg: 'to carry out', blend: 'ELECTROCUTE', gloss: 'hurt by a shock of power', tier: 3 },
  { a: 'HAZARDOUS', ag: 'dangerous', b: 'MATERIALS', bg: 'stuff', blend: 'HAZMAT', gloss: 'dangerous goods, handled with care', tier: 3 },
  { a: 'OXFORD', ag: 'an old university', b: 'CAMBRIDGE', bg: 'another old university', blend: 'OXBRIDGE', gloss: "England's two old universities", tier: 3 },
  { a: 'BOMBAY', ag: "India's film city", b: 'HOLLYWOOD', bg: "America's film city", blend: 'BOLLYWOOD', gloss: "India's film industry", tier: 3 },
  { a: 'STAY', ag: 'at home', b: 'VACATION', bg: 'a holiday', blend: 'STAYCATION', gloss: 'a holiday spent at home', tier: 3 },
  { a: 'MALICIOUS', ag: 'up to no good', b: 'SOFTWARE', bg: 'a program', blend: 'MALWARE', gloss: 'software up to no good', tier: 3 },
  { a: 'INTERNET', ag: 'the online world', b: 'CITIZEN', bg: 'a member of a place', blend: 'NETIZEN', gloss: 'a person of the internet', tier: 3 },
];

export function blendsOfTier(tier) {
  return BLENDS.filter((entry) => entry.tier === tier);
}
