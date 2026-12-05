/* =========================================================
   1. SOCIAL ICONS
========================================================= */
const socialIcons = {
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-3.4v13.4a2.9 2.9 0 11-2-2.8V9.2a6.3 6.3 0 105.4 6.2V8.6a8 8 0 004.4 1.4V6.6a4.4 4.4 0 01-4.4-4.6z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.7c0-.9.3-1.4 1.5-1.4h1.5V4.6a20 20 0 00-2.2-.1c-2.2 0-3.7 1.3-3.7 3.8v2.2H8.1v3h2.5V21" fill="currentColor" stroke="none"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  whatsapp: '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 3a13 13 0 00-11.2 19.6L3 29l6.6-1.7A13 13 0 1016 3zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1116 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 01-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 00-.9.4 3.7 3.7 0 00-1.1 2.7 6.5 6.5 0 001.3 3.4 14.8 14.8 0 005.7 5c2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.6s.3-1.4.2-1.6-.3-.2-.6-.4z"/></svg>'
};

function renderSocials(id, order) {
  const el = document.getElementById(id);
  if (!el) return;
  const links = { tiktok: 'https://www.tiktok.com/@trm.aziz', facebook: 'https://www.facebook.com/share/1VX4RM21pC/', instagram: 'https://www.instagram.com/trm.silver', whatsapp: 'https://whatsapp.com/channel/0029VbCzuItGJP8Fe9hIn30y' };
  el.innerHTML = order.map(k => `<a href="${links[k] || '#'}" target="_blank" rel="noopener" aria-label="${k}">${socialIcons[k]}</a>`).join('');
}

renderSocials('topSocials', ['tiktok', 'facebook', 'instagram', 'whatsapp']);
renderSocials('footSocials', ['tiktok', 'facebook', 'instagram', 'whatsapp']);

