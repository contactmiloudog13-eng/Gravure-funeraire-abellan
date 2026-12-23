/* ===== À COMPLÉTER ===== */
const SITE = {
  logo: '',          // ex. 'img/logo.png'
  realisations: [   // photos de José, retouchées : aucun nom, aucune date, aucun portrait
    { src: 'img/real_livre-noir.webp', mini: 'img/vig_real_livre-noir.webp', l: 1440, h: 1346, p: 880, titre: 'Livre en granit noir, ange et lettres dorées', alt: 'Livre en granit noir, ange et lettres dorées, gravure funéraire Abellan à Miramas' },
    { src: 'img/real_coeur-colombe.webp', mini: 'img/vig_real_coeur-colombe.webp', l: 1080, h: 1258, p: 755, titre: 'Cœur en granit noir, colombe et poème', alt: 'Cœur en granit noir, colombe et poème, gravure funéraire Abellan à Miramas' },
    { src: 'img/real_livre-olivier.webp', mini: 'img/vig_real_livre-olivier.webp', l: 1440, h: 1440, p: 880, titre: 'Livre en granit bleuté, branche d’olivier dorée', alt: 'Livre en granit bleuté, branche d’olivier dorée, gravure funéraire Abellan à Miramas' },
    { src: 'img/real_stele-coeur.webp', mini: 'img/vig_real_stele-coeur.webp', l: 1080, h: 1440, p: 660, titre: 'Monument avec stèle en cœur', alt: 'Monument avec stèle en cœur, gravure funéraire Abellan à Miramas' },
    { src: 'img/real_croissant.webp', mini: 'img/vig_real_croissant.webp', l: 1080, h: 1440, p: 660, titre: 'Monument musulman, croissant et étoile', alt: 'Monument musulman, croissant et étoile, gravure funéraire Abellan à Miramas' },
    { src: 'img/real_granit-fonce.webp', mini: 'img/vig_real_granit-fonce.webp', l: 1086, h: 1210, p: 790, titre: 'Monument en granit foncé', alt: 'Monument en granit foncé, gravure funéraire Abellan à Miramas' },
    { src: 'img/real_granit-gris.webp', mini: 'img/vig_real_granit-gris.webp', l: 1243, h: 1440, p: 759, titre: 'Monument en granit gris, poignée en bronze', alt: 'Monument en granit gris, poignée en bronze, gravure funéraire Abellan à Miramas' },
    { src: 'img/real_croix-lettres.webp', mini: 'img/vig_real_croix-lettres.webp', l: 1080, h: 1440, p: 660, titre: 'Monument, croix huguenote et lettres dorées', alt: 'Monument, croix huguenote et lettres dorées, gravure funéraire Abellan à Miramas' },
    { src: 'img/real_granit-clair.webp', mini: 'img/vig_real_granit-clair.webp', l: 918, h: 1225, p: 659, titre: 'Monument en granit clair', alt: 'Monument en granit clair, gravure funéraire Abellan à Miramas' },
    { src: 'img/real_galets-blancs.webp', mini: 'img/vig_real_galets-blancs.webp', l: 1080, h: 1440, p: 660, titre: 'Monument musulman, galets blancs', alt: 'Monument musulman, galets blancs, gravure funéraire Abellan à Miramas' },
    { src: 'img/real_granit-bleu.webp', mini: 'img/vig_real_granit-bleu.webp', l: 823, h: 1225, p: 591, titre: 'Monument en granit gris-bleu', alt: 'Monument en granit gris-bleu, gravure funéraire Abellan à Miramas' }
  ]
};
/* ======================= */
{
const $ = i => document.getElementById(i), borne = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lisse = x => { x = borne(x); return x * x * (3 - 2 * x); };
const calme = matchMedia('(prefers-reduced-motion:reduce)').matches, co = navigator.connection || {};
const leger = calme || co.saveData || /2g/.test(co.effectiveType || '') || (navigator.deviceMemory || 8) < 2;
const image = s => new Promise((ok, non) => { const i = new Image; i.decoding = 'async'; i.onload = () => ok(i); i.onerror = non; i.src = s; });
const dpr = () => Math.min(3, devicePixelRatio || 1);

if (SITE.logo) { const i = new Image; i.src = SITE.logo; i.alt = 'Gravure Funéraire Abellan'; $('marque').replaceChildren(i); }
const vraies = SITE.realisations.length, photos = vraies ? SITE.realisations : [
  { src: 'img/plaques.webp', alt: 'Trois plaques : Tarn, parchemin en Labrador bleu, Balmoral', titre: 'Plaques et parchemin' }, { src: 'img/gravure.webp', alt: 'Colombe et lettres dorées gravées dans un marbre noir', titre: 'Colombe et lettres dorées' },
  { src: 'img/formes.webp', alt: 'Cœur et livre ouvert en marbre noir', titre: 'Cœur et livre ouvert' }, { src: 'img/monument.webp', alt: 'Monument en marbre noir avec stèle gravée', titre: 'Monument en marbre noir' }, { src: 'img/medaillon.webp', alt: 'Médaillon ovale cerclé d’or', titre: 'Photo céramique ovale' },
  { src: 'img/matiere.webp', alt: 'Chants polis de granit rose, granit gris et marbre noir', titre: 'Granits polis' }, { src: 'img/oiseau.webp', alt: 'Colombe dorée sur un marbre noir', titre: 'Colombe dorée' }];
// Galerie : une photo à la fois, qui se cale au centre ; on glisse, on touche une flèche ou une vignette
{
  $('galerie').classList.toggle('vraies', !!vraies); const mur = $('mur'), vig = $('vignettes'), N = photos.length; let ici = -1, vers = -1, fin, pretes = false;
  photos.forEach((r, i) => { const f = document.createElement('figure'), im = new Image; im.loading = 'lazy'; if (r.l) { im.width = r.l; im.height = r.h; im.sizes = `(max-width:900px) min(100vw, ${Math.round(r.l / r.h * 58)}svh), ${Math.round(r.l / r.h * 680)}px`; im.srcset = `${r.src.replace('.webp', '-800.webp')} ${r.p}w, ${r.src} ${r.l}w`; } im.src = r.src; im.alt = r.alt || ''; im.draggable = false; f.append(im); mur.append(f);
    const b = document.createElement('button'), m = new Image; b.type = 'button'; b.setAttribute('aria-label', `Voir la photo ${i + 1} sur ${N} : ${r.titre || r.alt || ''}`); m.loading = 'lazy'; m.src = r.mini || (vraies ? r.src : r.src.replace('img/', 'img/vig_')); m.alt = ''; b.append(m); b.addEventListener('click', () => aller(i)); vig.append(b); });
  // position de défilement qui met la photo i pile au centre
  const place = i => { const f = mur.children[i]; return f ? f.offsetLeft - (mur.clientWidth - f.offsetWidth) / 2 : 0; }, proche = () => { let b = 0; for (let i = 1; i < N; i++) if (Math.abs(place(i) - mur.scrollLeft) < Math.abs(place(b) - mur.scrollLeft)) b = i; return b; };
  const marquer = i => { if (i === ici) return; ici = i; [...mur.children].forEach((f, k) => { f.classList.toggle('active', k === i); if (pretes && Math.abs(k - i) < 2) f.firstChild.loading = 'eager'; }); [...vig.children].forEach((b, k) => k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); const b = vig.children[i]; vig.scrollTo({ left: b.offsetLeft - (vig.clientWidth - b.offsetWidth) / 2, behavior: calme ? 'auto' : 'smooth' }); $('titre-photo').textContent = photos[i].titre || photos[i].alt || ''; $('compte').textContent = `Réalisation ${i + 1} sur ${N}`; $('prec').disabled = !i; $('suiv').disabled = i === N - 1; };
  const aller = i => { i = borne(i, 0, N - 1); vers = i; marquer(i); mur.scrollTo({ left: place(i), behavior: calme ? 'auto' : 'smooth' }); clearTimeout(fin); fin = setTimeout(() => vers = -1, 900); };
  mur.addEventListener('scroll', () => { const i = proche(); if (vers < 0) marquer(borne(i, 0, N - 1)); else if (i === vers) { clearTimeout(fin); fin = setTimeout(() => vers = -1, 160); } }, { passive: true });
  mur.addEventListener('pointerdown', () => vers = -1);
  $('prec').addEventListener('click', () => aller(ici - 1)); $('suiv').addEventListener('click', () => aller(ici + 1));
  $('galerie').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { e.preventDefault(); aller(ici - 1); } else if (e.key === 'ArrowRight') { e.preventDefault(); aller(ici + 1); } });
  addEventListener('resize', () => { mur.scrollTo({ left: place(Math.max(0, ici)) }); }); marquer(0); pretes = true; const debut = () => { if (ici < 1) mur.scrollLeft = place(0); }; debut(); addEventListener('load', debut);
}

// Aucune image ne surgit : elles sont chargées d'avance, et celles qui arrivent tard apparaissent en fondu
for (const i of document.querySelectorAll('main img[loading=lazy]')) if (!i.complete) { i.classList.add('arrive'); const ok = () => i.classList.add('la'); i.addEventListener('load', ok, { once: true }); i.addEventListener('error', ok, { once: true }); if (i.complete) ok(); }
if (!leger) addEventListener('load', () => setTimeout(() => { for (const i of document.querySelectorAll('img[loading=lazy]')) if (!i.closest('.galerie')) i.loading = 'eager'; }, 3500));
{ // le logo se révèle doucement quand on arrive dessus
  const l = $('logo'); if (!calme && 'IntersectionObserver' in window) { l.classList.add('voile'); const o = new IntersectionObserver(async e => { if (!e[0].isIntersecting) return; o.disconnect(); try { await l.decode(); } catch {} requestAnimationFrame(() => l.classList.add('la')); }, { threshold: .25 }); o.observe(l); }
}

