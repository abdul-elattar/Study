// Writes index.html. Verse text always comes from data/verses.json; partial verses must be exact cuts of it.
import fs from 'node:fs';
const V = JSON.parse(fs.readFileSync('data/verses.json', 'utf8'));
const NAMES = { 3: 'Al Imran', 6: 'al-An‘am', 21: 'al-Anbiya', 28: 'al-Qasas', 29: 'al-‘Ankabut', 35: 'Fatir', 36: 'Ya-Sin', 39: 'az-Zumar', 41: 'Fussilat', 42: 'ash-Shura', 51: 'adh-Dhariyat', 52: 'at-Tur', 57: 'al-Hadid', 67: 'al-Mulk', 112: 'al-Ikhlas' };
const ad = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const strip = s => s.replace(/[\u06D6-\u06DB\u06DE]+$/u, '');

/** v(['52:35'], {arTo, arFrom: word index, en: 'exact cut', plain: '...'}) */
function v(keys, o = {}) {
  let ar = [], en = [];
  for (const k of keys) {
    let a = V[k].ar, e = V[k].en;
    const w = a.split(' ');
    if (o.words) { a = strip(w.slice(o.words[0], o.words[1]).join(' ')); }
    if (o.en) { if (!e.includes(o.en)) throw new Error('translation cut not found: ' + k); e = o.en; if (o.words) e = (o.words[0] ? '…\u00A0' : '') + e + '\u00A0…'; }
    const n = k.split(':')[1];
    ar.push(o.words ? (o.words[0] ? '…\u00A0' : '') + a + (o.words[1] ? '\u00A0…' : `\u00A0<span class="ayah">\u06DD${ad(n)}</span>`) : `${a}\u00A0<span class="ayah">\u06DD${ad(n)}</span>`);
    en.push(e.replace(/[.,;]$/, ''));
  }
  const [s, a0] = keys[0].split(':'), a1 = keys.at(-1).split(':')[1];
  const ref = `${s}:${a0}${a1 !== a0 ? '–' + a1 : ''}`;
  const audio = keys.map(k => k.split(':').map(x => x.padStart(3, '0')).join('')).join(',');
  const end = s => /[?!…]$/.test(s) ? s : s + '.';
  return `<figure class="verse">
  <blockquote lang="ar" dir="rtl">${ar.join(' ')}</blockquote>
  <p class="tr">${en.map(end).join(' ')}</p>
  ${o.plain ? `<p class="plain"><b>In plain words:</b> ${o.plain}</p>` : ''}
  <figcaption><a href="https://quran.com/${s}/${a0}${a1 !== a0 ? '-' + a1 : ''}" target="_blank" rel="noopener">Surah ${NAMES[s]}, ${ref}${o.words ? ' (part)' : ''}</a>
  <button class="listen" type="button" data-audio="${audio}" aria-label="Listen to ${ref}">Listen</button></figcaption>
</figure>`;
}
const read = (a, b) => `<dl class="readings"><div><dt>How scholars read it</dt><dd>${a}</dd></div><div><dt>What astronomers see</dt><dd>${b}</dd></div></dl>`;
const step = (id, scene, nav, title, body) => `
<section class="step" id="${id}" data-scene="${scene}" data-nav="${nav}"><div class="text"><h2>${title}</h2>${body}</div></section>`;