/* =========================================================
   2. SUPABASE & HELPERS
========================================================= */
// حماية النصوص: تمنع أي رموز مثل < > " ' من تخريب تصميم الصفحة
function esc(v) {
  return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
function safe(fn) { try { fn(); } catch (e) { console.warn('[TRM] غير حرج:', e); } }

const SUPABASE_URL = 'https://jxxcufmqqbgeqhuwilsc.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_VCpMPxmjVDcJ-rNNYmou9w_hc8xDDTG';
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/* =========================================================
   3. RING ILLUSTRATIONS
========================================================= */
let uid = 0;

function silverDefs(id) {
  return `<linearGradient id="sv${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".25" stop-color="#9a9a9a"/><stop offset=".5" stop-color="#f2f2f2"/><stop offset=".75" stop-color="#6d6d6d"/><stop offset="1" stop-color="#e0e0e0"/></linearGradient><linearGradient id="svd${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d9d9"/><stop offset=".5" stop-color="#5c5c5c"/><stop offset="1" stop-color="#2a2a2a"/></linearGradient><pattern id="fil${id}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#1a1a1a"/><path d="M0 8 Q4 0 8 8 T16 8 M8 0 Q12 4 8 8 Q4 12 8 16" stroke="#cfcfcf" stroke-width="1.6" fill="none"/></pattern>`;
}

function gemDefs(id, color) {
  const c = color === 'blue' ? ['#7aa7ff', '#1238b8', '#06134d', '#02071f'] : ['#ff6b6b', '#a50d16', '#55040a', '#200103'];
  return `<radialGradient id="gm${id}" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="${c[0]}"/><stop offset=".35" stop-color="${c[1]}"/><stop offset=".75" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></radialGradient>`;
}

function ringSVG(type, color) {
  const id = ++uid;
  let head = '';

  if (type === 'gem') {
    head = `<g transform="rotate(-18 165 110)"><ellipse cx="165" cy="110" rx="84" ry="100" fill="url(#svd${id})"/><ellipse cx="165" cy="110" rx="80" ry="96" fill="none" stroke="url(#sv${id})" stroke-width="10" stroke-dasharray="5 3"/><ellipse cx="165" cy="110" rx="70" ry="86" fill="none" stroke="#111" stroke-width="3"/><ellipse cx="165" cy="110" rx="66" ry="82" fill="none" stroke="url(#sv${id})" stroke-width="6"/><ellipse cx="165" cy="110" rx="60" ry="76" fill="url(#gm${id})"/><path d="M125 70 Q150 40 190 55 Q160 60 140 90 Z" fill="#fff" opacity=".35"/><path d="M135 120 Q165 150 200 120" stroke="#fff" stroke-opacity=".15" stroke-width="5" fill="none"/><g fill="url(#sv${id})"><path d="M165 10 l8 14 h-16z"/><path d="M165 210 l8 -14 h-16z"/><path d="M85 110 l14 -8 v16z"/><path d="M245 110 l-14 -8 v16z"/></g></g>`;
  }
  else if (type === 'lion') {
    head = `<g><ellipse cx="165" cy="105" rx="82" ry="88" fill="url(#svd${id})"/><ellipse cx="165" cy="105" rx="76" ry="82" fill="none" stroke="url(#sv${id})" stroke-width="8" stroke-dasharray="4 3"/><ellipse cx="165" cy="105" rx="64" ry="70" fill="#1d1d1d"/><g stroke="url(#sv${id})" stroke-width="5" fill="none" stroke-linecap="round">${Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2; return `<path d="M${165 + Math.cos(a) * 34} ${105 + Math.sin(a) * 38} Q${165 + Math.cos(a + .2) * 52} ${105 + Math.sin(a + .2) * 56} ${165 + Math.cos(a) * 58} ${105 + Math.sin(a) * 62}"/>`; }).join('')}</g><ellipse cx="165" cy="110" rx="30" ry="34" fill="url(#sv${id})"/><path d="M150 100 q5 -5 10 0 M170 100 q5 -5 10 0" stroke="#222" stroke-width="3" fill="none"/><path d="M158 116 h14 l-7 8z" fill="#222"/><path d="M155 128 q10 8 20 0" stroke="#222" stroke-width="2.5" fill="none"/><path d="M140 85 q25 -15 50 0" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none"/></g>`;
  }

  if (type === 'band') {
    return `<svg class="ring" viewBox="0 0 330 260" xmlns="http://www.w3.org/2000/svg"><defs>${silverDefs(id)}</defs><g transform="rotate(-14 165 130)"><ellipse cx="165" cy="140" rx="135" ry="85" fill="none" stroke="url(#svd${id})" stroke-width="64"/><ellipse cx="165" cy="140" rx="135" ry="85" fill="none" stroke="url(#fil${id})" stroke-width="48"/><ellipse cx="165" cy="140" rx="135" ry="85" fill="none" stroke="url(#sv${id})" stroke-width="4" transform="translate(0 -30)" opacity=".9"/><ellipse cx="165" cy="140" rx="135" ry="85" fill="none" stroke="url(#sv${id})" stroke-width="4" transform="translate(0 30)" opacity=".9"/><ellipse cx="165" cy="110" rx="105" ry="60" fill="none" stroke="url(#sv${id})" stroke-width="8"/><path d="M80 70 Q160 40 250 70" stroke="#fff" stroke-opacity=".45" stroke-width="5" fill="none"/></g></svg>`;
  }

  return `<svg class="ring" viewBox="0 0 330 280" xmlns="http://www.w3.org/2000/svg"><defs>${silverDefs(id)}${gemDefs(id, color)}</defs><ellipse cx="160" cy="205" rx="118" ry="52" fill="none" stroke="url(#svd${id})" stroke-width="34"/><ellipse cx="160" cy="205" rx="118" ry="52" fill="none" stroke="url(#sv${id})" stroke-width="22"/><path d="M42 200 Q50 130 110 110 L120 190 Q80 205 42 200Z" fill="url(#fil${id})" stroke="url(#sv${id})" stroke-width="6"/><path d="M278 200 Q270 130 215 110 L205 190 Q245 205 278 200Z" fill="url(#fil${id})" stroke="url(#sv${id})" stroke-width="6"/>${head}</svg>`;
}

$$('.ring-holder').forEach(el => {
  safe(() => { el.innerHTML = ringSVG(el.dataset.ring, el.dataset.color); });
});

/* =========================================================
   4. PRODUCTS (FETCH FROM SUPABASE)
========================================================= */
let products = [];

const tagIcon = {
  star: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2l3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z"/></svg>',
  hot: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M13 2s1 4-2 7c-2 2-4 4-4 7a6 6 0 0012 0c0-3-2-5-2-5s0 3-2 3c0 0 2-5-2-12z"/></svg>',
  new: ''
};

const cartSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h3l2.5 12h11L21 7H6"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg>';

function renderProducts() {
  const grid = document.getElementById('grid');
  if (!grid) return;

  if (!products.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--muted);border:1px dashed #333;border-radius:12px;">لا توجد منتجات حالياً.</div>';
    return;
  }

  const featuredProducts = products.slice(0, 4);

  grid.innerHTML = featuredProducts.map((p) => {
    const mediaHTML = p.img
      ? `<img src="${esc(p.img)}" alt="${esc(p.name)}" style="width:100%; height:100%; object-fit:cover; border-radius:10px;">`
      : ringSVG(p.ring, p.color);

    let tagHTML = '';

    if (p.tag === 'star') tagHTML = `<span class="tag star">${tagIcon.star} ${esc(p.tag_text || 'مميز')}</span>`;
    else if (p.tag === 'new') tagHTML = `<span class="tag new">جديد</span>`;
    else if (p.tag === 'hot') tagHTML = `<span class="tag hot">${tagIcon.hot} الأكثر مبيعاً</span>`;
    else if (p.tag === 'discount') tagHTML = `<span class="tag" style="background:var(--red); color:#fff;">خصم</span>`;

    let priceHTML = `<div class="price" style="display:flex; flex-direction:column; align-items:center; gap:8px; margin: 10px 0;">`;
    priceHTML += `<div style="display:flex; justify-content:center; align-items:center; gap:10px; direction:ltr; white-space:nowrap;">`;
    if (p.discount) {
      priceHTML += `<span style="color:var(--red); font-weight:800; font-size:18px;">$${p.discount}</span>`;
      priceHTML += `<span style="text-decoration:line-through; color:#888; font-size:14px;">$${p.price}</span>`;
    } else {
      priceHTML += `<span style="font-size:18px;">$${p.price}</span>`;
    }
    priceHTML += `</div>`;

    if (p.price_try) {
      priceHTML += `<div style="display:flex; justify-content:center; align-items:center; gap:10px; direction:ltr; white-space:nowrap; font-size:14px; color:#ccc;">`;
      if (p.discount_try) {
        priceHTML += `<span style="color:var(--red); font-weight:800;">₺${p.discount_try}</span>`;
        priceHTML += `<span style="text-decoration:line-through; color:#888;">₺${p.price_try}</span>`;
      } else {
        priceHTML += `<span>₺${p.price_try}</span>`;
      }
      priceHTML += `</div>`;
    }
    priceHTML += `</div>`;

    let quickMsg = `مرحباً TRM Silver،\n`;
    quickMsg += `أريد شراء هذا المنتج:\n`;
    quickMsg += `-------------------\n`;
    quickMsg += `المنتج: ${p.name}\n`;
    quickMsg += `السعر: $${p.discount || p.price}\n`;
    if (p.img) quickMsg += `صورة المنتج: ${p.img}\n`;
    quickMsg += `-------------------\n`;
    quickMsg += `يرجى تأكيد الطلب.`;

    return `
      <div class="card">
        ${tagHTML}
        <div class="img" data-id="${p.id}" style="padding: 0; overflow: hidden;">${mediaHTML}</div>
        <h3>${esc(p.name)}</h3>
        ${priceHTML}
        <div class="card-actions">
          <button class="add-btn" data-id="${p.id}" style="pointer-events:auto; cursor:pointer;">أضف ${cartSvg}</button>
          <a href="https://wa.me/905399134836?text=${encodeURIComponent(quickMsg)}" target="_blank" class="wa-buy-btn" title="شراء سريع">
            <svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 3a13 13 0 00-11.2 19.6L3 29l6.6-1.7A13 13 0 1016 3zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1116 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 01-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 00-.9.4 3.7 3.7 0 00-1.1 2.7 6.5 6.5 0 001.3 3.4 14.8 14.8 0 005.7 5c2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.6s.3-1.4.2-1.6-.3-.2-.6-.4z"/></svg>
          </a>
        </div>
      </div>`;
  }).join('');
}

