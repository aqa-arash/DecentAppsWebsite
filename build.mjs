// Writes index.html and one page per app from content.mjs. No dependencies: node build.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { site, apps } from './content.mjs';

const size = (file) => { // width and height of a lossy WebP, so pages don't jump while loading
  const b = readFileSync(`assets/img/${file}.webp`);
  return `width="${b.readUInt16LE(26) & 0x3fff}" height="${b.readUInt16LE(28) & 0x3fff}"`;
};
const phone = ([file, alt], up, lazy = true) =>
  `<img class="phone" src="${up}assets/img/${file}.webp" alt="${alt}" ${size(file)}${lazy ? ' loading="lazy"' : ''}>`;
const icon = (a, up) => `<img class="icon" src="${up}assets/img/icon-${a.id}.webp" alt="" ${size(`icon-${a.id}`)}>`;

const family = apps.filter((a) => !a.solo);
const segue = apps.find((a) => a.solo);

const page = ({ title, description, path, image, theme, more = 'Decent apps', body }) => {
  const up = path ? '../' : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${site.url}${path}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${site.url}${path}">
<meta property="og:image" content="${site.url}assets/img/${image}.webp">
<link rel="icon" href="${up}assets/img/${image}.webp" type="image/webp">
<link rel="preload" href="${up}assets/fonts/gabarito.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}assets/style.css">
</head>
<body class="${theme}">
<a class="skip" href="#main">Skip to content</a>
${body(up)}
<footer class="band"><a href="${up || './'}">${more}</a><a href="mailto:${site.email}">Reach out</a><a href="${site.donate}">Donate</a></footer>
</body>
</html>
`;
};

const why = () => `<section class="band why" id="why">
<h2>SaaS is dead. Take the app.</h2>
<div>
<p>With today’s tools, anyone can make the app they need. Renting simple software by the month no longer makes sense.</p>
<p>But we don’t each have to design the same app from scratch. I took the time to make these, so you don’t have to.</p>
<p>They are free, all of it, always. No trial, no premium version, nothing to unlock.</p>
</div>
<div class="reach">
<h3>Missing something? Found a bug?</h3>
<p>Reach out. I’m happy to fix it, improve the app, or make a new one.</p>
<a class="button" href="mailto:${site.email}">Reach out</a>
<p class="small">${site.email}</p>
</div>
</section>`;

const donate = () => `<section class="band donate" id="donate">
<div><h2>Free, and staying free</h2>
<p>Donations are welcome, but not needed.</p></div>
<a class="button" href="${site.donate}">Donate with PayPal</a>
</section>`;

const get = (a) => [
  a.store ? `<a class="button" href="${a.store}">Get it on Google Play</a>` : '',
  a.web ? `<a class="button" href="${a.web}">Open in your browser</a>` : '',
  a.store ? '' : '<span class="soon">Coming to Google Play</span>',
].join('');

const appPage = (a) => page({
  title: `${a.name}: ${a.short}`, description: a.intro, path: `${a.id}/`, image: `icon-${a.id}`, theme: a.id, more: a.solo ? 'More apps' : 'Decent apps',
  body: (up) => `<header class="hero">
<nav class="band">${a.solo ? `<a href="./">${a.name}</a><a href="#apps">My other apps</a>` : `<a href="${up}">Decent apps</a><a href="#apps">Other apps</a>`}<a href="#donate">Donate</a></nav>
<div class="band lead">
<div class="words">
<p class="name">${icon(a, up)}${a.name}</p>
<h1>${a.title}</h1>
<p>${a.intro}</p>
<div class="get">${get(a)}</div>
<p class="small">Free, always. ${a.needs}.</p>
</div>
<div class="pair">${a.hero.map((s) => phone(s, up, false)).join('')}</div>
</div>
</header>
<main id="main">
<section class="band spots">
${a.spots.map(([file, alt, h, p]) => `<article><div class="stage">${phone([file, alt], up)}</div><h2>${h}</h2><p>${p}</p></article>`).join('\n')}
</section>
<section class="band more">
<h2>What else it does</h2>
<div class="lists">${a.more.map(([h, items]) => `<div><h3>${h}</h3><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`).join('')}</div>
<p class="small">Good to know: ${a.note}</p>
</section>
<section class="band promise">
<div class="first"><h2>${a.online[0]}</h2><p>${a.online[1]}</p></div>
<div><h2>No logs</h2><p>No account, no ads and no tracking. I don’t know who you are or what you do with it.</p></div>
<div><h2>No payments</h2><p>Every feature is included from the start. It’s free and stays free.</p></div>
</section>
${why()}
${donate()}
<section class="band others" id="apps">
<h2>${a.solo ? 'Also from me: the Decent apps' : 'The other Decent apps'}</h2>
<div class="tiles">${family.filter((o) => o !== a).map((o) => `<a class="tile ${o.id}" href="${up}${o.id}/">${icon(o, up)}<b>${o.name}</b><span>${o.short}</span></a>`).join('')}</div>
${a.solo ? '' : `<p class="aside">Looking for music? <a href="${up}${segue.id}/">${segue.name}</a>, a separate app of mine, is a music player that mixes like a DJ.</p>`}
</section>
</main>`,
});

const home = page({
  title: 'Decent apps', path: '', image: 'icon-pdf', theme: 'home',
  description: 'Five free Android apps for PDFs, weather, business cards, room planning and office files. No logs, no ads, no payments.',
  body: (up) => `<header class="band top">
<nav><b>Decent apps</b><a href="#why">Why they’re free</a><a href="#donate">Donate</a></nav>
<h1>They do their job and leave you alone.</h1>
<p>Five Android apps for everyday things. No logs, no ads, no account, no payments. Free, always.</p>
</header>
<main id="main">
<section class="stripes" aria-label="The apps">
${family.map((a) => `<a class="stripe ${a.id}" href="${a.id}/">${icon(a, up)}<h2>${a.name}</h2><p>${a.short}</p>${phone([a.hero[0][0], ''], up, false)}</a>`).join('\n')}
</section>
<section class="band promise">
<div class="first"><h2>No logs</h2><p>No account, no ads and no tracking. I run no server and receive nothing about you.</p></div>
<div><h2>No internet needed</h2><p>Your files stay on your phone. Only Decent Weather goes online, to fetch the forecast.</p></div>
<div><h2>No payments</h2><p>Every feature is included from the start. It’s free and stays free.</p></div>
</section>
<section class="band solo ${segue.id}">
<div>
<p class="name">${icon(segue, up)}${segue.name}</p>
<h2>${segue.title}</h2>
<p>Also from me, but its own thing: ${segue.short.replace('A ', 'a ')}.</p>
<a class="button" href="${segue.id}/">Meet ${segue.name}</a>
</div>
${phone(segue.hero[0], up)}
</section>
${why()}
${donate()}
</main>`,
});

writeFileSync('index.html', home);
for (const a of apps) {
  mkdirSync(a.id, { recursive: true });
  writeFileSync(`${a.id}/index.html`, appPage(a));
}
// GitHub Pages shows this for any address that doesn't exist, at any depth, so its links start from the site root.
writeFileSync('404.html', page({
  title: 'Page not found', path: '', image: 'icon-pdf', theme: 'home', description: 'This page does not exist.',
  body: () => `<header class="band top"><h1>Nothing here.</h1><p><a href="${new URL(site.url).pathname}">See the apps</a></p></header>`,
}).replace(/(href|src)="(?=assets\/|\.\/)(\.\/)?/g, `$1="${new URL(site.url).pathname}`).replace(/<a class="skip"[^\n]*\n|<link rel="canonical"[^\n]*\n/g, ''));
console.log(`Wrote index.html and ${apps.length} app pages`);
