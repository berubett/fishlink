/* ==========================================================
   SegarLink v3 - interactive prototype (no libraries needed)
   Persona: Ali, a small-scale fish farmer who needs new buyers.
   v3 changes (from judges' feedback):
   - No buyer/seller mode: one account does both (like Shopee)
   - Malay is the main language; English and Chinese are options,
     with an always-visible "Tukar kepada Bahasa Melayu" bar
   - Seller locations (kampung + state), state filter (All Malaysia)
   - Login / logout / welcome page, About Us, reviews, report seller
   - Proper delivery step (pickup or delivery + address)
   - Sold-out fish disappear from Home automatically
   ========================================================== */
'use strict';
(function () {
  const APP = ['Segar', 'Link'];
  const KEY = 'segarlink-v3';
  const LANGS = [['ms', 'Bahasa Melayu'], ['en', 'English'], ['zh', '中文']];
  const LI = { ms: 0, en: 1, zh: 2 };
  const LOCALE = { ms: 'ms-MY', en: 'en-GB', zh: 'zh-CN' };
  const STATES = ['Kedah', 'Perlis', 'Pulau Pinang', 'Perak', 'Selangor'];
  const COLORS = ['#3b82f6', '#6366f1', '#0ea5a4', '#f59e0b', '#ec4899', '#22a06b', '#8b5cf6'];

  /* ---------- text: [Malay, English, Chinese] ---------- */
  const D = {
    n_home: ['Utama', 'Home', '首页'], n_orders: ['Pesanan', 'Orders', '订单'], n_sell: ['Jual', 'Sell', '出售'], n_me: ['Profil', 'Profile', '我的'],
    to_ms: ['Tukar kepada Bahasa Melayu', 'Tukar kepada Bahasa Melayu', 'Tukar kepada Bahasa Melayu'],
    back: ['Kembali', 'Go back', '返回'],
    search_ph: ['Cari ikan atau lokasi...', 'Search fish or location...', '搜索鱼类或地点...'],
    all_my: ['Semua Malaysia', 'All Malaysia', '全马来西亚'],
    ad_tag: ['Iklan', 'Advertisement', '广告'], ad_t: ['Siakap segar terus dari ladang', 'Fresh Siakap, direct from the farm', '养殖场直送新鲜金目鲈'], ad_s: ['Tekan untuk lihat', 'Tap to view', '点击查看'],
    none_t: ['Tiada ikan dijumpai', 'No fish found', '找不到鱼'], none_s: ['Cuba nama ikan atau lokasi lain, cth “Tilapia” atau “Perlis”.', 'Try another fish name or location, for example “Tilapia” or “Perlis”.', '试试其他鱼名或地点，例如“Tilapia”或“Perlis”。'],
    fresh0: ['Segar hari ini', 'Fresh today', '今天新鲜'], freshN: ['{n} hari lama', '{n} day(s) old', '放置{n}天'],
    h0: ['Dituai hari ini', 'Harvested today', '今天捕捞'], h1: ['Dituai semalam', 'Harvested yesterday', '昨天捕捞'], hN: ['Dituai {n} hari lalu', 'Harvested {n} days ago', '{n}天前捕捞'],
    sold_out: ['Habis', 'Sold out', '已售罄'], you: ['(anda)', '(you)', '（你）'],
    per_kg: ['/ kg', '/ kg', '/ 公斤'], per_kg2: ['sekilo', 'per kg', '每公斤'],
    fav_add: ['Simpan ke kegemaran', 'Save to favourites', '加入收藏'], fav_rm: ['Buang dari kegemaran', 'Remove from favourites', '取消收藏'],
    fav_added: ['Disimpan ke kegemaran', 'Saved to favourites', '已加入收藏'], fav_removed: ['Dibuang dari kegemaran', 'Removed from favourites', '已取消收藏'],
    verified_seller: ['Penjual disahkan', 'Verified seller', '已认证卖家'], verified_farm: ['Ladang disahkan', 'Verified farm', '已认证养殖场'],
    orders_done: ['{n} pesanan selesai', '{n} orders completed', '已完成{n}笔订单'], new_seller: ['Penjual baharu · belum disahkan', 'New seller · not verified yet', '新卖家 · 尚未认证'],
    tip_unverified: ['Tip: berbual dengan penjual dan sahkan kesegaran sebelum membuat pesanan.', 'Tip: chat with the seller and confirm freshness before ordering.', '提示：下单前先与卖家聊天，确认鱼是否新鲜。'],
    reviews_n: ['({n} ulasan)', '({n} reviews)', '（{n}条评价）'], no_reviews: ['Belum ada ulasan', 'No reviews yet', '暂无评价'],
    photo_n: ['Gambar {i} daripada 3', 'Photo {i} of 3', '第{i}张，共3张'], share_ok: ['Pautan disalin. Kongsi dengan pembeli!', 'Link copied. Share it with buyers!', '链接已复制，分享给买家吧！'],
    f_loc: ['Lokasi', 'Location', '地点'], f_seller: ['Penjual', 'Seller', '卖家'], f_stock: ['Stok', 'Available', '库存'], f_harvest: ['Tarikh tuai', 'Harvest date', '捕捞日期'], f_deliv: ['Penghantaran', 'Delivery', '配送'],
    deliv_yes: ['Boleh hantar atau ambil sendiri', 'Delivery or self-pickup', '可配送或自取'], deliv_no: ['Ambil sendiri sahaja', 'Self-pickup only', '仅限自取'],
    views: ['Tontonan', 'Views', '浏览'], requests: ['Permintaan', 'Requests', '请求'], left: ['Baki', 'Left', '剩余'], kg_left: ['kg berbaki', 'kg left', '公斤剩余'],
    your_listing: ['Ini senarai anda. Pembeli melihatnya di halaman Utama.', 'This is your listing. Buyers see it on the Home feed.', '这是你的商品，买家会在首页看到。'],
    manage: ['Urus permintaan', 'Manage requests', '管理请求'], mark_sold: ['Tandakan habis dijual', 'Mark as sold out', '标记为已售罄'], remove: ['Buang senarai', 'Remove listing', '删除商品'],
    soldout_note: ['Ikan ini sudah habis dan tidak lagi dipaparkan di halaman Utama.', 'This fish is sold out and no longer shown on Home.', '这批鱼已售罄，不再显示在首页。'],
    soldout_buyer: ['Maaf, ikan ini sudah habis.', 'Sorry, this fish is sold out.', '抱歉，这批鱼已售罄。'],
    wait_t: ['Menunggu kelulusan penjual', 'Waiting for seller approval', '等待卖家批准'], wait_s: ['Anda minta {n} kg. Kami akan beritahu apabila penjual membalas.', 'You requested {n} kg. We will tell you when the seller replies.', '你申请了{n}公斤，卖家回复后我们会通知你。'],
    req_sent: ['Permintaan dihantar', 'Request sent', '请求已发送'],
    appr_t: ['Diluluskan!', 'Approved!', '已批准！'], appr_s: ['Hubungi penjual untuk atur ambilan atau penghantaran.', 'Message the seller to arrange pickup or delivery.', '联系卖家安排自取或配送。'],
    decl_t: ['Permintaan ditolak.', 'Request declined.', '请求被拒绝。'], decl_s: ['Penjual tidak dapat menerima. Anda boleh cuba kuantiti lebih kecil.', 'The seller could not accept it. You can try a smaller amount.', '卖家无法接受，你可以尝试较少的数量。'],
    req_order: ['Minta Pesanan', 'Request Order', '申请订购'], contact: ['Hubungi Penjual', 'Contact Seller', '联系卖家'],
    demo_appr: ['Demo sahaja: andaikan penjual lulus', 'Demo only: simulate seller approval', '仅演示：模拟卖家批准'],
    write_rev: ['Tulis ulasan', 'Write a review', '写评价'], reviewed: ['Telah diulas', 'Reviewed', '已评价'],
    report_btn: ['Laporkan penjual', 'Report this seller', '举报卖家'], reported: ['Laporan telah dihantar', 'Report sent', '已提交举报'],
    reviews: ['Ulasan', 'Reviews', '评价'], all_reviews: ['Lihat semua ulasan', 'See all reviews', '查看全部评价'],
    /* orders */
    o_buy: ['Pembelian saya', 'My purchases', '我的购买'], o_recv: ['Pesanan diterima', 'Orders to me', '收到的订单'],
    o_waiting: ['{n} permintaan menunggu balasan anda', '{n} request(s) waiting for your reply', '{n}个请求等待你回复'], o_caught: ['Tiada yang tertunggak', 'You are all caught up', '没有待处理的请求'],
    o_none_t: ['Belum ada permintaan', 'No requests yet', '暂无请求'], o_none_s1: ['Apabila pembeli minta ikan anda, ia muncul di sini.', 'When buyers request your fish, they will appear here.', '买家申请你的鱼时，会显示在这里。'],
    o_none_s2: ['Cari ikan di Utama, kemudian tekan Minta Pesanan.', 'Find fish on Home, then tap Request Order.', '在首页找鱼，然后点击“申请订购”。'],
    list_fish: ['Senaraikan ikan', 'List a fish', '发布鱼类'], browse: ['Lihat ikan', 'Browse fish', '浏览鱼类'],
    st_pending: ['Menunggu kelulusan', 'Waiting for approval', '等待批准'], st_approved: ['Diluluskan', 'Approved', '已批准'], st_declined: ['Ditolak', 'Declined', '已拒绝'],
    approve: ['Lulus', 'Approve', '批准'], decline: ['Tolak', 'Decline', '拒绝'], chat: ['Sembang', 'Chat', '聊天'],
    pickup: ['Ambil sendiri', 'Self-pickup', '自取'], deliver: ['Hantar', 'Delivery', '配送'], deliver_to: ['Hantar ke: {a}', 'Deliver to: {a}', '送至：{a}'],
    when_l: ['Bila perlu', 'When needed', '需要时间'], w_today: ['Hari ini', 'Today', '今天'], w_tmr: ['Esok', 'Tomorrow', '明天'], w_2d: ['Dalam 2 hari', 'Within 2 days', '2天内'],
    /* checkout */
    co_title: ['Butiran Pesanan', 'Order Details', '订单详情'], co_qty: ['Kuantiti', 'Quantity', '数量'], co_method: ['Cara terima ikan', 'How to get the fish', '取鱼方式'],
    co_pick_at: ['Ambil di: {a}', 'Pick up at: {a}', '自取地点：{a}'], co_nodeliv: ['Penjual ini tidak menghantar.', 'This seller does not deliver.', '该卖家不提供配送。'],
    co_addr: ['Alamat penghantaran', 'Delivery address', '配送地址'], co_name: ['Nama penerima', 'Receiver name', '收件人姓名'], co_phone: ['No. telefon', 'Phone number', '电话号码'],
    co_line: ['Alamat (rumah, jalan, kampung)', 'Address (house, road, kampung)', '地址（门牌、路、村）'], co_state: ['Negeri', 'State', '州属'], co_note: ['Nota untuk penjual (pilihan)', 'Note for seller (optional)', '给卖家的留言（可选）'],
    co_total: ['Anggaran jumlah', 'Estimated total', '预计总额'], co_fee: ['Kos hantar ditetapkan dengan penjual mengikut jarak.', 'Delivery fee is agreed with the seller, based on distance.', '配送费根据距离与卖家商定。'],
    co_hint: ['Penjual menyemak permintaan anda dahulu. Anda tidak dicaj sekarang.', 'The seller reviews your request first. You are not charged now.', '卖家会先审核你的请求，现在不会收费。'],
    co_send: ['Hantar permintaan', 'Send request', '发送请求'], co_err: ['Sila isi maklumat yang bertanda.', 'Please fill in the highlighted fields.', '请填写标红的栏位。'], co_req: ['Wajib diisi.', 'Required.', '必填。'],
    co_ok: ['Permintaan dihantar! Menunggu kelulusan penjual.', 'Request sent! Waiting for seller approval.', '请求已发送！等待卖家批准。'], cancel: ['Batal', 'Cancel', '取消'],
    /* sell */
    s_title: ['Jual Hasil Anda', 'Sell Your Harvest', '出售你的收成'], s_sub: ['Hubungkan hasil anda dengan pembeli baharu.', 'Connect your harvest with potential buyers.', '让你的收成对接新买家。'],
    s_name: ['Nama ikan', 'Fish name', '鱼名'], s_name_ph: ['cth. Keli', 'e.g. Catfish', '例如 Keli'], s_price: ['Harga sekilo (RM)', 'Price per kg (RM)', '每公斤价格（令吉）'], s_qty: ['Kuantiti (kg)', 'Quantity (kg)', '数量（公斤）'],
    s_state: ['Negeri', 'State', '州属'], s_place: ['Kampung / daerah', 'Kampung / district', '村落 / 县'], s_place_ph: ['cth. Kampung Tanjung Kapur, Jitra', 'e.g. Kampung Tanjung Kapur, Jitra', '例如 Kampung Tanjung Kapur, Jitra'],
    s_date: ['Tarikh tuai', 'Harvest date', '捕捞日期'], s_date_h: ['Pembeli percaya ikan yang lebih segar. Hasil hari ini dapat tag “Segar hari ini”.', "Buyers trust fresher fish. Today's harvest gets a “Fresh today” tag.", '买家更信任新鲜的鱼。今天捕捞的会获得“今天新鲜”标签。'],
    s_desc: ['Penerangan', 'Description', '描述'], s_desc_ph: ['Terangkan hasil anda... (saiz, cara simpan, penghantaran)', 'Describe your harvest... (size, how it is kept, delivery)', '描述你的收成…（大小、保存方式、配送）'],
    s_deliv: ['Saya boleh hantar ikan kepada pembeli', 'I can deliver the fish to buyers', '我可以送货给买家'], s_publish: ['Terbitkan Senarai', 'Publish Listing', '发布商品'],
    s_as: ['Disiarkan sebagai {f}', 'Posting as {f}', '以{f}名义发布'], s_desc_def: ['Hasil segar. Mesej penjual untuk butiran.', 'Freshly harvested. Message the seller for details.', '新鲜捕捞，详情请联系卖家。'],
    e_name: ['Sila masukkan nama ikan.', 'Please enter the fish name.', '请输入鱼名。'], e_price: ['Masukkan harga lebih daripada 0.', 'Enter a price above 0.', '请输入大于0的价格。'], e_qty: ['Masukkan berapa kg.', 'Enter how many kg.', '请输入公斤数。'],
    e_place: ['Masukkan nama kampung atau daerah.', 'Enter the kampung or district.', '请输入村落或县名。'], e_date: ['Pilih hari ini atau tarikh lebih awal.', 'Choose today or an earlier date.', '请选择今天或更早的日期。'],
    e_check: ['Sila semak ruang yang ditanda.', 'Please check the highlighted fields.', '请检查标红的栏位。'], s_done: ['Senarai diterbitkan! Pembeli kini boleh melihatnya.', 'Listing published! Buyers can now see it.', '商品已发布！买家现在可以看到。'],
    /* profile */
    p_hi: ['Selamat datang, {n}!', 'Welcome, {n}!', '欢迎，{n}！'], p_role: ['Penternak ikan · {f}', 'Fish farmer · {f}', '养鱼户 · {f}'],
    v_ok_t: ['Ladang disahkan', 'Verified farm', '已认证养殖场'], v_ok_s: ['Lencana Disahkan dipaparkan pada setiap senarai anda.', 'Your Verified badge is shown on every listing.', '你的认证徽章会显示在每个商品上。'],
    v_pend_t: ['Pengesahan sedang disemak', 'Verification under review', '认证审核中'], v_pend_s: ['Biasanya mengambil masa 1–2 hari.', 'This usually takes 1–2 days.', '通常需要1–2天。'], v_demo: ['Demo sahaja: andaikan diluluskan', 'Demo only: simulate approval', '仅演示：模拟通过'],
    v_get_t: ['Dapatkan lencana Disahkan', 'Get a Verified badge', '获取认证徽章'], v_get_s: ['Pembeli lebih percaya ladang yang disahkan. Percuma.', 'Buyers trust verified farms more. It is free.', '买家更信任已认证的养殖场，免费申请。'], v_get_b: ['Mohon pengesahan', 'Request verification', '申请认证'],
    v_sent: ['Permohonan dihantar. Kami akan semak butiran ladang anda.', 'Request sent. We will review your farm details.', '申请已提交，我们会审核你的养殖场资料。'], v_done: ['Demo: ladang anda kini disahkan.', 'Demo: your farm is now verified.', '演示：你的养殖场已通过认证。'],
    m_list: ['Senarai Saya', 'My Listings', '我的商品'], m_msg: ['Mesej Saya', 'My Messages', '我的消息'], m_fav: ['Produk Kegemaran', 'Favourite Products', '收藏商品'], m_set: ['Tetapan', 'Settings', '设置'], m_about: ['Tentang Kami', 'About Us', '关于我们'], m_logout: ['Log keluar', 'Log out', '退出登录'],
    ml_none_t: ['Belum ada senarai', 'No listings yet', '暂无商品'], ml_none_s: ['Senaraikan ikan pertama anda untuk jumpa pembeli baharu.', 'List your first fish to reach new buyers.', '发布你的第一批鱼，接触新买家。'], high: ['Minat tinggi', 'High interest', '高关注'],
    ch_title: ['Sembang', 'Chats', '聊天'], ch_none: ['Belum ada sembang. Tekan Hubungi Penjual pada mana-mana senarai.', 'No chats yet. Tap Contact Seller on any listing.', '暂无聊天，在商品页点击“联系卖家”。'], ch_say: ['Say hello', 'Say hello', 'Say hello'],
    ch_start: ['Tekan balasan pantas di bawah untuk mula.', 'Tap a quick reply below to start.', '点击下方快捷回复开始聊天。'], ch_ph: ['Taip mesej...', 'Type a message...', '输入消息...'], send: ['Hantar', 'Send', '发送'],
    q_avail: ['Masih ada stok?', 'Is this still available?', '还有货吗？'], q_deliver: ['Boleh hantar?', 'Can you deliver?', '可以配送吗？'], q_price: ['Harga terbaik?', 'What is the best price?', '最低价多少？'],
    qs_avail: ['Ya, masih ada', 'Yes, still available', '有，还有货'], qs_deliver: ['Saya boleh hantar kepada anda', 'I can deliver to you', '我可以送货给你'], qs_ok: ['Pesanan anda diluluskan', 'Your order is approved', '你的订单已批准'],
    r_avail: ['Ya, masih ada stok.', 'Yes, it is still available.', '有的，还有货。'], r_deliver: ['Saya boleh hantar dalam 20 km. Kos ikut jarak.', 'I can deliver within 20 km. The fee depends on distance.', '20公里内可以送货，费用按距离计算。'],
    r_price: ['Untuk pesanan lebih 20 kg, saya beri sedikit diskaun.', 'For orders above 20 kg I can give a small discount.', '订购超过20公斤可以给一点折扣。'], r_fresh: ['Baru dituai dan disimpan dalam air bersih.', 'Harvested fresh and kept in clean water until pickup.', '刚捕捞，一直养在干净的水里。'],
    r_ok: ['Terima kasih! Saya akan datang ambil.', 'Thank you! I will come to collect it.', '谢谢！我会去取货。'], r_default: ['Terima kasih! Saya akan balas sebentar lagi.', 'Thank you! I will get back to you shortly.', '谢谢！我稍后回复你。'],
    appr_msg: ['Pesanan anda {n} kg {f} telah diluluskan.', 'Your order of {n} kg {f} is approved.', '你订购的{n}公斤{f}已批准。'],
    m1: ['Hai, adakah Tilapia Merah masih ada?', 'Hi, is the Tilapia Merah still available?', '你好，红罗非鱼还有货吗？'], m2: ['Boleh hantar ke Alor Setar?', 'Can you deliver to Alor Setar?', '可以送到亚罗士打吗？'], m3: ['Boleh, saya hantar selepas 3 petang.', 'Yes, I can deliver after 3pm.', '可以，下午3点后我送过去。'],
    m4: ['Siakap segar hari ini?', 'Is the Siakap fresh today?', '今天的金目鲈新鲜吗？'], m5: ['Ya, baru dituai pagi tadi.', 'Yes, harvested this morning.', '是的，今天早上刚捕捞。'],
    /* settings */
    set_lang: ['Bahasa', 'Language', '语言'], set_lang_s: ['Bahasa Melayu ialah bahasa utama.', 'Bahasa Melayu is the main language.', '主要语言为马来文。'],
    set_big: ['Tulisan lebih besar', 'Larger text', '大字体'], set_big_s: ['Lebih mudah dibaca di luar atau pada telefon kecil.', 'Easier to read outdoors or on small phones.', '在户外或小屏幕上更易阅读。'],
    set_reset: ['Set semula data demo', 'Reset demo data', '重置演示数据'], set_reset_s: ['Padam semua permintaan, sembang dan senarai yang anda buat.', 'Clear all requests, chats and listings you made.', '清除你创建的所有请求、聊天和商品。'], reset_b: ['Set semula', 'Reset', '重置'], reset_ok: ['Data demo telah diset semula.', 'Demo data reset.', '演示数据已重置。'],
    set_ver: ['Prototaip {a} v3 · untuk ujian kebolehgunaan', '{a} prototype v3 · for usability testing', '{a}原型 v3 · 用于可用性测试'],
    /* welcome / auth */
    w_tag: ['Jual ikan anda terus kepada pembeli baharu.', 'Sell your fish directly to new buyers.', '把你的鱼直接卖给新买家。'],
    w_1t: ['Cari pembeli baharu', 'Find new buyers', '寻找新买家'], w_1s: ['Restoran dan peniaga dari seluruh Malaysia boleh melihat ikan anda.', 'Restaurants and traders across Malaysia can see your fish.', '全马来西亚的餐馆和商家都能看到你的鱼。'],
    w_2t: ['Penjual dipercayai', 'Trusted sellers', '值得信赖的卖家'], w_2s: ['Lencana pengesahan dan ulasan membantu pembeli yakin.', 'Verified badges and reviews help buyers feel safe.', '认证徽章和评价让买家更放心。'],
    w_3t: ['Jual lebih segar, lebih cepat', 'Sell fresh, sell fast', '更新鲜，更快卖出'], w_3s: ['Tunjuk tarikh tuai dan terima pesanan terus.', 'Show your harvest date and get orders directly.', '展示捕捞日期，直接接单。'],
    w_start: ['Mula', 'Get started', '开始使用'],
    l_title: ['Log masuk', 'Log in', '登录'], l_phone: ['No. telefon', 'Phone number', '电话号码'], l_pass: ['Kata laluan', 'Password', '密码'], l_btn: ['Log masuk', 'Log in', '登录'],
    l_demo: ['Demo: tekan Log masuk terus.', 'Demo: just tap Log in.', '演示：直接点击登录即可。'], l_no: ['Belum ada akaun?', 'No account yet?', '还没有账号？'], l_reg: ['Daftar', 'Sign up', '注册'],
    r_title: ['Daftar akaun', 'Create account', '注册账号'], r_name: ['Nama anda', 'Your name', '你的名字'], r_btn: ['Daftar & masuk', 'Sign up & log in', '注册并登录'], r_have: ['Sudah ada akaun?', 'Already have an account?', '已有账号？'],
    l_err: ['Sila isi semua ruang.', 'Please fill in all fields.', '请填写所有栏位。'], l_ok: ['Selamat datang, {n}!', 'Welcome, {n}!', '欢迎，{n}！'],
    lo_t: ['Log keluar?', 'Log out?', '退出登录？'], lo_s: ['Anda boleh log masuk semula bila-bila masa.', 'You can log in again at any time.', '你可以随时重新登录。'], lo_yes: ['Ya, log keluar', 'Yes, log out', '是，退出'], lo_no: ['Kekal log masuk', 'Stay logged in', '保持登录'],
    /* review */
    rv_title: ['Tulis Ulasan', 'Write a Review', '写评价'], rv_for: ['Untuk {f} daripada {s}', 'For {f} from {s}', '针对{s}的{f}'], rv_rate: ['Bagaimana pengalaman anda?', 'How was your experience?', '你的体验如何？'],
    rv_star: ['{n} bintang', '{n} star(s)', '{n}星'], rv_tags: ['Apa yang baik?', 'What went well?', '哪些方面不错？'], rv_t1: ['Ikan segar', 'Fresh fish', '鱼很新鲜'], rv_t2: ['Penjual jujur', 'Honest seller', '卖家诚实'], rv_t3: ['Cepat membalas', 'Quick replies', '回复迅速'], rv_t4: ['Pembungkusan baik', 'Good packing', '包装良好'],
    rv_note: ['Komen (pilihan)', 'Comment (optional)', '留言（可选）'], rv_note_ph: ['Ceritakan pengalaman anda...', 'Tell us about your experience...', '分享你的体验...'], rv_submit: ['Hantar ulasan', 'Submit review', '提交评价'],
    rv_err: ['Sila pilih bilangan bintang.', 'Please choose a star rating.', '请选择星级。'], rv_ok: ['Terima kasih! Ulasan anda dihantar.', 'Thank you! Your review was sent.', '谢谢！你的评价已提交。'],
    rv1: ['Ikan segar dan sampai tepat masa.', 'Fresh fish and arrived on time.', '鱼很新鲜，准时送到。'], rv2: ['Harga berpatutan, penjual mesra.', 'Fair price, friendly seller.', '价格合理，卖家很友善。'], rv3: ['Saiz ikan sekata. Akan tempah lagi.', 'Even fish sizes. Will order again.', '鱼的大小均匀，还会再订。'],
    /* report */
    rp_title: ['Laporkan Penjual', 'Report Seller', '举报卖家'], rp_for: ['Anda melaporkan {s}.', 'You are reporting {s}.', '你正在举报{s}。'], rp_why: ['Apa masalahnya?', 'What went wrong?', '发生了什么问题？'],
    rp1: ['Ikan tidak dihantar', 'Fish was never delivered', '没有收到鱼'], rp2: ['Ikan tidak sama seperti gambar atau penerangan', 'Fish was not as described', '鱼与描述不符'], rp3: ['Diminta bayar di luar aplikasi', 'Asked me to pay outside the app', '要求在应用外付款'],
    rp4: ['Harga berubah selepas sahkan pesanan', 'Price changed after order was confirmed', '确认订单后价格变动'], rp5: ['Lain-lain', 'Something else', '其他'],
    rp_note: ['Maklumat tambahan (pilihan)', 'More details (optional)', '补充说明（可选）'], rp_note_ph: ['Apa yang berlaku?', 'What happened?', '发生了什么？'], rp_tip: ['Tip keselamatan: jangan bayar di luar aplikasi sebelum menerima ikan.', 'Safety tip: never pay outside the app before you receive the fish.', '安全提示：收到鱼之前，切勿在应用外付款。'],
    rp_submit: ['Hantar laporan', 'Send report', '提交举报'], rp_err: ['Sila pilih satu sebab.', 'Please choose a reason.', '请选择一个原因。'], rp_ok: ['Laporan dihantar. Pasukan kami akan menyemaknya.', 'Report sent. Our team will review it.', '举报已提交，我们的团队会审核。'],
    /* about */
    ab_title: ['Tentang Kami', 'About Us', '关于我们'], ab_what_t: ['Apa itu {a}?', 'What is {a}?', '{a}是什么？'],
    ab_what: ['{a} ialah pasaran ikan di telefon yang membantu penternak kecil menjual hasil terus kepada pembeli baharu seperti restoran dan peniaga.', '{a} is a mobile fish marketplace that helps small-scale farmers sell their harvest directly to new buyers such as restaurants and traders.', '{a}是一款手机鱼类市集，帮助小规模养殖户把收成直接卖给餐馆、商家等新买家。'],
    ab_why_t: ['Kenapa kami bina ini', 'Why we built it', '我们为什么开发它'],
    ab_why: ['Semasa bertemu penternak ikan, kami dengar: “Susah nak cari pembeli.” Pembeli tetap sudah penuh stok, dan ikan yang lambat dijual akan hilang kesegaran.', 'When we met a fish farmer, we heard: “Hard to find buyer.” Regular buyers were already fully stocked, and unsold fish lose freshness.', '我们采访养鱼户时，他说：“很难找到买家。”老客户库存已满，卖不出去的鱼还会失去新鲜度。'],
    ab_proj_t: ['Tempat kami belajar', 'Where we learned', '我们学习的地方'],
    ab_proj: ['Pengguna kami ialah penternak dalam Projek Ternakan Ikan Sistem Bio Floc, Program Sejati MADANI (Jabatan Perdana Menteri), dilaksanakan oleh KKP Kampung Padang Asun, Mukim Gelong, DUN Bukit Kayu Hitam, Parlimen Kubang Pasu, bersama Jabatan Perikanan Daerah Kubang Pasu.', 'Our user is a farmer in the Projek Ternakan Ikan Sistem Bio Floc (bio-floc fish farming project), Program Sejati MADANI, Prime Minister’s Department, run by KKP Kampung Padang Asun, Mukim Gelong, DUN Bukit Kayu Hitam, Kubang Pasu parliament, with the Kubang Pasu District Fisheries Office.', '我们的用户是“Projek Ternakan Ikan Sistem Bio Floc”（生物絮团养鱼项目，首相署Sejati MADANI计划）的养殖户，该项目由Kampung Padang Asun、Mukim Gelong、Bukit Kayu Hitam选区、Kubang Pasu国会选区的KKP执行，并与Kubang Pasu县渔业局合作。'],
    ab_cap: ['Sepanduk projek di Kampung Padang Asun', 'Project banner at Kampung Padang Asun', 'Kampung Padang Asun的项目横幅'],
    ab_team: ['Pasukan', 'Team', '团队'], ab_note: ['Projek pelajar STTHK1013 Reka Bentuk Interaksi, UUM. Ini prototaip dan tiada kaitan rasmi dengan kerajaan atau agensi yang disebut.', 'A student project for STTHK1013 Interaction Design, UUM. This is a prototype with no official link to the government or agencies mentioned.', 'STTHK1013互动设计课程（UUM）学生项目。这只是原型，与上述政府或机构并无官方关联。'],
    /* seed descriptions */
    d1: ['Siakap segar baru dituai. Ada untuk borong dan runcit.', 'Freshly harvested sea bass. Available for wholesale and retail.', '刚捕捞的新鲜金目鲈，可批发和零售。'],
    d2: ['Keli hidup dari kolam berair bersih. Sesuai untuk restoran dan tempahan borong.', 'Live catfish from clean pond water. Good for restaurants and bulk orders.', '来自清洁池水的活鲶鱼，适合餐馆和大批量订购。'],
    d3: ['Tilapia bersaiz sederhana, boleh dibersihkan atas permintaan. Hantar sekitar Perlis.', 'Medium-size tilapia, cleaned on request. Delivery available within Perlis.', '中等大小罗非鱼，可按要求清理。可配送至玻璃市各地。'],
    d4: ['Patin dari kolam keluarga kami. Tanya harga borong.', 'Patin from our family pond. Ask us about bulk prices.', '来自我们家庭鱼塘的巴丁鱼，批发价请咨询。'],
    d5: ['Tilapia merah dituai pagi tadi. Sesuai untuk dikukus dan digoreng.', 'Red tilapia harvested this morning. Good for steaming and frying.', '今早捕捞的红罗非鱼，适合清蒸和油炸。'],
    d6: ['Kerapu dari sangkar laut. Sesuai untuk hidangan restoran.', 'Grouper from sea cages. Good for restaurant dishes.', '来自海上网箱的石斑鱼，适合餐馆菜肴。'],
    d7: ['Tilapia sungai, saiz sekata. Terima tempahan borong.', 'River tilapia, even sizes. Bulk orders welcome.', '河养罗非鱼，大小均匀，欢迎大批量订购。']
  };
  const t = (k, v) => {
    let s = (D[k] || [k, k, k])[LI[S.lang]] || k;
    if (v) for (const x in v) s = s.split('{' + x + '}').join(v[x]);
    return s;
  };

  /* ---------- helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const pad = n => String(n).padStart(2, '0');
  const dstr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const daysAgoISO = n => { const x = new Date(); x.setDate(x.getDate() - n); return dstr(x); };
  const todayISO = () => dstr(new Date());
  const daysSince = iso => {
    const [y, m, d] = iso.split('-').map(Number);
    const a = new Date(y, m - 1, d);
    const b = new Date(); b.setHours(0, 0, 0, 0);
    return Math.max(0, Math.round((b - a) / 864e5));
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rm = n => 'RM ' + Number(n).toFixed(2);
  const fmtDate = iso => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString(LOCALE[S.lang], { day: 'numeric', month: 'short', year: 'numeric' }); };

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
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    truck: '<path d="M2 6h11v10H2zM13 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
    out: '<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>'
  };
  const icon = (n, s = 22, fill = false) =>
    `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
  const fish = (c, s = 84) =>
    `<svg class="fish" width="${s}" height="${Math.round(s * 0.62)}" viewBox="0 0 80 50" aria-hidden="true"><path d="M52 25 L76 8 Q72 25 76 42 Z" fill="${c}" opacity=".78"/><ellipse cx="32" cy="25" rx="28" ry="18" fill="${c}"/><path d="M22 9 Q32 -1 44 9 Z" fill="${c}" opacity=".78"/><path d="M40 12 Q48 25 40 38" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2.5" stroke-linecap="round"/><circle cx="14" cy="21" r="3.2" fill="#fff"/><circle cx="13.2" cy="21" r="1.5" fill="#0f172a"/></svg>`;

  /* ---------- state ---------- */
  const FARM = 'Ladang Ikan Ali';
  const loc = (place, state) => ({ place, state });
  function seed() {
    return {
      v: 3,
      lang: 'ms',
      loggedIn: false,
      seenWelcome: false,
      user: { name: 'Ali', phone: '012-345 6789' },
      addr: { line: '', state: 'Kedah' },
      largeText: false,
      verification: 'none', // none | pending | verified
      favs: [],
      reports: [],
      nextId: 100,
      listings: [
        { id: 1, name: 'Siakap', seller: 'Ahmad Fisheries', loc: loc('Kampung Tanjung Kapur, Jitra', 'Kedah'), price: 22, qty: 50, harvest: daysAgoISO(0), verified: true, rating: 4.8, reviews: 32, sold: 32, color: COLORS[0], views: 18, delivers: true, desc: { k: 'd1' }, revs: [{ who: 'Restoran Seri Mutiara', stars: 5, k: 'rv1' }, { who: 'Kak Long', stars: 4, k: 'rv2' }] },
        { id: 2, name: 'Keli', seller: 'Maju Aquaculture', loc: loc('Kampung Seri Keladi', 'Kedah'), price: 12, qty: 120, harvest: daysAgoISO(1), verified: true, rating: 4.5, reviews: 18, sold: 18, color: COLORS[1], views: 12, delivers: true, desc: { k: 'd2' }, revs: [{ who: 'Kak Long', stars: 4, k: 'rv2' }, { who: 'Warung Pak Din', stars: 5, k: 'rv3' }] },
        { id: 3, name: 'Tilapia', seller: 'Perlis Fish Farm', loc: loc('Kangar', 'Perlis'), price: 15, qty: 80, harvest: daysAgoISO(1), verified: true, rating: 4.7, reviews: 25, sold: 25, color: COLORS[2], views: 20, delivers: true, desc: { k: 'd3' }, revs: [{ who: 'Restoran Seri Mutiara', stars: 5, k: 'rv1' }, { who: 'Warung Pak Din', stars: 5, k: 'rv3' }] },
        { id: 4, name: 'Patin', seller: 'Pak Ali Farm', loc: loc('Kampung Padang, Kuala Pegang, Baling', 'Kedah'), price: 18, qty: 60, harvest: daysAgoISO(3), verified: false, rating: 4.2, reviews: 6, sold: 6, color: COLORS[3], views: 5, delivers: false, desc: { k: 'd4' }, revs: [{ who: 'Kak Long', stars: 4, k: 'rv2' }] },
        { id: 5, name: 'Tilapia Merah', seller: FARM, loc: loc('Kampung Padang Asun, Kubang Pasu', 'Kedah'), price: 14, qty: 70, harvest: daysAgoISO(0), verified: false, rating: 0, reviews: 0, sold: 0, color: COLORS[4], views: 9, mine: true, delivers: true, desc: { k: 'd5' }, revs: [] },
        { id: 6, name: 'Kerapu', seller: 'Laut Biru Aqua', loc: loc('Teluk Intan', 'Perak'), price: 48, qty: 30, harvest: daysAgoISO(1), verified: true, rating: 4.6, reviews: 11, sold: 11, color: COLORS[5], views: 7, delivers: true, desc: { k: 'd6' }, revs: [{ who: 'Restoran Seri Mutiara', stars: 5, k: 'rv1' }] },
        { id: 7, name: 'Tilapia', seller: 'Segar Sungai Enterprise', loc: loc('Kuala Selangor', 'Selangor'), price: 13, qty: 200, harvest: daysAgoISO(0), verified: true, rating: 4.4, reviews: 14, sold: 14, color: COLORS[6], views: 10, delivers: true, desc: { k: 'd7' }, revs: [{ who: 'Warung Pak Din', stars: 4, k: 'rv3' }] }
      ],
      orders: [
        { id: 1, listingId: 5, party: 'Restoran Selera Kampung', qty: 20, status: 'pending', dir: 'in', method: 'deliver', when: 'today', addr: { name: 'Restoran Selera Kampung', phone: '04-917 0000', line: 'No. 12, Taman Sri Jitra, Jitra', state: 'Kedah' } },
        { id: 2, listingId: 5, party: 'Warung Mak Cik Siti', qty: 8, status: 'pending', dir: 'in', method: 'pickup', when: 'tmr' },
        { id: 3, listingId: 2, party: 'Maju Aquaculture', qty: 10, status: 'approved', dir: 'out', method: 'pickup', when: 'today', reviewed: false }
      ],
      threads: {
        'Restoran Selera Kampung': { unread: 1, msgs: [{ from: 'them', k: 'm1' }] },
        'Warung Mak Cik Siti': { unread: 0, msgs: [{ from: 'them', k: 'm2' }, { from: 'me', k: 'm3' }] },
        'Ahmad Fisheries': { unread: 0, msgs: [{ from: 'me', k: 'm4' }, { from: 'them', k: 'm5' }] }
      }
    };
  }
  function load() {
    try { const r = localStorage.getItem(KEY); if (r) { const o = JSON.parse(r); if (o && o.v === 3) return o; } } catch (e) { /* storage blocked: run in memory */ }
    return seed();
  }
  let S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }

  const startStack = () => [{ n: S.loggedIn ? 'home' : (S.seenWelcome ? 'login' : 'welcome') }];
  const ui = { stack: startStack(), query: '', state: 'all', ordTab: 'out', toastT: null, co: null, rv: null, rp: null };
  const cur = () => ui.stack[ui.stack.length - 1];
  const NONAV = ['welcome', 'login', 'register', 'checkout', 'review', 'report'];

  const byId = id => S.listings.find(l => l.id === Number(id));
  const isVerified = l => (l.mine ? S.verification === 'verified' : l.verified);
  const myOrder = id => [...S.orders].reverse().find(o => o.dir === 'out' && o.listingId === Number(id));
  const pendingIncoming = () => S.orders.filter(o => o.dir === 'in' && o.status === 'pending').length;
  const unreadTotal = () => Object.values(S.threads).reduce((a, x) => a + (x.unread || 0), 0);
  const ldesc = l => (typeof l.desc === 'string' ? l.desc : t(l.desc.k));
  const lplace = l => `${l.loc.place}${l.loc.place.toLowerCase().includes(l.loc.state.toLowerCase()) ? '' : ', ' + l.loc.state}`;
  const sellerName = l => l.seller;

  function freshness(l) {
    const n = daysSince(l.harvest);
    return {
      cls: n <= 1 ? 'fresh' : n <= 3 ? 'ok' : 'old',
      card: n === 0 ? t('fresh0') : t('freshN', { n }),
      long: n === 0 ? t('h0') : n === 1 ? t('h1') : t('hN', { n })
    };
  }
  const stars = l => l.reviews > 0 ? `<span class="stars">★ ${l.rating.toFixed(1)} <em>${t('reviews_n', { n: l.reviews })}</em></span>` : `<span class="sub">${t('no_reviews')}</span>`;
  const vtick = l => (isVerified(l) ? `<span class="vtick" title="${t('verified_seller')}">${icon('shield', 14)}</span>` : '');
  const header = (title, withBack = true) => `<header class="page-head">${withBack ? `<button class="round" data-a="back" aria-label="${t('back')}">${icon('back', 20)}</button>` : ''}<h1>${title}</h1></header>`;
  const field = (id, label, input, extra = '') => `<div class="field" data-f="${id}"><label for="${id}">${label}</label>${input}${extra}<p class="err" ${'id="e_' + id + '"'} hidden></p></div>`;

  /* ---------- navigation ---------- */
  function go(n, p = {}) { ui.stack.push({ n, ...p }); render(); }
  function tab(n) { ui.stack = [{ n }]; render(); }
  function back() { if (ui.stack.length > 1) ui.stack.pop(); render(); }

  /* ---------- screens ---------- */
  function listCard(l) {
    const f = freshness(l);
    const fav = S.favs.includes(l.id);
    const out = l.qty <= 0;
    return `<div class="card ${out ? 'soldout' : ''}">
      <button class="card-main" data-a="open" data-id="${l.id}" aria-label="${esc(l.name)}, ${esc(sellerName(l))}, ${rm(l.price)} ${t('per_kg2')}">
        <div class="thumb">${fish(l.color, 78)}<span class="fresh-badge ${out ? 'old' : f.cls}">${out ? t('sold_out') : f.card}</span></div>
        <h3>${esc(l.name)}</h3>
        <p class="sub">${esc(sellerName(l))}${l.mine ? ' ' + t('you') : ''} ${vtick(l)}</p>
        <p class="sub place">${icon('pin', 12)} ${esc(l.loc.place)}</p>
        <p class="price">${rm(l.price)} ${t('per_kg')}</p>
      </button>
      <button class="heart ${fav ? 'on' : ''}" data-a="fav" data-id="${l.id}" aria-pressed="${fav}" aria-label="${fav ? t('fav_rm') : t('fav_add')}">${icon('heart', 18, fav)}</button>
    </div>`;
  }

  function homeList() {
    const q = ui.query.trim().toLowerCase();
    const items = S.listings.filter(l => l.qty > 0 && (ui.state === 'all' || l.loc.state === ui.state) &&
      (!q || `${l.name} ${l.seller} ${l.loc.place} ${l.loc.state}`.toLowerCase().includes(q)));
    if (!items.length) return `<div class="empty"><p><b>${t('none_t')}</b></p><p class="sub">${t('none_s')}</p></div>`;
    return STATES.map(st => {
      const g = items.filter(l => l.loc.state === st);
      if (!g.length) return '';
      return `<h2 class="loc-title">${esc(st)}</h2><div class="grid">${g.map(listCard).join('')}</div>`;
    }).join('');
  }

  const stateChips = () => {
    const present = STATES.filter(s => S.listings.some(l => l.qty > 0 && l.loc.state === s));
    return `<div class="chips" role="tablist">${[['all', t('all_my')], ...present.map(s => [s, s])].map(([v, lbl]) =>
      `<button class="chipb ${ui.state === v ? 'on' : ''}" data-a="setState" data-s="${esc(v)}" role="tab" aria-selected="${ui.state === v}">${esc(lbl)}</button>`).join('')}</div>`;
  };

  const SCREENS = {
    welcome() {
      return `<div class="welcome"><h1 class="brand xl">${APP[0]}<span>${APP[1]}</span>.</h1><p class="w-tag">${t('w_tag')}</p>
        ${langPick()}
        <ul class="benefits">
          <li>${icon('search', 22)}<div><b>${t('w_1t')}</b><p>${t('w_1s')}</p></div></li>
          <li>${icon('shield', 22)}<div><b>${t('w_2t')}</b><p>${t('w_2s')}</p></div></li>
          <li>${icon('clock', 22)}<div><b>${t('w_3t')}</b><p>${t('w_3s')}</p></div></li>
        </ul>
        <button class="btn" data-a="welcomeStart">${t('w_start')}</button></div>`;
    },

    login() {
      return `<div class="auth"><h1 class="brand xl">${APP[0]}<span>${APP[1]}</span>.</h1><h2>${t('l_title')}</h2>
        <form id="loginForm" novalidate>
          ${field('l_phone', t('l_phone'), `<input id="l_phone" type="tel" inputmode="tel" value="${esc(S.user.phone)}" autocomplete="tel">`)}
          ${field('l_pass', t('l_pass'), `<input id="l_pass" type="password" value="demo1234" autocomplete="current-password">`)}
          <button class="btn" type="submit">${t('l_btn')}</button>
        </form>
        <p class="hint" style="text-align:center">${t('l_demo')}</p>
        <p class="switchline">${t('l_no')} <button class="linkb" data-a="go" data-n="register">${t('l_reg')}</button></p></div>`;
    },

    register() {
      return `<div class="auth">${header(t('r_title'))}
        <form id="regForm" novalidate>
          ${field('r_name', t('r_name'), `<input id="r_name" autocomplete="name" value="Ali">`)}
          ${field('r_phone', t('l_phone'), `<input id="r_phone" type="tel" inputmode="tel" value="012-345 6789">`)}
          ${field('r_pass', t('l_pass'), `<input id="r_pass" type="password" value="demo1234">`)}
          <button class="btn" type="submit">${t('r_btn')}</button>
        </form>
        <p class="switchline">${t('r_have')} <button class="linkb" data-a="back">${t('l_btn')}</button></p></div>`;
    },

    home() {
      return `<header class="brand-row"><h1 class="brand">${APP[0]}<span>${APP[1]}</span>.</h1></header>
      <label class="search">${icon('search', 18)}<input id="search" type="search" placeholder="${t('search_ph')}" value="${esc(ui.query)}" autocomplete="off" aria-label="${t('search_ph')}"></label>
      <button class="ad" data-a="open" data-id="1"><span class="ad-tag">${t('ad_tag')}</span><strong>${t('ad_t')}</strong><span class="ad-sub">${t('ad_s')}</span>${fish('#3b82f6', 54)}</button>
      ${stateChips()}
      <div id="homeList">${homeList()}</div>`;
    },

    detail(c) {
      const l = byId(c.id);
      if (!l) return `<div class="empty">${t('none_t')}</div>`;
      const f = freshness(l);
      const fav = S.favs.includes(l.id);
      const o = myOrder(l.id);
      const v = isVerified(l);
      const out = l.qty <= 0;
      const reported = S.reports.some(r => r.listingId === l.id);
      let status = '', buttons = '';

      if (l.mine) {
        const reqs = S.orders.filter(x => x.listingId === l.id && x.dir === 'in').length;
        status = `<div class="stats"><div class="stat"><b>${l.views}</b><span>${t('views')}</span></div><div class="stat"><b>${reqs}</b><span>${t('requests')}</span></div><div class="stat"><b>${l.qty} kg</b><span>${t('left')}</span></div></div>
        <p class="hint">${out ? t('soldout_note') : t('your_listing')}</p>`;
        buttons = `<button class="btn" data-a="manage">${t('manage')}</button>${out ? '' : `<button class="btn sec" data-a="soldOut" data-id="${l.id}">${t('mark_sold')}</button>`}<button class="btn danger" data-a="askRemove" data-id="${l.id}">${t('remove')}</button>`;
      } else if (out) {
        status = `<div class="banner declined"><span><b>${t('sold_out')}</b><br>${t('soldout_buyer')}</span></div>`;
        buttons = `<button class="btn sec" data-a="contact" data-name="${esc(l.seller)}">${t('contact')}</button>`;
      } else if (o && o.status === 'pending') {
        status = `<div class="banner pending">${icon('clock', 20)}<span><b>${t('wait_t')}</b><br>${t('wait_s', { n: o.qty })}</span></div>`;
        buttons = `<button class="btn" disabled>${t('req_sent')}</button><button class="btn sec" data-a="contact" data-name="${esc(l.seller)}">${t('contact')}</button><button class="btn demo" data-a="simApprove" data-id="${o.id}">${t('demo_appr')}</button>`;
      } else if (o && o.status === 'approved') {
        status = `<div class="banner approved">${icon('shield', 20)}<span><b>${t('appr_t')}</b><br>${t('appr_s')}</span></div>`;
        buttons = `<button class="btn" data-a="contact" data-name="${esc(l.seller)}">${t('contact')}</button>${o.reviewed ? `<p class="hint" style="text-align:center">${t('reviewed')} ✓</p>` : `<button class="btn sec" data-a="writeReview" data-id="${l.id}" data-oid="${o.id}">${icon('star', 18)} ${t('write_rev')}</button>`}`;
      } else {
        if (o && o.status === 'declined') status = `<div class="banner declined"><span><b>${t('decl_t')}</b><br>${t('decl_s')}</span></div>`;
        buttons = `<button class="btn" data-a="request" data-id="${l.id}">${t('req_order')}</button><button class="btn sec" data-a="contact" data-name="${esc(l.seller)}">${t('contact')}</button>`;
      }

      const sellerCard = l.mine ? '' : `<section class="seller ${v ? '' : 'new'}"><div class="avatar" aria-hidden="true">${esc(l.seller[0])}</div>
        <div><strong>${esc(l.seller)}</strong>
        <p class="sub">${v ? `${icon('shield', 13)} ${t('verified_farm')} · ${t('orders_done', { n: l.sold })}` : t('new_seller')}</p>
        <p class="sub">${icon('pin', 12)} ${esc(lplace(l))}</p>
        <p class="sub">${stars(l)}</p></div></section>
        ${v ? '' : `<p class="hint warn">${t('tip_unverified')}</p>`}`;

      const revs = (l.revs || []).slice(-2).reverse();
      const revBlock = l.reviews > 0 || revs.length ? `<section class="revs"><div class="revs-head"><h3>${t('reviews')}</h3><button class="linkb" data-a="go" data-n="reviews" data-id="${l.id}">${t('all_reviews')}</button></div>
        ${revs.map(r => `<div class="rev"><b>${esc(r.who)}</b> <span class="stars">${'★'.repeat(r.stars)}</span><p>${esc(r.k ? t(r.k) : r.text)}</p></div>`).join('')}</section>` : '';

      const reportBlock = l.mine ? '' : (reported ? `<p class="hint" style="text-align:center">${icon('flag', 14)} ${t('reported')}</p>` : `<button class="linkb report" data-a="report" data-id="${l.id}">${icon('flag', 15)} ${t('report_btn')}</button>`);

      return `<div class="topbar"><button class="round" data-a="back" aria-label="${t('back')}">${icon('back', 20)}</button><button class="round light" data-a="share" aria-label="Share">${icon('share', 20)}</button></div>
      <div class="carousel" id="carousel">${[1, 2, 3].map(i => `<div class="slide">${fish(l.color, 130)}<span class="slide-n">${t('photo_n', { i })}</span></div>`).join('')}</div>
      <div class="dots" id="dots">${[0, 1, 2].map(i => `<i data-a="slide" data-i="${i}" class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>
      <div class="title-row"><div><h2>${esc(l.name)}</h2><p class="big-price">${rm(l.price)} <small>${t('per_kg2')}</small></p></div>
        ${l.mine ? '' : `<button class="heart-lg ${fav ? 'on' : ''}" data-a="fav" data-id="${l.id}" aria-pressed="${fav}" aria-label="${fav ? t('fav_rm') : t('fav_add')}">${icon('heart', 22, fav)}</button>`}</div>
      <div class="tags"><span class="tag ${out ? 'old' : f.cls}">${icon('clock', 14)} ${out ? t('sold_out') : f.long}</span>${v ? `<span class="vbadge">${icon('shield', 13)} ${t('verified_seller')}</span>` : ''}</div>
      <p class="desc">${esc(ldesc(l))}</p>
      <ul class="facts">
        <li>${icon('pin', 16)} <span>${esc(lplace(l))}</span></li>
        <li><b>${t('f_seller')}</b> ${esc(l.seller)}</li>
        <li><b>${t('f_stock')}</b> ${l.qty} kg</li>
        <li><b>${t('f_harvest')}</b> ${fmtDate(l.harvest)}</li>
        <li><b>${t('f_deliv')}</b> ${l.delivers ? t('deliv_yes') : t('deliv_no')}</li>
      </ul>
      ${sellerCard}${status}<div class="actions">${buttons}</div>${revBlock}${reportBlock}`;
    },

    reviews(c) {
      const l = byId(c.id); if (!l) return '';
      const all = (l.revs || []).slice().reverse();
      return `${header(t('reviews'))}
        <div class="rsum"><b>★ ${l.reviews ? l.rating.toFixed(1) : '–'}</b><span>${l.reviews ? t('reviews_n', { n: l.reviews }) : t('no_reviews')}</span><p class="sub">${esc(l.name)} · ${esc(l.seller)}</p></div>
        ${all.map(r => `<div class="rev card-rev"><b>${esc(r.who)}</b> <span class="stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</span><p>${esc(r.k ? t(r.k) : r.text || '')}</p></div>`).join('')}`;
    },

    checkout(c) {
      const l = byId(c.id); const co = ui.co;
      if (!l || !co) return '';
      const bad = k => (co.errs && co.errs[k] ? ' bad' : '');
      const errp = k => (co.errs && co.errs[k] ? `<p class="err">${t('co_req')}</p>` : '');
      const dl = co.method === 'deliver';
      return `${header(t('co_title'))}
        <div class="order mini-summary"><div class="order-top"><div class="mini-thumb">${fish(l.color, 38)}</div><div><h3>${esc(l.name)}</h3><p class="sub">${esc(l.seller)} · ${rm(l.price)} ${t('per_kg')}</p><p class="sub">${l.qty} kg ${t('f_stock').toLowerCase()}</p></div></div></div>
        <h3 class="sec-t">${t('co_qty')}</h3>
        <div class="stepper"><button data-a="coQty" data-d="-1" aria-label="−" ${co.qty <= 1 ? 'disabled' : ''}>−</button><b>${co.qty} kg</b><button data-a="coQty" data-d="1" aria-label="+" ${co.qty >= l.qty ? 'disabled' : ''}>+</button></div>
        <h3 class="sec-t">${t('co_method')}</h3>
        <div class="opts">
          <button class="opt ${!dl ? 'on' : ''}" data-a="coMethod" data-m="pickup" role="radio" aria-checked="${!dl}">${icon('pin', 20)}<b>${t('pickup')}</b></button>
          <button class="opt ${dl ? 'on' : ''}" data-a="coMethod" data-m="deliver" role="radio" aria-checked="${dl}" ${l.delivers ? '' : 'disabled'}>${icon('truck', 20)}<b>${t('deliver')}</b></button>
        </div>
        ${l.delivers ? '' : `<p class="hint">${t('co_nodeliv')}</p>`}
        ${dl ? `<div class="addrbox"><h3 class="sec-t" style="margin-top:0">${t('co_addr')}</h3>
          <div class="field${bad('name')}"><label for="c_name">${t('co_name')}</label><input id="c_name" data-bind="co.name" value="${esc(co.name)}" autocomplete="name">${errp('name')}</div>
          <div class="field${bad('phone')}"><label for="c_phone">${t('co_phone')}</label><input id="c_phone" data-bind="co.phone" type="tel" inputmode="tel" value="${esc(co.phone)}" autocomplete="tel">${errp('phone')}</div>
          <div class="field${bad('line')}"><label for="c_line">${t('co_line')}</label><textarea id="c_line" data-bind="co.line" rows="2">${esc(co.line)}</textarea>${errp('line')}</div>
          <div class="field"><label for="c_state">${t('co_state')}</label><select id="c_state" data-bind="co.state">${STATES.map(s => `<option ${co.state === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div></div>`
        : `<div class="addrbox pick">${icon('pin', 18)}<span>${t('co_pick_at', { a: esc(lplace(l)) })}</span></div>`}
        <div class="field"><label for="c_when">${t('when_l')}</label><select id="c_when" data-bind="co.when">${[['today', 'w_today'], ['tmr', 'w_tmr'], ['2d', 'w_2d']].map(([v, k]) => `<option value="${v}" ${co.when === v ? 'selected' : ''}>${t(k)}</option>`).join('')}</select></div>
        <div class="field"><label for="c_note">${t('co_note')}</label><textarea id="c_note" data-bind="co.note" rows="2">${esc(co.note)}</textarea></div>
        <div class="total"><span>${t('co_total')}</span><span>${rm(co.qty * l.price)}</span></div>
        ${dl ? `<p class="hint">${t('co_fee')}</p>` : ''}
        <p class="hint">${t('co_hint')}</p>
        <button class="btn" data-a="confirmReq" data-id="${l.id}">${t('co_send')}</button>
        <button class="btn sec" data-a="back" style="margin-top:8px">${t('cancel')}</button>`;
    },

    orders() {
      const waiting = pendingIncoming();
      const seg = `<div class="seg" role="tablist"><button class="${ui.ordTab === 'out' ? 'on' : ''}" data-a="ordTab" data-t="out" role="tab" aria-selected="${ui.ordTab === 'out'}">${t('o_buy')}</button><button class="${ui.ordTab === 'in' ? 'on' : ''}" data-a="ordTab" data-t="in" role="tab" aria-selected="${ui.ordTab === 'in'}">${t('o_recv')}${waiting ? `<b class="segdot">${waiting}</b>` : ''}</button></div>`;
      const methodLine = o => o.method === 'deliver' ? `${icon('truck', 13)} ${o.addr ? t('deliver_to', { a: esc(`${o.addr.line}, ${o.addr.state}`) }) : t('deliver')}` : `${icon('pin', 13)} ${t('pickup')}`;
      if (ui.ordTab === 'in') {
        const list = S.orders.filter(o => o.dir === 'in').slice().reverse().sort((a, b) => (b.status === 'pending') - (a.status === 'pending'));
        return `<header class="page-head"><h1>${t('n_orders')}</h1></header>${seg}
        <p class="sub" style="margin:-4px 0 12px">${waiting ? t('o_waiting', { n: waiting }) : t('o_caught')}</p>
        ${list.length ? list.map(o => {
          const l = byId(o.listingId);
          return `<div class="order"><div class="order-top"><div class="mini-thumb">${fish(l ? l.color : '#999', 38)}</div>
            <div style="flex:1;min-width:0"><h3>${esc(o.party)}</h3><p class="sub">${esc(l ? l.name : '')} · ${o.qty} kg · ${rm(o.qty * (l ? l.price : 0))}</p><p class="sub">${methodLine(o)}</p></div>
            ${o.status !== 'pending' ? `<span class="chip ${o.status}">${t('st_' + o.status)}</span>` : ''}</div>
            ${o.status === 'pending' ? `<div class="order-actions"><button class="btn small" data-a="approve" data-id="${o.id}">${t('approve')}</button><button class="btn small danger" data-a="decline" data-id="${o.id}">${t('decline')}</button><button class="btn small sec" data-a="contact" data-name="${esc(o.party)}">${t('chat')}</button></div>` : ''}</div>`;
        }).join('') : `<div class="empty"><p><b>${t('o_none_t')}</b></p><p class="sub">${t('o_none_s1')}</p><button class="btn small" data-a="tab" data-t="sell">${t('list_fish')}</button></div>`}`;
      }
      const list = S.orders.filter(o => o.dir === 'out').slice().reverse();
      return `<header class="page-head"><h1>${t('n_orders')}</h1></header>${seg}
      ${list.length ? list.map(o => {
        const l = byId(o.listingId);
        if (!l) return '';
        return `<div class="order"><div class="order-top"><button class="order-main" data-a="open" data-id="${l.id}"><div class="mini-thumb">${fish(l.color, 38)}</div>
          <div style="min-width:0"><h3>${esc(l.name)}</h3><p class="sub">${o.qty} kg · ${rm(o.qty * l.price)}</p><p class="sub">${esc(l.seller)}</p><p class="sub">${methodLine(o)}</p></div></button><span class="chip ${o.status}">${t('st_' + o.status)}</span></div>
          ${o.status === 'approved' ? `<div class="order-actions">${o.reviewed ? `<span class="sub" style="padding:8px 4px">${t('reviewed')} ✓</span>` : `<button class="btn small" data-a="writeReview" data-id="${l.id}" data-oid="${o.id}">${icon('star', 16)} ${t('write_rev')}</button>`}<button class="btn small sec" data-a="contact" data-name="${esc(l.seller)}">${t('chat')}</button></div>` : ''}</div>`;
      }).join('') : `<div class="empty"><p><b>${t('o_none_t')}</b></p><p class="sub">${t('o_none_s2')}</p><button class="btn small" data-a="tab" data-t="home">${t('browse')}</button></div>`}`;
    },

    sell() {
      return `<div class="sell-head"><h1>${t('s_title')}</h1></div>
      <form id="sellForm" novalidate>
        <p class="muted">${t('s_sub')}</p>
        <div class="field"><label for="f_name">${t('s_name')}</label><input id="f_name" list="fishNames" placeholder="${t('s_name_ph')}" autocomplete="off"><datalist id="fishNames"><option>Siakap</option><option>Keli</option><option>Patin</option><option>Tilapia</option><option>Tilapia Merah</option><option>Kerapu</option><option>Udang</option></datalist><p class="err" id="e_name" hidden></p></div>
        <div class="row2">
          <div class="field"><label for="f_price">${t('s_price')}</label><input id="f_price" type="number" inputmode="decimal" step="0.5" min="0" placeholder="12.00"><p class="err" id="e_price" hidden></p></div>
          <div class="field"><label for="f_qty">${t('s_qty')}</label><input id="f_qty" type="number" inputmode="numeric" min="0" placeholder="50"><p class="err" id="e_qty" hidden></p></div>
        </div>
        <div class="field"><label for="f_state">${t('s_state')}</label><select id="f_state">${STATES.map(s => `<option ${s === 'Kedah' ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
        <div class="field"><label for="f_place">${t('s_place')}</label><input id="f_place" placeholder="${t('s_place_ph')}" autocomplete="off"><p class="err" id="e_place" hidden></p></div>
        <div class="field"><label for="f_date">${t('s_date')}</label><input id="f_date" type="date" value="${todayISO()}" max="${todayISO()}"><p class="hint">${t('s_date_h')}</p><p class="err" id="e_date" hidden></p></div>
        <div class="field"><label for="f_desc">${t('s_desc')}</label><textarea id="f_desc" placeholder="${t('s_desc_ph')}"></textarea></div>
        <label class="check"><input type="checkbox" id="f_deliv" checked> <span>${t('s_deliv')}</span></label>
        <button class="btn" type="submit">${t('s_publish')}</button>
        <p class="hint" style="text-align:center">${t('s_as', { f: FARM })}</p>
      </form>`;
    },

    profile() {
      const mine = S.listings.filter(l => l.mine).length;
      const un = unreadTotal();
      let ver;
      if (S.verification === 'verified') ver = `<div class="vcard ok"><p><b>${icon('shield', 15)} ${t('v_ok_t')}</b></p><p>${t('v_ok_s')}</p></div>`;
      else if (S.verification === 'pending') ver = `<div class="vcard"><p><b>${t('v_pend_t')}</b></p><p>${t('v_pend_s')}</p><button class="btn demo" data-a="verifyOk">${t('v_demo')}</button></div>`;
      else ver = `<div class="vcard"><p><b>${t('v_get_t')}</b></p><p>${t('v_get_s')}</p><button class="btn small" data-a="verifyReq">${t('v_get_b')}</button></div>`;
      return `<div class="me"><div class="big-avatar">${icon('user', 40)}</div><h1>${t('p_hi', { n: esc(S.user.name) })}</h1>
        <p class="sub">${t('p_role', { f: FARM })}</p></div>
        ${ver}
        <button class="menu" data-a="go" data-n="mylistings">${icon('box')}<span>${t('m_list')}</span><b class="count">${mine}</b></button>
        <button class="menu" data-a="go" data-n="chats">${icon('chat')}<span>${t('m_msg')}</span>${un ? `<b class="count dot">${un}</b>` : ''}</button>
        <button class="menu" data-a="go" data-n="favs">${icon('heart')}<span>${t('m_fav')}</span><b class="count">${S.favs.length}</b></button>
        <button class="menu" data-a="go" data-n="settings">${icon('gear')}<span>${t('m_set')}</span></button>
        <button class="menu" data-a="go" data-n="about">${icon('info')}<span>${t('m_about')}</span></button>
        <button class="menu logout" data-a="askLogout">${icon('out')}<span>${t('m_logout')}</span></button>`;
    },

    mylistings() {
      const mine = S.listings.filter(l => l.mine);
      return `${header(t('m_list'))}
      ${mine.length ? mine.map(l => {
        const reqs = S.orders.filter(o => o.listingId === l.id && o.dir === 'in').length;
        const f = freshness(l);
        const out = l.qty <= 0;
        return `<div class="order ${out ? 'soldout' : ''}"><div class="order-top"><button class="order-main" data-a="open" data-id="${l.id}"><div class="mini-thumb">${fish(l.color, 38)}</div>
          <div style="min-width:0"><h3>${esc(l.name)}</h3><p class="sub">${rm(l.price)} ${t('per_kg')} · ${l.qty} ${t('kg_left')}</p><p class="sub">${f.long}</p></div></button>
          ${out ? `<span class="chip declined">${t('sold_out')}</span>` : l.views >= 20 ? `<span class="chip approved">${t('high')}</span>` : ''}</div>
          <div class="stats"><div class="stat"><b>${l.views}</b><span>${t('views')}</span></div><div class="stat"><b>${reqs}</b><span>${t('requests')}</span></div><div class="stat"><b>${l.qty}</b><span>${t('kg_left')}</span></div></div></div>`;
      }).join('') : `<div class="empty"><p><b>${t('ml_none_t')}</b></p><p class="sub">${t('ml_none_s')}</p><button class="btn small" data-a="tab" data-t="sell">${t('list_fish')}</button></div>`}`;
    },

    chats() {
      const names = Object.keys(S.threads);
      return `${header(t('ch_title'))}
      ${names.length ? names.map(n => {
        const th = S.threads[n]; const last = th.msgs[th.msgs.length - 1];
        return `<button class="chat-row" data-a="chatOpen" data-name="${esc(n)}"><div class="avatar" aria-hidden="true">${esc(n[0])}</div><div class="body"><h3>${esc(n)}</h3><p class="sub">${last ? esc(last.k ? t(last.k) : last.text) : ''}</p></div>${th.unread ? '<span class="unread"></span>' : ''}</button>`;
      }).join('') : `<div class="empty"><p class="sub">${t('ch_none')}</p></div>`}`;
    },

    chat(c) {
      const th = S.threads[c.name] || { msgs: [] };
      const asSeller = S.orders.some(o => o.dir === 'in' && o.party === c.name);
      const quick = asSeller ? [['qs_avail', 'avail'], ['qs_deliver', 'deliver'], ['qs_ok', 'ok']] : [['q_avail', 'avail'], ['q_deliver', 'deliver'], ['q_price', 'price']];
      return `<div class="chat-wrap">${header(esc(c.name))}
        <div class="bubbles" id="bubbles">${th.msgs.length ? th.msgs.map(m => `<div class="bubble ${m.from}">${esc(m.k ? t(m.k) : m.text)}</div>`).join('') : `<p class="sub" style="text-align:center">${t('ch_start')}</p>`}</div>
        <div class="quick">${quick.map(([k, r]) => `<button data-a="quickSend" data-text="${esc(t(k))}" data-r="${r}">${esc(t(k))}</button>`).join('')}</div>
        <form class="composer" id="chatForm"><input id="chatInput" placeholder="${t('ch_ph')}" autocomplete="off" aria-label="${t('ch_ph')}"><button class="round" type="submit" aria-label="${t('send')}">${icon('send', 20)}</button></form></div>`;
    },

    favs() {
      const items = S.favs.map(byId).filter(Boolean);
      return `${header(t('m_fav'))}
      ${items.length ? `<div class="grid">${items.map(listCard).join('')}</div>` : `<div class="empty"><p><b>${t('m_fav')}</b></p><p class="sub">♥</p><button class="btn small" data-a="tab" data-t="home">${t('browse')}</button></div>`}`;
    },

    settings() {
      return `${header(t('m_set'))}
      <div class="setting col"><div><b>${t('set_lang')}</b><p>${t('set_lang_s')}</p></div>${langPick()}</div>
      <div class="setting"><div><b>${t('set_big')}</b><p>${t('set_big_s')}</p></div><button class="switch" role="switch" aria-checked="${S.largeText}" aria-label="${t('set_big')}" data-a="largeText"></button></div>
      <div class="setting"><div><b>${t('set_reset')}</b><p>${t('set_reset_s')}</p></div><button class="btn small sec" data-a="reset">${t('reset_b')}</button></div>
      <p class="hint" style="text-align:center;margin-top:16px">${t('set_ver', { a: APP.join('') })}</p>`;
    },

    about() {
      return `${header(t('ab_title'))}
      <h2 class="ab-h">${t('ab_what_t', { a: APP.join('') })}</h2><p class="ab-p">${t('ab_what', { a: APP.join('') })}</p>
      <h2 class="ab-h">${t('ab_why_t')}</h2><p class="ab-p">${t('ab_why')}</p>
      <h2 class="ab-h">${t('ab_proj_t')}</h2>
      <figure class="banner-fig"><img src="banner.jpg" alt="${t('ab_cap')}"><figcaption>${t('ab_cap')}</figcaption></figure>
      <p class="ab-p">${t('ab_proj')}</p>`;
    },

    review(c) {
      const l = byId(c.id); const rv = ui.rv;
      if (!l || !rv) return '';
      return `${header(t('rv_title'))}
      <p class="sub">${t('rv_for', { f: esc(l.name), s: esc(l.seller) })}</p>
      <h3 class="sec-t">${t('rv_rate')}</h3>
      <div class="starpick" role="radiogroup" aria-label="${t('rv_rate')}">${[1, 2, 3, 4, 5].map(i => `<button data-a="rvStar" data-n="${i}" role="radio" aria-checked="${rv.stars === i}" aria-label="${t('rv_star', { n: i })}" class="${i <= rv.stars ? 'on' : ''}">${icon('star', 34, i <= rv.stars)}</button>`).join('')}</div>
      <h3 class="sec-t">${t('rv_tags')}</h3>
      <div class="tagpick">${['rv_t1', 'rv_t2', 'rv_t3', 'rv_t4'].map(k => `<button class="chipb ${rv.tags.includes(k) ? 'on' : ''}" data-a="rvTag" data-k="${k}" aria-pressed="${rv.tags.includes(k)}">${t(k)}</button>`).join('')}</div>
      <div class="field"><label for="rv_text">${t('rv_note')}</label><textarea id="rv_text" data-bind="rv.text" placeholder="${t('rv_note_ph')}">${esc(rv.text)}</textarea></div>
      <button class="btn" data-a="submitReview" data-id="${l.id}">${t('rv_submit')}</button>`;
    },

    report(c) {
      const l = byId(c.id); const rp = ui.rp;
      if (!l || !rp) return '';
      return `${header(t('rp_title'))}
      <p class="sub">${t('rp_for', { s: `<b>${esc(l.seller)}</b>` })}</p>
      <h3 class="sec-t">${t('rp_why')}</h3>
      <div class="radios" role="radiogroup">${['rp1', 'rp2', 'rp3', 'rp4', 'rp5'].map(k => `<button class="radio ${rp.reason === k ? 'on' : ''}" data-a="rpReason" data-k="${k}" role="radio" aria-checked="${rp.reason === k}"><i></i><span>${t(k)}</span></button>`).join('')}</div>
      <div class="field"><label for="rp_note">${t('rp_note')}</label><textarea id="rp_note" data-bind="rp.note" placeholder="${t('rp_note_ph')}">${esc(rp.note)}</textarea></div>
      <p class="hint warn">${icon('shield', 14)} ${t('rp_tip')}</p>
      <button class="btn danger-solid" data-a="submitReport" data-id="${l.id}">${t('rp_submit')}</button>`;
    }
  };

  function langPick() {
    return `<div class="langpick" role="radiogroup" aria-label="${t('set_lang')}">${LANGS.map(([c, n]) => `<button class="${S.lang === c ? 'on' : ''}" data-a="setLang" data-l="${c}" role="radio" aria-checked="${S.lang === c}">${n}</button>`).join('')}</div>`;
  }

  /* ---------- render ---------- */
  const rootOf = n => ({ home: 'home', orders: 'orders', sell: 'sell', profile: 'profile', chats: 'profile', chat: 'profile', favs: 'profile', mylistings: 'profile', settings: 'profile', about: 'profile' })[n] || ui.stack[0].n;

  function renderNav() {
    const nav = $('#nav');
    const hide = !S.loggedIn || NONAV.includes(cur().n);
    nav.hidden = hide;
    if (hide) { nav.innerHTML = ''; return; }
    const active = rootOf(cur().n);
    const badge = pendingIncoming();
    const items = [['home', 'n_home', 'home'], ['orders', 'n_orders', 'orders'], ['sell', 'n_sell', 'plus'], ['profile', 'n_me', 'user']];
    nav.innerHTML = items.map(([id, k, ic]) =>
      `<button data-a="tab" data-t="${id}" class="${active === id ? 'on' : ''}" ${active === id ? 'aria-current="page"' : ''}>${icon(ic, 22)}<span>${t(k)}</span>${id === 'orders' && badge ? `<span class="badge">${badge}</span>` : ''}</button>`).join('');
  }

  function renderLangBar() {
    const b = $('#langbar');
    document.documentElement.lang = S.lang === 'zh' ? 'zh' : S.lang;
    if (S.lang === 'ms') { b.hidden = true; b.innerHTML = ''; return; }
    b.hidden = false;
    b.innerHTML = `<button data-a="toMs">${icon('back', 16)} Tukar kepada Bahasa Melayu</button>`;
  }

  function render(keepScroll) {
    const c = cur();
    const el = $('#screen');
    const top = el.scrollTop;
    el.innerHTML = (SCREENS[c.n] || SCREENS.home)(c);
    el.scrollTop = keepScroll ? top : 0;
    $('#app').classList.toggle('large', !!S.largeText);
    renderLangBar();
    renderNav();
    if (c.n === 'detail') {
      const car = $('#carousel');
      if (car) car.addEventListener('scroll', () => {
        const i = Math.round(car.scrollLeft / car.clientWidth);
        document.querySelectorAll('#dots i').forEach((d, k) => d.classList.toggle('on', k === i));
      }, { passive: true });
    }
    if (c.n === 'chat') el.scrollTop = el.scrollHeight;
  }

  /* ---------- toast + sheet ---------- */
  function toast(msg, bad) {
    const x = $('#toast');
    x.textContent = msg;
    x.className = 'toast show' + (bad ? ' bad' : '');
    clearTimeout(ui.toastT);
    ui.toastT = setTimeout(() => { x.className = 'toast'; }, 2600);
  }
  function openSheet(html) {
    const w = $('#sheetWrap');
    w.hidden = false;
    w.innerHTML = `<div class="scrim" data-a="closeSheet"></div><div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
    const first = w.querySelector('button:not([disabled])');
    if (first) first.focus();
  }
  function closeSheet() { const w = $('#sheetWrap'); w.hidden = true; w.innerHTML = ''; }

  /* ---------- chat helpers ---------- */
  function ensureThread(name) { if (!S.threads[name]) S.threads[name] = { unread: 0, msgs: [] }; return S.threads[name]; }
  function sendMsg(name, text, rkey) {
    const th = ensureThread(name);
    th.msgs.push({ from: 'me', text });
    save(); render();
    const low = text.toLowerCase();
    const key = rkey || (/ada|stok|stock|avail|有货|还有/.test(low) ? 'avail' : /hantar|deliver|送/.test(low) ? 'deliver' : /harga|price|kg|价|多少/.test(low) ? 'price' : /segar|fresh|tuai|harvest|新鲜/.test(low) ? 'fresh' : /lulus|approved|批准/.test(low) ? 'ok' : 'default');
    const reply = { avail: 'r_avail', deliver: 'r_deliver', price: 'r_price', fresh: 'r_fresh', ok: 'r_ok', default: 'r_default' }[key];
    setTimeout(() => {
      th.msgs.push({ from: 'them', text: t(reply) });
      const here = cur().n === 'chat' && cur().name === name;
      if (!here) th.unread = (th.unread || 0) + 1;
      save();
      if (here) render(); else if (cur().n === 'profile' || cur().n === 'chats') render(true);
    }, 1100);
  }
  function openChat(name) { ensureThread(name).unread = 0; save(); go('chat', { name }); }

  /* ---------- actions ---------- */
  function startCheckout(l) {
    ui.co = { qty: 1, method: 'pickup', when: 'today', name: S.user.name, phone: S.user.phone, line: S.addr.line || '', state: S.addr.state || 'Kedah', note: '', errs: {} };
    go('checkout', { id: l.id });
  }

  function act(a, d) {
    switch (a) {
      case 'tab': return tab(d.t);
      case 'back': return back();
      case 'go': return go(d.n, d.id ? { id: Number(d.id) } : {});
      case 'open': { const l = byId(d.id); if (l && !l.mine) { l.views++; save(); } return go('detail', { id: Number(d.id) }); }
      case 'fav': {
        const id = Number(d.id); const i = S.favs.indexOf(id);
        if (i >= 0) S.favs.splice(i, 1); else S.favs.push(id);
        save(); toast(i >= 0 ? t('fav_removed') : t('fav_added'));
        return render(true);
      }
      case 'share': {
        try { navigator.clipboard.writeText(location.href); } catch (e) { /* ignore */ }
        return toast(t('share_ok'));
      }
      case 'slide': { const car = $('#carousel'); if (car) car.scrollTo({ left: car.clientWidth * Number(d.i), behavior: 'smooth' }); return; }
      case 'setState': ui.state = d.s; return render(true);
      case 'setLang': S.lang = d.l; save(); return render(true);
      case 'toMs': S.lang = 'ms'; save(); return render(true);
      case 'welcomeStart': S.seenWelcome = true; save(); ui.stack = [{ n: 'login' }]; return render();
      case 'askLogout': return openSheet(`<h2>${t('lo_t')}</h2><p class="sub">${t('lo_s')}</p><button class="btn danger" data-a="doLogout">${t('lo_yes')}</button><button class="btn sec" data-a="closeSheet">${t('lo_no')}</button>`);
      case 'doLogout': S.loggedIn = false; save(); closeSheet(); ui.stack = [{ n: 'login' }]; return render();
      /* ordering */
      case 'request': return startCheckout(byId(d.id));
      case 'coQty': { const l = byId(cur().id); ui.co.qty = Math.min(Math.max(1, ui.co.qty + Number(d.d)), l.qty); return render(true); }
      case 'coMethod': ui.co.method = d.m; return render(true);
      case 'confirmReq': {
        const l = byId(d.id); const co = ui.co;
        co.errs = {};
        if (co.method === 'deliver') {
          if (!co.name.trim()) co.errs.name = 1;
          if (!co.phone.trim()) co.errs.phone = 1;
          if (!co.line.trim()) co.errs.line = 1;
          if (Object.keys(co.errs).length) { render(true); return toast(t('co_err'), true); }
          S.addr = { line: co.line.trim(), state: co.state };
        }
        const order = { id: S.nextId++, listingId: l.id, party: l.seller, qty: co.qty, status: 'pending', dir: 'out', method: co.method, when: co.when, note: co.note, reviewed: false };
        if (co.method === 'deliver') order.addr = { name: co.name.trim(), phone: co.phone.trim(), line: co.line.trim(), state: co.state };
        S.orders.push(order);
        save(); ui.stack.pop(); toast(t('co_ok')); return render();
      }
      case 'closeSheet': return closeSheet();
      case 'contact': return openChat(d.name);
      case 'simApprove': {
        const o = S.orders.find(x => x.id === Number(d.id)); if (!o) return;
        o.status = 'approved'; save(); toast(t('appr_t')); return render(true);
      }
      case 'approve': {
        const o = S.orders.find(x => x.id === Number(d.id)); const l = o && byId(o.listingId);
        if (!o || !l) return;
        if (l.qty < o.qty) return toast(`${l.qty} kg`, true);
        l.qty -= o.qty; o.status = 'approved';
        ensureThread(o.party).msgs.push({ from: 'me', text: t('appr_msg', { n: o.qty, f: l.name }) });
        save(); toast(t('appr_t')); return render(true);
      }
      case 'decline': {
        const o = S.orders.find(x => x.id === Number(d.id)); if (!o) return;
        o.status = 'declined'; save(); toast(t('decl_t')); return render(true);
      }
      case 'manage': ui.ordTab = 'in'; return tab('orders');
      case 'ordTab': ui.ordTab = d.t; return render(true);
      case 'soldOut': { const l = byId(d.id); if (l) { l.qty = 0; save(); toast(t('soldout_note')); } return render(true); }
      /* verification */
      case 'verifyReq': S.verification = 'pending'; save(); toast(t('v_sent')); return render(true);
      case 'verifyOk': S.verification = 'verified'; save(); toast(t('v_done')); return render(true);
      /* chat */
      case 'chatOpen': return openChat(d.name);
      case 'quickSend': return sendMsg(cur().name, d.text, d.r);
      /* listings */
      case 'askRemove': return openSheet(`<h2>${t('remove')}?</h2><button class="btn danger" data-a="doRemove" data-id="${d.id}">${t('remove')}</button><button class="btn sec" data-a="closeSheet">${t('cancel')}</button>`);
      case 'doRemove': {
        S.listings = S.listings.filter(l => l.id !== Number(d.id));
        S.favs = S.favs.filter(i => i !== Number(d.id));
        S.orders = S.orders.filter(o => o.listingId !== Number(d.id));
        save(); closeSheet();
        ui.stack = [{ n: 'profile' }, { n: 'mylistings' }]; return render();
      }
      /* review */
      case 'writeReview': ui.rv = { stars: 0, tags: [], text: '', oid: Number(d.oid) }; return go('review', { id: Number(d.id) });
      case 'rvStar': ui.rv.stars = Number(d.n); return render(true);
      case 'rvTag': { const i = ui.rv.tags.indexOf(d.k); if (i >= 0) ui.rv.tags.splice(i, 1); else ui.rv.tags.push(d.k); return render(true); }
      case 'submitReview': {
        const l = byId(d.id); const rv = ui.rv;
        if (!rv.stars) return toast(t('rv_err'), true);
        const text = [...rv.tags.map(k => t(k)), rv.text.trim()].filter(Boolean).join(' · ');
        l.revs = l.revs || [];
        l.revs.push({ who: S.user.name, stars: rv.stars, text });
        l.rating = (l.rating * l.reviews + rv.stars) / (l.reviews + 1); l.reviews++;
        const o = S.orders.find(x => x.id === rv.oid); if (o) o.reviewed = true;
        save(); ui.stack.pop(); toast(t('rv_ok')); return render();
      }
      /* report */
      case 'report': ui.rp = { reason: null, note: '' }; return go('report', { id: Number(d.id) });
      case 'rpReason': ui.rp.reason = d.k; return render(true);
      case 'submitReport': {
        if (!ui.rp.reason) return toast(t('rp_err'), true);
        S.reports.push({ listingId: Number(d.id), reason: ui.rp.reason, note: ui.rp.note.trim() });
        save(); ui.stack.pop(); toast(t('rp_ok')); return render();
      }
      case 'largeText': S.largeText = !S.largeText; save(); return render(true);
      case 'reset': { const lang = S.lang; S = seed(); S.lang = lang; S.loggedIn = true; S.seenWelcome = true; save(); ui.stack = [{ n: 'home' }]; ui.query = ''; ui.state = 'all'; toast(t('reset_ok')); return render(); }
    }
  }

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-a]');
    if (!el || !$('#app').contains(el)) return;
    act(el.dataset.a, el.dataset);
  });

  document.addEventListener('input', e => {
    const tg = e.target;
    if (tg.id === 'search') { ui.query = tg.value; const h = $('#homeList'); if (h) h.innerHTML = homeList(); }
    if (tg.dataset && tg.dataset.bind) { const [o, k] = tg.dataset.bind.split('.'); if (ui[o]) ui[o][k] = tg.value; }
    const f = tg.closest && tg.closest('.field.bad');
    if (f) { f.classList.remove('bad'); const er = f.querySelector('.err'); if (er) er.hidden = true; }
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

  /* ---------- forms ---------- */
  const bad = (id, msg) => {
    const f = $('#' + id).closest('.field'); f.classList.add('bad');
    const er = f.querySelector('.err'); if (er) { er.textContent = msg; er.hidden = false; }
    return true;
  };
  const clearBad = () => document.querySelectorAll('.field.bad').forEach(f => { f.classList.remove('bad'); const er = f.querySelector('.err'); if (er) er.hidden = true; });

  function doLogin(name, phone) {
    S.loggedIn = true; S.user.name = name || S.user.name; S.user.phone = phone || S.user.phone;
    S.seenWelcome = true; save();
    ui.stack = [{ n: 'home' }]; render(); toast(t('l_ok', { n: S.user.name }));
  }

  document.addEventListener('submit', e => {
    const id = e.target.id;
    if (id === 'loginForm' || id === 'regForm') {
      e.preventDefault(); clearBad();
      const reg = id === 'regForm'; const p = reg ? 'r_' : 'l_';
      let failed = false;
      if (reg && !$('#r_name').value.trim()) failed = bad('r_name', t('l_err')) || failed;
      if (!$('#' + p + 'phone').value.trim()) failed = bad(p + 'phone', t('l_err')) || failed;
      if (!$('#' + p + 'pass').value.trim()) failed = bad(p + 'pass', t('l_err')) || failed;
      if (failed) return;
      return doLogin(reg ? $('#r_name').value.trim() : S.user.name, $('#' + p + 'phone').value.trim());
    }
    if (id === 'chatForm') {
      e.preventDefault();
      const inp = $('#chatInput'); const v = inp.value.trim();
      if (v) sendMsg(cur().name, v);
      return;
    }
    if (id !== 'sellForm') return;
    e.preventDefault(); clearBad();
    const v = k => $('#' + k).value.trim();
    let failed = false;
    if (!v('f_name')) failed = bad('f_name', t('e_name')) || failed;
    if (!(Number(v('f_price')) > 0)) failed = bad('f_price', t('e_price')) || failed;
    if (!(Number(v('f_qty')) > 0)) failed = bad('f_qty', t('e_qty')) || failed;
    if (!v('f_place')) failed = bad('f_place', t('e_place')) || failed;
    if (!v('f_date') || v('f_date') > todayISO()) failed = bad('f_date', t('e_date')) || failed;
    if (failed) { toast(t('e_check'), true); const first = document.querySelector('.field.bad input'); if (first) first.focus(); return; }
    const name = v('f_name');
    S.listings.unshift({
      id: S.nextId++, name: name[0].toUpperCase() + name.slice(1), seller: FARM, loc: loc(v('f_place'), $('#f_state').value),
      price: Number(v('f_price')), qty: Number(v('f_qty')), harvest: v('f_date'), verified: false, rating: 0, reviews: 0, sold: 0,
      color: COLORS[name.length % COLORS.length], views: 0, mine: true, delivers: $('#f_deliv').checked, revs: [],
      desc: v('f_desc') || t('s_desc_def')
    });
    save(); toast(t('s_done'));
    ui.stack = [{ n: 'profile' }, { n: 'mylistings' }]; render();
  });

  /* ---------- phone size: scale the frame to fit any screen ---------- */
  function fit() {
    const small = window.innerWidth <= 480;
    const z = small ? 1 : Math.max(0.6, Math.min(0.92, (window.innerHeight - 24) / 800));
    document.documentElement.style.setProperty('--z', z);
  }
  window.addEventListener('resize', fit);
  fit();

  render();
})();