async function fetchProducts() {
  try {
    const { data, error } = await supabaseClient.from('products').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    products = data || [];
    renderProducts();
    cart = cart.filter(i => findProduct(i.id));
    saveCart(); updateBadge(); renderCart();
  } catch (error) {
    console.error('خطأ في جلب المنتجات:', error);
    const grid = document.getElementById('grid');
    if (grid) grid.innerHTML = '<div style="text-align:center;padding:40px;color:red;">تعذر تحميل المنتجات.</div>';
  }
}

/* =========================================================
   5. TESTIMONIALS (FETCH FROM SUPABASE)
========================================================= */
let reviews = [];

function avatar(r) {
  return `<svg viewBox="0 0 70 70"><rect width="70" height="70" fill="#3b4a5e"/><path d="M8 70 Q10 50 35 48 Q60 50 62 70Z" fill="${esc(r.shirt || '#1c2a44')}"/><path d="M28 46 h14 v6 l-7 4 -7 -4z" fill="${esc(r.skin || '#c79a78')}"/><ellipse cx="35" cy="31" rx="13" ry="16" fill="${esc(r.skin || '#c79a78')}"/><path d="M22 28 Q22 12 35 13 Q49 12 48 28 Q46 19 35 20 Q25 19 22 28Z" fill="${esc(r.hair || '#1b1410')}"/>${r.beard ? `<path d="M23 33 Q24 48 35 48 Q46 48 47 33 Q44 42 35 42 Q26 42 23 33Z" fill="${esc(r.hair || '#1b1410')}" opacity=".85"/>` : ''}<circle cx="30" cy="30" r="1.4" fill="#222"/><circle cx="40" cy="30" r="1.4" fill="#222"/><path d="M31 39 q4 2 8 0" stroke="#7a3b2a" stroke-width="1.3" fill="none"/></svg>`;
}

