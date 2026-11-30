/* ==========================================================
   FishLink v2 - interactive prototype (no libraries needed)
   Persona: Ali, a small-scale fish farmer who needs new buyers.
   Needs addressed:
   - Reach new buyers      -> Home feed by location + search + ad banner
   - Be trusted            -> Verified badge, ratings, seller card, verification request
   - Sell before spoilage  -> Harvest date + freshness tag, quick 5-field listing form
   - Understand demand     -> Views and request counts on My Listings
   - Easy for low digital  -> Labelled navigation, big buttons, quick-reply chat, larger-text setting
   - Order directly        -> Request Order, approval flow, Contact Seller chat
   ========================================================== */
'use strict';
(function () {
  const KEY = 'fishlink-v2';
  const LOCS = ['Kedah', 'Perlis', 'Penang', 'Perak'];
  const COLORS = ['#3b82f6', '#6366f1', '#0ea5a4', '#f59e0b', '#ec4899', '#22a06b'];

  /* ---------- helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const pad = n => String(n).padStart(2, '0');
  const dstr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const daysAgoISO = n => { const t = new Date(); t.setDate(t.getDate() - n); return dstr(t); };
  const todayISO = () => dstr(new Date());
  const daysSince = iso => {
    const [y, m, d] = iso.split('-').map(Number);
    const a = new Date(y, m - 1, d);
    const b = new Date(); b.setHours(0, 0, 0, 0);
    return Math.max(0, Math.round((b - a) / 864e5));
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rm = n => 'RM ' + Number(n).toFixed(2);
  const fmtDate = iso => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };

  const ICONS = {
    home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    orders: '<path d="M9 3h6l1 2h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h3z"/><path d="M8 11h8M8 15h5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
    heart: '<path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 11l7.6-4M8.2 13l7.6 4"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/>',
    pin: '<path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
    send: '<path d="M4 12l16-8-6 16-3-7z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'
  };
  const icon = (n, s = 22, fill = false) =>
    `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
  const fish = (c, s = 84) =>
    `<svg class="fish" width="${s}" height="${Math.round(s * 0.62)}" viewBox="0 0 80 50" aria-hidden="true"><path d="M52 25 L76 8 Q72 25 76 42 Z" fill="${c}" opacity=".78"/><ellipse cx="32" cy="25" rx="28" ry="18" fill="${c}"/><path d="M22 9 Q32 -1 44 9 Z" fill="${c}" opacity=".78"/><path d="M40 12 Q48 25 40 38" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2.5" stroke-linecap="round"/><circle cx="14" cy="21" r="3.2" fill="#fff"/><circle cx="13.2" cy="21" r="1.5" fill="#0f172a"/></svg>`;

  /* ---------- state ---------- */
  function seed() {
    return {
      mode: 'buyer',
      largeText: false,
      verification: 'none', // none | pending | verified
      favs: [],
      nextId: 100,
      listings: [
        { id: 1, name: 'Siakap', seller: 'Ahmad Fisheries', loc: 'Kedah', price: 22, qty: 50, harvest: daysAgoISO(0), verified: true, rating: 4.8, reviews: 32, sold: 32, color: COLORS[0], views: 18, desc: 'Freshly harvested sea bass. Available for wholesale and retail.' },
        { id: 2, name: 'Catfish', seller: 'Maju Aquaculture', loc: 'Kedah', price: 12, qty: 120, harvest: daysAgoISO(1), verified: true, rating: 4.5, reviews: 18, sold: 18, color: COLORS[1], views: 12, desc: 'Live catfish from clean pond water. Good for restaurants and bulk orders.' },
        { id: 3, name: 'Tilapia', seller: 'Perlis Fish Farm', loc: 'Perlis', price: 15, qty: 80, harvest: daysAgoISO(1), verified: true, rating: 4.7, reviews: 25, sold: 25, color: COLORS[2], views: 20, desc: 'Medium-size tilapia, cleaned on request. Delivery available within Perlis.' },
        { id: 4, name: 'Patin', seller: 'Pak Ali Farm', loc: 'Perlis', price: 18, qty: 60, harvest: daysAgoISO(3), verified: false, rating: 4.2, reviews: 6, sold: 6, color: COLORS[3], views: 5, desc: 'Patin from our family pond. Ask us about bulk prices.' },
        { id: 5, name: 'Tilapia Merah', seller: "Ali's Fish Farm", loc: 'Kedah', price: 14, qty: 70, harvest: daysAgoISO(0), verified: false, rating: 0, reviews: 0, sold: 0, color: COLORS[4], views: 9, mine: true, desc: 'Red tilapia harvested this morning. Good for steaming and frying.' }
      ],
      orders: [
        { id: 1, listingId: 5, party: 'Restaurant Selera Kampung', qty: 20, status: 'pending', dir: 'in' },
        { id: 2, listingId: 5, party: 'Warung Mak Cik Siti', qty: 8, status: 'pending', dir: 'in' }
      ],
      threads: {
        'Restaurant Selera Kampung': { unread: 1, msgs: [{ from: 'them', text: 'Hi, is the Tilapia Merah still available?' }] },
        'Warung Mak Cik Siti': { unread: 0, msgs: [{ from: 'them', text: 'Can you deliver to Alor Setar?' }, { from: 'me', text: 'Yes, I can deliver after 3pm.' }] },
        'Ahmad Fisheries': { unread: 0, msgs: [{ from: 'me', text: 'Is the Siakap fresh today?' }, { from: 'them', text: 'Yes, harvested this morning.' }] }
      }
    };
  }
  function load() {
    try { const r = localStorage.getItem(KEY); if (r) return JSON.parse(r); } catch (e) { /* storage blocked: run in memory */ }
    return seed();
  }
  let S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }

  const ui = { stack: [{ n: 'home' }], query: '', reqQty: 1, toastT: null };
  const cur = () => ui.stack[ui.stack.length - 1];

  const byId = id => S.listings.find(l => l.id === Number(id));
  const isVerified = l => (l.mine ? S.verification === 'verified' : l.verified);
  const myOrder = id => [...S.orders].reverse().find(o => o.dir === 'out' && o.listingId === Number(id));
  const pendingIncoming = () => S.orders.filter(o => o.dir === 'in' && o.status === 'pending').length;
  const unreadTotal = () => Object.values(S.threads).reduce((a, t) => a + (t.unread || 0), 0);

  function freshness(l) {
    const n = daysSince(l.harvest);
    return {
      cls: n <= 1 ? 'fresh' : n <= 3 ? 'ok' : 'old',
      card: n === 0 ? 'Fresh today' : `${n} day${n > 1 ? 's' : ''} old`,
      long: n === 0 ? 'Harvested today' : n === 1 ? 'Harvested yesterday' : `Harvested ${n} days ago`
    };
  }
  const stars = l => l.reviews > 0 ? `<span class="stars">★ ${l.rating.toFixed(1)} <em>(${l.reviews} reviews)</em></span>` : '<span class="sub">No reviews yet</span>';
  const vtick = l => (isVerified(l) ? `<span class="vtick" title="Verified seller">${icon('shield', 14)}</span>` : '');

  /* ---------- navigation ---------- */
  function go(n, p = {}) { ui.stack.push({ n, ...p }); render(); }
  function tab(n) { ui.stack = [{ n }]; render(); }
  function back() { if (ui.stack.length > 1) ui.stack.pop(); render(); }

  /* ---------- screens ---------- */
  function listCard(l) {
    const f = freshness(l);
    const fav = S.favs.includes(l.id);
    return `<div class="card">
      <button class="card-main" data-a="open" data-id="${l.id}" aria-label="${esc(l.name)} by ${esc(l.seller)}, ${rm(l.price)} per kg">
        <div class="thumb">${fish(l.color, 78)}<span class="fresh-badge ${f.cls}">${f.card}</span></div>
        <h3>${esc(l.name)}</h3>
        <p class="sub">${esc(l.seller)}${l.mine ? ' (you)' : ''} ${vtick(l)}</p>
        <p class="price">${rm(l.price)} / kg</p>
      </button>
      <button class="heart ${fav ? 'on' : ''}" data-a="fav" data-id="${l.id}" aria-pressed="${fav}" aria-label="${fav ? 'Remove from favourites' : 'Save to favourites'}">${icon('heart', 18, fav)}</button>
    </div>`;
  }

  function homeList() {
    const q = ui.query.trim().toLowerCase();
    const items = S.listings.filter(l => l.qty > 0 && (!q || `${l.name} ${l.seller} ${l.loc}`.toLowerCase().includes(q)));
    if (!items.length) {
      return `<div class="empty"><p><b>No fish found</b></p><p class="sub">Try another fish name or location, for example “Tilapia” or “Perlis”.</p></div>`;
    }
    return LOCS.map(loc => {
      const g = items.filter(l => l.loc === loc);
      if (!g.length) return '';
      return `<h2 class="loc-title">${loc}</h2><div class="grid">${g.map(listCard).join('')}</div>`;
    }).join('');
  }

  const SCREENS = {
    home() {
      return `<header class="brand-row"><h1 class="brand">Fish<span>Link</span>.</h1>${S.mode === 'seller' ? '<span class="mode-pill">Seller mode</span>' : ''}</header>
      <label class="search">${icon('search', 18)}<input id="search" type="search" placeholder="Search fish or location..." value="${esc(ui.query)}" autocomplete="off" aria-label="Search fish or location"></label>
      <button class="ad" data-a="open" data-id="1"><span class="ad-tag">Advertisement</span><strong>Fresh Siakap, direct from the farm</strong><span class="ad-sub">Tap to view</span>${fish('#3b82f6', 54)}</button>
      <div id="homeList">${homeList()}</div>`;
    },

    detail(c) {
      const l = byId(c.id);
      if (!l) return '<div class="empty">This listing is no longer available.</div>';
      const f = freshness(l);
      const fav = S.favs.includes(l.id);
      const o = myOrder(l.id);
      const v = isVerified(l);
      let status = '', buttons = '';

      if (l.mine) {
        const reqs = S.orders.filter(x => x.listingId === l.id && x.dir === 'in').length;
        status = `<div class="stats"><div class="stat"><b>${l.views}</b><span>Views</span></div><div class="stat"><b>${reqs}</b><span>Requests</span></div><div class="stat"><b>${l.qty} kg</b><span>Left</span></div></div>
        <p class="hint">This is your listing. Buyers see it on the Home feed.</p>`;
        buttons = `<button class="btn" data-a="manage">Manage requests</button><button class="btn danger" data-a="askRemove" data-id="${l.id}">Remove listing</button>`;
      } else {
        if (o && o.status === 'pending') {
          status = `<div class="banner pending">${icon('clock', 20)}<span><b>Waiting for seller approval</b><br>You requested ${o.qty} kg. We will tell you when the seller replies.</span></div>`;
          buttons = `<button class="btn" disabled>Request sent</button><button class="btn sec" data-a="contact" data-name="${esc(l.seller)}">Contact Seller</button><button class="btn demo" data-a="simApprove" data-id="${o.id}">Demo only: simulate seller approval</button>`;
        } else if (o && o.status === 'approved') {
          status = `<div class="banner approved">${icon('shield', 20)}<span><b>Approved!</b><br>Message the seller to arrange pickup or delivery.</span></div>`;
          buttons = `<button class="btn" data-a="contact" data-name="${esc(l.seller)}">Contact Seller</button>`;
        } else {
          if (o && o.status === 'declined') status = `<div class="banner declined"><span><b>Request declined.</b><br>The seller could not accept it. You can try a smaller amount.</span></div>`;
          buttons = `<button class="btn" data-a="request" data-id="${l.id}">Request Order</button><button class="btn sec" data-a="contact" data-name="${esc(l.seller)}">Contact Seller</button>`;
        }
      }

      const sellerCard = l.mine ? '' : `<section class="seller ${v ? '' : 'new'}"><div class="avatar" aria-hidden="true">${esc(l.seller[0])}</div>
        <div><strong>${esc(l.seller)}</strong>
        <p class="sub">${v ? `${icon('shield', 13)} Verified farm · ${l.sold} orders completed` : 'New seller · not verified yet'}</p>
        <p class="sub">${stars(l)}</p></div></section>
        ${v ? '' : '<p class="hint warn">Tip: chat with the seller and confirm freshness before ordering.</p>'}`;

      return `<div class="topbar"><button class="round" data-a="back" aria-label="Go back">${icon('back', 20)}</button><button class="round light" data-a="share" aria-label="Share this listing">${icon('share', 20)}</button></div>
      <div class="carousel" id="carousel" aria-label="Photos">${[1, 2, 3].map(i => `<div class="slide">${fish(l.color, 130)}<span class="slide-n">Photo ${i} of 3</span></div>`).join('')}</div>
      <div class="dots" id="dots">${[0, 1, 2].map(i => `<i data-a="slide" data-i="${i}" class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>
      <div class="title-row"><div><h2>${esc(l.name)}</h2><p class="big-price">${rm(l.price)} <small>per kg</small></p></div>
        ${l.mine ? '' : `<button class="heart-lg ${fav ? 'on' : ''}" data-a="fav" data-id="${l.id}" aria-pressed="${fav}" aria-label="${fav ? 'Remove from favourites' : 'Save to favourites'}">${icon('heart', 22, fav)}</button>`}</div>
      <div class="tags"><span class="tag ${f.cls}">${icon('clock', 14)} ${f.long}</span>${v ? `<span class="vbadge">${icon('shield', 13)} Verified seller</span>` : ''}</div>
      <p class="desc">${esc(l.desc)}</p>
      <ul class="facts">
        <li>${icon('pin', 16)} <span>${esc(l.loc)}</span></li>
        <li><b>Seller</b> ${esc(l.seller)}</li>
        <li><b>Available</b> ${l.qty} kg</li>
        <li><b>Harvest date</b> ${fmtDate(l.harvest)}</li>
      </ul>
      ${sellerCard}${status}<div class="actions">${buttons}</div>`;
    },

    orders() {
      const seg = `<div class="seg" role="tablist"><button class="${S.mode === 'buyer' ? 'on' : ''}" data-a="setMode" data-m="buyer" role="tab" aria-selected="${S.mode === 'buyer'}">I'm buying</button><button class="${S.mode === 'seller' ? 'on' : ''}" data-a="setMode" data-m="seller" role="tab" aria-selected="${S.mode === 'seller'}">I'm selling</button></div>`;
      if (S.mode === 'seller') {
        const list = S.orders.filter(o => o.dir === 'in').slice().reverse().sort((a, b) => (b.status === 'pending') - (a.status === 'pending'));
        const waiting = pendingIncoming();
        return `<header class="page-head"><h1>Incoming Requests</h1></header>${seg}
        <p class="sub" style="margin:-4px 0 12px">${waiting ? `${waiting} request${waiting > 1 ? 's' : ''} waiting for your reply` : 'You are all caught up'}</p>
        ${list.length ? list.map(o => {
          const l = byId(o.listingId);
          return `<div class="order"><div class="order-top"><div class="mini-thumb">${fish(l ? l.color : '#999', 38)}</div>
            <div style="flex:1;min-width:0"><h3>${esc(o.party)}</h3><p class="sub">${esc(l ? l.name : 'Listing')} · ${o.qty} kg · ${rm(o.qty * (l ? l.price : 0))}</p></div>
            ${o.status !== 'pending' ? `<span class="chip ${o.status}">${o.status === 'approved' ? 'Approved' : 'Declined'}</span>` : ''}</div>
            ${o.status === 'pending' ? `<div class="order-actions"><button class="btn small" data-a="approve" data-id="${o.id}">Approve</button><button class="btn small danger" data-a="decline" data-id="${o.id}">Decline</button><button class="btn small sec" data-a="contact" data-name="${esc(o.party)}">Chat</button></div>` : ''}</div>`;
        }).join('') : `<div class="empty"><p><b>No requests yet</b></p><p class="sub">When buyers request your fish, they will appear here.</p><button class="btn small" data-a="tab" data-t="sell">List a fish</button></div>`}`;
      }
      const list = S.orders.filter(o => o.dir === 'out').slice().reverse();
      return `<header class="page-head"><h1>My Requests</h1></header>${seg}
      ${list.length ? list.map(o => {
        const l = byId(o.listingId);
        if (!l) return '';
        const label = { pending: 'Waiting for approval', approved: 'Approved', declined: 'Declined' }[o.status];
        return `<div class="order"><div class="order-top"><button class="order-main" data-a="open" data-id="${l.id}"><div class="mini-thumb">${fish(l.color, 38)}</div>
          <div style="min-width:0"><h3>${esc(l.name)}</h3><p class="sub">${o.qty} kg · ${rm(o.qty * l.price)}</p><p class="sub">${esc(l.seller)}</p></div></button><span class="chip ${o.status}">${label}</span></div></div>`;
      }).join('') : `<div class="empty"><p><b>No requests yet</b></p><p class="sub">Find fish on Home, then tap Request Order.</p><button class="btn small" data-a="tab" data-t="home">Browse fish</button></div>`}`;
    },

    sell() {
      return `<div class="sell-head"><h1>Sell Your Harvest</h1></div>
      <form id="sellForm" novalidate>
        <h2>List your fish</h2><p class="muted" style="margin-top:2px">Connect your harvest with potential buyers.</p>
        <div class="field"><label for="f_name">Fish name</label><input id="f_name" list="fishNames" placeholder="e.g. Catfish" autocomplete="off"><datalist id="fishNames"><option>Siakap</option><option>Catfish</option><option>Patin</option><option>Tilapia</option><option>Keli</option><option>Kerapu</option><option>Udang</option></datalist><p class="err" id="e_name" hidden></p></div>
        <div class="row2">
          <div class="field"><label for="f_price">Price per kg (RM)</label><input id="f_price" type="number" inputmode="decimal" step="0.5" min="0" placeholder="e.g. 12.00"><p class="err" id="e_price" hidden></p></div>
          <div class="field"><label for="f_qty">Quantity (kg)</label><input id="f_qty" type="number" inputmode="numeric" min="0" placeholder="e.g. 50"><p class="err" id="e_qty" hidden></p></div>
        </div>
        <div class="field"><label for="f_loc">Location</label><select id="f_loc">${LOCS.map(l => `<option>${l}</option>`).join('')}</select></div>
        <div class="field"><label for="f_date">Harvest date</label><input id="f_date" type="date" value="${todayISO()}" max="${todayISO()}"><p class="hint">Buyers trust fresher fish. Today's harvest gets a “Fresh today” tag.</p><p class="err" id="e_date" hidden></p></div>
        <div class="field"><label for="f_desc">Description</label><textarea id="f_desc" placeholder="Describe your harvest... (size, how it is kept, delivery)"></textarea></div>
        <button class="btn" type="submit">Publish Listing</button>
        <p class="hint" style="text-align:center">Posting as Ali's Fish Farm</p>
      </form>`;
    },

    profile() {
      const mine = S.listings.filter(l => l.mine).length;
      const un = unreadTotal();
      const seller = S.mode === 'seller';
      let ver = '';
      if (seller) {
        if (S.verification === 'verified') ver = `<div class="vcard ok"><p><b>${icon('shield', 15)} Verified farm</b></p><p>Your Verified badge is shown on every listing.</p></div>`;
        else if (S.verification === 'pending') ver = `<div class="vcard"><p><b>Verification under review</b></p><p>This usually takes 1–2 days.</p><button class="btn demo" data-a="verifyOk">Demo only: simulate approval</button></div>`;
        else ver = `<div class="vcard"><p><b>Get a Verified badge</b></p><p>Buyers trust verified farms more. It is free.</p><button class="btn small" data-a="verifyReq">Request verification</button></div>`;
      }
      return `<div class="me"><div class="big-avatar">${icon('user', 40)}</div><h1>Welcome, Ali!</h1>
        <button class="btn" data-a="toggleMode">Switch to ${seller ? 'Buyer' : 'Seller'} Mode</button>
        <p class="sub">${seller ? "Fish farmer · Ali's Fish Farm" : 'FishLink Member'}</p></div>
        ${ver}
        <button class="menu" data-a="go" data-n="mylistings">${icon('box')}<span>My Listings</span><b class="count">${mine}</b></button>
        <button class="menu" data-a="go" data-n="chats">${icon('chat')}<span>My Messages</span>${un ? `<b class="count dot">${un}</b>` : ''}</button>
        <button class="menu" data-a="go" data-n="favs">${icon('heart')}<span>Favourite Products</span><b class="count">${S.favs.length}</b></button>
        <button class="menu" data-a="go" data-n="settings">${icon('gear')}<span>Settings</span></button>`;
    },

    mylistings() {
      const mine = S.listings.filter(l => l.mine);
      return `<header class="page-head"><button class="round" data-a="back" aria-label="Go back">${icon('back', 20)}</button><h1>My Listings</h1></header>
      ${mine.length ? mine.map(l => {
        const reqs = S.orders.filter(o => o.listingId === l.id && o.dir === 'in').length;
        const f = freshness(l);
        return `<div class="order"><div class="order-top"><button class="order-main" data-a="open" data-id="${l.id}"><div class="mini-thumb">${fish(l.color, 38)}</div>
          <div style="min-width:0"><h3>${esc(l.name)}</h3><p class="sub">${rm(l.price)} / kg · ${l.qty} kg left</p><p class="sub">${f.long}</p></div></button>
          ${l.views >= 20 ? '<span class="chip approved">High interest</span>' : ''}</div>
          <div class="stats"><div class="stat"><b>${l.views}</b><span>Views</span></div><div class="stat"><b>${reqs}</b><span>Requests</span></div><div class="stat"><b>${l.qty}</b><span>kg left</span></div></div></div>`;
      }).join('') : `<div class="empty"><p><b>No listings yet</b></p><p class="sub">List your first fish to reach new buyers.</p><button class="btn small" data-a="tab" data-t="sell">List a fish</button></div>`}`;
    },

    chats() {
      const names = Object.keys(S.threads);
      return `<header class="page-head"><button class="round" data-a="back" aria-label="Go back">${icon('back', 20)}</button><h1>Chats</h1></header>
      ${names.length ? names.map(n => {
        const t = S.threads[n]; const last = t.msgs[t.msgs.length - 1];
        return `<button class="chat-row" data-a="chatOpen" data-name="${esc(n)}"><div class="avatar" aria-hidden="true">${esc(n[0])}</div><div class="body"><h3>${esc(n)}</h3><p class="sub">${last ? esc(last.text) : 'Say hello'}</p></div>${t.unread ? '<span class="unread" aria-label="Unread"></span>' : ''}</button>`;
      }).join('') : '<div class="empty"><p class="sub">No chats yet. Tap Contact Seller on any listing.</p></div>'}`;
    },

    chat(c) {
      const t = S.threads[c.name] || { msgs: [] };
      const quick = S.mode === 'seller' ? ['Yes, still available', 'I can deliver to you', 'Your order is approved'] : ['Is this still available?', 'Can you deliver?', 'What is the best price?'];
      return `<div class="chat-wrap"><header class="page-head"><button class="round" data-a="back" aria-label="Go back">${icon('back', 20)}</button><h1>${esc(c.name)}</h1></header>
        <div class="bubbles" id="bubbles">${t.msgs.length ? t.msgs.map(m => `<div class="bubble ${m.from}">${esc(m.text)}</div>`).join('') : '<p class="sub" style="text-align:center">Tap a quick reply below to start.</p>'}</div>
        <div class="quick">${quick.map(q => `<button data-a="quickSend" data-text="${esc(q)}">${esc(q)}</button>`).join('')}</div>
        <form class="composer" id="chatForm"><input id="chatInput" placeholder="Type a message..." autocomplete="off" aria-label="Message"><button class="round" type="submit" aria-label="Send">${icon('send', 20)}</button></form></div>`;
    },

    favs() {
      const items = S.favs.map(byId).filter(Boolean);
      return `<header class="page-head"><button class="round" data-a="back" aria-label="Go back">${icon('back', 20)}</button><h1>Favourite Products</h1></header>
      ${items.length ? `<div class="grid">${items.map(listCard).join('')}</div>` : '<div class="empty"><p><b>No favourites yet</b></p><p class="sub">Tap the heart on any fish to save it here.</p><button class="btn small" data-a="tab" data-t="home">Browse fish</button></div>'}`;
    },

    settings() {
      return `<header class="page-head"><button class="round" data-a="back" aria-label="Go back">${icon('back', 20)}</button><h1>Settings</h1></header>
      <div class="setting"><div><b>Larger text</b><p>Easier to read outdoors or on small phones.</p></div><button class="switch" role="switch" aria-checked="${S.largeText}" aria-label="Larger text" data-a="largeText"></button></div>
      <div class="setting"><div><b>Reset demo data</b><p>Clear all requests, chats and listings you made.</p></div><button class="btn small sec" data-a="reset">Reset</button></div>
      <p class="hint" style="text-align:center;margin-top:16px">FishLink prototype v2 · for usability testing</p>`;
    }
  };

  /* ---------- render ---------- */
  const rootOf = n => ({ home: 'home', orders: 'orders', sell: 'sell', profile: 'profile', chats: 'profile', chat: 'profile', favs: 'profile', mylistings: 'profile', settings: 'profile' })[n] || ui.stack[0].n;

  function renderNav() {
    const active = rootOf(cur().n);
    const badge = S.mode === 'seller' ? pendingIncoming() : 0;
    const items = [['home', 'Home', 'home'], ['orders', 'Orders', 'orders'], ['sell', 'Sell', 'plus'], ['profile', 'Profile', 'user']];
    $('#nav').innerHTML = items.map(([id, label, ic]) =>
      `<button data-a="tab" data-t="${id}" class="${active === id ? 'on' : ''}" ${active === id ? 'aria-current="page"' : ''}>${icon(ic, 22)}<span>${label}</span>${id === 'orders' && badge ? `<span class="badge">${badge}</span>` : ''}</button>`).join('');
  }

  function render(keepScroll) {
    const c = cur();
    const el = $('#screen');
    const top = el.scrollTop;
    el.innerHTML = (SCREENS[c.n] || SCREENS.home)(c);
    el.scrollTop = keepScroll ? top : 0;
    $('#app').classList.toggle('large', !!S.largeText);
    renderNav();
    if (c.n === 'detail') {
      const car = $('#carousel');
      if (car) car.addEventListener('scroll', () => {
        const i = Math.round(car.scrollLeft / car.clientWidth);
        document.querySelectorAll('#dots i').forEach((d, k) => d.classList.toggle('on', k === i));
      }, { passive: true });
    }
    if (c.n === 'chat') { const b = $('#bubbles'); if (b) el.scrollTop = el.scrollHeight; }
  }

  /* ---------- toast + sheet ---------- */
  function toast(msg, bad) {
    const t = $('#toast');
    t.textContent = msg;
    t.className = 'toast show' + (bad ? ' bad' : '');
    clearTimeout(ui.toastT);
    ui.toastT = setTimeout(() => { t.className = 'toast'; }, 2600);
  }
  function openSheet(html) {
    const w = $('#sheetWrap');
    w.hidden = false;
    w.innerHTML = `<div class="scrim" data-a="closeSheet"></div><div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
    const first = w.querySelector('button:not([disabled])');
    if (first) first.focus();
  }
  function closeSheet() { const w = $('#sheetWrap'); w.hidden = true; w.innerHTML = ''; }

  function reqSheet(l) {
    const max = l.qty;
    ui.reqQty = Math.min(Math.max(1, ui.reqQty), max);
    openSheet(`<h2>Request order</h2>
      <p class="sub">${esc(l.name)} from ${esc(l.seller)} · ${rm(l.price)} per kg · ${max} kg available</p>
      <div class="stepper"><button data-a="qtyDown" data-id="${l.id}" aria-label="Less" ${ui.reqQty <= 1 ? 'disabled' : ''}>−</button><b>${ui.reqQty} kg</b><button data-a="qtyUp" data-id="${l.id}" aria-label="More" ${ui.reqQty >= max ? 'disabled' : ''}>+</button></div>
      <div class="total"><span>Estimated total</span><span>${rm(ui.reqQty * l.price)}</span></div>
      <p class="hint" style="margin:0">The seller reviews your request first. You are not charged now.</p>
      <button class="btn" data-a="confirmReq" data-id="${l.id}">Send request</button>
      <button class="btn sec" data-a="closeSheet">Cancel</button>`);
  }

  /* ---------- chat helpers ---------- */
  function ensureThread(name) { if (!S.threads[name]) S.threads[name] = { unread: 0, msgs: [] }; return S.threads[name]; }
  function sendMsg(name, text) {
    const t = ensureThread(name);
    t.msgs.push({ from: 'me', text });
    save(); render();
    const low = text.toLowerCase();
    const r = /available|stock/.test(low) ? 'Yes, it is still available.'
      : /deliver/.test(low) ? 'I can deliver within 20 km. The fee depends on distance.'
      : /price|kg/.test(low) ? 'For orders above 20 kg I can give a small discount.'
      : /fresh|harvest/.test(low) ? 'Harvested fresh and kept in clean water until pickup.'
      : /approved/.test(low) ? 'Thank you! I will come to collect it.'
      : 'Thank you! I will get back to you shortly.';
    setTimeout(() => {
      t.msgs.push({ from: 'them', text: r });
      const here = cur().n === 'chat' && cur().name === name;
      if (!here) t.unread = (t.unread || 0) + 1;
      save();
      if (here) render(); else if (cur().n === 'profile' || cur().n === 'chats') render(true);
    }, 1100);
  }
  function openChat(name) { ensureThread(name).unread = 0; save(); go('chat', { name }); }

  /* ---------- actions ---------- */
  function act(a, d, el) {
    switch (a) {
      case 'tab': return tab(d.t);
      case 'back': return back();
      case 'go': return go(d.n);
      case 'open': { const l = byId(d.id); if (l && !l.mine) { l.views++; save(); } return go('detail', { id: Number(d.id) }); }
      case 'fav': {
        const id = Number(d.id); const i = S.favs.indexOf(id);
        if (i >= 0) S.favs.splice(i, 1); else S.favs.push(id);
        save(); toast(i >= 0 ? 'Removed from favourites' : 'Saved to favourites');
        return render(true);
      }
      case 'share': {
        try { navigator.clipboard.writeText(location.href); } catch (e) { /* ignore */ }
        return toast('Link copied. Share it with buyers!');
      }
      case 'slide': { const car = $('#carousel'); if (car) car.scrollTo({ left: car.clientWidth * Number(d.i), behavior: 'smooth' }); return; }
      case 'request': { ui.reqQty = 1; return reqSheet(byId(d.id)); }
      case 'qtyUp': ui.reqQty++; return reqSheet(byId(d.id));
      case 'qtyDown': ui.reqQty--; return reqSheet(byId(d.id));
      case 'confirmReq': {
        const l = byId(d.id);
        S.orders.push({ id: S.nextId++, listingId: l.id, party: l.seller, qty: ui.reqQty, status: 'pending', dir: 'out' });
        save(); closeSheet(); toast('Request sent! Waiting for seller approval.'); return render(true);
      }
      case 'closeSheet': return closeSheet();
      case 'contact': return openChat(d.name);
      case 'simApprove': {
        const o = S.orders.find(x => x.id === Number(d.id)); if (!o) return;
        o.status = 'approved'; save(); toast('Demo: the seller approved your request.'); return render(true);
      }
      case 'approve': {
        const o = S.orders.find(x => x.id === Number(d.id)); const l = o && byId(o.listingId);
        if (!o || !l) return;
        if (l.qty < o.qty) return toast(`Only ${l.qty} kg left. Chat with the buyer first.`, true);
        l.qty -= o.qty; o.status = 'approved';
        ensureThread(o.party).msgs.push({ from: 'me', text: `Your order of ${o.qty} kg ${l.name} is approved.` });
        save(); toast('Approved. The buyer has been told.'); return render(true);
      }
      case 'decline': {
        const o = S.orders.find(x => x.id === Number(d.id)); if (!o) return;
        o.status = 'declined'; save(); toast('Request declined.'); return render(true);
      }
      case 'manage': S.mode = 'seller'; save(); return tab('orders');
      case 'setMode': S.mode = d.m; save(); return render();
      case 'toggleMode': S.mode = S.mode === 'seller' ? 'buyer' : 'seller'; save(); toast(S.mode === 'seller' ? 'Seller mode on' : 'Buyer mode on'); return render();
      case 'verifyReq': S.verification = 'pending'; save(); toast('Request sent. We will review your farm details.'); return render(true);
      case 'verifyOk': S.verification = 'verified'; save(); toast('Demo: your farm is now verified.'); return render(true);
      case 'chatOpen': return openChat(d.name);
      case 'quickSend': return sendMsg(cur().name, d.text);
      case 'askRemove': return openSheet(`<h2>Remove this listing?</h2><p class="sub">Buyers will no longer see it. This cannot be undone.</p><button class="btn danger" data-a="doRemove" data-id="${d.id}">Yes, remove</button><button class="btn sec" data-a="closeSheet">Keep listing</button>`);
      case 'doRemove': {
        S.listings = S.listings.filter(l => l.id !== Number(d.id));
        S.favs = S.favs.filter(i => i !== Number(d.id));
        S.orders = S.orders.filter(o => o.listingId !== Number(d.id));
        save(); closeSheet(); toast('Listing removed.');
        ui.stack = [{ n: 'profile' }, { n: 'mylistings' }]; return render();
      }
      case 'largeText': S.largeText = !S.largeText; save(); return render(true);
      case 'reset': S = seed(); save(); ui.stack = [{ n: 'home' }]; ui.query = ''; toast('Demo data reset.'); return render();
    }
  }

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-a]');
    if (!el || !$('#app').contains(el)) return;
    act(el.dataset.a, el.dataset, el);
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'search') { ui.query = e.target.value; const h = $('#homeList'); if (h) h.innerHTML = homeList(); }
    if (e.target.closest('.field.bad')) { e.target.closest('.field').classList.remove('bad'); const er = e.target.closest('.field').querySelector('.err'); if (er) er.hidden = true; }
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

  document.addEventListener('submit', e => {
    if (e.target.id === 'chatForm') {
      e.preventDefault();
      const inp = $('#chatInput'); const v = inp.value.trim();
      if (v) sendMsg(cur().name, v);
      return;
    }
    if (e.target.id !== 'sellForm') return;
    e.preventDefault();
    const v = id => $('#' + id).value.trim();
    const bad = (field, msg) => { const f = $('#' + field).closest('.field'); f.classList.add('bad'); const er = f.querySelector('.err'); er.textContent = msg; er.hidden = false; return true; };
    document.querySelectorAll('.field.bad').forEach(f => { f.classList.remove('bad'); const er = f.querySelector('.err'); if (er) er.hidden = true; });
    let failed = false;
    if (!v('f_name')) failed = bad('f_name', 'Please enter the fish name.') || failed;
    if (!(Number(v('f_price')) > 0)) failed = bad('f_price', 'Enter a price above 0.') || failed;
    if (!(Number(v('f_qty')) > 0)) failed = bad('f_qty', 'Enter how many kg.') || failed;
    if (!v('f_date') || v('f_date') > todayISO()) failed = bad('f_date', 'Choose today or an earlier date.') || failed;
    if (failed) { toast('Please check the highlighted fields.', true); const first = document.querySelector('.field.bad input'); if (first) first.focus(); return; }
    const name = v('f_name');
    S.listings.unshift({
      id: S.nextId++, name: name[0].toUpperCase() + name.slice(1), seller: "Ali's Fish Farm", loc: $('#f_loc').value,
      price: Number(v('f_price')), qty: Number(v('f_qty')), harvest: v('f_date'), verified: false, rating: 0, reviews: 0, sold: 0,
      color: COLORS[name.length % COLORS.length], views: 0, mine: true,
      desc: v('f_desc') || 'Freshly harvested. Message the seller for details.'
    });
    save(); toast('Listing published! Buyers can now see it.');
    ui.stack = [{ n: 'profile' }, { n: 'mylistings' }]; render();
  });

  render();
})();