const beginning = [
step('b1', 'empty', 'Allah alone', '1. Before everything, Allah', `
${v(['57:3'], { plain: 'Nothing came before Him and nothing will outlast Him.' })}
<p>Visitors from Yemen once asked the Prophet ﷺ how it all began. His answer opened: “There was Allah and nothing else before Him” (Bukhari 7418).</p>
<p>The picture is empty on purpose. Space, time and matter are all created things, so there is nothing here to draw.</p>
<p class="aside">The hadith goes on to mention the Throne over the water, and scholars discuss which created thing came first. They agree that each of them was created.</p>`),
step('b2', 'be', 'Be', '2. The command: Be', `
${v(['36:82'], { plain: 'When Allah wants something to exist, His word is enough. It exists.' })}
<p>When people make something, they rearrange what is already there. A carpenter needs wood. The Quran describes creation as needing only Allah’s will.</p>
<p>The word taking shape in the picture is <span lang="ar" dir="rtl" class="inl">كُن</span>, <i>kun</i>, “Be”.</p>
<p class="aside">Physics can describe the universe from a tiny fraction of a second onward. It has no tested theory of the very first moment.</p>`),
step('b3', 'parted', 'Joined, then parted', '3. Joined together, then parted', `
${v(['21:30'], { words: [0, 10], en: 'Have not those who disbelieve known that the heavens and the earth were of one piece, then We parted them', plain: 'The heavens and the earth were one closed thing, and Allah opened it.' })}
<p>The Arabic pair is <i>ratq</i>, something sewn shut, and <i>fatq</i>, opening it up. Scroll slowly and watch the sealed sphere come apart.</p>
${read('Ibn Kathir records several early views. Ibn Abbas: the sky was closed and gave no rain, the earth was closed and grew nothing, then both were opened. Sa‘id ibn Jubayr: the two were attached, then the heavens were raised.',
'About 13.8 billion years ago, everything we can observe was packed into an extremely hot, dense state, and it has been spreading out ever since.')}
<p class="aside">Linking this verse to the Big Bang is a modern reading. Many Muslims find it striking. Others warn against tying the Quran to a theory that may be revised.</p>`),
step('b4', 'expand', 'Stretched wide', '4. The heaven stretched wide', `
${v(['51:47'], { plain: 'Allah built the sky with power, and He is the one who makes it vast.' })}
<p>Every speck here is a galaxy. As you scroll, the galaxies stay the same size while the space between them grows.</p>
${read('The word <i>musi‘un</i> means “those who make vast”. Ibn Kathir explains that Allah made the sky wide and raised it without pillars. Many modern readers also hear “We are expanding it”.',
'In the 1920s, Lemaître and Hubble showed that distant galaxies are moving away from us, and the farther ones move faster. Space itself is stretching.')}`),
step('b5', 'smoke', 'Smoke', '5. When the heaven was smoke', `
${v(['41:11'], { plain: 'The sky was still smoke when Allah called it and the earth to take their form, and both obeyed.' })}
${read('The word is <i>dukhan</i>, smoke. Classical commentators took it as the raw material that the seven heavens were formed from.',
'For its first 380,000 years or so the universe was a glowing fog that light could not cross. Then it cooled and cleared. Telescopes still pick up that first free light, called the cosmic microwave background.')}
<p class="aside">The two pictures sit well side by side, but they are not the same statement. The verse speaks of the sky and the earth together, and the earth formed billions of years after the fog cleared.</p>`),
step('b6', 'galaxy', 'Lamps', '6. Lamps in the lowest heaven', `
${v(['67:5'], { words: [0, 5], en: "And verily We have beautified the world's heaven with lamps", plain: 'Allah decorated the sky we see with stars.' })}
<p>Gravity pulled the thinning gas into clumps, and the clumps lit up. The Webb telescope has seen a galaxy, MoM-z14, as it was about 280 million years after the beginning.</p>
<p>The stars around this galaxy are real. They are the 5,044 brightest in our own sky, each in its true position.</p>`),
step('b7', 'orbits', 'Orbits', '7. Each floating in an orbit', `
${v(['21:33'], { plain: 'Night, day, the sun and the moon each follow the path set for them.' })}
<p>The verb is <i>yasbahun</i>, “they swim”. Nothing holds these bodies up, and each one keeps to its course.</p>
<p>Our Sun lit up about 4.6 billion years ago, when the universe was already nine billion years old. The planets formed from the leftover disc of gas and dust.</p>
<p class="aside">Sizes, distances and speeds are squeezed so that all eight planets fit in one picture.</p>`),
step('b8', 'earth', 'Water and life', '8. Every living thing from water', `
${v(['21:30'], { words: [10, 16], en: 'we made every living thing of water', plain: 'Allah made all life from water.' })}
<p>This is the second half of the verse from step 3. In one sentence it moves from the opening of the heavens to life on earth.</p>
<p>Earth formed about 4.5 billion years ago. The oldest widely accepted traces of life are roughly 3.5 billion years old, and every living thing we know of depends on water.</p>`),
step('b9', 'scroll', 'The scroll closes', 'One day, rolled up again', `
${v(['21:104'], { plain: 'Allah will roll up the skies the way a scribe rolls up a page. He made creation once, and He will make it again.' })}
<p>What had a beginning can have an end. For the Quran, the first creation is also the proof of the second: whoever did it once can repeat it.</p>
<p>That is the story. Now comes the question it raises. Why think that any of this needed a Creator?</p>`),
];