function renderTestimonials() {
  const grid = document.getElementById('tgrid');
  if (!grid) return;

  if (!reviews.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--muted);border:1px dashed #333;border-radius:12px;">لا توجد تقييمات بعد</div>';
    return;
  }

  grid.innerHTML = reviews.slice(0, 3).map((r, i) => `<div class="t-card reveal in" style="transition-delay:${i * .12}s"><div class="avatar">${avatar(r)}</div><div><p>${esc(r.text)}</p><div class="stars">${'★'.repeat(r.stars || 5)}</div><b>${esc(r.name)}</b></div></div>`).join('');
}

async function fetchReviews() {
  try {
    const { data, error } = await supabaseClient.from('reviews').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    reviews = data || [];
    renderTestimonials();
  } catch (error) {
    console.error('خطأ في جلب التقييمات:', error);
  }
}

/* =========================================================
   6. HERO SLIDER (DYNAMIC) - تم إصلاح الصور فيه
========================================================= */
async function fetchSlider() {
  const container = document.getElementById('heroSliderContainer');
  if (!container) return;

  try {
    const { data, error } = await supabaseClient.from('slider').select('*').order('sort_order', { ascending: true });
    if (error) throw error;

    if (!data || data.length === 0) {
      container.innerHTML = '<div style="text-align:center; padding-top:100px; color:var(--muted);">لا توجد سلايدات مضافة.</div>';
      return;
    }

    container.innerHTML = data.map((s, index) => {
      let visualHTML = '';
      if (s.image) {
        visualHTML = `<img src="${esc(s.image)}" alt="slide image" style="width: 100% !important; height: 100% !important; object-fit: cover !important; object-position: center !important; border-radius: 12px; display: block;">`;
      } else {
        visualHTML = `<div class="ring-holder" data-ring="${esc(s.ring_type)}" data-color="${esc(s.ring_color)}"></div>`;
      }

      return `
      <div class="slide ${index === 0 ? 'active' : ''}">
        <div class="container">
          <div class="hero-text ${heroSize(s)}">
            <h1><span class="w">${esc(s.title1)}</span><span class="g">${esc(s.title2)}</span></h1>
            <p>${esc(s.description)}</p>
            <a href="${esc(s.btn_link || '#products')}" class="btn-gold">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h3l2.5 12h11L21 7H6"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg>
              <span class="btn-label">${esc(s.btn_text)}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>
            </a>
          </div>
          <div class="hero-visual">
            <div class="rock"></div>
            ${visualHTML}
          </div>
        </div>
      </div>`}).join('');

    initHeroSlider();

  } catch (error) {
    console.error('خطأ في جلب السلايدر:', error);
    container.innerHTML = '<div style="text-align:center; padding-top:100px; color:red;">تعذر تحميل السلايدر.</div>';
  }
}

