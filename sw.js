/* Chef Prasad Playbook — keeps the app working with no internet.
   The app page is fetched fresh when online (so updates arrive) and served from
   the phone when offline; photos, icons and fonts are kept once seen. */
const VERSION = '9b78aa60e2';
const CACHE = 'cpp-' + VERSION;
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'];
const THUMBS = ["thumbs/mums-bhendi-brinjal-curry.jpg", "thumbs/spinach-massoppu.jpg", "thumbs/dal-fry-north-indian-style.jpg", "thumbs/jais-quinoa-salad.jpg", "thumbs/jais-dum-vegetable-pulao.jpg", "thumbs/mums-sambar.jpg", "thumbs/jais-palak-pappu.jpg", "thumbs/hot-and-sour-vegetable-soup.jpg", "thumbs/jais-pepper-rasam.jpg", "thumbs/bhendi-kadi.jpg", "thumbs/horsegram-curry-for-ragi-muddhe-ragi-ball.jpg", "thumbs/ragi-muddhe-ragi-ball.jpg", "thumbs/andhra-pachi-pulusu.jpg", "thumbs/jais-mums-goddu-pitla.jpg", "thumbs/jai-brahmin-style-mixed-vegetable-kootu.jpg", "thumbs/raw-mango-chitranna.jpg", "thumbs/jais-bhajji.jpg", "thumbs/black-channa-curry.jpg", "thumbs/sindhi-veg-biryani.jpg", "thumbs/vegetable-kooto-brahmin-style.jpg", "thumbs/jais-kushka-biryani-rice.jpg", "thumbs/mums-soppu-bas-saru-spinach.jpg", "thumbs/south-indian-style-seasoned-curd-rice.jpg", "thumbs/bisi-bele-bath.jpg", "thumbs/avial-kerala-style.jpg", "thumbs/bangarpet-masala-puri.jpg", "thumbs/jais-lemon-rasam.jpg", "thumbs/green-badnekai-and-averekai-pulav.jpg", "thumbs/spicy-saru.jpg", "thumbs/vatana-peas-usal.jpg", "thumbs/tomato-pulav.jpg", "thumbs/mangalore-sauthekai-huli-udupi-temple-style.jpg", "thumbs/karnataka-kattu-saaru.jpg", "thumbs/jais-pudina-pulav.jpg", "thumbs/black-channa-curry-with-brinjal.jpg", "thumbs/avarekai-saru.jpg", "thumbs/andhra-pachi-pulusu-with-mudda-paapu.jpg", "thumbs/ghee-rice-andhra-style.jpg", "thumbs/hyderabad-bagara-baingan.jpg", "thumbs/vegetable-kurma-for-ghee-rice-or-chapathi.jpg", "thumbs/drumstick-black-channa-curry.jpg", "thumbs/mutter-paneer.jpg", "thumbs/jais-veg-upma.jpg", "thumbs/drumstick-moringa-masala-fry.jpg", "thumbs/vegetable-fried-rice.jpg", "thumbs/masala-dosas-masala.jpg", "thumbs/dosa-batter.jpg", "thumbs/jais-protein-rich-green-masala-soya-peas-pulav.jpg", "thumbs/nagarjuna-palak-pappu-andhra-style.jpg", "thumbs/yam-upperi-chips.jpg", "thumbs/raw-green-banana-palya.jpg", "thumbs/soppu-palya-with-dal.jpg", "thumbs/jais-baby-potato-fry.jpg", "thumbs/dads-raitha.jpg", "thumbs/jais-steamed-vegetables.jpg", "thumbs/anglo-gherkins-gentlemen-toes-stir-fry.jpg", "thumbs/jais-cauliflower-potato-palya.jpg", "thumbs/jais-beans-cabbage-beetroot-red-pumpkin-palya.jpg", "thumbs/kosambari-festival-style.jpg", "thumbs/jais-pumpkin-palya.jpg", "thumbs/bittergourd-fry.jpg", "thumbs/achari-aloo.jpg", "thumbs/chettinad-baby-potato-fry.jpg", "thumbs/jais-thondakai-fry.jpg", "thumbs/jais-pumpkin-kadi.jpg", "thumbs/mums-yam-palya.jpg", "thumbs/aloo-katli.jpg", "thumbs/yam-masala-fry.jpg", "thumbs/red-cabbage-thoran.jpg", "thumbs/vangi-baath.jpg", "thumbs/mums-beans-with-dal.jpg", "thumbs/vegetable-sagu-for-poori.jpg", "thumbs/dry-drumstick-sabzi-shevgyacha-shenganchi-suki-b.jpg", "thumbs/karnataka-style-donne-biryani-quick-bachelors-st.jpg", "thumbs/sunday-special-chicken-chops.jpg", "thumbs/coriander-ginger-chicken-fry.jpg", "thumbs/super-tasty-chicken-curry.jpg", "thumbs/lemon-pepper-chicken-semi-gravy.jpg", "thumbs/lemon-chicken-pepper-fry-semi-dry.jpg", "thumbs/goan-style-chicken-cafreal.jpg", "thumbs/chettinad-chicken-mutton-curry.jpg", "thumbs/chicken-pepper-fry-and-potatoes-anglo-indian-sty.jpg", "thumbs/minus-murgh-malai.jpg", "thumbs/andhra-chili-chicken-nagarjuna-style.jpg", "thumbs/andhra-chicken-curry.jpg", "thumbs/chennai-chicken-ghee-roast.jpg", "thumbs/eid-mubarak-chicken-dum-biryani-hyderabad-style.jpg", "thumbs/madras-masala-chicken-curry.jpg", "thumbs/hyderabadi-chilli-chicken-curry.jpg", "thumbs/chicken-laal-maas.jpg", "thumbs/restaurant-style-chicken-fry.jpg", "thumbs/homestyle-chicken-biryani.jpg", "thumbs/mums-chicken-curry.jpg", "thumbs/liver-roast.jpg", "thumbs/chicken-curry-odisha.jpg", "thumbs/hariyali-chicken-curry-tamil-style.jpg", "thumbs/hyderabadi-talawa-gosht.jpg", "thumbs/goan-mutton-vindaloo-semi-dry.jpg", "thumbs/mutton-shorba.jpg", "thumbs/mughlai-mutton-curry-that-tastes-royal.jpg", "thumbs/italian-australian-lamb-chops.jpg", "thumbs/mum-vimala-kheema-ball-curry.jpg", "thumbs/sudhas-lamb-curry-chikmagalur-style.jpg", "thumbs/kheema-ball-curry.jpg", "thumbs/dindigul-lamb-biryani.jpg", "thumbs/andhra-military-hotel-lamb-curry.jpg", "thumbs/andhra-mutton-curry-jai-sourced.jpg", "thumbs/anita-shettys-mutton-fry.jpg", "thumbs/pakistani-style-lamb-korma.jpg", "thumbs/mums-mutton-curry-naidu-style.jpg", "thumbs/mums-mutton-pulav.jpg", "thumbs/homestyle-lamb-biryani.jpg", "thumbs/rajasthani-laal-maas.jpg", "thumbs/lamb-liver-masala.jpg", "thumbs/lamb-curry-bihari.jpg", "thumbs/homestyle-mutton-fry.jpg", "thumbs/meen-kulambu-madras-style.jpg", "thumbs/spicy-sea-bream-fish-roast.jpg", "thumbs/sri-lankan-style-whole-pomfret-curry.jpg", "thumbs/andhra-fish-curry-with-brinjal.jpg", "thumbs/haryali-fish-tawa-fry.jpg", "thumbs/stuffed-pomfret-goan-style.jpg", "thumbs/garlic-flavoured-fish-fry.jpg", "thumbs/homestyle-kerala-fish-curry.jpg", "thumbs/salmon-in-roasted-pepper-sauce.jpg", "thumbs/pomfret-green-masala-fry.jpg", "thumbs/andhra-king-fish-fry.jpg", "thumbs/masala-grilled-sardines-kollam.jpg", "thumbs/ushas-vanjaram-fish-fry.jpg", "thumbs/lucys-fish-curry.jpg", "thumbs/homestyle-nellore-fish-curry.jpg", "thumbs/homestyle-lady-fish-pepper-fry.jpg", "thumbs/salmon-in-lemon-garlic-sauce.jpg", "thumbs/nellore-chepala-pulusu-nellore-fish-curry.jpg", "thumbs/mangalore-fish-curry.jpg", "thumbs/nellore-katla-fish-curry.jpg", "thumbs/mackerel-red-masala-fry.jpg", "thumbs/masala-fish-fry.jpg", "thumbs/chilli-and-pepper-prawns.jpg", "thumbs/tiger-prawns-fry.jpg", "thumbs/chilli-garlic-prawns.jpg", "thumbs/prawn-biryani-south-indian.jpg", "thumbs/prawn-masala.jpg", "thumbs/goan-chilli-lime-prawns.jpg", "thumbs/goan-butter-garlic-prawns.jpg", "thumbs/garlic-butter-prawns.jpg", "thumbs/cheesy-butter-garlic-prawns.jpg", "thumbs/pork-pepper-fry.jpg", "thumbs/pork-curry.jpg", "thumbs/pork-vindaloo-kerala-style.jpg", "thumbs/pork-fry-christian-style.jpg", "thumbs/ss-rajus-pork-fry.jpg", "thumbs/keiths-pork-vindaloo.jpg", "thumbs/vanis-mil-mrs-stella-peters-pork-curry-coorgi-st.jpg", "thumbs/eggs-masala.jpg", "thumbs/egg-chettinad-anjappar-style.jpg", "thumbs/egg-shakshuka.jpg", "thumbs/chettinad-egg-masala.jpg", "thumbs/egg-handi.jpg", "thumbs/turkish-eggs.jpg"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).then(() =>
    Promise.all(THUMBS.map(u => c.add(u).catch(() => {})))
  )).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith('cpp-') && k !== CACHE).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isPage = req.mode === 'navigate' || (url.origin === location.origin && /\/(index\.html)?$/.test(url.pathname));
  if (isPage) {            // network first, phone copy when offline
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return res;
    }).catch(() => caches.match('index.html')));
    return;
  }
  const cacheable = url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!cacheable) return;
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});

self.addEventListener('message', e => {
  if (!e.data || !e.data.warm) return;
  const urls = e.data.warm;
  e.waitUntil(caches.open(CACHE).then(async c => {
    for (const u of urls) {
      if (await c.match(u)) continue;
      try { const r = await fetch(u); if (r.ok) await c.put(u, r); } catch (err) { return; }
    }
    const all = await self.clients.matchAll();
    all.forEach(cl => cl.postMessage({warmed: e.data.version}));
  }));
});