// Pastilles sous les photos : la même pierre, taillée dans un autre granit, arrive en fondu
for (const boite of document.querySelectorAll('.nuance')) {
  const G = [['', 'Gris', 'mass'], ['labbleu', 'Bleu'], ['noirfin', 'Noir'], ['balmoral', 'Rouge'], ['vert', 'Vert']], rang = boite.querySelector('.pastilles'), pieces = [...boite.querySelectorAll('[data-pierre]')].map(e => { const o = e.cloneNode(true); return { ici: e, o }; }), pret = {}; let tour = 0;
  const copie = (o, c) => { const n = o.cloneNode(true), im = n.matches('img') ? n : n.querySelector('img'), url = s => c ? s.replace(/img\/([a-z]+)(-800)?\.webp/g, (m, a, b) => `img/${a}-${c}${b || ''}.webp`) : s; im.loading = 'eager'; im.classList.remove('arrive', 'la'); for (const e of [...n.querySelectorAll('source'), im]) for (const k of ['srcset', 'src']) if (e.getAttribute(k)) e.setAttribute(k, url(e.getAttribute(k))); return [n, im]; };
  const charger = c => pret[c] ||= Promise.all(pieces.map(({ o }) => { const [n, im] = copie(o, c); return im.decode().then(() => n); })).catch(e => { delete pret[c]; throw e; });
  const boutons = G.map(([c, nom, tuile], i) => { const b = document.createElement('button'); b.type = 'button'; b.title = nom; b.setAttribute('aria-label', `Granit ${nom.toLowerCase()}`); b.setAttribute('aria-pressed', !i); b.style.setProperty('--t', `url(img/mini_${tuile || c}.webp)`);
    b.addEventListener('click', async () => { if (b.getAttribute('aria-pressed') === 'true') return; const moi = ++tour; boutons.forEach(x => x.setAttribute('aria-pressed', x === b)); let l; try { l = await charger(c); } catch { return; } if (moi !== tour) return;
      pieces.forEach((q, k) => { const vieux = q.ici, n = l[k].cloneNode(true); n.classList.add('dessus'); vieux.after(n); q.ici = n; const a = n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: calme ? 1 : 650, easing: 'ease-in-out' }); a.finished.catch(() => {}).then(() => { vieux.remove(); n.classList.remove('dessus'); }); }); });
    rang.append(b); return b; });
  if (!leger) { const o = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; o.disconnect(); setTimeout(() => G.slice(1).forEach(([c]) => charger(c).catch(() => {})), 900); }); o.observe(boite); }
}

// Avant / après : on glisse n'importe où sur l'image, au doigt comme à la souris (le curseur natif d'iOS ne suit que sa poignée)
{
  const comp = $('compare'), cur = comp.querySelector('input'), poser = v => { v = borne(v, 0, 100); cur.value = v; comp.style.setProperty('--x', v + '%'); };
  const suivreDoigt = x => { const r = comp.getBoundingClientRect(); poser((x - r.left) / r.width * 100); };
  cur.addEventListener('input', () => poser(+cur.value));
  // souris et stylet
  let tient = false;
  comp.addEventListener('pointerdown', e => { if (e.button || e.pointerType === 'touch') return; tient = true; try { comp.setPointerCapture(e.pointerId); } catch {} suivreDoigt(e.clientX); });
  comp.addEventListener('pointermove', e => { if (tient) suivreDoigt(e.clientX); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) comp.addEventListener(n, () => tient = false);
  // doigt : on lit la direction dès les premiers pixels, puis on s'y tient. Une fois parti sur le côté, la page ne peut plus défiler
  let x0 = 0, y0 = 0, sens = '', pres = false;
  comp.addEventListener('touchstart', e => { const t = e.touches[0], r = comp.getBoundingClientRect(); x0 = t.clientX; y0 = t.clientY; sens = e.touches.length > 1 ? 'page' : ''; pres = Math.abs((x0 - r.left) / r.width * 100 - cur.value) < 16; }, { passive: true });
  comp.addEventListener('touchmove', e => {
    const t = e.touches[0], dx = Math.abs(t.clientX - x0), dy = Math.abs(t.clientY - y0);
    if (!sens && dx + dy > 4) sens = dy > dx * (pres ? 2.6 : 1.7) ? 'page' : 'cote';
    if (sens === 'cote') { if (e.cancelable) e.preventDefault(); suivreDoigt(t.clientX); }
  }, { passive: false });
  comp.addEventListener('touchcancel', () => sens = '');
  comp.addEventListener('touchend', e => { if (!sens && e.changedTouches[0]) suivreDoigt(e.changedTouches[0].clientX); sens = ''; });
}

const dessins = []; let prevu = false;
const demander = () => { if (!prevu) { prevu = true; requestAnimationFrame(t => { prevu = false; let encore = false; for (const d of dessins) if (d(t)) encore = true; if (encore) demander(); }); } };
const barre = document.querySelector('.fil i');
dessins.push(() => { const m = document.documentElement.scrollHeight - innerHeight; barre.style.setProperty('--p', m > 0 ? scrollY / m : 0); $('haut').classList.toggle('plein', scrollY > innerHeight * .9); });
addEventListener('scroll', demander, { passive: true }); addEventListener('resize', demander); demander();
// pierres, fonds et polices d'exemple : chargés seulement à l'approche de l'atelier
for (const el of [$('granits'), $('fonds'), $('polices')]) { const o = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; o.disconnect(); el.classList.add('pres'); for (const s of el.querySelectorAll('[data-f]')) s.style.cssText = s.dataset.f; }, { rootMargin: '1400px' }); o.observe(el); }
const suivre = (el, f) => new IntersectionObserver(e => { f(e[0].isIntersecting); demander(); }, { rootMargin: '60px' }).observe(el);

/* ---------- 1. La colombe se pose, puis la stèle tourne au défilement ---------- */
if (!leger) (async () => {
  const PREM = 3, DERN = 90, IPS = 30, TOUR = 60, LX = 864, LY = 1152, HV = 549, CX = /*CX*/140/*FIN*/, CL = /*CL*/598/*FIN*/;
  const cv = $('c-stele'), cx = cv.getContext('2d', { alpha: false }), repos = $('repos'), titre = $('titre'), sec = $('accueil');
  let vu = true; suivre(cv, v => vu = v);
  const blob = u => fetch(u).then(r => { if (!r.ok) throw 0; return r.blob(); });
  const decoder = b => self.createImageBitmap ? createImageBitmap(b) : new Promise((ok, non) => { const i = new Image; i.onload = () => ok(i); i.onerror = non; i.src = URL.createObjectURL(b); });
  const lot = u => fetch(u, { priority: 'low' }).then(r => { if (!r.ok) throw 0; return r.json(); }), img64 = s => { const b = atob(s), o = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) o[i] = b.charCodeAt(i); return new Blob([o], { type: 'image/webp' }); };
  let base, k = 1; const tour = [];
  const cadre = () => { const w = Math.min(1296, Math.round(cv.clientWidth * dpr())); if (cv.width !== w) { cv.width = w; cv.height = Math.round(w * LY / LX); cx.imageSmoothingQuality = 'high'; } k = w / LX; };
  const fondFixe = () => { cx.globalAlpha = 1; cx.drawImage(base, 0, 0, cv.width, cv.height); };
  // la rotation : deux images voisines fondues l'une dans l'autre, donc aucun à-coup entre deux positions
  const poser = p => { const f = p * TOUR; let a = Math.min(TOUR, Math.floor(f)), m = f - a, b = Math.min(TOUR, a + 1); while (a > 0 && !tour[a]) a--; while (b < TOUR && !tour[b]) b++; if (!tour[b]) b = a; if (b - a > 1) m = (f - a) / (b - a);
    cadre(); fondFixe(); if (a > 0) cx.drawImage(tour[a], CX * k, 0, CL * k, cv.height); if (m > .01 && b > a && tour[b]) { cx.globalAlpha = m; cx.drawImage(tour[b], CX * k, 0, CL * k, cv.height); cx.globalAlpha = 1; } };

  let etat = scrollY < innerHeight * .3 ? 'attente' : 'pose';
  repos.style.opacity = etat === 'attente' ? 0 : 1;
  const montrerRepos = () => { repos.style.opacity = 1; };
  const vol = [], pret = [];                    // fichiers du vol, puis images décodées juste avant usage
  base = await decoder(await blob('seq/base.webp')).catch(() => null);
  if (!base) { montrerRepos(); return; }
  // la stèle s'affiche d'abord, le vol se télécharge ensuite
  try { await document.querySelector('.vitrine img').decode(); } catch {} await new Promise(ok => { requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(ok, 0))); setTimeout(ok, 400); });

  if (etat === 'attente') {
    const N = DERN - PREM + 1, t0 = performance.now(); let lus = 0;
    const suite = [0, 0]; for (let c = 0; c < 4; c++) suite[c % 2] = Promise.resolve(suite[c % 2]).then(() => lot(`seq/vol${c + 1}.json`)).then(a => { a.forEach((s, i) => { vol[c * 22 + i] = img64(s); }); lus += a.length; }).catch(() => {});
    // départ dès que le reste arrivera à temps
    await new Promise(ok => { const voir = () => { const s = (performance.now() - t0) / 1000, reste = (N - lus) / Math.max(1, lus) * s; if (lus >= N || (vol[0] && vol[22] && reste < 1.6) || s > 7) ok(); else setTimeout(voir, 40); }; voir(); });
    if (performance.now() - t0 > 6900 && lus < N * .5) { etat = 'pose'; montrerRepos(); }
    else {
      const AV = 10; let dem = 0, der = -1, debut = 0, retard = 0;
      const preparer = i => { for (; dem < N && dem <= i + AV; dem++) { const q = dem; Promise.resolve(vol[q] || new Promise(r => { const v = () => vol[q] ? r(vol[q]) : setTimeout(v, 15); v(); })).then(decoder).then(b => { pret[q] = b; }).catch(() => { pret[q] = null; }); } };
      preparer(0); while (pret[Math.min(5, N - 1)] === undefined) await new Promise(r => setTimeout(r, 12));
      cadre(); etat = 'vol';
      await new Promise(fin => {
        const pas = t => {
          if (!debut) debut = t; let i = Math.floor((t - debut - retard) / 1000 * IPS); preparer(Math.max(i, 0));
          if (i > der && i < N && pret[i] === undefined) { retard += (i - der) * 1000 / IPS; i = der; }     // on attend plutôt que de sauter
          i = Math.min(i, N - 1);
          if (i > der) { cadre(); fondFixe(); if (pret[i]) cx.drawImage(pret[i], 0, 0, LX * k, HV * k); for (let q = der; q < i; q++) pret[q]?.close?.(); der = i; cv.style.opacity = 1; }
          if (der >= N - 1) { pret[der]?.close?.(); fin(); } else requestAnimationFrame(pas);
        }; requestAnimationFrame(pas);
      });
      // raccord : la dernière image du vol est exactement l'image de repos, on fond de l'une à l'autre
      cadre(); fondFixe(); try { await repos.decode(); } catch {} montrerRepos(); etat = 'pose';
    }
  }

  let p = 0, tp = 0, dess = -1; const cible = () => borne(scrollY / Math.max(1, sec.offsetHeight - innerHeight)); p = etat === 'pose' && scrollY > innerHeight * .3 ? cible() : 0;
  dessins.push(t => {
    if (!vu) { tp = 0; return false; }
    const c = cible(), dt = tp ? Math.min(60, t - tp) : 16; tp = t; p += (c - p) * (1 - Math.exp(-dt / 110)); if (Math.abs(c - p) < .0006) p = c;
    titre.style.opacity = 1 - lisse((p - .55) / .4);
    if (p < .0015) { if (cv.style.opacity !== '0') cv.style.opacity = 0; dess = -1; } else if (Math.abs(p - dess) > .0004) { poser(p); dess = p; cv.style.opacity = 1; }
    if (p === c) tp = 0; return p !== c;
  });
  cv.style.transition = 'opacity .5s'; demander();
  for (const c of (navigator.deviceMemory || 8) <= 3 ? [1, 2] : [1, 2, 3]) try { for (const [n, s] of await lot(`seq/tour${c}.json`)) tour[n] = await decoder(img64(s)); dess = -1; demander(); } catch {}
})();