function heroSize(s) {
  const len = Math.max(String(s.title1 || '').length, String(s.title2 || '').length);
  return len > 28 ? 'xlong' : len > 16 ? 'long' : '';
}

function initHeroSlider() {
  const slides = document.querySelectorAll('.slide');
  const dotsEl = document.getElementById('dots');

  if (!slides.length || !dotsEl) return;

  dotsEl.innerHTML = '';

  let cur = 0;
  let timer;

  slides.forEach((_, i) => {
    const d = document.createElement('span');
    if (i === 0) d.classList.add('active');
    d.onclick = () => { go(i); restart(); };
    dotsEl.appendChild(d);
  });

  function go(n) {
    if (!slides[cur] || !dotsEl.children[cur]) return;
    slides[cur].classList.remove('active');
    dotsEl.children[cur].classList.remove('active');
    cur = (n + slides.length) % slides.length;
    if (slides[cur]) slides[cur].classList.add('active');
    if (dotsEl.children[cur]) dotsEl.children[cur].classList.add('active');
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(() => go(cur + 1), 5000);
  }

  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');

  if (nextBtn) nextBtn.onclick = () => { go(cur + 1); restart(); };
  if (prevBtn) prevBtn.onclick = () => { go(cur - 1); restart(); };

  restart();

  $$('.ring-holder').forEach(el => {
    safe(() => { el.innerHTML = ringSVG(el.dataset.ring, el.dataset.color); });
  });
}

/* =========================================================
   7. TOAST NOTIFICATIONS
========================================================= */
const toast = document.getElementById('toast');
const toastMsg = document.getElementById('toastMsg');
let tt;

function showToast(msg) {
  if (!toast || !toastMsg) return;
  toastMsg.textContent = msg;
  toast.classList.add('show');
  clearTimeout(tt);
  tt = setTimeout(() => { toast.classList.remove('show'); }, 2200);
}

/* =========================================================
   8. SHOPPING CART
========================================================= */
const CART_KEY = 'trm_cart_v2';
let cart = [];

try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }

const countEl = document.getElementById('cartCount');

function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
function findProduct(id) { return products.find(p => p.id == id); }

function updateBadge() {
  if (!countEl) return;
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  countEl.textContent = totalQty;
  countEl.classList.remove('bump'); void countEl.offsetWidth; countEl.classList.add('bump');
}

