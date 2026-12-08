import { SUPABASE_URL as U, SUPABASE_KEY as K } from './config.js';
const $ = s => document.querySelector(s), A = $('#app'), N = 20;
const LIST = 'id,slug,title,body,published_at,cover_path,categories(name,slug)';
const esc = s => (s || '').replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const ko = s => esc(s).replace(/([\u3131-\u318e\uac00-\ud7af]+(?:[ ]+[\u3131-\u318e\uac00-\ud7af]+)*)/g, '<span lang="ko">$1</span>');
const media = p => `${U}/storage/v1/object/public/media/${p}`;
const date = d => new Date(d).toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', day: 'numeric', month: 'long', year: 'numeric' });
async function q(path, count) {
  const r = await fetch(`${U}/rest/v1/${path}`, { headers: { apikey: K, ...(count ? { Prefer: 'count=exact' } : {}) } });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const data = await r.json();
  return count ? { data, total: +((r.headers.get('content-range') || '/0').split('/')[1]) || 0 } : data;
}
function meta(title, desc, img) {
  document.title = title ? `${title} — Nữ` : 'Nữ — Learning, exploring and becoming';
  const set = (sel, attr, v) => { let e = $(sel); if (!e) { e = document.createElement('meta'); const [k, n] = sel.slice(5, -1).split('="'); e.setAttribute(k, n.replace('"', '')); document.head.appendChild(e); } e.setAttribute(attr, v); };
  const d = (desc || 'Korean language, exchange student diary and life experiences.').replace(/\s+/g, ' ').slice(0, 160);
  set('meta[name="description"]', 'content', d); set('meta[property="og:title"]', 'content', document.title); set('meta[property="og:description"]', 'content', d);
  if (img) set('meta[property="og:image"]', 'content', img);
  let c = $('link[rel=canonical]'); if (!c) { c = document.createElement('link'); c.rel = 'canonical'; document.head.appendChild(c); } c.href = location.origin + location.pathname;
}
const card = p => `<a class="item" href="/post/${p.slug}" data-l><div><div class="meta">${date(p.published_at)}${p.categories ? ' · ' + esc(p.categories.name) : ''}</div><h3>${ko(p.title)}</h3><p>${ko(p.body.replace(/\s+/g, ' ').slice(0, 200))}</p></div>${p.cover_path ? `<img class="th" loading="lazy" alt="" src="${media(p.cover_path)}">` : '<div class="pl"></div>'}</a>`;
const mediaHtml = ms => ms && ms.length ? `<div class="gal">${ms.map(m => m.kind === 'video' ? `<video controls preload="metadata" playsinline src="${media(m.storage_path)}"></video>` : `<img loading="lazy" alt="${esc(m.alt || '')}" src="${media(m.storage_path)}">`).join('')}</div>` : '';
let CATS = [], SET = null;
const tileHtml = (p, big) => `<a class="tile${big ? ' big' : ''}" href="/post/${p.slug}" data-l>${p.cover_path ? `<img loading="lazy" decoding="async" alt="" src="${media(p.cover_path)}">` : `<div class="noimg">${ko(p.body.slice(0, 140))}</div>`}<div class="meta">${date(p.published_at)}${p.categories ? ' · ' + esc(p.categories.name) : ''}</div><h3>${ko(p.title)}</h3><p>${ko(p.body.replace(/\s+/g, ' ').slice(0, big ? 220 : 130))}</p></a>`;
async function nav(path) {
  if (!SET) { const [c, st] = await Promise.all([q('categories?select=id,slug,name,name_ko,description&order=sort_order'), q('site_settings?select=key,value').catch(() => [])]); CATS = c; SET = Object.fromEntries(st.map(r => [r.key, r.value])); }
  const links = [['/', 'Home'], ...CATS.map(c => ['/category/' + c.slug, c.name]), ['/archive', 'Archive'], ['/about', 'About Me']];
  const html = links.map(([h, l]) => `<a href="${h}" data-l class="${h === path || (h !== '/' && path.startsWith(h + '/')) ? 'on' : ''}">${esc(l)}</a>`).join('');
  $('#nav').innerHTML = html;
  const so = (SET.social && SET.social.links) || [];
  $('#ft').innerHTML = `<div class="fb">Nữ</div><div class="fs" lang="en">Learning, exploring and becoming</div><nav>${html.replace(/ class="[^"]*"/g, '')}</nav>${so.length ? `<div class="so">${so.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.name)}</a>`).join('')}</div>` : ''}<div>© ${new Date().getFullYear()} Nữ</div>`;
}
async function heroHtml() {
  const mob = matchMedia('(max-width:700px)').matches, all = ((SET.hero && SET.hero.items) || []).filter(i => mob ? i.m : i.d);
  if (!all.length) return '';
  const [vis, med] = await Promise.all([q(`posts?select=slug&slug=in.(${all.map(i => i.slug).join(',')})`), q(`media?select=original_name,storage_path&original_name=in.(${all.map(i => i.file).join(',')})`)]);
  const ok = new Set(vis.map(v => v.slug)), full = Object.fromEntries(med.map(m => [m.original_name, m.storage_path]));
  const ph = all.filter(i => ok.has(i.slug) && full[i.file]).map(i => { const [x, y, w, r, z] = mob ? i.m : i.d, th = media('hero/' + i.file.replace(/\.[^.]+$/, '') + '.webp');
    return `<a class="ph${i.f ? ' pol' : ''}" href="/post/${i.slug}" data-l style="left:${x}%;top:${y}%;width:${w}%;transform:rotate(${r}deg);z-index:${z}">${i.f ? `<span><img alt="" loading="lazy" decoding="async" src="${th}" onerror="this.onerror=null;this.src='${media(full[i.file])}'"></span>` : `<img alt="" loading="lazy" decoding="async" src="${th}" onerror="this.onerror=null;this.src='${media(full[i.file])}'">`}</a>`; }).join('');
  return `<section class="hero"><div class="stage">${ph}</div></section>`;
}
async function home() {
  meta('', '');
  const fs = (SET.featured && SET.featured.slugs) || [], intro = SET.intro;
  const [hero, latest, feat] = await Promise.all([heroHtml(), q(`posts?select=${LIST}&order=published_at.desc&limit=9`),
    fs.length ? q(`posts?select=${LIST}&slug=in.(${fs.join(',')})`) : []]);
  const fe = fs.map(sl => feat.find(p => p.slug === sl)).filter(Boolean);
  const paras = intro && intro.text ? intro.text.split(/\n\s*\n/) : [];
  A.className = '';
  A.innerHTML = `${hero}<div class="wide">
  ${paras.length ? `<section class="intro${intro.photo ? '' : ' nopic'}">${intro.photo ? `<div class="pic"><img alt="" src="${media(intro.photo)}" onerror="this.closest('.intro').classList.add('nopic');this.closest('.pic').remove()"></div>` : ''}<div lang="en">${paras.map(p => `<p>${esc(p)}</p>`).join('')}</div></section>` : ''}
  ${fe.length ? `<h2 class="sec" lang="en">A few stories to know me</h2><div class="feat">${tileHtml(fe[0], true)}<div class="side">${fe.slice(1, 4).map(p => tileHtml(p)).join('')}</div></div>` : ''}
  <h2 class="sec" lang="en">Latest entries</h2><div class="grid">${latest.map(p => tileHtml(p)).join('') || '<p class="meta">Chưa có bài công khai nào.</p>'}</div>
  <a class="more" href="/archive" data-l lang="en">Explore the archive →</a></div>`;
}
async function list(title, sub, base, extra, off = 0, into) {
  const { data, total } = await q(`posts?select=${LIST}&order=published_at.desc&limit=${N}&offset=${off}${extra}`, true);
  const html = data.map(card).join('') || (off ? '' : '<p class="meta">Không có bài phù hợp.</p>');
  if (into) { into.insertAdjacentHTML('beforeend', html); } else A.innerHTML = `<h1>${esc(title)}</h1><p class="meta">${sub} · ${total} bài</p><div id="L">${html}</div>`;
  const more = $('#more'); if (more) more.remove();
  if (off + N < total) { $('#L').insertAdjacentHTML('afterend', '<button class="btn" id="more">Xem thêm</button>'); $('#more').onclick = () => list(title, sub, base, extra, off + N, $('#L')); }
}
async function category(slug) {
  const c = CATS.find(x => x.slug === slug); if (!c) return notFound();
  meta(c.name, c.description); await list(c.name, `${esc(c.description || '')} · <span lang="ko">${esc(c.name_ko || '')}</span>`, '', `&category_id=eq.${c.id}`);
}
async function post(slug) {
  const r = await q(`posts?slug=eq.${encodeURIComponent(slug)}&select=*,categories(name,slug),post_tags(tags(slug,name)),media(*),post_parts(*,media(*))&media.order=position&post_parts.order=position&post_parts.media.order=position`);
  const p = r[0]; if (!p) return notFound();
  meta(p.title, p.body, p.cover_path && media(p.cover_path));
  const body = p.body.trim().split('\n'), hasTitle = body[0].trim() === (p.title || '').trim();
  A.innerHTML = `<div class="meta">${p.categories ? `<a href="/category/${p.categories.slug}" data-l>${esc(p.categories.name)}</a> · ` : ''}${date(p.published_at)}</div>
  <h1>${ko(p.title)}</h1><div class="body">${ko((hasTitle ? body.slice(1) : body).join('\n').trim())}</div>${mediaHtml(p.media)}
  ${(p.post_parts || []).map(t => `<div class="part"><div class="body">${ko(t.body)}</div>${mediaHtml(t.media)}</div>`).join('')}
  <div>${(p.post_tags || []).map(t => `<a class="tag" href="/archive?tag=${t.tags.slug}" data-l>#${esc(t.tags.slug)}</a>`).join('')}</div>
  ${p.threads_url ? `<p class="src"><a href="${esc(p.threads_url)}" target="_blank" rel="noopener">Xem bài gốc trên Threads ↗</a></p>` : ''}`;
}
async function archive() {
  meta('Archive', 'Tìm kiếm và lọc bài viết theo năm, tháng và tags.');
  const tags = await q('tags?select=slug,name&order=name'), sp = new URLSearchParams(location.search), yr = new Date().getFullYear();
  A.innerHTML = `<h1>Archive</h1><p><input id="s" placeholder="Tìm kiếm (Việt / English / 한국어)" value="${esc(sp.get('q') || '')}"> <select id="y"><option value="">Mọi năm</option>${Array.from({ length: yr - 2024 }, (_, i) => `<option>${2025 + i}</option>`).join('')}</select>
  <select id="m"><option value="">Mọi tháng</option>${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">Tháng ${i + 1}</option>`).join('')}</select></p>
  <div id="T">${tags.map(t => `<button class="tag${sp.get('tag') === t.slug ? ' on' : ''}" data-t="${t.slug}">#${esc(t.slug)}</button>`).join('')}</div><div id="R"></div>`;
  let tag = sp.get('tag') || '', timer;
  const run = () => {
    const s = $('#s').value.replace(/[*%"(),\\]/g, ' ').trim(), y = $('#y').value, m = $('#m').value; let ex = '';
    if (s) ex += `&or=(title.ilike."*${s}*",body.ilike."*${s}*")`;
    if (y) { const a = m ? new Date(Date.UTC(+y, m - 1, 1)) : new Date(Date.UTC(+y, 0, 1)), b = m ? new Date(Date.UTC(+y, +m, 1)) : new Date(Date.UTC(+y + 1, 0, 1)), f = d => encodeURIComponent(d.toISOString().slice(0, 10) + 'T00:00:00+07:00'); ex += `&published_at=gte.${f(a)}&published_at=lt.${f(b)}`; }
    const sel = tag ? 'post_tags!inner(tags!inner(slug)),' : ''; if (tag) ex += `&post_tags.tags.slug=eq.${encodeURIComponent(tag)}`;
    $('#R').innerHTML = '<div id="L"></div>'; list0(sel, ex);
  };
  const list0 = async (sel, ex, off = 0) => {
    const { data, total } = await q(`posts?select=${sel}${LIST}&order=published_at.desc&limit=${N}&offset=${off}${ex}`, true);
    $('#L').insertAdjacentHTML('beforeend', data.map(card).join('') || (off ? '' : '<p class="meta">Không có bài phù hợp.</p>'));
    const mb = $('#more'); if (mb) mb.remove();
    if (off + N < total) { $('#L').insertAdjacentHTML('afterend', '<button class="btn" id="more">Xem thêm</button>'); $('#more').onclick = () => list0(sel, ex, off + N); }
  };
  $('#s').oninput = () => { clearTimeout(timer); timer = setTimeout(run, 350); }; $('#y').onchange = $('#m').onchange = run;
  $('#T').onclick = e => { const t = e.target.dataset.t; if (!t) return; tag = tag === t ? '' : t; document.querySelectorAll('#T .tag').forEach(b => b.classList.toggle('on', b.dataset.t === tag)); run(); };
  run();
}
async function about() {
  meta('About Me', '');
  const r = await q('site_settings?key=eq.about&select=value').catch(() => []);
  A.innerHTML = `<h1>About Me</h1><div class="body">${ko((r[0] && r[0].value && r[0].value.text) || 'Trang giới thiệu — bạn sẽ tự viết trong trang quản trị.')}</div>`;
}
const notFound = () => { A.innerHTML = '<h1>404</h1><p class="meta">Không tìm thấy trang này.</p>'; };
async function route() {
  const path = decodeURIComponent(location.pathname.replace(/\/$/, '') || '/');
  try {
    await nav(path); window.scrollTo(0, 0); A.className = 'wrap';
    if (path === '/') await home(); else if (path.startsWith('/category/')) await category(path.slice(10)); else if (path.startsWith('/post/')) await post(path.slice(6));
    else if (path === '/archive') await archive(); else if (path === '/about') await about(); else notFound();
  } catch (e) { A.innerHTML = `<p class="meta">Không tải được dữ liệu (${esc(e.message)}). Thử tải lại trang.</p>`; }
}
document.addEventListener('click', e => { const a = e.target.closest('a[data-l]'); if (a && !e.metaKey && !e.ctrlKey) { e.preventDefault(); history.pushState(null, '', a.getAttribute('href')); route(); } });
addEventListener('popstate', route); matchMedia('(max-width:700px)').addEventListener('change', () => { if (location.pathname === '/') route(); }); route();