const argument = [
step('a1', 'dominoes', 'It needs a cause', 'Step 1. Whatever begins has a cause', `
<div class="control"><button type="button" class="act" data-act="push">Push the first one</button></div>
${v(['52:35', '52:36'], { plain: 'Did they come from nothing? Did they make themselves? Did they make the universe? They are not sure of any of it.' })}
<p>The verse lays out the options and lets you test each one.</p>
<ul class="opts"><li><b>Made by nothing.</b> Nothing has no power and no properties. It cannot do anything.</li>
<li><b>Made by themselves.</b> To make yourself, you would have to exist before you exist.</li>
<li><b>Made by us.</b> Nobody claims to have made the heavens and the earth.</li></ul>
<p>One option is left unsaid: they have a Maker. Jubayr ibn Mut‘im heard the Prophet ﷺ recite these lines at sunset prayer and later said that his heart nearly flew (Bukhari 4854).</p>
<p>The dominoes make the same point. They can stand for ever. If they fall, something started the fall.</p>`),
step('a2', 'horizon', 'The sky changes', 'Step 2. The universe began', `
<p class="lead">Three reasons support this step. The first two come from thinking, the third from telescopes.</p>
<h3>First reason: it changes</h3>
${v(['6:76'], { plain: 'Abraham saw a star and said, “This is my Lord.” When it set, he said that he could not love things that set.' })}
<p>Abraham then does the same with the moon and the sun. Each one rises, shines and disappears. Many commentators say he was reasoning with his people in their own terms, to show them that such things cannot be God.</p>
<p>Muslim theologians turned this into an argument. Everything in the universe moves or rests, joins or separates. Each of those states arrives and then passes. A thing that is never without states that began must have begun too.</p>`),
step('a3', 'ghazali', 'No endless past', 'Second reason: an endless past could never be finished', `
<div class="control"><div class="count" aria-live="off"><div><b id="cY">0</b><span>years passed</span></div><div><b id="cS">0</b><span>turns of the Sun</span></div><div><b id="cJ">0</b><span>turns of Jupiter</span></div><div><b id="cK">0</b><span>turns of Saturn</span></div></div>
<button type="button" class="act" data-act="endless">Suppose it never started</button></div>
<p>Abu Hamid al-Ghazali (d. 1111) asked his readers to count. In the astronomy of his day the Sun circles the Earth once a year, Jupiter in twelve years and Saturn in thirty. So the Sun’s total is always thirty times Saturn’s.</p>
<p>Now suppose the circling never had a start. Both totals are endless, so neither is larger. Yet one is still thirty times the other. He concluded that a past like that cannot be real.</p>
<p>There is a simpler way to feel it. If an endless line of days had to pass before today, today would never have come. It did come, so the line had a first day.</p>`),
step('a4', 'rewind', 'Running time backwards', 'Third reason: the sky points back to a start', `
<div class="control"><label for="age">Drag to turn back time</label><input id="age" type="range" min="0" max="1000" value="1000">
<div class="count"><div><b id="uA">13.8 billion</b><span>years old</span></div><div><b id="uD">as today</b><span>distances</span></div><div><b id="uT">−270 °C</b><span>average temperature</span></div></div></div>
${v(['29:20'], { words: [0, 8], en: 'Travel in the land and see how He originated creation', plain: 'Go and look at the world to find out how Allah began it.' })}
<p>The galaxies are moving apart, so earlier they were closer together. Run that backwards and everything we can see becomes smaller, denser and hotter, until our physics stops working about 13.8 billion years ago.</p>
<p class="aside">This is support and not final proof. It shows that the universe as we know it has a finite age. Some physicists explore models with something earlier, so theologians rest more weight on the first two reasons.</p>`),
step('a5', 'lamps', 'So it has a cause', 'Step 3. So the universe has a cause', `
<div class="control"><button type="button" class="act" data-act="cut">Take away the support</button></div>
<p class="lead">If whatever begins has a cause, and the universe began, then the universe has a cause. Could that cause have a cause, and so on without end?</p>
${v(['35:15'], { plain: 'Everyone depends on Allah. He depends on no one.' })}
<p>Look at the lamps. Each hangs from the one above. Adding a thousand more lamps does not explain why any of them is up. It only adds more things that need holding. Somewhere there must be a support that holds the others and hangs from nothing.</p>
<p>Ibn Sina (d. 1037) used this idea to build a second route to the same place. It works even for someone who doubts that the universe began. Everything around us might not have existed, so it borrows its existence. Borrowing has to end with something that exists by itself and cannot fail to exist.</p>`),
step('a6', 'worlds', 'What the cause is like', 'Step 4. What the cause must be like', `
<div class="control"><button type="button" class="act" data-act="choose">Light a different world</button></div>
<p class="lead">Ask what could bring a whole universe into being, and the answer narrows quickly.</p>
<dl class="attrs">
<div><dt>Without beginning</dt><dd>If it had begun, it would need a cause as well. <q>He is the First and the Last</q> <cite>57:3</cite></dd></div>
<div><dt>Beyond space, time and matter</dt><dd>These came into being with the universe, so their cause is not made of them. <q>Naught is as His likeness</q> <cite>42:11</cite></dd></div>
<div><dt>Powerful</dt><dd>It brought about everything else there is. <q>Allah is Creator of all things</q> <cite>39:62</cite></dd></div>
<div><dt>Willing and knowing</dt><dd>The universe could have been different in countless ways. Picking one possibility among equals is what a will does. <q>Thy Lord bringeth to pass what He willeth and chooseth</q> <cite>28:68</cite></dd></div>
<div><dt>One</dt><dd>Two ultimate powers would limit each other, and then neither would be ultimate. <q>If there were therein gods beside Allah, then verily both (the heavens and the earth) had been disordered</q> <cite>21:22</cite></dd></div>
</dl>
<p>Each sphere in the picture stands for a world that might have been. Only one of them was made real.</p>`),
step('a7', 'trails', 'One', 'Step 5. The One the argument points to', `
<blockquote class="basmala" lang="ar" dir="rtl">${V.basmala.ar}</blockquote>
${v(['112:1', '112:2', '112:3', '112:4'], { plain: 'Allah is one. Everything needs Him. He has no child and no parent, and nothing is like Him.' })}
<p>The argument has reached a cause that is uncaused, without beginning, powerful, willing and one. Surah al-Ikhlas says it in four short lines and gives Him His name.</p>
<p>Reason goes this far. In Islam, what comes after is learned from revelation: that He is merciful, that He hears, and what He asks of us.</p>
<p class="aside">These are real star paths, traced as the night sky appears to turn around a single point.</p>`),
];