function renderCart() {
  const body = document.getElementById('cartBody');
  const totalEl = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  if (!body || !totalEl || !checkoutBtn) return;

  if (!cart.length) {
    body.innerHTML = '<div class="cart-empty">سلة التسوق فارغة</div>';
    totalEl.textContent = '$0'; checkoutBtn.disabled = true; return;
  }

  checkoutBtn.disabled = false;
  let total = 0;

  body.innerHTML = cart.map((it, idx) => {
    const p = findProduct(it.id);
    if (!p) return '';
    const finalPrice = p.discount ? p.discount : p.price;
    total += finalPrice * it.qty;
    return `<div class="cart-item">
      <div class="ci-img">${p.img ? `<img src="${esc(p.img)}" style="width:100%;height:100%;object-fit:cover;">` : ringSVG(p.ring, p.color)}</div>
      <div class="ci-info"><b>${esc(p.name)}</b><small>$${finalPrice}</small></div>
      <div class="ci-qty"><button data-act="dec" data-idx="${idx}">−</button><span>${it.qty}</span><button data-act="inc" data-idx="${idx}">+</button></div>
      <button class="ci-remove" data-act="del" data-idx="${idx}" aria-label="حذف">✕</button>
    </div>`;
  }).join('');

  totalEl.textContent = '$' + total;
}

function addToCart(id) {
  const ex = cart.find(i => i.id == id);
  if (ex) ex.qty++; else cart.push({ id: id, qty: 1 });
  saveCart(); updateBadge(); renderCart();
}

safe(updateBadge); safe(renderCart);

/* =========================================================
   9. CART DRAWER & CHECKOUT
========================================================= */
safe(() => {
  const cartDrawer = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartBtn = document.getElementById('cartBtn');
  const cartClose = document.getElementById('cartClose');

  if (!cartDrawer || !cartOverlay || !cartBtn) return;

  function openCart() { cartDrawer.classList.add('open'); cartOverlay.classList.add('show'); cartDrawer.setAttribute('aria-hidden', 'false'); }
  function closeCart() { cartDrawer.classList.remove('open'); cartOverlay.classList.remove('show'); cartDrawer.setAttribute('aria-hidden', 'true'); }

  cartBtn.onclick = openCart;
  if (cartClose) cartClose.onclick = closeCart;
  cartOverlay.onclick = closeCart;

  document.getElementById('cartBody').addEventListener('click', e => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const i = +btn.dataset.idx;
    if (btn.dataset.act === 'inc') cart[i].qty++;
    else if (btn.dataset.act === 'dec') { cart[i].qty--; if (cart[i].qty <= 0) cart.splice(i, 1); }
    else if (btn.dataset.act === 'del') cart.splice(i, 1);
    saveCart(); updateBadge(); renderCart();
  });

  document.getElementById('checkoutBtn').onclick = () => {
    if (!cart.length) return;
    let msg = `مرحباً TRM Silver،\n`;
    msg += `أريد إتمام الطلب التالي:\n`;
    msg += `===================\n\n`;
    let total = 0;
    cart.forEach((it, i) => {
      const p = findProduct(it.id);
      if (!p) return;
      const finalPrice = p.discount ? p.discount : p.price;
      const totalPrice = finalPrice * it.qty;
      total += totalPrice;
      msg += `المنتج ${i + 1}: ${p.name}\n`;
      if (p.discount) msg += `السعر: $${p.price} ---> $${p.discount}\n`;
      else msg += `السعر: $${p.price}\n`;
      msg += `الكمية: ${it.qty}\n`;
      msg += `المجموع: $${totalPrice}\n`;
      if (p.img) msg += `صورة المنتج: ${p.img}\n`;
      msg += `\n-------------------\n\n`;
    });
    msg += `الإجمالي النهائي: $${total}\n\n`;
    msg += `يرجى تأكيد الطلب وتزويدي بتفاصيل الشحن. شكراً لكم!`;
    window.open(`https://wa.me/905399134836?text=` + encodeURIComponent(msg), '_blank');
  };
});

