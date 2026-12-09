import { SUPABASE_URL as U, SUPABASE_KEY as K } from './config.js';
const $ = s => document.querySelector(s), A = $('#app'), N = 20;
const LIST = 'id,slug,title,body,published_at,cover_path,categories(name,slug)';
const I = {
  vi: { home: 'Trang chủ', archive: 'Lưu trữ', about: 'Về mình', latest: 'Bài viết mới nhất', explore: 'Khám phá kho lưu trữ →', featured: 'Vài câu chuyện để hiểu mình', more: 'Xem thêm', search: 'Tìm kiếm (Việt / English / 한국어)', allY: 'Mọi năm', allM: 'Mọi tháng', month: 'Tháng', posts: 'bài', none: 'Chưa có bài công khai nào.', nomatch: 'Không có bài phù hợp.', orig: 'Xem bài gốc trên Threads ↗', notTr: 'Bài này chưa có bản dịch nên đang hiển thị bản tiếng Việt gốc.', auto: 'Bản dịch tự động', showOrig: 'Xem bản gốc', showTr: 'Xem bản dịch', like: 'Thích', share: 'Chia sẻ', copy: 'Sao chép liên kết', copied: 'Đã sao chép!', cm: 'Bình luận', yname: 'Tên của bạn', ycm: 'Viết bình luận…', send: 'Gửi', cmok: 'Cảm ơn bạn! Bình luận sẽ hiện sau khi mình duyệt.', ft: 'Bạn có muốn nhắn gì cho mình không?', fts: 'Một lời chào, một góp ý hay một câu chuyện nhỏ đều được chào đón nhé ♡', nph: 'Tên của bạn (không bắt buộc)', cph: 'Cách liên lạc để mình trả lời (không bắt buộc)', mph: 'Viết gì đó cho mình…', thx: 'Cảm ơn bạn! Mình đã nhận được tin nhắn ♡', err: 'Chưa gửi được, bạn thử lại sau nhé.', aboutEmpty: 'Mình sẽ cập nhật phần giới thiệu sớm nhé.', noload: 'Không tải được dữ liệu. Hãy thử tải lại trang.', pick: 'Bạn muốn xem trang web bằng ngôn ngữ nào?', pickS: 'Bài viết gốc bằng tiếng Việt, các ngôn ngữ khác là bản dịch tự động.', nf: 'Không tìm thấy trang này.' },
  en: { home: 'Home', archive: 'Archive', about: 'About me', latest: 'Latest entries', explore: 'Explore the archive →', featured: 'A few stories to know me', more: 'Load more', search: 'Search (Vietnamese / English / 한국어)', allY: 'All years', allM: 'All months', month: 'Month', posts: 'posts', none: 'No public posts yet.', nomatch: 'No matching posts.', orig: 'View the original on Threads ↗', notTr: 'This post has no translation yet, so the original Vietnamese is shown.', auto: 'Auto-translated', showOrig: 'Show original', showTr: 'Show translation', like: 'Like', share: 'Share', copy: 'Copy link', copied: 'Copied!', cm: 'Comments', yname: 'Your name', ycm: 'Write a comment…', send: 'Send', cmok: 'Thank you! Your comment will appear once I approve it.', ft: 'Would you like to leave me a message?', fts: 'A hello, a suggestion or a little story is always welcome ♡', nph: 'Your name (optional)', cph: 'How I can reach you (optional)', mph: 'Write something to me…', thx: 'Thank you! I got your message ♡', err: 'Could not send. Please try again later.', aboutEmpty: 'I will update this section soon.', noload: 'Could not load data. Please reload the page.', pick: 'Which language would you like to read this site in?', pickS: 'Posts are originally in Vietnamese; other languages are automatic translations.', nf: 'Page not found.' },
  ko: { home: '홈', archive: '아카이브', about: '소개', latest: '최신 글', explore: '아카이브 둘러보기 →', featured: '저를 알려주는 이야기', more: '더 보기', search: '검색 (베트남어 / English / 한국어)', allY: '전체 연도', allM: '전체 월', month: '월', posts: '개의 글', none: '공개된 글이 아직 없어요.', nomatch: '일치하는 글이 없어요.', orig: '스레드 원문 보기 ↗', notTr: '이 글은 아직 번역본이 없어 베트남어 원문을 보여드려요.', auto: '자동 번역', showOrig: '원문 보기', showTr: '번역 보기', like: '좋아요', share: '공유', copy: '링크 복사', copied: '복사됨!', cm: '댓글', yname: '이름', ycm: '댓글을 남겨 주세요…', send: '보내기', cmok: '감사합니다! 댓글은 확인 후 표시돼요.', ft: '저에게 하고 싶은 말이 있나요?', fts: '인사, 의견, 작은 이야기 모두 환영이에요 ♡', nph: '이름 (선택)', cph: '답장받을 연락처 (선택)', mph: '저에게 한마디 남겨 주세요…', thx: '감사합니다! 메시지를 받았어요 ♡', err: '전송하지 못했어요. 나중에 다시 시도해 주세요.', aboutEmpty: '소개는 곧 채울게요.', noload: '데이터를 불러오지 못했어요. 새로고침해 주세요.', pick: '어떤 언어로 보시겠어요?', pickS: '글은 원래 베트남어이며, 다른 언어는 자동 번역이에요.', nf: '페이지를 찾을 수 없어요.' } };
