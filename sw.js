/* Chef Prasad Playbook — keeps the app working with no internet.
   The app page is fetched fresh when online (so updates arrive) and served from
   the phone when offline; photos, icons and fonts are kept once seen. */
const VERSION = 'a7c84adc2b';
const CACHE = 'cpp-' + VERSION;
const PIX = 'cpp-photos';   // photos stay on the phone between versions; a changed photo has a new ?code, so only that one is fetched
const isPix = u => /\/(photos|thumbs|cooks)\//.test(u);
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'];
const THUMBS = ["thumbs/mums-bhendi-brinjal-curry.jpg?a036a8", "thumbs/spinach-massoppu.jpg?2b8e2e", "thumbs/dal-fry-north-indian-style.jpg?351f05", "thumbs/jais-quinoa-salad.jpg?6e0604", "thumbs/jais-dum-vegetable-pulao.jpg?749e83", "thumbs/mums-sambar.jpg?cb82be", "thumbs/jais-palak-pappu.jpg?c0df41", "thumbs/hot-and-sour-vegetable-soup.jpg?c609b4", "thumbs/jais-pepper-rasam.jpg?ce5984", "thumbs/bhendi-kadi.jpg?a8fe1c", "thumbs/horsegram-curry-for-ragi-muddhe-ragi-ball.jpg?8a55b1", "thumbs/ragi-muddhe-ragi-ball.jpg?d2e044", "thumbs/andhra-pachi-pulusu.jpg?c4f22d", "thumbs/jais-mums-goddu-pitla.jpg?380f25", "thumbs/jai-brahmin-style-mixed-vegetable-kootu.jpg?847125", "thumbs/raw-mango-chitranna.jpg?8ac934", "thumbs/jais-bhajji.jpg?cf046a", "thumbs/black-channa-curry.jpg?a97722", "thumbs/sindhi-veg-biryani.jpg?81e28e", "thumbs/vegetable-kooto-brahmin-style.jpg?831c61", "thumbs/jais-kushka-biryani-rice.jpg?9b1adc", "thumbs/mums-soppu-bas-saru-spinach.jpg?aaca17", "thumbs/south-indian-style-seasoned-curd-rice.jpg?9816c6", "thumbs/bisi-bele-bath.jpg?798e14", "thumbs/avial-kerala-style.jpg?6e09d6", "thumbs/bangarpet-masala-puri.jpg?0b765f", "thumbs/jais-lemon-rasam.jpg?20a49b", "thumbs/green-badnekai-and-averekai-pulav.jpg?40720b", "thumbs/spicy-saru.jpg?3c4518", "thumbs/vatana-peas-usal.jpg?a9f1d1", "thumbs/tomato-pulav.jpg?02b25b", "thumbs/mangalore-sauthekai-huli-udupi-temple-style.jpg?095e3f", "thumbs/karnataka-kattu-saaru.jpg?a72a4e", "thumbs/jais-pudina-pulav.jpg?d4ba15", "thumbs/black-channa-curry-with-brinjal.jpg?726359", "thumbs/avarekai-saru.jpg?83d7b8", "thumbs/andhra-pachi-pulusu-with-mudda-paapu.jpg?79af24", "thumbs/ghee-rice-andhra-style.jpg?04b719", "thumbs/hyderabad-bagara-baingan.jpg?1a8cef", "thumbs/vegetable-kurma-for-ghee-rice-or-chapathi.jpg?9681ae", "thumbs/drumstick-black-channa-curry.jpg?9dbb4d", "thumbs/mutter-paneer.jpg?d216c5", "thumbs/jais-veg-upma.jpg?d9ef0b", "thumbs/drumstick-moringa-masala-fry.jpg?824e66", "thumbs/vegetable-fried-rice.jpg?89d38d", "thumbs/masala-dosas-masala.jpg?56fd29", "thumbs/dosa-batter.jpg?56fd29", "thumbs/jais-protein-rich-green-masala-soya-peas-pulav.jpg?e2af4a", "thumbs/nagarjuna-palak-pappu-andhra-style.jpg?d1d3bf", "thumbs/yam-upperi-chips.jpg?2530f2", "thumbs/raw-green-banana-palya.jpg?5a80e7", "thumbs/soppu-palya-with-dal.jpg?3d9176", "thumbs/jais-baby-potato-fry.jpg?d4b970", "thumbs/dads-raitha.jpg?759389", "thumbs/jais-steamed-vegetables.jpg?0ac908", "thumbs/anglo-gherkins-gentlemen-toes-stir-fry.jpg?c5c6b7", "thumbs/jais-cauliflower-potato-palya.jpg?3b4b71", "thumbs/jais-beans-cabbage-beetroot-red-pumpkin-palya.jpg?5763b7", "thumbs/kosambari-festival-style.jpg?200fb5", "thumbs/jais-pumpkin-palya.jpg?15063c", "thumbs/bittergourd-fry.jpg?34fe7b", "thumbs/achari-aloo.jpg?c9b276", "thumbs/chettinad-baby-potato-fry.jpg?875346", "thumbs/jais-thondakai-fry.jpg?f494ca", "thumbs/jais-pumpkin-kadi.jpg?6ef48f", "thumbs/mums-yam-palya.jpg?c321af", "thumbs/aloo-katli.jpg?372da6", "thumbs/yam-masala-fry.jpg?da54d9", "thumbs/red-cabbage-thoran.jpg?41e944", "thumbs/vangi-baath.jpg?d2ef93", "thumbs/mums-beans-with-dal.jpg?a3085e", "thumbs/vegetable-sagu-for-poori.jpg?5d458f", "thumbs/dry-drumstick-sabzi-shevgyacha-shenganchi-suki-b.jpg?df99e4", "thumbs/karnataka-style-donne-biryani-quick-bachelors-st.jpg?25f63f", "thumbs/sunday-special-chicken-chops.jpg?eed441", "thumbs/coriander-ginger-chicken-fry.jpg?e25a46", "thumbs/super-tasty-chicken-curry.jpg?930460", "thumbs/lemon-pepper-chicken-semi-gravy.jpg?905a7b", "thumbs/lemon-chicken-pepper-fry-semi-dry.jpg?7bb4ed", "thumbs/goan-style-chicken-cafreal.jpg?19aa23", "thumbs/chettinad-chicken-mutton-curry.jpg?4de6ad", "thumbs/chicken-pepper-fry-and-potatoes-anglo-indian-sty.jpg?937d60", "thumbs/minus-murgh-malai.jpg?8a94c6", "thumbs/andhra-chili-chicken-nagarjuna-style.jpg?b9e39a", "thumbs/andhra-chicken-curry.jpg?3ee4ba", "thumbs/chennai-chicken-ghee-roast.jpg?b5990f", "thumbs/eid-mubarak-chicken-dum-biryani-hyderabad-style.jpg?205af4", "thumbs/madras-masala-chicken-curry.jpg?9e3e7b", "thumbs/hyderabadi-chilli-chicken-curry.jpg?7359fa", "thumbs/chicken-laal-maas.jpg?6b478e", "thumbs/restaurant-style-chicken-fry.jpg?0223bc", "thumbs/homestyle-chicken-biryani.jpg?0b3ba0", "thumbs/mums-chicken-curry.jpg?7ec5da", "thumbs/liver-roast.jpg?8e6d0a", "thumbs/chicken-curry-odisha.jpg?90d7db", "thumbs/hariyali-chicken-curry-tamil-style.jpg?7b44d4", "thumbs/hyderabadi-talawa-gosht.jpg?e1542b", "thumbs/goan-mutton-vindaloo-semi-dry.jpg?eca303", "thumbs/mutton-shorba.jpg?dcbf0c", "thumbs/mughlai-mutton-curry-that-tastes-royal.jpg?cc703e", "thumbs/italian-australian-lamb-chops.jpg?37fc83", "thumbs/mum-vimala-kheema-ball-curry.jpg?08558e", "thumbs/sudhas-lamb-curry-chikmagalur-style.jpg?b62ab3", "thumbs/kheema-ball-curry.jpg?24d4c4", "thumbs/dindigul-lamb-biryani.jpg?d286ca", "thumbs/andhra-military-hotel-lamb-curry.jpg?34aea9", "thumbs/andhra-mutton-curry-jai-sourced.jpg?f3acae", "thumbs/anita-shettys-mutton-fry.jpg?5d862c", "thumbs/pakistani-style-lamb-korma.jpg?9b9187", "thumbs/mums-mutton-curry-naidu-style.jpg?98c445", "thumbs/mums-mutton-pulav.jpg?7e8609", "thumbs/homestyle-lamb-biryani.jpg?66a160", "thumbs/rajasthani-laal-maas.jpg?f56dba", "thumbs/lamb-liver-masala.jpg?3afc12", "thumbs/lamb-curry-bihari.jpg?17b6a0", "thumbs/homestyle-mutton-fry.jpg?1e74ed", "thumbs/champaran-ahuna-mutton.jpg?1c236c", "thumbs/meen-kulambu-madras-style.jpg?6dcf74", "thumbs/spicy-sea-bream-fish-roast.jpg?42a325", "thumbs/sri-lankan-style-whole-pomfret-curry.jpg?8ddcf8", "thumbs/andhra-fish-curry-with-brinjal.jpg?4e89e9", "thumbs/haryali-fish-tawa-fry.jpg?4d7c22", "thumbs/stuffed-pomfret-goan-style.jpg?2f555c", "thumbs/garlic-flavoured-fish-fry.jpg?0a7510", "thumbs/homestyle-kerala-fish-curry.jpg?3659b2", "thumbs/salmon-in-roasted-pepper-sauce.jpg?e7a948", "thumbs/pomfret-green-masala-fry.jpg?050869", "thumbs/andhra-king-fish-fry.jpg?b9e85d", "thumbs/masala-grilled-sardines-kollam.jpg?75a1a8", "thumbs/ushas-vanjaram-fish-fry.jpg?0801e2", "thumbs/lucys-fish-curry.jpg?732b88", "thumbs/homestyle-nellore-fish-curry.jpg?b53b23", "thumbs/homestyle-lady-fish-pepper-fry.jpg?271931", "thumbs/salmon-in-lemon-garlic-sauce.jpg?42dba0", "thumbs/nellore-chepala-pulusu-nellore-fish-curry.jpg?2e00f4", "thumbs/mangalore-fish-curry.jpg?cb990d", "thumbs/nellore-katla-fish-curry.jpg?b74cc2", "thumbs/mackerel-red-masala-fry.jpg?de6654", "thumbs/masala-fish-fry.jpg?3a4e18", "thumbs/chilli-and-pepper-prawns.jpg?518d82", "thumbs/tiger-prawns-fry.jpg?1a662d", "thumbs/chilli-garlic-prawns.jpg?d77de9", "thumbs/prawn-biryani-south-indian.jpg?b93345", "thumbs/prawn-masala.jpg?1ac6ee", "thumbs/goan-chilli-lime-prawns.jpg?20364e", "thumbs/goan-butter-garlic-prawns.jpg?025839", "thumbs/garlic-butter-prawns.jpg?5e1b56", "thumbs/cheesy-butter-garlic-prawns.jpg?ed3c7d", "thumbs/pork-pepper-fry.jpg?293f87", "thumbs/pork-curry.jpg?8d0cd9", "thumbs/pork-vindaloo-kerala-style.jpg?90bd66", "thumbs/pork-fry-christian-style.jpg?9543f6", "thumbs/ss-rajus-pork-fry.jpg?41dad7", "thumbs/keiths-pork-vindaloo.jpg?07740b", "thumbs/vanis-mil-mrs-stella-peters-pork-curry-coorgi-st.jpg?4267c4", "thumbs/eggs-masala.jpg?19f89e", "thumbs/egg-chettinad-anjappar-style.jpg?090a59", "thumbs/egg-shakshuka.jpg?9ff6e1", "thumbs/chettinad-egg-masala.jpg?a439d0", "thumbs/egg-handi.jpg?ec7d95", "thumbs/turkish-eggs.jpg?c499a3"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).then(() =>
    caches.open(PIX).then(p => Promise.all(THUMBS.map(u => p.match(u).then(hit => hit || p.add(u).catch(() => {})))))
  )).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith('cpp-') && k !== CACHE && k !== PIX).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.endsWith('/version.json')) return;   // always asked fresh: this is how the app spots an update
  const isPage = req.mode === 'navigate' || (url.origin === location.origin && /\/(index\.html)?$/.test(url.pathname));
  if (isPage) {            // network first, phone copy when offline
    e.respondWith(fetch(url.origin + url.pathname, {cache: 'no-cache'}).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return res;
    }).catch(() => caches.match('index.html')));
    return;
  }
  const cacheable = url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!cacheable) return;
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(isPix(url.pathname) ? PIX : CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});

self.addEventListener('message', e => {
  if (!e.data || !e.data.warm) return;
  const urls = e.data.warm;
  e.waitUntil(caches.open(PIX).then(async c => {
    for (const u of urls) {
      if (await c.match(u)) continue;
      try { const r = await fetch(u); if (r.ok) await c.put(u, r); } catch (err) { return; }
    }
    const want = new Set([...urls, ...THUMBS].map(u => new URL(u, self.location).href));
    for (const k of await c.keys()) if (!want.has(k.url) && !k.url.includes('/cooks/')) await c.delete(k);
    const all = await self.clients.matchAll();
    all.forEach(cl => cl.postMessage({warmed: e.data.version}));
  }));
});