/* =========================================================
   10. SEARCH & MOBILE MENU
========================================================= */
safe(() => {
  const searchBox = document.getElementById('searchBox');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');

  if (searchBox && searchInput && searchResults) {
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
      searchBtn.onclick = () => {
        searchBox.classList.toggle('open');
        if (searchBox.classList.contains('open')) searchInput.focus();
        else searchResults.classList.remove('show');
      };
    }
    function runSearch(q) {
      q = q.trim().toLowerCase();
      if (!q) { searchResults.classList.remove('show'); searchResults.innerHTML = ''; return; }
      const hits = products.filter(p => p.name.toLowerCase().includes(q));
      if (!hits.length) searchResults.innerHTML = '<div class="sr-empty">لا توجد نتائج مطابقة</div>';
      else {
        searchResults.innerHTML = hits.map(p => `
          <div class="sr-item" data-id="${p.id}">
            <div class="sr-img">${p.img ? `<img src="${esc(p.img)}" style="width:100%;height:100%;object-fit:cover;border-radius:6px;">` : ringSVG(p.ring, p.color)}</div>
            <div class="sr-info"><b>${esc(p.name)}</b><small>$${p.discount || p.price}</small></div>
          </div>
        `).join('');
      }
      searchResults.classList.add('show');
    }
    searchInput.addEventListener('input', e => runSearch(e.target.value));
    searchResults.addEventListener('click', e => {
      const item = e.target.closest('.sr-item');
      if (!item) return;
      const p = findProduct(item.dataset.id);
      if (p) { openProductDetails(p); searchResults.classList.remove('show'); searchInput.value = ''; }
    });
  }
  if (nav && menuBtn) {
    menuBtn.onclick = (e) => { e.preventDefault(); nav.classList.toggle('open'); };
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }
});

/* =========================================================
   11. PRODUCT DETAILS MODAL (تم التعديل ليكون تحت الصورة)
========================================================= */
const pdOverlay = document.getElementById('pdOverlay');
let currentPd = null;

function openProductDetails(p) {
  if (!pdOverlay) return;
  currentPd = p;

  // 1. الصورة تأخذ العرض كاملاً وتكون في الأعلى
  const mediaHTML = p.img 
    ? `<img src="${esc(p.img)}" alt="${esc(p.name)}" style="width:100% !important; height:100% !important; object-fit:cover !important; object-position:center !important; display:block; border-radius: 12px 12px 0 0;">` 
    : `<div style="padding:20px;">${ringSVG(p.ring, p.color)}</div>`;
    
  document.getElementById('pdImg').innerHTML = mediaHTML;
  
  // 2. اسم المنتج
  document.getElementById('pdName').textContent = p.name;

  // 3. السعر والخصم تحت الاسم
  let priceDetail = `<div style="display:flex; flex-direction:column; align-items:center; gap:6px; margin: 10px 0;">`;
  priceDetail += `<div style="display:flex; justify-content:center; align-items:center; gap:10px; direction:ltr;">`;
  if (p.discount) {
    priceDetail += `<span style="color:var(--red); font-weight:800; font-size:26px;">$${p.discount}</span>`;
    priceDetail += `<span style="text-decoration:line-through; color:#888; font-size:18px;">$${p.price}</span>`;
  } else { priceDetail += `<span style="font-size:24px; font-weight:800;">$${p.price}</span>`; }
  priceDetail += `</div>`;

  if (p.price_try) {
    priceDetail += `<div style="display:flex; justify-content:center; align-items:center; gap:10px; direction:ltr; font-size:18px; color:#ccc;">`;
    if (p.discount_try) {
      priceDetail += `<span style="color:var(--red); font-weight:800;">₺${p.discount_try}</span>`;
      priceDetail += `<span style="text-decoration:line-through; color:#888;">₺${p.price_try}</span>`;
    } else { priceDetail += `<span>₺${p.price_try}</span>`; }
    priceDetail += `</div>`;
  }
  priceDetail += `</div>`;
  document.getElementById('pdPrice').innerHTML = priceDetail;

  // 4. الوصف تحت السعر
  const descEl = document.querySelector('.pd-desc');
  if (descEl) {
    descEl.textContent = p.description || 'فضة عيار 925 — صناعة يدوية — ضمان الجودة';
    descEl.style.margin = "10px 0 20px";
    descEl.style.fontSize = "15px";
    descEl.style.textAlign = "center";
  }

  const pdBuy = document.getElementById('pdBuy');
  if (pdBuy) {
    let msg = `مرحباً TRM Silver،\n`;
    msg += `أريد شراء هذا المنتج:\n`;
    msg += `-------------------\n`;
    msg += `المنتج: ${p.name}\n`;
    if (p.discount) msg += `السعر: $${p.price} ---> $${p.discount}\n`;
    else msg += `السعر: $${p.price}\n`;
    if (p.img) msg += `صورة المنتج: ${p.img}\n`;
    msg += `-------------------\n`;
    msg += `يرجى تأكيد الطلب.`;
    pdBuy.href = `https://wa.me/905399134836?text=${encodeURIComponent(msg)}`;
  }
  
  // لضمان ظهور النصوص والأزرار تحت الصورة
  pdOverlay.classList.add('show');
}