/* ---------- 2. Le sablage ---------- */
{
  const cv = $('c-sable'), cx = cv.getContext('2d'), sec = $('savoir'); let vu = false, ch, V, G, B, prec = -1, tir = 0; suivre(cv, v => { vu = v; if (v && !ch) ch = Promise.all(['vide', 'grave', 'buse'].map(n => image(`img/${n}.webp`))).then(a => { [V, G, B] = a; demander(); }); });
  const mq = document.createElement('canvas'), mx = mq.getContext('2d'), cl = document.createElement('canvas'), lx = cl.getContext('2d');
  // position des deux lignes de texte dans l'image (0..1)
  const L = [[.245, .755, .418], [.275, .73, .597]], BOUT = [.168, .820];
  const chemin = u => { const k = u < .5 ? 0 : 1, q = borne((u - k * .5) / .47), l = L[k]; return [l[0] - .02 + (l[1] - l[0] + .04) * q, l[2] + Math.sin(q * 74) * .042]; };
  const sprite = document.createElement('canvas'); sprite.width = sprite.height = 64; { const s = sprite.getContext('2d'), g = s.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(240,214,172,.45)'); g.addColorStop(.4, 'rgba(230,205,170,.16)'); g.addColorStop(1, 'rgba(220,190,150,0)'); s.fillStyle = g; s.fillRect(0, 0, 64, 64); }
  const pt = [];
  dessins.push(t => {
    if (!vu || !V) return false;
    const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(dpr(), Math.sqrt(4.2e6 / (w * h))), W = Math.round(w * d), H = Math.round(h * d); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const p = calme ? 1 : borne((-sec.getBoundingClientRect().top) / Math.max(1, sec.offsetHeight - innerHeight)), u = borne((p - .06) / .74);
    const haut = w < 900, e = haut ? Math.min(W * 1.62 / V.width, H * .95 / V.height) : Math.min(W * 1.02 / V.width, H * .98 / V.height), iw = V.width * e, ih = V.height * e, x0 = (W - iw) / 2, y0 = haut ? H * .30 - ih * .5 : H * .43 - ih * .5;
    cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = 1; cx.fillStyle = '#000'; cx.fillRect(0, 0, W, H); cx.imageSmoothingQuality = 'high'; cx.drawImage(V, x0, y0, iw, ih);
    if (u > 0) {
      if (u >= 1) cx.drawImage(G, x0, y0, iw, ih); else {
        mq.width = 640; mq.height = 400; mx.lineCap = mx.lineJoin = 'round'; mx.strokeStyle = '#000'; mx.shadowColor = '#000'; mx.shadowBlur = 5; mx.lineWidth = 40;
        const n = Math.ceil(u * 420); let k = -1; for (let i = 0; i <= n; i++) { const q = Math.min(i / 420, u), a = chemin(q), kk = q < .5 ? 0 : 1; if (kk !== k) { if (k >= 0) mx.stroke(); mx.beginPath(); mx.moveTo(a[0] * 640, a[1] * 400); k = kk; } else mx.lineTo(a[0] * 640, a[1] * 400); } mx.stroke();
        cl.width = Math.round(iw); cl.height = Math.round(ih); lx.imageSmoothingQuality = 'high'; lx.drawImage(mq, 0, 0, cl.width, cl.height); lx.globalCompositeOperation = 'source-in'; lx.drawImage(G, 0, 0, cl.width, cl.height); lx.globalCompositeOperation = 'source-over'; cx.drawImage(cl, x0, y0);
      }
    }
    { const yb = y0 + ih, g = cx.createLinearGradient(0, yb - ih * .13, 0, yb); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); cx.fillStyle = g; cx.fillRect(0, yb - ih * .13, W, ih * .13 + 2); }   // le bas de l'image se fond dans le noir
    const [ax, ay] = chemin(u), X = x0 + ax * iw, Y = y0 + ay * ih, actif = u > 0 && u < 1, bouge = Math.abs(u - prec) > 1e-5; prec = u; if (actif && bouge) tir = 1; tir *= .955;
    if (!calme) {
      const S = iw * .017;
      if (actif) for (let i = 0; i < 3 + tir * 9; i++) { const a = -2.5 + Math.random() * 3.4, v = Math.random() ** 1.6; pt.push({ x: X, y: Y, vx: Math.cos(a) * v * S * .30, vy: Math.sin(a) * v * S * .26, v: 1, g: Math.random() < .5, r: S * (.8 + Math.random() * 2.2) }); }
      cx.globalCompositeOperation = 'lighter';
      for (let i = pt.length - 1; i >= 0; i--) { const q = pt[i]; q.v -= q.g ? .035 : .016; if (q.v <= 0) { pt.splice(i, 1); continue; } q.x += q.vx; q.y += q.vy; q.vx *= .95; q.vy = q.vy * .95 + (q.g ? S * .011 : -S * .001);
        if (q.g) { cx.globalAlpha = q.v * .85; cx.strokeStyle = '#ffe2ae'; cx.lineWidth = d * .9; cx.beginPath(); cx.moveTo(q.x, q.y); cx.lineTo(q.x - q.vx * 2.4, q.y - q.vy * 2.4); cx.stroke(); } else { const r = q.r * (2.2 - q.v); cx.globalAlpha = q.v * .085; cx.drawImage(sprite, q.x - r, q.y - r, r * 2, r * 2); } }
      if (actif) { cx.globalAlpha = .22 + tir * .22; const r = S * 3.4; cx.drawImage(sprite, X - r, Y - r, r * 2, r * 2); }
      cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = 1 - lisse((p - .80) / .07); const b = iw * .44; if (p < .87) { const j = actif ? (Math.random() - .5) * d * .8 : 0, ex = lisse((.06 - p) / .06) * iw * .12; cx.drawImage(B, X - BOUT[0] * b + S * .55 + j + ex, Y - BOUT[1] * b - S * .45 + j - ex, b, b); }
      cx.globalAlpha = 1;
    }
    return !calme && (actif || pt.length > 0);
  });
}