const objections = [
['If everything has a cause, who caused Allah?',
 'It seems unfair to demand a cause for the universe and then stop at God.',
 'The first line says that whatever <em>begins</em> has a cause. It does not say that everything has one. Allah did not begin, so the question does not reach Him. The Prophet ﷺ expected it: people would keep asking until someone says, “who created Allah?” (Muslim 134).',
 'Critics then ask why the universe itself could not be the thing without a beginning. That is exactly what Step 2 is about, so the debate really turns on that step.'],
['Does quantum physics show things appearing without a cause?',
 'Particles can appear in a vacuum, and nothing seems to decide exactly when.',
 'A quantum vacuum is not nothing. It has energy and follows laws. Those are the conditions that let the particles appear, and they need explaining as well. Being unpredictable is also different from being uncaused.',
 'Physicists disagree about how to interpret quantum events. Some philosophers think they do weaken the idea that every beginning must have a cause.'],
['Is an endless past really impossible?',
 'Modern mathematics handles infinity without contradiction. Since Cantor, it has been normal for an endless set to match a part of itself, so “thirty times as many” and “equally many” can both be true.',
 'Consistent in mathematics is not the same as possible in the world. Endless sets of ideas can be defined, but endless days have to pass one after another, and a line with no first day could not be completed.',
 'This is the most disputed point in the whole argument. Philosophers such as Wes Morriston and Alex Malpass argue that the reasoning fails, and William Lane Craig and Andrew Loke defend it.'],
['Could the universe have gone through many cycles, or never had a first moment?',
 'Some models have a universe that bounces, or one whose past is finite but has no first edge, as Stephen Hawking suggested. If there was no time before the Big Bang, there was no moment for a cause to act in.',
 'If the past is finite, the universe still began, even without a sharp first instant. A cause also need not come earlier in time. And Ibn Sina’s route in Step 3 does not need a beginning at all.',
 'Physics has not settled what happened at the very start. The argument should not claim that it has.'],
['Maybe the parts need a cause but the whole does not?',
 'Bertrand Russell gave the example that every person has a mother, but humanity as a whole does not have one.',
 'Sometimes the whole does share a feature of its parts: a wall made only of bricks is a brick wall. Defenders say that depending on something else is that kind of feature. Adding dependent things together never adds up to something independent.',
 'Both sides accept that such reasoning can fail. They disagree about whether it fails here.'],
['Why must the cause have a will?',
 'Perhaps some impersonal thing outside time produced the universe.',
 'If an impersonal cause was always there with everything it needed, its effect would always have been there too. A universe that began points to a choice. This was al-Ghazali’s reply to the philosophers, who held that the world flowed from God eternally.',
 'Critics answer that a timeless person making a choice is just as hard to picture.'],
['Do all Muslim scholars use this argument?',
 'If it is so strong, you might expect every scholar to teach it.',
 'All Muslims hold that Allah created everything, but they differ on this proof. The kalam theologians, al-Ghazali among them, built it. Ibn Rushd (d. 1198) found it weaker than the Quran’s own appeals to design and care in nature. Ibn Taymiyya (d. 1328) held that Allah has always been creating, while each created thing has a beginning.',
 'Many scholars teach that belief in Allah rests first on <i>fitra</i>, the natural awareness people are born with, and that arguments like this one remove doubts.'],
];