safe(() => {
  if (!pdOverlay) return;
  document.getElementById('pdClose').onclick = () => { pdOverlay.classList.remove('show'); currentPd = null; };
  pdOverlay.onclick = (e) => { if (e.target === pdOverlay) { pdOverlay.classList.remove('show'); currentPd = null; } };
  document.getElementById('pdAdd').onclick = () => {
    if (currentPd) { addToCart(currentPd.id); showToast(`تمت إضافة "${currentPd.name}" إلى السلة`); pdOverlay.classList.remove('show'); currentPd = null; }
  };
  const grid = document.getElementById('grid');
  if (grid) {
    grid.addEventListener('click', e => {
      const addBtn = e.target.closest('.add-btn');
      if (addBtn) {
        const item = findProduct(addBtn.dataset.id);
        if (item) { addToCart(item.id); showToast(`تمت إضافة "${item.name}" إلى السلة`); }
        return;
      }
      const img = e.target.closest('.card .img');
      if (!img) return;
      const p = findProduct(img.dataset.id);
      if (p) openProductDetails(p);
    });
  }
});

/* =========================================================
   12. FINAL LOAD FALLBACK & INIT
========================================================= */
setTimeout(() => { $$('.reveal').forEach(el => el.classList.add('in')); }, 500);

/* =========================================================
   13. FETCH SETTINGS AND UPDATE FOOTER & LINKS
========================================================= */
async function fetchSettings() {
  try {
    const { data, error } = await supabaseClient.from('settings').select('*').eq('id', 1).single();
    if (error) throw error;
    if (data) {
      window.settingsData = data;
      const phoneEl = document.getElementById('contactPhone');
      if (phoneEl) { phoneEl.textContent = data.phone || '+905399134836'; phoneEl.href = `tel:${data.phone || '+905399134836'}`; }
      const addressEl = document.getElementById('contactAddress');
      if (addressEl) { addressEl.textContent = data.address || 'İstanbul, Turkey'; }
      const waFooter = document.getElementById('waFooterBtn');
      if (waFooter) { waFooter.href = `https://wa.me/905399134836`; }
      const socialLinks = {
        facebook: data.facebook || '#',
        instagram: data.instagram || '#',
        tiktok: data.tiktok || '#',
        whatsapp: data.whatsapp_channel || '#'
      };
      const renderSocialsDynamic = (id, order) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.innerHTML = order.map(k => `<a href="${socialLinks[k]}" target="_blank" rel="noopener" aria-label="${k}">${socialIcons[k]}</a>`).join('');
      };
      renderSocialsDynamic('topSocials', ['tiktok', 'facebook', 'instagram', 'whatsapp']);
      renderSocialsDynamic('footSocials', ['tiktok', 'facebook', 'instagram', 'whatsapp']);
    }
  } catch (error) {
    console.error('خطأ في جلب الإعدادات:', error);
  }
}

// بدء جلب البيانات من Supabase
fetchSettings();
fetchProducts();
fetchReviews();
fetchSlider();