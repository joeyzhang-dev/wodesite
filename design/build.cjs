const fs = require('node:fs');
process.chdir(__dirname);
const read = path => fs.readFileSync(path, 'utf8');
const posts = JSON.parse(read('../blog/entries.json'));
const activity = JSON.parse(read('activity.json'));
const lists = JSON.parse(read('lists.json'));
const escapeText = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function list(name) {
  const items = lists[name].map(text => `<div class="item"><span>${escapeText(text)}</span></div>`);
  return `<section class="${name}"><h2>${name}</h2>${items.join('')}</section>`;
}

const journal=posts.map(p=>`<article><time datetime="${p.date.replaceAll('.','-')}">${p.date}</time><p>${escapeText(p.content)}</p></article>`).join('');
const heat=(name,noun)=>{
const days=activity[name].days.slice(-30);
const total=days.reduce((s,i)=>s+i.count,0);
return `<section class="heat"><h3>${name}</h3><div class="grid" role="img" aria-label="${total} ${noun} over 30 days ending ${activity.end}">${days.map(d=>`<i style="--l:${d.level}" title="${d.date} · ${d.count} ${noun}"></i>`).join('')}</div><div class="total">${total} ${noun}</div></section>`
}
// In the original, trail 8 is drawn first, furthest behind the sharp copy.
const kicks=[[-60,65,25],[50,-55,-28],[-55,60,35],[60,-45,-18],[-48,-55,30],[55,48,-25],[-50,45,20],[45,-50,-15]];
const trails=kicks.map(([x,y,r],i)=>`<span style="--n:${7-i};--kick-x:${x};--kick-y:${y};--kick-r:${r}deg">joey</span>`).join('');
const designs=fs.readdirSync('sigils').filter(f=>f.endsWith('.svg')).sort();
const options=designs.map(name=>`<template data-sigil="${parseInt(name,10)}">${read('sigils/'+name)}</template>`).join('');
const output=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>joey zhang</title><meta name="color-scheme" content="dark"><link rel="stylesheet" href="style.css"></head>
<body><main>
<div class="composition">
<header>
<div class="identity"><h1>${read('mark.svg')}</h1><div>wsg i really like math</div></div>
<nav aria-label="social links">
            <a href="https://linkedin.com/in/joeyzhangdev" target="_blank" rel="noopener">linkedin</a>
            <a href="https://github.com/joeyzhang-dev" target="_blank" rel="noopener">github</a>
            <a href="https://www.instagram.com/joeysixfive/" target="_blank" rel="noopener">instagram</a>
        </nav>
${list('stats')}${list('goals')}
</header>
<canvas class="night" width="820" height="600" aria-hidden="true"></canvas>
<div class="sigil afterimage">${read('sigils/04-afterimage.svg')}</div>
<div class="music"><button type="button" aria-pressed="false" aria-label="Play music"><i aria-hidden="true"></i></button><a href="https://open.spotify.com/track/244o1WJ8wPcYY8D206B0pp" target="_blank" rel="noopener">M!$ter K</a><div class="trash"><svg viewBox="0 0 210 148" aria-label="house music is trash" role="img"><defs><path id="arc" d="M12 82C49 -18 193 33 174 142"/></defs><text><textPath href="#arc" textLength="261">HOUSE MUSIC IS TRASH</textPath></text></svg></div></div>
<div class="echo" aria-hidden="true">${trails}</div>
<div class="sigil rosary">${read('sigils/03-rosary.svg')}</div>
<canvas class="knot" width="440" height="560" aria-hidden="true"></canvas>
${list('books')}
<div class="type"><div class="speed">195<span>WPM</span></div><div class="monkey">monkeytype</div></div>
</div>
<div class="below">
<aside><h2>last 30 days</h2><div class="maps">${heat('github','contributions')}${heat('monkeytype','tests')}</div><small>through ${activity.end.replaceAll('-','.')}</small></aside>
<section class="diary"><h2>diary</h2>${journal}</section>
</div>
<footer><span>joeyz.space</span><span>calorie deficit + 10k steps</span></footer>
</main>
<div class="play-effect" aria-hidden="true"><div class="yahooo"><span style="animation-delay: 0.5s">y</span><span style="animation-delay: 0.4s">a</span><span style="animation-delay: 0.3s">h</span><span style="animation-delay: 0.2s">o</span><span style="animation-delay: 0.1s">o</span><span style="animation-delay: 0s">o</span></div></div>
<audio loop preload="none" src="banger.mp3"></audio>
${options}
<script src="design/compare.js"></script>
<script src="design/move.js"></script>
</body></html>
`;
fs.writeFileSync('../index.html', output);