const sources = [
['The Quran', [
 ['Arabic text: Uthmani script, edition by Khaled Hosny', 'https://github.com/khaledhosny/quran-data'],
 ['English: Marmaduke Pickthall, The Meaning of the Glorious Koran (1930). The “plain words” lines are our own summaries.', 'https://github.com/fawazahmed0/quran-api'],
 ['Ibn Kathir on 21:30', 'https://quran.com/21:30/tafsirs/en-tafisr-ibn-kathir'], ['Ibn Kathir on 51:47', 'https://quran.com/51:47/tafsirs/en-tafisr-ibn-kathir']]],
['Hadith', [['Sahih al-Bukhari 7418, on the beginning', 'https://sunnah.com/bukhari:7418'], ['Sahih al-Bukhari 4854, Jubayr ibn Mut‘im', 'https://sunnah.com/bukhari:4854'], ['Sahih Muslim 134, “who created Allah?”', 'https://sunnah.com/muslim:134a']]],
['The argument', [
 ['Stanford Encyclopedia of Philosophy: Cosmological Argument', 'https://plato.stanford.edu/entries/cosmological-argument/'],
 ['Stanford Encyclopedia: al-Ghazali on infinite orbits', 'https://plato.stanford.edu/entries/infinity/al-ghazali.html'],
 ['Al-Ghazali, Moderation in Belief, trans. A. Yaqub (Chicago, 2013), and The Incoherence of the Philosophers, first discussion', ''],
 ['Jon Hoover, Ibn Taymiyyah on God, Creation, and Time', 'https://nottingham-repository.worktribe.com/OutputFile/4792714'],
 ['Jon Hoover, Perpetual Creativity in the Perfection of God (2004)', 'https://nottingham-repository.worktribe.com/output/1021538']]],
['Astronomy', [['NASA: Webb and the early universe', 'https://science.nasa.gov/mission/webb/early-universe/'], ['NASA/JPL: Planck and the oldest light', 'https://www.jpl.nasa.gov/news/planck-mission-brings-universe-into-sharp-focus/']]],
['Built with', [['three.js (MIT)', 'https://github.com/mrdoob/three.js'], ['Vite (MIT)', 'https://github.com/vitejs/vite'], ['d3-celestial star catalogue (BSD)', 'https://github.com/ofrohn/d3-celestial'], ['Earth images from three-globe (MIT), based on NASA Blue Marble', 'https://github.com/vasturiano/three-globe'], ['three.js guidance from threejs-skills (MIT)', 'https://github.com/cloudai-x/threejs-skills'], ['Amiri Quran, Markazi Text and Alegreya Sans typefaces (OFL)', 'https://github.com/fontsource/fontsource']]],
];

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>How did the universe begin? The Quran and the cosmological argument in 3D</title>
<meta name="description" content="The start of the universe from an Islamic perspective, step by step in 3D: verses of the Quran, what astronomers see, and the cosmological argument from al-Ghazali to today.">
<meta property="og:title" content="How did the universe begin?"><meta property="og:description" content="The Quran and the cosmological argument, step by step in 3D."><meta property="og:type" content="website">
<meta property="og:url" content="https://abdul-elattar.github.io/Study/origin-of-the-universe/"><meta property="og:image" content="https://abdul-elattar.github.io/Study/origin-of-the-universe/share.jpg"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b1b40"><link rel="icon" href="./icon.svg" type="image/svg+xml">
<script type="module" src="/src/main.js"></script></head><body>
<a class="skip" href="#argument">Skip to the argument</a>
<div id="stage"><canvas id="gl" aria-hidden="true"></canvas><div id="labels" aria-hidden="true"></div></div>
<header><nav aria-label="Main"><a href="#top">Start</a><a href="#beginning">Beginning</a><a href="#argument">Argument</a><a href="#objections">Objections</a><a href="#sources">Sources</a></nav></header>
<nav id="rail" aria-label="Steps"></nav>
<main>
<section class="step hero" id="top" data-scene="lantern" data-nav="Start"><div class="text">
<h1>How did the universe begin?</h1>
<p class="lead">The Quran answers with a question of its own.</p>
${v(['52:35'], { plain: 'Did they come from nothing, or did they make themselves?' })}
<p>Follow the story of creation in eight steps, then test the argument that Muslim thinkers built on this verse.</p>
<p class="go"><a class="act" href="#beginning">Start at the beginning</a><a class="act quiet" href="#argument">Go to the argument</a></p>
</div></section>
<section class="step" id="brief" data-scene="lantern2" data-nav="In three lines"><div class="text"><h2>The whole argument in three lines</h2>
<ol class="syll"><li>Whatever begins to exist has a cause.</li><li>The universe began to exist.</li><li>So the universe has a cause.</li></ol>
<p>Muslim scholars call this <i>dalil al-huduth</i>, the proof from beginning. Al-Ghazali set it out in <i>Moderation in Belief</i> around the year 1095. In the West it is known as the kalam cosmological argument.</p>
<p>Three lines are easy to say, so each one has to be tested. First comes the story of the beginning, then the argument, and then the strongest objections to it.</p>
<p class="aside">Nothing in these pictures represents Allah. Lights, lamps and spheres stand only for created things. Drag any picture to turn it.</p></div></section>
<div id="beginning" class="anchor"></div>
<section class="part" data-scene="empty"><h2>The beginning</h2><p>Eight steps from the first command to the first life. Each one keeps the verse, the scholars’ readings and the astronomy apart, so you can see which is which.</p></section>
${beginning.join('')}
<div id="argument" class="anchor"></div>
<section class="part" data-scene="empty"><h2>The argument</h2><p>Five steps from “it began” to “who began it”. Each step rests on the one before.</p></section>
${argument.join('')}
<section class="light" id="objections" data-scene="none" data-nav="Objections"><div class="wide"><h2>What people object, and how Muslims reply</h2>
<p class="lead">Philosophers have argued over this for a thousand years. These are the strongest questions, with a fair answer and an honest note on what stays open.</p>
${objections.map(([q, a, b, c]) => `<details><summary>${q}</summary><div class="ob"><div><h3>The objection</h3><p>${a}</p></div><div><h3>The reply</h3><p>${b}</p></div><div><h3>Still open</h3><p>${c}</p></div></div></details>`).join('\n')}
</div></section>
<section class="step end" id="end" data-scene="trails" data-nav="Look up"><div class="text"><h2>Now go outside and look up</h2>
${v(['3:190', '3:191'], { plain: 'The sky and the turning of night and day are signs for people who think. They reflect on them and say: Lord, You did not make this for nothing.' })}
<p>The Quran gives its argument as an invitation to keep looking and keep thinking.</p>
<p class="go"><a class="act" href="#top">Go back to the start</a></p></div></section>
<section class="light" id="sources" data-scene="none" data-nav="Sources"><div class="wide"><h2>Sources</h2><div class="src">
${sources.map(([h, l]) => `<div><h3>${h}</h3><ul>${l.map(([t, u]) => `<li>${u ? `<a href="${u}" target="_blank" rel="noopener">${t}</a>` : t}</li>`).join('')}</ul></div>`).join('\n')}
</div><p class="aside">Recitation: Mishary Rashid Alafasy, streamed from everyayah.com. This page is an introduction. For questions of faith, ask a scholar you trust.</p></div></section>
</main></body></html>`;
fs.writeFileSync('index.html', html);
console.log('index.html', html.length);