/* ---------- 3. La plaque à composer : granit poli en WebGL ---------- */
const PIERRES = [['labbleu', 'Labrador bleu'], ['labvert', 'Labrador vert'], ['mass', 'Mass Bleu'], ['tarn', 'Tarn'], ['noirfin', 'Noir fin'], ['galaxy', 'Black Galaxy'], ['himalaya', 'Himalaya'], ['clarte', 'Rose de la Clarté'], ['balmoral', 'Balmoral'], ['vert', 'Vert tropical'], ['paradiso', 'Paradiso'], ['marbre', 'Marbre noir']];
$('granits').innerHTML = PIERRES.map(([v, n], i) => `<label><input type="radio" name="pierre" value="${v}"${i ? '' : ' checked'}><span><i style="background-image:url(img/mini_${v}.webp)"></i>${n}</span></label>`).join('');
{
  const cv = $('c-essai'), form = $('form'), gl = cv.getContext('webgl2', { antialias: true, alpha: false });
  const POL = ['"Times New Roman",Tinos,serif', 'Baskerville,Baskervville,serif', '"Century Schoolbook",Schola,serif', 'Arial,Arimo,sans-serif', 'Pinyon'];
  const lignes = () => { let n = $('f-nom').value.trim(), d = $('f-dates').value.trim(), m = $('f-mots').value.trim(); if (!n && !d && !m) { n = 'Votre texte'; m = 'gravé dans la pierre'; } return [n, d, m]; };
  // Saisie sur téléphone : le bloc « Votre texte » devient un écran fixe en haut, la plaque au-dessus des trois champs.
  // Rien ne dépend du défilement (iOS le bloque pendant l'ouverture du clavier), et la page n'a pas bougé quand on referme.
  const bloc = form.querySelector('.texte'), champs = [...bloc.querySelectorAll('input')], cadre = cv.parentElement, petit = matchMedia('(max-width:900px)'), html = document.documentElement;
  const loupe = Object.assign(document.createElement('div'), { className: 'loupe' }), tenir = document.createElement('div'), fini = Object.assign(document.createElement('button'), { type: 'button', className: 'fini', textContent: 'Terminé' });
  let champ = null, viser = () => {}, regraver = () => {};
  const caler = () => { if (!champ) return; const v = window.visualViewport, h = v && v.height < innerHeight - 90 ? v.height : innerHeight * (innerHeight < 640 ? .46 : .53); html.style.setProperty('--lh', Math.round(borne(h - 162, 104, 290)) + 'px'); html.style.setProperty('--vt', Math.round(v ? v.offsetTop : 0) + 'px'); demander(); };
  const ouvrir = c => {
    if (!petit.matches || champ === c) return; const premier = !champ; champ = c; if (!premier) return;
    tenir.style.height = bloc.offsetHeight + 'px'; tenir.style.marginBottom = getComputedStyle(bloc).marginBottom; bloc.before(tenir); loupe.append(...cadre.children); bloc.prepend(loupe); bloc.append(fini); html.classList.add('saisie'); viser(-.10, .04); caler();
  };
  const fermer = () => { if (!champ || champs.includes(document.activeElement)) return; champ = null; cadre.append(...loupe.children); loupe.remove(); fini.remove(); tenir.remove(); html.classList.remove('saisie'); viser(-.30, .18); regraver(); demander(); };
  champs.forEach((c, i) => {
    c.enterKeyHint = i < champs.length - 1 ? 'next' : 'done';
    c.addEventListener('mousedown', () => ouvrir(c)); c.addEventListener('focus', () => ouvrir(c)); c.addEventListener('blur', () => setTimeout(fermer, 80));
    c.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); const s = champs[i + 1]; s ? s.focus({ preventScroll: true }) : c.blur(); } });
  });
  fini.addEventListener('click', () => { document.activeElement?.blur?.(); setTimeout(fermer, 90); });
  bloc.addEventListener('touchmove', e => { if (champ) e.preventDefault(); }, { passive: false });
  for (const n of ['resize', 'scroll']) window.visualViewport?.addEventListener(n, caler);
  form.addEventListener('submit', e => { e.preventDefault(); document.activeElement?.blur?.(); });
  for (const l of document.querySelectorAll('[data-forme]')) l.addEventListener('click', () => { const c = form.querySelector(`[name=forme][value=${l.dataset.forme}]`); if (!c.checked) c.click(); });
  const nommer = () => { $('nom-pierre').textContent = PIERRES.find(p => p[0] === form.pierre.value)[1]; }; form.addEventListener('input', nommer); nommer();
  if (!gl) { document.documentElement.classList.add('sansgl'); const f = () => { $('secours').style.backgroundImage = `url(img/tex_${form.pierre.value}.webp)`; $('secours').replaceChildren(...lignes().filter(Boolean).map(t => Object.assign(document.createElement('div'), { textContent: t }))); }; form.addEventListener('input', f); f(); }
  else (async () => {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, '#version 300 es\nprecision highp float;\n' + s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, `layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec3 q;uniform mat4 M;out vec3 P,N,Q;void main(){P=p;N=n;Q=q;gl_Position=M*vec4(p,1);}`));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `
    in vec3 P,N,Q;out vec4 o;uniform sampler2D A,B,T,U;uniform vec3 E,teinte;uniform mat3 R;uniform vec2 S,X;uniform float k,metal,sol,mp,clair;uniform vec2 ech;uniform vec2 lum;
    float ht(vec2 u){return mix(texture(U,u).r,texture(T,u).r,k);}
    float bx(vec2 p,vec2 c,vec2 h,float s){vec2 d=abs(p-c)-h;return smoothstep(s,-s,d.x)*smoothstep(s,-s,d.y);}
    // studio : panneaux lumineux nets, vus dans le poli
    vec3 studio(vec3 r,float f){vec2 q=r.xy/(.25+abs(r.z));q-=lum*.5;vec3 c=vec3(.010,.0095,.009)+vec3(.05,.045,.04)*smoothstep(-.6,1.,r.y);
      if(S.y>S.x){ // dalle couchée : elle reflète un grand ciel doux et une longue fenêtre
        vec2 k=vec2(r.x,r.z)/(.35+max(r.y,0.));k.x-=lum.x*1.1;c=vec3(.012,.011,.010)+vec3(.34,.36,.40)*smoothstep(-.1,-2.1,k.y)*.55;
        float w=bx(vec2(k.x+k.y*.22,k.y),vec2(-.42,-.5),vec2(.17,1.5),.07+f);c+=vec3(1.,.96,.90)*w*.85;w=bx(vec2(k.x+k.y*.22,k.y),vec2(.60,-.4),vec2(.05,1.5),.05+f);c+=vec3(1.,.80,.55)*w*.8;
        float g=k.x+k.y*.30;c+=vec3(1.,.97,.92)*(smoothstep(.030+f,.012,abs(g-.150))*.55+smoothstep(.012+f,.004,abs(g-.205))*.38)*smoothstep(-.9,.1,k.y);return c;}
      if(r.z<.0)return c+vec3(.35,.28,.2)*smoothstep(.2,.9,r.y);
      float a=bx(q,vec2(-.62,.12),vec2(.20,.62),.012+f);c+=vec3(1.,.95,.88)*a*mix(.35,1.35,smoothstep(-.82,-.42,q.x));
      a=bx(q,vec2(.70,.05),vec2(.075,.60),.010+f);c+=vec3(1.,.76,.47)*a*1.5;
      a=bx(q,vec2(.12,.86),vec2(.52,.10),.014+f);c+=vec3(1.,.92,.80)*a*1.5;
      c+=vec3(.07,.06,.05)*exp(-dot(q-vec2(-.1,.1),q-vec2(-.1,.1))*1.6);return c;}
    void main(){vec3 V=normalize(E-P),n=normalize(N);float face=step(.5,Q.z)*step(Q.z,1.5);
      vec2 u=P.xy/S*.5+.5;u.y=1.-u.y;float m=0.,bd=0.,om=0.;
      if(face>.5){m=ht(u);vec2 e=X*1.6;float a=ht(u+vec2(e.x,0)),b=ht(u-vec2(e.x,0)),c=ht(u+vec2(0,e.y)),d=ht(u-vec2(0,e.y));vec2 g=vec2(b-a,c-d);n=normalize(vec3(-g*1.25,1.));bd=clamp(length(g)*1.2,0.,1.);
        vec2 l=normalize(lum*vec2(1.,-1.)+vec2(-.5,-.75));for(int i=1;i<6;i++)om=max(om,(1.-ht(u+l*X*float(i)*1.7))*(1.-float(i)*.14));om*=m;}
      vec2 tu=Q.xy/vec2(2.05,1.4)*.98;vec2 ta=tu*ech.x+.5,tb=tu*ech.y+.5;vec3 al=mix(texture(B,tb).rgb,texture(A,ta).rgb,mp),doux=mix(textureLod(B,tb,5.5).rgb,textureLod(A,ta,5.5).rgb,mp);
      float pres=face*smoothstep(.01,.20,textureLod(T,u,6.4).r);al=pow(mix(al,doux,pres*.42),vec3(2.2))*mix(1.,.58,pres*clair);
      vec3 r=R*reflect(-V,n),nw=R*n;float nv=max(dot(n,V),0.);
      vec3 L=normalize(vec3(-.55+lum.x,.8+lum.y*.6,1.1));float dl=max(dot(nw,L),0.);
      float F=.055+.945*pow(1.-nv,5.);vec3 c=al*(.55*dl+.16)*1.25+studio(r,0.)*F*2.0;
      if(Q.z>1.5){vec2 w=P.zy-vec2(0.);float a=atan(Q.y,Q.x)/6.2832;c*=.55+.45*smoothstep(.0,.22,abs(fract(length(Q.xy)*2.6-a)-.5));}
      if(m>.002){float gr=fract(sin(dot(floor(P.xy*900.),vec2(12.9,78.2)))*43758.5)*.5+texture(A,P.xy*7.3).r*.25+texture(A,P.xy*17.1+.3).r*.25;
        vec3 br=teinte*(studio(normalize(r+vec3(gr-.4,gr-.45,0)*.10),.22)*.75+.34*dl+.09+.10*u.y)*(.80+.30*gr);
        vec3 mat=teinte*(.62*dl+.20)*(.86+.22*gr);
        vec3 z=mix(mat,br,metal);z*=1.-.72*om;z=mix(z,z*.34,bd*.85*step(0.,-dot(n.xy,L.xy)));z+=metal*teinte*bd*max(dot(nw,L)-.45,0.)*2.6;c=mix(c,z,smoothstep(.12,.88,m));}
      if(S.y>S.x&&P.z<-.05){float g=max(abs(P.x)-S.x,abs(P.y)-S.y);if(N.z>.5)c*=mix(.22,1.,smoothstep(0.,.075,g));else if(P.z>-.0999&&g<.01)c*=.8;}
      c*=.95;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
      if(sol>.5){float y=sol>1.5?(P.z+.26)*1.5:P.y+S.y;c*=.40*smoothstep(.62,0.,y);}
      o=vec4(c,1.);}`)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(pr)); gl.useProgram(pr);
    const U = Object.fromEntries('M E R S X k metal teinte lum sol mp clair ech A B T U'.split(' ').map(n => [n, gl.getUniformLocation(pr, n)]));

    /* formes : sommet = position, normale, (texture x, texture y, 1 = face gravée, 2 = bout de rouleau) */
    const sx = .86, sy = .57, ep = .09, bi = .018, HT = .26, DIM = { tombale: [.56, .88] }, dim = () => DIM[form.forme.value] || [sx, sy];
    const maille = f => { const v = []; f((p, n, t) => v.push(...p, ...n, ...t)); const a = gl.createVertexArray(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12); } return { a, n: v.length / 9 }; };
    // plaque découpée selon un contour fermé [[x,y,nx,ny]...] (sens direct), biseau poli
    const decoupe = (C, c0) => maille(S => {
      const n = C.length, I = C.map(([x, y, a, b]) => [x - a * bi, y - b * bi]);
      for (let i = 0; i < n; i++) { const j = (i + 1) % n, [x, y, a, b] = C[i], [X, Y, A, B] = C[j], [ix, iy] = I[i], [jx, jy] = I[j], z = [0, 0, 1], k = .707;
        S([...c0, 0], z, [...c0, 1]); S([ix, iy, 0], z, [ix, iy, 1]); S([jx, jy, 0], z, [jx, jy, 1]);
        const q = [[x, y, -bi], [X, Y, -bi], [jx, jy, 0], [ix, iy, 0]], nn = [[a * k, b * k, k], [A * k, B * k, k]]; for (const [r, m] of [[0, 0], [1, 1], [2, 1], [0, 0], [2, 1], [3, 0]]) S(q[r], nn[m], [q[r][0], q[r][1], 0]);
        const w = [[x, y, -ep], [X, Y, -ep], [X, Y, -bi], [x, y, -bi]], h = Math.abs(b) > .7 ? p => [p[0], p[2]] : p => [p[2], p[1]]; for (const [r, m] of [[0, 0], [1, 1], [2, 1], [0, 0], [2, 1], [3, 0]]) S(w[r], m ? [A, B, 0] : [a, b, 0], [...h(w[r]), 0]); } });
    const normer = P => { const n = P.length; return P.map(([x, y], i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n], t = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...t) || 1; return [x, y, t[1] / l, -t[0] / l]; }); };
    const lisser = (P, k) => { for (let i = 0; i < k; i++) P = P.map((p, j) => { const a = P[(j + P.length - 1) % P.length], b = P[(j + 1) % P.length]; return [p[0] * .5 + (a[0] + b[0]) * .25, p[1] * .5 + (a[1] + b[1]) * .25]; }); return P; };
    const FORMES = {
      rectangle: () => maille(S => { const q = (a, b, c, d, n) => { for (const p of [a, b, c, a, c, d]) S(p, n, [Math.abs(n[0]) > .8 ? p[2] : p[0], Math.abs(n[1]) > .8 ? p[2] : p[1], n[2] > .9 ? 1 : 0]); }, ix = sx - bi, iy = sy - bi; q([-ix, -iy, 0], [ix, -iy, 0], [ix, iy, 0], [-ix, iy, 0], [0, 0, 1]);
        for (const [a, b, n] of [[[-1, -1], [1, -1], [0, -1]], [[1, -1], [1, 1], [1, 0]], [[1, 1], [-1, 1], [0, 1]], [[-1, 1], [-1, -1], [-1, 0]]]) { const A = z => [a[0] * z[0], a[1] * z[1], z[2]], B = z => [b[0] * z[0], b[1] * z[1], z[2]], i = [ix, iy, 0], e = [sx, sy, -bi], f = [sx, sy, -ep]; q(A(e), B(e), B(i), A(i), [n[0] * .707, n[1] * .707, .707]); q(A(f), B(f), B(e), A(e), [...n, 0]); } }),
      coeur: () => { let P = []; for (let i = 0; i < 2000; i++) { const a = i / 2000 * 2 * Math.PI; P.push([16 * Math.sin(a) ** 3, 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)]); } P.reverse();
        const L = [0]; for (let i = 1; i <= P.length; i++) L.push(L[i - 1] + Math.hypot(P[i % P.length][0] - P[i - 1][0], P[i % P.length][1] - P[i - 1][1])); const N = 260, R = []; for (let i = 0, j = 0; i < N; i++) { const t = L[P.length] * i / N; while (L[j + 1] < t) j++; const f = (t - L[j]) / (L[j + 1] - L[j]), a = P[j], b = P[(j + 1) % P.length]; R.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); }
        P = lisser(R, 26); const ys = P.map(p => p[1]), lo = Math.min(...ys), hi = Math.max(...ys), k = 2 * sy / (hi - lo); return decoupe(normer(P.map(([x, y]) => [x * k * 1.06, (y - lo) * k - sy])), [0, .06]); },
      parchemin: () => { const r = .078, h = sy - r * 1.5, W = .735, o = (t, s) => W + .020 * Math.sin(t * 6.3 + s * 2.1 + .6) + .011 * Math.sin(t * 17 + s * 4 + 1) + .005 * Math.sin(t * 43 + s), P = [], M = 90; for (let i = 0; i <= M; i++) { const t = -1 + 2 * i / M; P.push([o(t, 1), t * h]); } for (let i = M; i >= 0; i--) { const t = -1 + 2 * i / M; P.push([-o(t, 2), t * h]); }
        const C = normer(P); C[0] = [...P[0], 1, 0]; C[M] = [...P[M], 1, 0]; C[M + 1] = [...P[M + 1], -1, 0]; C[2 * M + 1] = [...P[2 * M + 1], -1, 0]; const f = decoupe(C, [0, 0]);
        const g = maille(S => { const K = 72, B = .010, l = .80; for (const s of [1, -1]) { const cy = s * (sy - r), cz = r * .55; for (let i = 0; i < K; i++) { const a = i / K * 6.28319, b = (i + 1) / K * 6.28319, p = (x, q, R) => [x, cy + R * Math.sin(q), cz + R * Math.cos(q)], n = (q, e, k) => [e * k, Math.sin(q) * (k ? .707 : 1), Math.cos(q) * (k ? .707 : 1)], t = (x, q) => [x, cy + r * q * (q > 3.1416 ? 1 : 1), 0];
          for (const [x, q] of [[-l, a], [l, a], [l, b], [-l, a], [l, b], [-l, b]]) S(p(x, q, r), n(q, 0, 0), t(x, q));
          for (const e of [1, -1]) { for (const [x, q, R] of [[l, a, r], [l + B, a, r - B], [l + B, b, r - B], [l, a, r], [l + B, b, r - B], [l, b, r]]) S(p(e * x, q, R), n(q, e, .707), t(e * x, q)); S([e * (l + B), cy, cz], [e, 0, 0], [0, 0, 2]); S(p(e * (l + B), a, r - B), [e, 0, 0], [Math.cos(a), Math.sin(a), 2]); S(p(e * (l + B), b, r - B), [e, 0, 0], [Math.cos(b), Math.sin(b), 2]); } } } });
        return { parts: [f, g] }; },
      // pierre tombale : la grande dalle, posée sur son soubassement
      tombale: () => { const pave = (a, b, z0, z1, bz, grave) => maille(S => { const q = (A, B, C, D, n) => { for (const p of [A, B, C, A, C, D]) S(p, n, [Math.abs(n[1]) > .8 ? p[0] : p[1], n[2] > .6 ? p[0] : p[2], grave && n[2] > .9 ? 1 : 0]); }, ix = a - bz, iy = b - bz; q([-ix, -iy, z0], [ix, -iy, z0], [ix, iy, z0], [-ix, iy, z0], [0, 0, 1]);
          for (const [e, g, n] of [[[-1, -1], [1, -1], [0, -1]], [[1, -1], [1, 1], [1, 0]], [[1, 1], [-1, 1], [0, 1]], [[-1, 1], [-1, -1], [-1, 0]]]) { const A = z => [e[0] * z[0], e[1] * z[1], z[2]], B = z => [g[0] * z[0], g[1] * z[1], z[2]], i = [ix, iy, z0], o = [a, b, z0 - bz], f = [a, b, z1]; q(A(o), B(o), B(i), A(i), [n[0] * .707, n[1] * .707, .707]); q(A(f), B(f), B(o), A(o), [...n, 0]); } });
        const [a, b] = DIM.tombale; return { parts: [pave(a, b, 0, -.10, .016, true), pave(a + .095, b + .095, -.10, -HT, .014, false)] }; }
    };
    const PLACE = { rectangle: { l: .84, y: 0, e: 1 }, parchemin: { l: .74, y: 0, e: .80 }, coeur: { l: .56, y: .085, e: .72 }, tombale: { l: .86, y: .06, e: 1.32, t: 1.2 } }, formes = {}, forme = () => { const n = form.forme.value; return formes[n] ||= (f => f.parts || [f])(FORMES[n]()); };
    const an = gl.getExtension('EXT_texture_filter_anisotropic');
    const tex = (src, mode) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, mode); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, mode); if (an) gl.texParameteri(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t; };
    let vu = false; await new Promise(ok => suivre(cv, x => { vu = x; if (x) ok(); }));
    const pierres = {}, enCours = {}, charger = n => enCours[n] ||= image(`img/tex_${n}.webp`).then(i => { pierres[n] = tex(i, gl.MIRRORED_REPEAT); }).catch(() => { delete enCours[n]; });
    const POLW = ['Tinos', 'Baskervville', 'Schola', 'Arimo', 'Pinyon'];
    await Promise.all([charger(form.pierre.value), ...POLW.map(f => document.fonts.load(`60px ${f}`, 'Éé'))]);
    const TWM = Math.min(2400, gl.getParameter(gl.MAX_TEXTURE_SIZE)), tc = document.createElement('canvas'), tx = tc.getContext('2d'); let TW = 0, TH = 0;
    let neuf, vieux, t0 = 0, minut, pA = form.pierre.value, pB = pA, tp = 0;
    const graver = () => {
      const [dx, dy] = dim(), base = dx < dy ? Math.min(1400, TWM) : TWM, large = champ ? Math.round(base / 2) : base, haute = Math.round(large * dy / dx); if (TW !== large || TH !== haute) { TW = tc.width = large; TH = tc.height = haute; }   // plus léger pendant la saisie
      const e = +form.ecriture.value, [n, d, m] = lignes(), po = POL[e], pl = PLACE[form.forme.value], g = [1.04, 1, .96, .88, 1.28][e] * (pl.t || (pl.e < 1 ? pl.e + .06 : 1)), hl = pl.e, l = [];
      if (n) l.push([n, .150, .185]); if (d) l.push([d, .078, .135]);
      if (m.length > 26) { let b = -1; for (let i = 0; i < m.length; i++) if (m[i] === ' ' && Math.abs(i - m.length / 2) < Math.abs(b - m.length / 2)) b = i; if (b > 0) l.push([m.slice(0, b), .068, .125], [m.slice(b + 1), .068, .092]); else l.push([m, .068, .125]); } else if (m) l.push([m, .072, .125]);
      tx.fillStyle = '#000'; tx.fillRect(0, 0, TW, TH); tx.fillStyle = tx.strokeStyle = '#fff'; tx.textAlign = 'center'; tx.lineJoin = 'round'; const tot = l.reduce((s, q) => s + q[2], 0) * TW * hl; let y = TH * (.5 - pl.y) - tot / 2, k = 0;
      for (const [t, c, i] of l) { let s = c * g * TW; tx.font = `${s}px ${po}`; const w = tx.measureText(t).width, mx = TW * pl.l * (form.forme.value === 'coeur' && k === l.length - 1 && k > 1 ? .72 : 1); if (w > mx) { s *= mx / w; tx.font = `${s}px ${po}`; } y += i * TW * hl; tx.fillText(t, TW / 2, y - i * TW * hl * .22); tx.lineWidth = s * [.012, .012, .008, .005, .010][e]; tx.strokeText(t, TW / 2, y - i * TW * hl * .22); k++; }
      if (vieux && vieux !== neuf) gl.deleteTexture(vieux); vieux = neuf; neuf = tex(tc, gl.CLAMP_TO_EDGE); vieux ||= tex(Object.assign(document.createElement('canvas'), { width: 1, height: 1 }), gl.CLAMP_TO_EDGE); t0 = performance.now(); demander();
    };
    graver(); regraver = graver;
    let cxl = -.30, cyl = .18, lx = -.30, ly = .18, pris = null; viser = (x, y) => { cxl = x; cyl = y; };
    form.addEventListener('input', async e => {
      if (e.target.name === 'pierre') { const v = e.target.value; await charger(v); if (form.pierre.value !== v || !pierres[v]) return; pB = pA; pA = v; tp = performance.now(); }
      else if (e.target.name === 'forme') { vieux = null; neuf && gl.deleteTexture(neuf); neuf = null; graver(); t0 = -1e4; }
      else if (e.target.type !== 'radio' || e.target.name === 'ecriture') { clearTimeout(minut); minut = setTimeout(graver, champ ? 25 : 110); } demander(); });
    cv.addEventListener('pointerdown', e => { pris = [e.clientX, e.clientY, cxl, cyl]; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => { if (pris) { const w = cv.clientWidth; cxl = borne(pris[2] + (e.clientX - pris[0]) / w * 2.4, -1, 1); cyl = borne(pris[3] - (e.clientY - pris[1]) / w * 2, -1, 1); } else if (e.pointerType === 'mouse') { const r = cv.getBoundingClientRect(); cxl = ((e.clientX - r.left) / r.width * 2 - 1) * .8; cyl = (1 - (e.clientY - r.top) / r.height * 2) * .5; } demander(); });
    for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => pris = null);
    const mul = (a, b) => { const o = []; for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o.push(s); } return o; };
    gl.enable(gl.DEPTH_TEST);
    const LETTRES = { doree: [.92, .505, .145, 1], argent: [.80, .81, .83, 1], blanche: [1.05, 1.03, .98, 0], noire: [.016, .015, .015, 0] }, ECH = { labbleu: 1.19, labvert: 1.19, tarn: 1.19, clarte: 1.19, balmoral: 1.19, vert: 1.15, mass: 1.1 };   // finesse du grain
    // recul et hauteur de la caméra pour que toute la pierre tombale tienne dans le cadre, quel que soit l'angle
    const coins = [[0, 0], [.095, -.10], [.095, -HT]].flatMap(([e, z]) => [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, y]) => [x * (DIM.tombale[0] + e), y * (DIM.tombale[1] + e), z]));
    const viserDalle = (R, f, asp, marge) => { const pts = coins.map(([x, y, z]) => [x, champ && y < 0 ? y * .42 : y, z]).map(([x, y, z]) => [R[0] * x + R[3] * y + R[6] * z, R[1] * x + R[4] * y + R[7] * z, R[2] * x + R[5] * y + R[8] * z]); let lo = 1.6, hi = 16, dy = 0;
      for (let i = 0; i < 22; i++) { const D = (lo + hi) / 2; let y0, y2, xm; for (let k = 0; k < 3; k++) { y0 = 9; y2 = -9; xm = 0; for (const [x, y, z] of pts) { const d = D - z, Y = f * (y + dy) / d; y0 = Math.min(y0, Y); y2 = Math.max(y2, Y); xm = Math.max(xm, Math.abs(f / asp * x / d)); } dy -= ((y0 + y2) / 2 - .02) * D / f; } if (xm < marge + .03 && (y2 - y0) / 2 < marge) hi = D; else lo = D; } return [hi, dy]; };
    dessins.push(t => {
      if (!vu) return false;
      const a = calme ? 1 : .11; lx += (cxl - lx) * a; ly += (cyl - ly) * a;
      const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(dpr(), Math.sqrt(4.5e6 / (w * h))), W = Math.round(w * d), H = Math.round(h * d); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const asp = W / H, f = 1 / Math.tan(.24), dalle = form.forme.value === 'tombale', rx = dalle ? (champ ? -.46 : -.70) + ly * .24 : -ly * .16, ry = lx * .62, rz = -lx * .50, c = Math.cos(rx), s = Math.sin(rx), C = Math.cos(dalle ? rz : ry), S = Math.sin(dalle ? rz : ry), R = dalle ? [C, c * S, s * S, -S, c * C, s * C, 0, -s, c] : [C, S * s, -S * c, 0, c, s, S, -C * s, C * c];
      let D = Math.max(sx / (champ ? .95 : .90) * f / asp, sy / (champ ? .90 : .74) * f), y1 = champ ? sy * .012 : sy * .10;
      if (dalle) [D, y1] = viserDalle(R, f, asp, champ ? .96 : .90);
      const P = [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, -1, -1, 0, 0, -.1, 0], pose = (m, dy) => mul(P, [R[0], R[1] * m, R[2], 0, R[3], R[4] * m, R[5], 0, R[6], R[7] * m, R[8], 0, 0, dy, -D, 1]);
      const k = calme ? 1 : lisse((t - t0) / (champ ? 140 : 520)), mp = calme ? 1 : lisse((t - tp) / 420), le = LETTRES[form.lettre.value], parts = forme();
      gl.useProgram(pr); gl.uniformMatrix3fv(U.R, false, R); gl.uniform2f(U.S, ...dim()); gl.uniform2f(U.X, 1 / TW, 1 / TH); gl.uniform1f(U.k, k); gl.uniform1f(U.mp, mp); gl.uniform1f(U.clair, form.lettre.value === 'noire' ? 0 : 1); gl.uniform2f(U.ech, ECH[pA] || 1, ECH[pB] || 1); gl.uniform3f(U.teinte, le[0], le[1], le[2]); gl.uniform1f(U.metal, le[3]); gl.uniform2f(U.lum, lx * .55, ly * .5);
      ['A', 'B', 'T', 'U'].forEach((n, i) => gl.uniform1i(U[n], i)); [pierres[pA], pierres[pB] || pierres[pA], neuf, vieux].forEach((x, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); }); gl.activeTexture(gl.TEXTURE0);
      const q = [0, -y1, D]; gl.uniform3fv(U.E, [0, 1, 2].map(i => R[i * 3] * q[0] + R[i * 3 + 1] * q[1] + R[i * 3 + 2] * q[2]));
      const couche = m => { const v = -D, h = m < 0 ? -2 * HT - .004 : 0; return mul(P, [R[0], R[1], R[2], 0, R[3], R[4], R[5], 0, R[6] * m, R[7] * m, R[8] * m, 0, R[6] * h, R[7] * h + y1, R[8] * h + v, 1]); };
      for (const [so, m, dy] of [[0, 1, y1], [dalle ? 2 : 1, -1, y1 - 2 * sy - .012]]) { gl.uniform1f(U.sol, so); gl.uniformMatrix4fv(U.M, false, dalle ? couche(m) : pose(m, dy)); for (const p of parts) { gl.bindVertexArray(p.a); gl.drawArrays(gl.TRIANGLES, 0, p.n); } }
      return k < 1 || mp < 1 || Math.abs(cxl - lx) + Math.abs(cyl - ly) > .0015;
    });
    demander();
    if (!leger) for (const [n] of PIERRES) { await charger(n); await new Promise(r => setTimeout(r, 60)); }
  })().catch(e => { console.error(e); document.documentElement.classList.add('sansgl'); });
}