const CN = { 'korean-news': { vi: '5 phút đọc báo tiếng Hàn', en: '5-Minute Korean News', ko: '매일 5분 한국 뉴스' }, 'korean-knowledge': { vi: 'Kiến thức tiếng Hàn & Hàn Quốc', en: 'Korean & Korea Knowledge', ko: '한국어·한국 지식' }, 'exchange-diary': { vi: 'Nhật ký du học sinh trao đổi', en: 'Exchange Student Diary', ko: '교환학생 일기' }, 'life-experiences': { vi: 'Trải nghiệm & cuộc sống', en: 'Life & Experiences', ko: '일상과 경험' } };
let lang = localStorage.getItem('lang') || 'vi';
const t = k => (I[lang] && I[lang][k]) || I.vi[k], cn = c => (CN[c.slug] && CN[c.slug][lang]) || c.name;
const esc = s => (s || '').replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const ko = s => esc(s).replace(/([\u3131-\u318e\uac00-\ud7af]+(?:[ ]+[\u3131-\u318e\uac00-\ud7af]+)*)/g, '<span lang="ko">$1</span>');
const media = p => `${U}/storage/v1/object/public/media/${p}`;
const date = d => new Date(d).toLocaleDateString({ vi: 'vi-VN', en: 'en-US', ko: 'ko-KR' }[lang], { timeZone: 'Asia/Ho_Chi_Minh', day: 'numeric', month: 'long', year: 'numeric' });
const H = (x = {}) => ({ apikey: K, ...x });
async function q(path, count) { const r = await fetch(`${U}/rest/v1/${path}`, { headers: H(count ? { Prefer: 'count=exact' } : {}) }); if (!r.ok) throw new Error('HTTP ' + r.status); const data = await r.json(); return count ? { data, total: +((r.headers.get('content-range') || '/0').split('/')[1]) || 0 } : data; }
async function ins(table, row) { const r = await fetch(`${U}/rest/v1/${table}`, { method: 'POST', headers: H({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }), body: JSON.stringify(row) }); if (!r.ok && r.status !== 409) throw new Error('HTTP ' + r.status); }
function meta(title, desc, img) {
  document.title = title ? `${title} — Nữ` : 'Nữ — Learning, exploring and becoming';
  const set = (sel, attr, v) => { let e = $(sel); if (!e) { e = document.createElement('meta'); const [k, n] = sel.slice(5, -1).split('="'); e.setAttribute(k, n.replace('"', '')); document.head.appendChild(e); } e.setAttribute(attr, v); };
  const d = (desc || 'Nữ — Learning, exploring and becoming.').replace(/\s+/g, ' ').slice(0, 160);
  set('meta[name="description"]', 'content', d); set('meta[property="og:title"]', 'content', document.title); set('meta[property="og:description"]', 'content', d); if (img) set('meta[property="og:image"]', 'content', img);
  let c = $('link[rel=canonical]'); if (!c) { c = document.createElement('link'); c.rel = 'canonical'; document.head.appendChild(c); } c.href = location.origin + location.pathname;
}
const card = p => `<a class="item" href="/post/${p.slug}" data-l><div><div class="meta">${date(p.published_at)}${p.categories ? ' · ' + esc(cn(p.categories)) : ''}</div><h3>${ko(p.title)}</h3><p>${ko(p.body.replace(/\s+/g, ' ').slice(0, 200))}</p></div>${p.cover_path ? `<img class="th" loading="lazy" alt="" src="${media(p.cover_path)}">` : '<div class="pl"></div>'}</a>`;
const tile = (p, big) => `<a class="tile${big ? ' big' : ''}" href="/post/${p.slug}" data-l>${p.cover_path ? `<img loading="lazy" decoding="async" alt="" src="${media(p.cover_path)}">` : `<div class="noimg">${ko(p.body.slice(0, 140))}</div>`}<div class="meta">${date(p.published_at)}${p.categories ? ' · ' + esc(cn(p.categories)) : ''}</div><h3>${ko(p.title)}</h3><p>${ko(p.body.replace(/\s+/g, ' ').slice(0, big ? 220 : 130))}</p></a>`;
const mediaHtml = ms => ms && ms.length ? `<div class="gal">${ms.map(m => m.kind === 'video' ? `<video controls preload="metadata" playsinline src="${media(m.storage_path)}"></video>` : `<img loading="lazy" alt="${esc(m.alt || '')}" src="${media(m.storage_path)}">`).join('')}</div>` : '';
let CATS = [], SET = null;
function theme(th) { if (!th) return; const m = { bg: '--bg', ink: '--ink', mut: '--mut', accent: '--ol', soft: '--olb', ln: '--ln', paper: '--paper', cream: '--cream' }; for (const k in m) if (th[k]) document.documentElement.style.setProperty(m[k], th[k]); }
async function boot() { if (SET) return; const [c, st] = await Promise.all([q('categories?select=id,slug,name,name_ko,description&order=sort_order'), q('site_settings?select=key,value').catch(() => [])]); CATS = c; SET = Object.fromEntries(st.map(r => [r.key, r.value])); theme(SET.theme); }
function chrome(path) {
  document.documentElement.lang = lang;
  $('#lg').innerHTML = ['vi', 'en', 'ko'].map(l => `<button data-lang="${l}" class="${l === lang ? 'on' : ''}">${l.toUpperCase()}</button>`).join('');
  const links = [['/', t('home')], ...CATS.map(c => ['/category/' + c.slug, cn(c)]), ['/archive', t('archive')], ['/about', t('about')]];
  $('#nav').innerHTML = links.map(([h, l]) => `<a href="${h}" data-l class="${h === path || (h !== '/' && path.startsWith(h + '/')) ? 'on' : ''}">${esc(l)}</a>`).join('');
  const so = (SET.social && SET.social.links) || [];
  $('#ft').innerHTML = `<div class="box"><h3>${t('ft')}</h3><div>${t('fts')}</div><input id="mn" placeholder="${t('nph')}" maxlength="60"><input id="mc" placeholder="${t('cph')}" maxlength="120"><input class="hp" id="mh" tabindex="-1" autocomplete="off"><textarea id="mm" placeholder="${t('mph')}" maxlength="2000"></textarea><button class="btn pri" id="ms">${t('send')}</button><div id="mr"></div></div>
  ${so.length ? `<div class="so">${so.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.name)}</a>`).join('')}</div>` : ''}<div class="cp" lang="en">© ${new Date().getFullYear()} Nữ · Learning, exploring and becoming</div>`;
  $('#ms').onclick = async () => { const m = $('#mm').value.trim(), r = $('#mr'); if (!m) return; if ($('#mh').value) { r.textContent = t('thx'); return; } if (Date.now() - (+localStorage.getItem('msgAt') || 0) < 60000) { r.textContent = t('err'); return; }
    try { await ins('messages', { name: $('#mn').value.trim() || null, contact: $('#mc').value.trim() || null, message: m, lang }); localStorage.setItem('msgAt', Date.now()); $('#mm').value = ''; r.textContent = t('thx'); } catch (e) { r.textContent = t('err'); } };
}
function chooser() { const md = $('#md'); md.hidden = false; md.innerHTML = `<div class="c"><b style="font-size:20px">Chọn ngôn ngữ · Choose your language · 언어 선택</b><div>${I.vi.pickS}<br>${I.en.pickS}<br>${I.ko.pickS}</div><button data-pick="vi">Tiếng Việt</button><button data-pick="en">English</button><button data-pick="ko">한국어</button></div>`; }
async function heroHtml() {
  const mob = matchMedia('(max-width:700px)').matches, all = ((SET.hero && SET.hero.items) || []).filter(i => i.file && i.slug && (mob ? i.m : i.d));
  if (!all.length) return '';
  const [vis, med] = await Promise.all([q(`posts?select=slug&slug=in.(${all.map(i => i.slug).join(',')})`), q(`media?select=original_name,storage_path&original_name=in.(${all.map(i => i.file).join(',')})`)]);
  const ok = new Set(vis.map(v => v.slug)), full = Object.fromEntries(med.map(m => [m.original_name, m.storage_path]));
  const ph = all.filter(i => ok.has(i.slug) && full[i.file]).map(i => { const a = mob ? i.m : i.d, [x, y, w, r, z, hh, kd] = a, k = kd === undefined ? i.f : kd, th = media('hero/' + i.file.replace(/\.[^.]+$/, '') + '.webp');
    const img = `<img alt="" loading="lazy" decoding="async" src="${th}" onerror="this.onerror=null;this.src='${media(full[i.file])}'">`;
    return `<a class="ph${k === 1 ? ' pol' : k === 2 ? ' fl' : k === 3 ? ' tp' : ''}" href="/post/${i.slug}" data-l style="left:${x}%;top:${y}%;width:${w}%;${hh ? `height:${hh}%;` : ''}transform:rotate(${r}deg);z-index:${z}">${k === 1 ? `<span>${img}</span>` : img}</a>`; }).join('');
  return `<section class="hero"><div class="stage">${ph}</div></section>`;
}
async function home() {
  meta('', ''); const fs = (SET.featured && SET.featured.slugs) || [], intro = SET.intro;
  const [hero, latest, feat] = await Promise.all([heroHtml(), q(`posts?select=${LIST}&order=published_at.desc&limit=9`), fs.length ? q(`posts?select=${LIST}&slug=in.(${fs.join(',')})`) : []]);
  const fe = fs.map(sl => feat.find(p => p.slug === sl)).filter(Boolean), tx = intro && intro.text ? (typeof intro.text === 'string' ? intro.text : intro.text[lang] || intro.text.vi || '') : '', paras = tx ? tx.split(/\n\s*\n/) : [];
  A.className = '';
  A.innerHTML = `${hero}<div class="wide">${paras.length ? `<section class="intro">${paras.map(p => `<p>${ko(p)}</p>`).join('')}</section>` : ''}
  ${fe.length ? `<h2 class="sec">${t('featured')}</h2><div class="feat">${tile(fe[0], true)}<div class="side">${fe.slice(1, 4).map(p => tile(p)).join('')}</div></div>` : ''}
  <h2 class="sec">${t('latest')}</h2><div class="grid">${latest.map(p => tile(p)).join('') || `<p class="meta">${t('none')}</p>`}</div><a class="more" href="/archive" data-l>${t('explore')}</a></div>`;
}
async function list(title, sub, extra, off = 0, into) {
  const { data, total } = await q(`posts?select=${LIST}&order=published_at.desc&limit=${N}&offset=${off}${extra}`, true);
  const html = data.map(card).join('') || (off ? '' : `<p class="meta">${t('nomatch')}</p>`);
  if (into) into.insertAdjacentHTML('beforeend', html); else A.innerHTML = `<h1>${esc(title)}</h1><p class="meta">${sub} · ${total} ${t('posts')}</p><div id="L">${html}</div>`;
  const mb = $('#more'); if (mb) mb.remove();
  if (off + N < total) { $('#L').insertAdjacentHTML('afterend', `<button class="btn c" id="more">${t('more')}</button>`); $('#more').onclick = () => list(title, sub, extra, off + N, $('#L')); }
}
async function category(slug) { const c = CATS.find(x => x.slug === slug); if (!c) return notFound(); meta(cn(c), c.description); await list(cn(c), lang === 'vi' ? esc(c.description || '') : '', `&category_id=eq.${c.id}`); }
function cid() { let c = localStorage.getItem('cid'); if (!c) { c = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()); localStorage.setItem('cid', c); } return c; }
async function post(slug) {
  const r = await q(`posts?slug=eq.${encodeURIComponent(slug)}&select=*,categories(name,slug),post_tags(tags(slug,name)),media(*),post_parts(*,media(*))&media.order=position&post_parts.order=position&post_parts.media.order=position`);
  const p = r[0]; if (!p) return notFound();
  const tr = lang === 'vi' ? null : (await q(`translations?post_id=eq.${p.id}&lang=eq.${lang}&select=title,body`).catch(() => []))[0] || null;
  const render = useTr => { const ti = useTr ? (tr.title || p.title) : p.title, bd = useTr ? tr.body : p.body, lines = bd.trim().split('\n'), dup = lines[0].trim() === (ti || '').trim();
    meta(ti, bd, p.cover_path && media(p.cover_path));
    A.innerHTML = `<div class="meta">${p.categories ? `<a href="/category/${p.categories.slug}" data-l>${esc(cn(p.categories))}</a> · ` : ''}${date(p.published_at)}</div><h1>${ko(ti)}</h1>
    ${lang !== 'vi' ? `<p class="note">${tr ? `${t('auto')} · <a href="#" id="tg">${useTr ? t('showOrig') : t('showTr')}</a>` : t('notTr')}</p>` : ''}
    <div class="body">${ko((dup ? lines.slice(1) : lines).join('\n').trim())}</div>${mediaHtml(p.media)}${(p.post_parts || []).map(x => `<div class="part"><div class="body">${ko(x.body)}</div>${mediaHtml(x.media)}</div>`).join('')}
    <div>${(p.post_tags || []).map(x => `<a class="tag" href="/archive?tag=${x.tags.slug}" data-l>#${esc(x.tags.slug)}</a>`).join('')}</div>${p.threads_url ? `<p class="src"><a href="${esc(p.threads_url)}" target="_blank" rel="noopener">${t('orig')}</a></p>` : ''}<div id="ac"></div>`;
    const tg = $('#tg'); if (tg) tg.onclick = e => { e.preventDefault(); render(!useTr); }; actions(p); };
  render(!!tr);
}
async function actions(p) {
  const c = cid(), url = location.href.split('#')[0];
  const [lk, mine, cms] = await Promise.all([q(`post_likes?post_id=eq.${p.id}&select=client&limit=1`, true).catch(() => ({ total: 0 })), q(`post_likes?post_id=eq.${p.id}&client=eq.${c}&select=client`).catch(() => []), q(`comments?post_id=eq.${p.id}&status=eq.approved&select=name,body,created_at&order=created_at`).catch(() => [])]);
  let n = lk.total, liked = mine.length > 0;
  const box = $('#ac'); if (!box) return;
  box.className = 'act';
  box.innerHTML = `<button class="btn" id="lk">${liked ? '♥' : '♡'} ${t('like')} (<span id="ln">${n}</span>)</button><button class="btn" id="cp">${t('copy')}</button><a class="btn" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}">Facebook</a><a class="btn" target="_blank" rel="noopener" href="https://www.threads.com/intent/post?text=${encodeURIComponent(url)}">Threads</a>
  <h3 style="margin:24px 0 6px">${t('cm')} (${cms.length})</h3>${cms.map(m => `<div class="cm"><b>${esc(m.name || '…')}</b> <span class="meta">${date(m.created_at)}</span><div>${ko(m.body)}</div></div>`).join('')}
  <p><input id="cn" placeholder="${t('yname')}" maxlength="60"></p><p><textarea id="cb" placeholder="${t('ycm')}" maxlength="1000"></textarea></p><button class="btn pri" id="cs">${t('send')}</button> <span id="cr" class="meta"></span>`;
  $('#lk').onclick = async () => { if (liked) return; liked = true; try { await ins('post_likes', { post_id: p.id, client: c }); n++; $('#ln').textContent = n; $('#lk').firstChild.textContent = '♥ ' + t('like') + ' ('; $('#lk').firstChild.textContent = '♥ ' + t('like') + ' ('; } catch (e) { liked = false; } };
  $('#cp').onclick = async () => { try { if (navigator.share) await navigator.share({ url, title: p.title }); else { await navigator.clipboard.writeText(url); $('#cp').textContent = t('copied'); } } catch (e) { } };
  $('#cs').onclick = async () => { const b = $('#cb').value.trim(); if (!b) return; try { await ins('comments', { post_id: p.id, name: $('#cn').value.trim() || null, body: b, status: 'pending' }); $('#cb').value = ''; $('#cr').textContent = t('cmok'); } catch (e) { $('#cr').textContent = t('err'); } };
}
async function archive() {
  meta(t('archive'), ''); const tags = await q('tags?select=slug,name&order=name'), sp = new URLSearchParams(location.search), yr = new Date().getFullYear();
  A.innerHTML = `<h1>${t('archive')}</h1><p><input id="s" placeholder="${t('search')}" value="${esc(sp.get('q') || '')}"> <select id="y"><option value="">${t('allY')}</option>${Array.from({ length: yr - 2024 }, (_, i) => `<option>${2025 + i}</option>`).join('')}</select> <select id="m"><option value="">${t('allM')}</option>${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${t('month')} ${i + 1}</option>`).join('')}</select></p>
  <div id="T">${tags.map(x => `<button class="tag${sp.get('tag') === x.slug ? ' on' : ''}" data-t="${x.slug}">#${esc(x.slug)}</button>`).join('')}</div><div id="R"></div>`;
  let tag = sp.get('tag') || '', timer;
  const go = async (sel, ex, off = 0) => { const { data, total } = await q(`posts?select=${sel}${LIST}&order=published_at.desc&limit=${N}&offset=${off}${ex}`, true);
    $('#L').insertAdjacentHTML('beforeend', data.map(card).join('') || (off ? '' : `<p class="meta">${t('nomatch')}</p>`)); const mb = $('#more'); if (mb) mb.remove();
    if (off + N < total) { $('#L').insertAdjacentHTML('afterend', `<button class="btn c" id="more">${t('more')}</button>`); $('#more').onclick = () => go(sel, ex, off + N); } };
  const run = () => { const s = $('#s').value.replace(/[*%"(),\\]/g, ' ').trim(), y = $('#y').value, m = $('#m').value; let ex = '';
    if (s) ex += `&or=(title.ilike."*${s}*",body.ilike."*${s}*")`;
    if (y) { const a = m ? new Date(Date.UTC(+y, m - 1, 1)) : new Date(Date.UTC(+y, 0, 1)), b = m ? new Date(Date.UTC(+y, +m, 1)) : new Date(Date.UTC(+y + 1, 0, 1)), f = d => encodeURIComponent(d.toISOString().slice(0, 10) + 'T00:00:00+07:00'); ex += `&published_at=gte.${f(a)}&published_at=lt.${f(b)}`; }
    const sel = tag ? 'post_tags!inner(tags!inner(slug)),' : ''; if (tag) ex += `&post_tags.tags.slug=eq.${encodeURIComponent(tag)}`; $('#R').innerHTML = '<div id="L"></div>'; go(sel, ex); };
  $('#s').oninput = () => { clearTimeout(timer); timer = setTimeout(run, 350); }; $('#y').onchange = $('#m').onchange = run;
  $('#T').onclick = e => { const x = e.target.dataset.t; if (!x) return; tag = tag === x ? '' : x; document.querySelectorAll('#T .tag').forEach(b => b.classList.toggle('on', b.dataset.t === tag)); run(); }; run();
}
async function about() { meta(t('about'), ''); const tx = SET.intro && SET.intro.text ? (typeof SET.intro.text === 'string' ? SET.intro.text : SET.intro.text[lang] || SET.intro.text.vi) : ''; A.innerHTML = `<h1>${t('about')}</h1><div class="body">${tx ? ko(tx) : t('aboutEmpty')}</div>`; }
const notFound = () => { A.innerHTML = `<h1>404</h1><p class="meta">${t('nf')}</p>`; };
async function route() {
  const path = decodeURIComponent(location.pathname.replace(/\/$/, '') || '/');
  try {
    await boot(); chrome(path); window.scrollTo(0, 0); A.className = 'wrap';
    if (path === '/') await home(); else if (path.startsWith('/category/')) await category(path.slice(10)); else if (path.startsWith('/post/')) await post(path.slice(6)); else if (path === '/archive') await archive(); else if (path === '/about') await about(); else notFound();
  } catch (e) { A.className = 'wrap'; A.innerHTML = `<p class="meta">${t('noload')} (${esc(e.message)})</p>`; }
}
document.addEventListener('click', e => {
  const l = e.target.closest('[data-lang]'); if (l) { lang = l.dataset.lang; localStorage.setItem('lang', lang); return route(); }
  const pk = e.target.closest('[data-pick]'); if (pk) { lang = pk.dataset.pick; localStorage.setItem('lang', lang); $('#md').hidden = true; return route(); }
  const a = e.target.closest('a[data-l]'); if (a && !e.metaKey && !e.ctrlKey) { e.preventDefault(); history.pushState(null, '', a.getAttribute('href')); route(); } });
addEventListener('popstate', route); matchMedia('(max-width:700px)').addEventListener('change', () => { if (location.pathname === '/') route(); });
if (!localStorage.getItem('lang')) chooser(); route();