/* ---------- 4. La photo céramique ---------- */
{
  const cv = $('c-photo'), cx = cv.getContext('2d'), form = $('form-photo'), CAD = {}, FON = {}, CON = /*CONTOURS*/{"ovale":[[0.8123,0.5],[0.812,0.4811],[0.8109,0.4623],[0.8092,0.4434],[0.8068,0.4247],[0.8037,0.4061],[0.7999,0.3876],[0.7954,0.3693],[0.7901,0.3511],[0.7842,0.3332],[0.7776,0.3156],[0.7702,0.2982],[0.7621,0.2812],[0.7533,0.2646],[0.7437,0.2483],[0.7334,0.2326],[0.7224,0.2174],[0.7106,0.2028],[0.698,0.1888],[0.6848,0.1755],[0.6708,0.163],[0.6561,0.1514],[0.6407,0.1407],[0.6247,0.131],[0.6081,0.1224],[0.591,0.1149],[0.5734,0.1087],[0.5554,0.1038],[0.5371,0.1003],[0.5186,0.0982],[0.5,0.0974],[0.4814,0.0982],[0.4629,0.1003],[0.4446,0.1038],[0.4266,0.1087],[0.409,0.1149],[0.3919,0.1224],[0.3753,0.131],[0.3593,0.1407],[0.3439,0.1514],[0.3292,0.163],[0.3152,0.1755],[0.302,0.1888],[0.2894,0.2028],[0.2776,0.2174],[0.2666,0.2326],[0.2563,0.2483],[0.2467,0.2646],[0.2379,0.2812],[0.2298,0.2982],[0.2224,0.3156],[0.2158,0.3332],[0.2099,0.3511],[0.2046,0.3693],[0.2001,0.3876],[0.1963,0.4061],[0.1932,0.4247],[0.1908,0.4434],[0.1891,0.4623],[0.188,0.4811],[0.1877,0.5],[0.188,0.5189],[0.1891,0.5377],[0.1908,0.5566],[0.1932,0.5753],[0.1963,0.5939],[0.2001,0.6124],[0.2046,0.6307],[0.2099,0.6489],[0.2158,0.6668],[0.2224,0.6844],[0.2298,0.7018],[0.2379,0.7188],[0.2467,0.7354],[0.2563,0.7517],[0.2666,0.7674],[0.2776,0.7826],[0.2894,0.7972],[0.302,0.8112],[0.3152,0.8245],[0.3292,0.837],[0.3439,0.8486],[0.3593,0.8593],[0.3753,0.869],[0.3919,0.8776],[0.409,0.8851],[0.4266,0.8913],[0.4446,0.8962],[0.4629,0.8997],[0.4814,0.9018],[0.5,0.9026],[0.5186,0.9018],[0.5371,0.8997],[0.5554,0.8962],[0.5734,0.8913],[0.591,0.8851],[0.6081,0.8776],[0.6247,0.869],[0.6407,0.8593],[0.6561,0.8486],[0.6708,0.837],[0.6848,0.8245],[0.698,0.8112],[0.7106,0.7972],[0.7224,0.7826],[0.7334,0.7674],[0.7437,0.7517],[0.7533,0.7354],[0.7621,0.7188],[0.7702,0.7018],[0.7776,0.6844],[0.7842,0.6668],[0.7901,0.6489],[0.7954,0.6307],[0.7999,0.6124],[0.8037,0.5939],[0.8068,0.5753],[0.8092,0.5566],[0.8109,0.5377],[0.812,0.5189]],"rond":[[0.8741,0.5],[0.8736,0.4804],[0.872,0.4609],[0.8695,0.4415],[0.8659,0.4222],[0.8613,0.4032],[0.8558,0.3844],[0.8492,0.3659],[0.8417,0.3478],[0.8333,0.3302],[0.824,0.313],[0.8137,0.2963],[0.8026,0.2801],[0.7907,0.2646],[0.778,0.2497],[0.7645,0.2355],[0.7503,0.222],[0.7354,0.2093],[0.7199,0.1974],[0.7037,0.1863],[0.687,0.176],[0.6698,0.1667],[0.6522,0.1583],[0.6341,0.1508],[0.6156,0.1442],[0.5968,0.1387],[0.5778,0.1341],[0.5585,0.1305],[0.5391,0.128],[0.5196,0.1264],[0.5,0.1259],[0.4804,0.1264],[0.4609,0.128],[0.4415,0.1305],[0.4222,0.1341],[0.4032,0.1387],[0.3844,0.1442],[0.3659,0.1508],[0.3478,0.1583],[0.3302,0.1667],[0.313,0.176],[0.2963,0.1863],[0.2801,0.1974],[0.2646,0.2093],[0.2497,0.222],[0.2355,0.2355],[0.222,0.2497],[0.2093,0.2646],[0.1974,0.2801],[0.1863,0.2963],[0.176,0.313],[0.1667,0.3302],[0.1583,0.3478],[0.1508,0.3659],[0.1442,0.3844],[0.1387,0.4032],[0.1341,0.4222],[0.1305,0.4415],[0.128,0.4609],[0.1264,0.4804],[0.1259,0.5],[0.1264,0.5196],[0.128,0.5391],[0.1305,0.5585],[0.1341,0.5778],[0.1387,0.5968],[0.1442,0.6156],[0.1508,0.6341],[0.1583,0.6522],[0.1667,0.6698],[0.176,0.687],[0.1863,0.7037],[0.1974,0.7199],[0.2093,0.7354],[0.222,0.7503],[0.2355,0.7645],[0.2497,0.778],[0.2646,0.7907],[0.2801,0.8026],[0.2963,0.8137],[0.313,0.824],[0.3302,0.8333],[0.3478,0.8417],[0.3659,0.8492],[0.3844,0.8558],[0.4032,0.8613],[0.4222,0.8659],[0.4415,0.8695],[0.4609,0.872],[0.4804,0.8736],[0.5,0.8741],[0.5196,0.8736],[0.5391,0.872],[0.5585,0.8695],[0.5778,0.8659],[0.5968,0.8613],[0.6156,0.8558],[0.6341,0.8492],[0.6522,0.8417],[0.6698,0.8333],[0.687,0.824],[0.7037,0.8137],[0.7199,0.8026],[0.7354,0.7907],[0.7503,0.778],[0.7645,0.7645],[0.778,0.7503],[0.7907,0.7354],[0.8026,0.7199],[0.8137,0.7037],[0.824,0.687],[0.8333,0.6698],[0.8417,0.6522],[0.8492,0.6341],[0.8558,0.6156],[0.8613,0.5968],[0.8659,0.5778],[0.8695,0.5585],[0.872,0.5391],[0.8736,0.5196]],"carre":[[0.85,0.1963],[0.8452,0.1764],[0.8331,0.1608],[0.8154,0.1518],[0.7942,0.1497],[0.7713,0.1496],[0.7483,0.1496],[0.7253,0.1496],[0.7022,0.1496],[0.6792,0.1496],[0.6562,0.1496],[0.6332,0.1496],[0.6101,0.1496],[0.5871,0.1496],[0.5641,0.1496],[0.5411,0.1496],[0.5181,0.1496],[0.495,0.1496],[0.472,0.1496],[0.449,0.1496],[0.426,0.1496],[0.4029,0.1496],[0.3799,0.1496],[0.3569,0.1496],[0.3339,0.1496],[0.3108,0.1496],[0.2878,0.1496],[0.2648,0.1496],[0.2418,0.1496],[0.2188,0.1496],[0.1963,0.15],[0.1764,0.1548],[0.1608,0.1669],[0.1518,0.1846],[0.1497,0.2058],[0.1496,0.2287],[0.1496,0.2517],[0.1496,0.2747],[0.1496,0.2978],[0.1496,0.3208],[0.1496,0.3438],[0.1496,0.3668],[0.1496,0.3899],[0.1496,0.4129],[0.1496,0.4359],[0.1496,0.4589],[0.1496,0.4819],[0.1496,0.505],[0.1496,0.528],[0.1496,0.551],[0.1496,0.574],[0.1496,0.5971],[0.1496,0.6201],[0.1496,0.6431],[0.1496,0.6661],[0.1496,0.6892],[0.1496,0.7122],[0.1496,0.7352],[0.1496,0.7582],[0.1496,0.7812],[0.15,0.8037],[0.1548,0.8236],[0.1669,0.8392],[0.1846,0.8482],[0.2058,0.8503],[0.2287,0.8504],[0.2517,0.8504],[0.2747,0.8504],[0.2978,0.8504],[0.3208,0.8504],[0.3438,0.8504],[0.3668,0.8504],[0.3899,0.8504],[0.4129,0.8504],[0.4359,0.8504],[0.4589,0.8504],[0.4819,0.8504],[0.505,0.8504],[0.528,0.8504],[0.551,0.8504],[0.574,0.8504],[0.5971,0.8504],[0.6201,0.8504],[0.6431,0.8504],[0.6661,0.8504],[0.6892,0.8504],[0.7122,0.8504],[0.7352,0.8504],[0.7582,0.8504],[0.7812,0.8504],[0.8037,0.85],[0.8236,0.8452],[0.8392,0.8331],[0.8482,0.8154],[0.8503,0.7942],[0.8504,0.7713],[0.8504,0.7483],[0.8504,0.7253],[0.8504,0.7022],[0.8504,0.6792],[0.8504,0.6562],[0.8504,0.6332],[0.8504,0.6101],[0.8504,0.5871],[0.8504,0.5641],[0.8504,0.5411],[0.8504,0.5181],[0.8504,0.495],[0.8504,0.472],[0.8504,0.449],[0.8504,0.426],[0.8504,0.4029],[0.8504,0.3799],[0.8504,0.3569],[0.8504,0.3339],[0.8504,0.3108],[0.8504,0.2878],[0.8504,0.2648],[0.8504,0.2418],[0.8504,0.2188]],"coeur":[[0.5,0.2878],[0.4891,0.2829],[0.4807,0.2727],[0.4719,0.2593],[0.4617,0.2441],[0.4501,0.2287],[0.4369,0.2141],[0.4224,0.2007],[0.4065,0.1888],[0.3895,0.1787],[0.3716,0.1705],[0.3528,0.1643],[0.3336,0.1602],[0.3139,0.1583],[0.2942,0.1584],[0.2746,0.1607],[0.2553,0.1651],[0.2365,0.1715],[0.2185,0.1798],[0.2014,0.1898],[0.1854,0.2016],[0.1706,0.2149],[0.1574,0.2296],[0.1458,0.2457],[0.1359,0.2628],[0.128,0.2808],[0.1221,0.2996],[0.1184,0.319],[0.1168,0.3386],[0.1173,0.3584],[0.12,0.3781],[0.1245,0.3975],[0.1309,0.4165],[0.1389,0.435],[0.1484,0.453],[0.159,0.4704],[0.1708,0.4872],[0.1835,0.5035],[0.1969,0.5192],[0.2109,0.5345],[0.2254,0.5494],[0.2403,0.564],[0.2556,0.5783],[0.2711,0.5923],[0.2868,0.6062],[0.3026,0.62],[0.3185,0.6338],[0.3343,0.6476],[0.3502,0.6615],[0.3659,0.6755],[0.3815,0.6898],[0.3968,0.7043],[0.4118,0.7192],[0.4265,0.7345],[0.4405,0.7502],[0.4539,0.7663],[0.4663,0.7823],[0.4775,0.7974],[0.4873,0.81],[0.4952,0.8178],[0.5,0.8198],[0.5048,0.8178],[0.5127,0.81],[0.5225,0.7974],[0.5337,0.7823],[0.5461,0.7663],[0.5595,0.7502],[0.5735,0.7345],[0.5882,0.7192],[0.6032,0.7043],[0.6185,0.6898],[0.6341,0.6755],[0.6498,0.6615],[0.6657,0.6476],[0.6815,0.6338],[0.6974,0.62],[0.7132,0.6062],[0.7289,0.5923],[0.7444,0.5783],[0.7597,0.564],[0.7746,0.5494],[0.7891,0.5345],[0.8031,0.5192],[0.8165,0.5035],[0.8292,0.4872],[0.841,0.4704],[0.8516,0.453],[0.8611,0.435],[0.8691,0.4165],[0.8755,0.3975],[0.88,0.3781],[0.8827,0.3584],[0.8832,0.3386],[0.8816,0.319],[0.8779,0.2996],[0.872,0.2808],[0.8641,0.2628],[0.8542,0.2457],[0.8426,0.2296],[0.8294,0.2149],[0.8146,0.2016],[0.7986,0.1898],[0.7815,0.1797],[0.7635,0.1715],[0.7447,0.1651],[0.7254,0.1607],[0.7058,0.1584],[0.6861,0.1583],[0.6664,0.1602],[0.6472,0.1643],[0.6284,0.1705],[0.6105,0.1787],[0.5935,0.1888],[0.5776,0.2007],[0.5631,0.2141],[0.5499,0.2287],[0.5383,0.2441],[0.5281,0.2593],[0.5193,0.2727],[0.5109,0.2829]]}/*FIN*/;
  const FONDS = [['ciel', 'Ciel'], ['mer', 'Mer'], ['montagne', 'Montagne'], ['lavande', 'Lavande'], ['foret', 'Feuillage'], ['couchant', 'Couchant'], ['studio', 'Gris studio'], ['sepia', 'Sépia']];
  $('fonds').innerHTML = FONDS.map(([v, n], i) => `<label><input type="radio" name="fond" value="${v}"${i ? '' : ' checked'}><span><i style="background-image:url(img/fond_${v}.webp)"></i>${n}</span></label>`).join('') + '<label class="perso"><input type="radio" name="fond" value="perso"><span><i id="pastille"></i>Une couleur au choix</span></label>';
  const coul = $('couleur'); let vu = false, photo = null, gris = null, dx = 0, dy = 0, zo = 1, pris = null, lance = false;
  suivre(cv, v => { vu = v; if (v && !lance) { lance = true; maj(); } });
  const lire = (o, k, u) => o[k] ? Promise.resolve(o[k]) : image(u).then(i => o[k] = i);
  async function maj() { const f = form.forme2.value, c = form.cadre.value, b = form.fond.value; $('choix-couleur').hidden = b !== 'perso'; $('pastille').style.background = coul.value; $('reglages').hidden = !photo; cv.style.touchAction = photo ? 'none' : 'pan-y'; if (!lance) return; await Promise.all([lire(CAD, f + c, `img/cer_${f}_${c}.webp`), b === 'perso' || lire(FON, b, `img/fond_${b}.webp`)]).catch(() => {}); demander(); }
  form.addEventListener('submit', e => e.preventDefault()); form.addEventListener('input', maj);
  coul.addEventListener('input', () => { form.fond.value = 'perso'; maj(); });
  $('fichier').addEventListener('change', async e => { const f = e.target.files[0]; if (!f) return; const u = URL.createObjectURL(f); try { const i = await image(u), k = Math.min(1, 1600 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k); const q = c.getContext('2d'); q.drawImage(i, 0, 0, c.width, c.height); photo = c;
      gris = document.createElement('canvas'); gris.width = c.width; gris.height = c.height; const g = gris.getContext('2d'), d = q.getImageData(0, 0, c.width, c.height), p = d.data; for (let n = 0; n < p.length; n += 4) p[n] = p[n + 1] = p[n + 2] = p[n] * .3 + p[n + 1] * .59 + p[n + 2] * .11; g.putImageData(d, 0, 0); dx = dy = 0; zo = 1; $('zoom').value = 1; $('t-photo').textContent = 'Changer la photo'; $('e-photo').textContent = ''; } catch { $('e-photo').textContent = 'Cette photo ne s’ouvre pas. Essayez avec une photo JPEG ou PNG.'; } URL.revokeObjectURL(u); e.target.value = ''; maj(); });
  $('zoom').addEventListener('input', e => { zo = +e.target.value; demander(); });
  cv.addEventListener('pointerdown', e => { if (!photo) return; pris = [e.clientX, e.clientY, dx, dy]; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!pris) return; const w = Math.min(cv.clientWidth, cv.clientHeight); dx = borne(pris[2] + (e.clientX - pris[0]) / w, -.6, .6); dy = borne(pris[3] + (e.clientY - pris[1]) / w, -.6, .6); demander(); });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => pris = null);
  const tmp = document.createElement('canvas'), tx = tmp.getContext('2d'), ph = document.createElement('canvas'), px = ph.getContext('2d');
  const mel = (h, k) => { const n = parseInt(h.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))); return `rgb(${c})`; };
  dessins.push(() => {
    const f = form.forme2.value, K = CAD[f + form.cadre.value], b = form.fond.value; if (!vu || !K || (b !== 'perso' && !FON[b])) return false;
    const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(dpr(), 3), W = Math.round(w * d), H = Math.round(h * d); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const N = Math.min(Math.max(W, H), Math.min(W, H) / .90, 1650), x0 = (W - N) / 2, y0 = (H - N) / 2, C = CON[f]; cx.fillStyle = '#000'; cx.fillRect(0, 0, W, H); cx.imageSmoothingQuality = 'high'; cx.drawImage(K, x0, y0, N, N);
    let a = 1, c = 0, e = 1, g = 0; for (const [x, y] of C) { a = Math.min(a, x); c = Math.max(c, x); e = Math.min(e, y); g = Math.max(g, y); } const bw = (c - a) * N, bh = (g - e) * N, mx = (a + c) / 2 * N, my = (e + g) / 2 * N;
    if (tmp.width !== N) { tmp.width = tmp.height = N; } tx.globalCompositeOperation = 'source-over'; tx.globalAlpha = 1; tx.clearRect(0, 0, N, N); tx.imageSmoothingQuality = 'high';
    if (b === 'perso') { const r = tx.createRadialGradient(mx, my - bh * .1, 0, mx, my, bh * .75); r.addColorStop(0, mel(coul.value, .28)); r.addColorStop(.55, coul.value); r.addColorStop(1, mel(coul.value, -.42)); tx.fillStyle = r; tx.fillRect(0, 0, N, N); }
    else { const i = FON[b], s = Math.max(bw / i.width, bh / i.height) * 1.02; tx.drawImage(i, mx - i.width * s / 2, my - i.height * s / 2, i.width * s, i.height * s); }
    const R = Math.min(bw, bh);
    if (photo) {
      const src = form.ton.value === 'nb' ? gris : photo, s = Math.max(bw / src.width, bh / src.height) * zo * (form.bord.value === 'fondu' ? .92 : 1.02), pw = src.width * s, phh = src.height * s, X = mx + dx * w * d - pw / 2, Y = my + dy * w * d - phh / 2;
      if (form.bord.value === 'fondu') { ph.width = ph.height = N; px.imageSmoothingQuality = 'high'; px.drawImage(src, X, Y, pw, phh); px.globalCompositeOperation = 'destination-in'; px.translate(mx, my - (f === 'coeur' ? bh * .05 : 0)); px.scale(bw * (f === 'coeur' ? .36 : .44), bh * (f === 'coeur' ? .37 : .45)); const r = px.createRadialGradient(0, 0, .52, 0, 0, 1); r.addColorStop(0, '#000'); r.addColorStop(.5, 'rgba(0,0,0,.72)'); r.addColorStop(1, 'transparent'); px.fillStyle = r; px.fillRect(-4, -4, 8, 8); px.setTransform(1, 0, 0, 1, 0, 0); px.globalCompositeOperation = 'source-over'; tx.drawImage(ph, 0, 0); }
      else tx.drawImage(src, X, Y, pw, phh);
    } else { // emplacement du portrait
      const u = R * (f === 'coeur' ? .74 : f === 'ovale' ? 1.08 : .98), oy = my + (f === 'coeur' ? bh * .005 : -bh * .02); tx.save(); tx.translate(mx, oy); tx.scale(u, u); tx.fillStyle = 'rgba(255,255,255,.34)';
      tx.beginPath(); tx.ellipse(0, -.105, .150, .185, 0, 0, 7); tx.fill(); tx.beginPath(); tx.moveTo(-.47, .95); tx.lineTo(-.47, .50); tx.bezierCurveTo(-.47, .27, -.30, .185, -.125, .135); tx.bezierCurveTo(-.05, .185, .05, .185, .125, .135); tx.bezierCurveTo(.30, .185, .47, .27, .47, .50); tx.lineTo(.47, .95); tx.closePath(); tx.fill(); tx.restore();
      if (f !== 'coeur') { tx.fillStyle = 'rgba(255,255,255,.95)'; tx.textAlign = 'center'; tx.font = `${u * .085}px Marcellus,serif`; tx.fillText('Votre photo', mx, oy + u * .36); } }
    // galbe de la porcelaine, puis découpe à la forme
    const o = tx.createRadialGradient(mx, my, R * .30, mx, my, Math.max(bw, bh) * .60); o.addColorStop(0, 'transparent'); o.addColorStop(1, 'rgba(0,0,0,.42)'); tx.fillStyle = o; tx.fillRect(0, 0, N, N);
    const tr = q => { q.beginPath(); C.forEach(([x, y], i) => q[i ? 'lineTo' : 'moveTo'](x * N, y * N)); q.closePath(); };
    tr(tx); tx.strokeStyle = 'rgba(0,0,0,.30)'; tx.lineWidth = N * .016; tx.stroke(); tx.strokeStyle = 'rgba(0,0,0,.35)'; tx.lineWidth = N * .006; tx.stroke(); tx.globalCompositeOperation = 'destination-in'; tr(tx); tx.fillStyle = '#000'; tx.fill();
    cx.globalCompositeOperation = 'lighter'; cx.drawImage(tmp, x0, y0); cx.globalCompositeOperation = 'source-over';
    if (x0 > 1) for (const s of [0, 1]) { const l = N * .10, q = s ? x0 + N : x0, v = cx.createLinearGradient(q, 0, q + (s ? -l : l), 0); v.addColorStop(0, '#000'); v.addColorStop(1, 'transparent'); cx.fillStyle = v; cx.fillRect(s ? q - l : q - 1, 0, l + 1, H); }
    return false;
  });
  maj();
}
}
