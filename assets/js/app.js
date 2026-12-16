/* مكتبة الشيخ عاصم القريوتي — الواجهة (ملفات ثابتة تعمل على GitHub Pages) */
const S = window.SITE || {};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const AR = "٠١٢٣٤٥٦٧٨٩";
const arD = s => String(s).replace(/\d/g, d => AR[d]);
const arN = n => Number(n).toLocaleString("ar-EG");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- icons ---------- */
const P = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M8 7h8"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  minbar: '<path d="M4 21h16M6 21V10l6-6 6 6v11"/><path d="M10 21v-5h4v5"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m14 6 4 4"/>',
  play: '<path d="M8 5.5v13l11-6.5-11-6.5Z"/>',
  clip: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3V9Z"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  audio: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  file: '<path d="M6 3h8l5 5v13H6V3Z"/><path d="M14 3v5h5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  send: '<path d="M21 3 3 10.5l7 2.5 2.5 7L21 3Z"/><path d="m10 13 4-4"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2Z"/><path d="M10 21h4"/>',
  arrow: '<path d="M15 6l-6 6 6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
  timeline: '<path d="M12 3v18"/><circle cx="12" cy="7" r="2.5"/><circle cx="12" cy="17" r="2.5"/><path d="M14.5 7H20M4 17h5.5"/>',
  next: '<path d="M9 6l6 6-6 6"/>',
  home: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1v-9.5Z"/>',
  playc: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l5.5-3.5L10 8.5Z"/>',
  library: '<path d="M5 4v16M9.5 4v16"/><path d="m13.5 5.2 3.9-1 3.6 15.6-3.9 1L13.5 5.2Z"/>',
  xlogo: '<path d="M4 4l16 16M20 4 4 20"/>',
  fb: '<path d="M14.5 8H17V4.2h-2.8A4.2 4.2 0 0 0 10 8.4V11H7v3.8h3V21h4v-6.2h3l.6-3.8H14V8.9c0-.5.4-.9.9-.9Z"/>'
};
const ico = (n, cls = "i") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ""}</svg>`;

/* ---------- store ---------- */
const KEY = "qaryuti:v1";
const store = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} };
store.heard ||= {};

/* ---------- dates ---------- */
const parseDate = s => { if (!s) return null; const [y, m, d] = String(s).split("-").map(Number); return new Date(y, (m || 1) - 1, d || 1, 12); };
const mk = o => { try { return new Intl.DateTimeFormat(o[0], o[1]); } catch { return new Intl.DateTimeFormat("ar", o[1]); } };
const fH = mk(["ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long", year: "numeric" }]);
const fHy = mk(["ar-SA-u-ca-islamic-umalqura-nu-arab", { year: "numeric" }]);
const fG = mk(["ar-EG-u-nu-arab", { day: "numeric", month: "long", year: "numeric" }]);
const fGd = mk(["ar-EG-u-nu-arab", { day: "numeric" }]);
const fGm = mk(["ar-EG-u-nu-arab", { month: "long" }]);
const hijri = d => { try { return fH.format(d).replace(/\s*هـ$/, "") + " هـ"; } catch { return ""; } };
const hYear = d => { try { return fHy.format(d).replace(/\s*هـ$/, ""); } catch { return ""; } };
const secs = dur => !dur ? 0 : String(dur).split(":").map(Number).reduce((a, b) => a * 60 + b, 0);
const hours = list => Math.round(list.reduce((a, it) => a + secs(it.dur), 0) / 3600);

/* ---------- data model ---------- */
const CATS = S.categories || [];
const CAT = Object.fromEntries(CATS.map(c => [c.id, c]));
const KIND = { lesson: "درس", course: "دورة", program: "حلقة", khutbah: "خطبة جمعة", lecture: "محاضرة", clip: "مقطع" };
/* مكتبة يوتيوب (data/youtube.js — تُحدَّث تلقائيًا من القناة) */
const Y = window.YT || {}, YV = Y.videos || {}, YL = Y.lib || {};
const fmtDur = t => { if (!t) return ""; const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), x = t % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0"); };
const TOPICS = YL.topics || [], TOPIC = Object.fromEntries(TOPICS.map(t => [t.id, t])), TOPIC_OF = YL.topic_of || {};
const ytItem = id => YV[id] && { id, title: YV[id].t, date: YV[id].d, dur: fmtDur(YV[id].s), short: !!YV[id].sh, desc: YV[id].x || "", topic: TOPIC_OF[id], src: YV[id].ext || "", media: { type: "youtube", id } };
const ytSeries = k => (YL.series || []).filter(s => s.kind === k).map(s => ({ ...s, lessons: s.items.map(ytItem).filter(Boolean) }));
const ytList = k => (YL[k] || []).map(ytItem).filter(Boolean);
const LESSON_KIND = { book: "lesson", course: "course", program: "program" };
const series = (list, kind) => (list || []).map(s => {
  const lessons = (s.lessons || []).map((l, i) => ({ ...l, id: l.id || `${s.id}-${i + 1}`, kind: LESSON_KIND[kind], parent: s.id, _d: parseDate(l.date) }));
  const ds = lessons.map(l => l._d).filter(Boolean).sort((a, b) => a - b);
  return { ...s, type: kind, lessons, _first: ds[0], _last: ds[ds.length - 1] };
}).filter(s => s.lessons.length);
/* شروح الكتب المرئية والدورات: سلاسل دروس تظهر في «البرامج»؛ أما «الكتب» فمؤلفات الشيخ نفسه (S.works) */
const SHUROH = series([...(S.books || []), ...ytSeries("book")], "program").map(s => ({ ...s, sharh: true })).sort((a, b) => b.lessons.length - a.lessons.length);
const WTYPES = ["تأليف", "بحث محكّم", "تحقيق", "تقديم ومراجعة"];
/* ملف الكتاب في href (مسار داخل المستودع أو رابط كامل، مثل Cloudflare R2)؛ و pdf اسمه القديم */
const BOOKS = (S.works || []).map((w, i) => typeof w === "string" ? { id: "w" + (i + 1), title: w, type: "تأليف" } : { id: w.id || "w" + (i + 1), type: "تأليف", ...w, file: w.href || w.pdf || "" });
const COURSES = [];   // الدورات صارت ضمن البرامج
const PROGS = series([...ytSeries("program"), ...(S.courses || []), ...ytSeries("course")], "program").sort((a, b) => (b._last || 0) - (a._last || 0));
const PROGRAMS = [...SHUROH, ...PROGS];
const SERIES = Object.fromEntries(PROGRAMS.map(s => [s.id, s]));
const singles = (list, kind) => (list || []).map(x => ({ ...x, kind, _d: parseDate(x.date) })).sort((a, b) => (b._d || 0) - (a._d || 0));
const KHUTAB = singles([...(S.khutab || []), ...ytList("khutab")], "khutbah");
const LECTURES = singles([...(S.lectures || []), ...ytList("lectures")], "lecture");
const CLIPS = singles([...(S.clips || []), ...ytList("clips")], "clip");
const ALL = PROGRAMS.flatMap(s => s.lessons).concat(KHUTAB, LECTURES, CLIPS).sort((a, b) => (b._d || 0) - (a._d || 0));
const BY_ID = Object.fromEntries(ALL.map(it => [it.id, it]));
const ART = window.ART || { cats: [], posts: [] };
const POSTS = [...(S.blog || []), ...(ART.posts || [])].map(p => ({ ...p, title: p.title || p.t, body: p.body || p.b || [], _d: parseDate(p.date || p.d) })).sort((a, b) => (b._d || 0) - (a._d || 0));
const PCATS = (ART.cats || []).map(c => ({ ...c, n: POSTS.filter(p => p.cat === c.id).length })).filter(c => c.n);
const PCAT = Object.fromEntries(PCATS.map(c => [c.id, c]));

/* ---------- shared pieces ---------- */
const titleOf = it => it.parent ? SERIES[it.parent]?.title + " — " + it.title : it.title;
const isNew = it => it._d && (Date.now() - it._d) / 864e5 < 8;
const mediaBtn = it => {
  const m = { youtube: ["video", "مرئي"], audio: ["audio", "صوتي"], pdf: ["file", "قراءة"], link: ["link", "رابط"] }[it.media?.type] || ["arrow", "تفاصيل"];
  return `<a class="btn" href="#/lesson/${esc(it.id)}">${ico(m[0])}<span>${m[1]}</span></a>`;
};
const hl = (txt, q) => {
  const e = esc(txt); if (!q) return e;
  const n = esc(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return e.replace(new RegExp(n, "gi"), m => `<mark>${m}</mark>`);
};
const norm = s => (s || "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").toLowerCase();
/* بحث مرن: كل كلمة تُطابَق بلا «ال» وحروف العطف والجر الملتصقة، وتكفي مطابقة جذع الكلمة */
const qWords = q => norm(q).split(/\s+/).map(w => w.replace(/^(و|ف|ب|ل|ك)?(ال|لل)/, "")).filter(w => w.length > 1);
const matches = (text, ws) => { const t = norm(text); return ws.every(w => t.includes(w)); };
function row(it, { chip = true, q = "", plain = false, thumb = false } = {}) {
  const sr = it.parent && SERIES[it.parent], heard = !!store.heard[it.id];
  const label = hl(it.title, q);
  return `<li class="row${heard ? " heard" : ""}" data-id="${esc(it.id)}">
    <button class="mk" type="button" data-heard="${esc(it.id)}" aria-pressed="${heard}" aria-label="علِّم «${esc(titleOf(it))}» كمسموع" title="علِّم كمسموع">${ico("check")}</button>
    ${thumb && it.media?.type === "youtube" ? `<span class="r-th"><img src="https://i.ytimg.com/vi/${encodeURIComponent(it.media.id)}/mqdefault.jpg" alt="" loading="lazy">${it.dur ? `<span class="vc-d" dir="ltr">${arD(it.dur)}</span>` : ""}</span>` : ""}
    <div class="rb">
      <a class="rt" href="#/lesson/${esc(it.id)}">${label}</a>
      <div class="rm">${!it.parent ? `<span class="rk">${KIND[it.kind]}</span>` : ""}${it._d ? `<span>${hijri(it._d)}</span><span>${fG.format(it._d)}</span>` : ""}${it.dur ? `<span class="rdur" dir="ltr">${arD(it.dur)}</span>` : ""}${isNew(it) ? `<span class="new">جديد</span>` : ""}</div>
      ${chip && sr ? `<div class="rc"><a class="chip" href="#/${sr.type}/${esc(sr.id)}">${ico(sr.sharh ? "book" : "clip")}${esc(sr.title)}</a></div>` : ""}
    </div>
    <span class="ra" aria-hidden="true">${ico("arrow")}</span>
  </li>`;
}
function cover(s) {
  if (s.type === "program" && !s.sharh) return `<span class="cover thumb"><img src="https://i.ytimg.com/vi/${esc(s.lessons[0].id)}/hqdefault.jpg" alt="" loading="lazy"></span>`;
  if (s.type === "course") return `<span class="cover" style="--c:#2A2416">${s.cover ? `<img src="${esc(s.cover)}" alt="" loading="lazy">` : `<span class="cc">دورة علمية</span><span class="ct">${esc(s.title)}</span>${s.place ? `<span class="ca">${esc(s.place)}</span>` : ""}`}</span>`;
  const c = CAT[s.cat];
  return `<span class="cover" style="--c:${esc(c?.color || "#1E4A78")}">${s.cover ? `<img src="${esc(s.cover)}" alt="" loading="lazy">` : `<span class="cc">${esc(c?.title || "")}</span><span class="ct">${esc(s.title)}</span>${s.author ? `<span class="ca">${esc(s.author)}</span>` : ""}`}</span>`;
}
const yearSpan = s => s._first ? (s._first.getFullYear() === s._last.getFullYear() ? arN(s._first.getFullYear()).replace(/٬/g, "") : `${arD(s._first.getFullYear())}–${arD(s._last.getFullYear())}`) : "";
const nEps = n => `${arN(n)} ${n === 1 ? "حلقة" : n === 2 ? "حلقتان" : n <= 10 ? "حلقات" : "حلقة"}`;
const nUnits = s => s.type === "program" && !s.sharh ? nEps(s.lessons.length) : nSessions(s.lessons.length);
const nSessions = n => `${arN(n)} ${n === 1 ? "مجلس" : n === 2 ? "مجلسان" : n <= 10 ? "مجالس" : "مجلسًا"}`;
const unitWord = (s, n = s.lessons.length) => s.type === "program" && !s.sharh ? (n === 1 ? "حلقة" : n === 2 ? "حلقتان" : n <= 10 ? "حلقات" : "حلقة") : (n === 1 ? "مجلس" : n === 2 ? "مجلسان" : n <= 10 ? "مجالس" : "مجلسًا");
/* صورة السلسلة: أول درس مرئي فيها */
const sThumb = (s, q = "hqdefault") => { const l = s.lessons.find(x => x.media?.type === "youtube"); return l ? `https://i.ytimg.com/vi/${encodeURIComponent(l.media.id)}/${q}.jpg` : ""; };
const pcard = s => {
  const th = sThumb(s), h = hours(s.lessons);
  return `<a class="pc" href="#/program/${esc(s.id)}"><span class="pc-th">${th ? `<img src="${th}" alt="" loading="lazy">` : `<span class="pc-ph">${esc(s.title)}</span>`}<span class="pc-tag">${s.sharh ? "شرح كتاب" : "برنامج"}</span></span>
    <span class="pc-b"><b class="pc-t">${esc(s.title)}</b>${s.author ? `<span class="pc-a">${ico("pen")}${esc(s.author)}</span>` : ""}
    <span class="pc-s"><span>${ico("layers")}${nUnits(s)}</span>${h ? `<span>${ico("clock")}${arN(h)} ساعة</span>` : ""}${s._first ? `<span>${ico("cal")}${yearSpan(s)}</span>` : ""}</span></span></a>`;
};
const bcard = pcard;
/* مقطع مرئي: صورة ومدة وعنوان */
const vcard = it => `<a class="vc" href="#/lesson/${esc(it.id)}"><span class="vc-th"><img src="https://i.ytimg.com/vi/${encodeURIComponent(it.media.id)}/mqdefault.jpg" alt="" loading="lazy"><span class="vc-p">${ico("play")}</span>${it.dur ? `<span class="vc-d" dir="ltr">${arD(it.dur)}</span>` : ""}</span>
  <span class="vc-t">${esc(it.title)}</span><span class="vc-m">${it.parent && SERIES[it.parent] ? esc(SERIES[it.parent].title) : KIND[it.kind]}${it._d ? " · " + fG.format(it._d) : ""}</span></a>`;
/* أغلفة مؤلفات الشيخ: لون ثابت لكل كتاب (من معرّفه) */
const WPAL = [["#0E3550", "#1F6489"], ["#0F3A3F", "#276B6E"], ["#3A231C", "#7A4634"], ["#2C3120", "#5D6537"], ["#28203D", "#574A80"], ["#3B1E27", "#7C3A4B"], ["#16293F", "#35577F"], ["#3A2F14", "#7A6328"]];
const WBY = { "تحقيق": "تحقيق: عاصم القريوتي", "تقديم ومراجعة": "تقديم: عاصم القريوتي" };
const wcover = b => { const [a, c] = WPAL[[...String(b.id)].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7) % WPAL.length]; return `<span class="bcov" style="--c1:${a};--c2:${c}" aria-hidden="true"><span class="bl">${esc(b.type)}</span><span class="bt">${esc(b.title)}</span><span class="ba">${WBY[b.type] || "عاصم القريوتي"}</span></span>`; };
const wcard = b => {
  const inner = `${wcover(b)}<span class="wk-t">${esc(b.title)}</span><span class="wk-m"><span class="wk-type">${esc(b.type)}</span>${b.note ? `<span>${esc(b.note)}</span>` : ""}</span>${b.file ? `<span class="wk-r">${ico("file")}اقرأه</span>` : ""}`;
  return b.file ? `<a class="wk" href="#/read/${esc(b.id)}">${inner}</a>` : `<div class="wk">${inner}</div>`;
};
const pad2 = n => arD(String(n).padStart(2, "0"));
const ccard = c => `<a class="ccard" href="#/course/${esc(c.id)}">${cover(c)}<span class="cbody"><span class="c-pre">${esc(c.book || "دورة علمية")}</span><span class="c-t">${esc(c.title)}</span>
  ${c.place ? `<span class="c-m">${ico("pin")}${esc(c.place)}</span>` : ""}${c._first ? `<span class="c-m">${ico("cal")}${fG.format(c._first)}${+c._last !== +c._first ? " – " + fG.format(c._last) : ""}</span>` : ""}<span class="c-m">${nSessions(c.lessons.length)}</span></span></a>`;

function groupByYear(items, desc = true) {
  const g = new Map();
  items.forEach(it => { const y = it._d ? it._d.getFullYear() : 0; if (!g.has(y)) g.set(y, []); g.get(y).push(it); });
  return [...g.entries()].sort((a, b) => desc ? b[0] - a[0] : a[0] - b[0]);
}
function yearGroups(items, opts = {}, desc = true) {
  return groupByYear(items, desc).map(([y, list]) => {
    const hs = [...new Set(list.map(it => it._d && hYear(it._d)).filter(Boolean))].sort();
    return `<section class="ygrp" id="y-${y}"><div class="ygrp-h"><b>${y ? arD(y) : "بلا تاريخ"}</b>${hs.length ? `<span>${hs.length > 1 ? hs[0] + "–" + hs[hs.length - 1] : hs[0]} هـ</span>` : ""}<small>${arN(list.length)} ${list.length > 10 ? "مادةً" : "مواد"}</small></div>
      <ol class="rows">${list.map(it => row(it, opts)).join("")}</ol></section>`;
  }).join("");
}

/* ---------- view plumbing ---------- */
let cleanups = [];
const onCleanup = f => cleanups.push(f);
const V = h => { $("#view").innerHTML = h; };
const crumbNav = crumbs => `<nav class="crumb" aria-label="مسار"><a href="#/">الرئيسية</a>${crumbs.map(([h, t]) => `<span class="sep" aria-hidden="true">›</span><a href="${h}">${esc(t)}</a>`).join("")}</nav>`;
function pageHead(title, desc, crumbs = [], extra = "") {
  return `<header class="page-h${String(title).length > 34 ? " long" : ""}"><div class="wrap">
    ${crumbNav(crumbs)}
    <h1>${esc(title)}</h1>${desc ? `<p>${desc}</p>` : ""}${extra}</div></header>`;
}
/* شريط بطاقات أفقي بأزرار وعدّاد «٠١ / ١٤» */
function carousels(root = document) {
  $$("[data-car]", root).forEach(c => {
    const tr = $(".car-track", c), n = $(".car-n", c);
    const step = () => { const it = tr.firstElementChild; return it ? it.getBoundingClientRect().width + (parseFloat(getComputedStyle(tr).columnGap) || 0) : 1; };
    const upd = () => { const tot = tr.children.length; if (n) n.textContent = `${pad2(Math.min(tot, Math.round(Math.abs(tr.scrollLeft) / step()) + 1))} / ${pad2(tot)}`; };
    $(".car-prev", c)?.addEventListener("click", () => tr.scrollBy({ left: step(), behavior: reduced ? "auto" : "smooth" }));
    $(".car-next", c)?.addEventListener("click", () => tr.scrollBy({ left: -step(), behavior: reduced ? "auto" : "smooth" }));
    tr.addEventListener("scroll", upd, { passive: true });
    c._upd = upd; upd();
  });
}
const carCtl = () => `<div class="car-ctl"><button class="ib car-prev" type="button" aria-label="السابق">${ico("next")}</button><span class="car-n" aria-hidden="true"></span><button class="ib car-next" type="button" aria-label="التالي">${ico("arrow")}</button></div>`;
/* ظهور العناصر تدريجيًا عند التمرير */
const rvIO = "IntersectionObserver" in window && !reduced ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rvIO.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" }) : null;
if (rvIO) document.documentElement.classList.add("js-rv");
const reveal = () => $$(".rv:not(.in)").forEach(el => rvIO ? rvIO.observe(el) : el.classList.add("in"));

/* ---------- home ---------- */
function viewHome() {
  const p = S.person || {}, a = S.about || {}, cv = S.cv || [];
  const vids = ALL.filter(x => x.media?.type === "youtube" && !x.short);
  const marq = (S.sayings || []).map(q => `<q class="say">${esc(q.t)}<cite>${esc(q.by || "")}</cite></q><i aria-hidden="true">❁</i>`).join("");
  const tabs = [["shuroh", "شروح الكتب", SHUROH], ["progs", "البرامج والدورات", PROGS]].filter(t => t[2].length);
  const intro = (a.paragraphs || [])[0] || p.lede || "";
  const ups = (S.upcoming || []).map(u => {
    const d = parseDate(u.date), e = parseDate(u.end), days = d ? Math.ceil((d - Date.now()) / 864e5) : null;
    return `<a class="ucard" href="${esc(u.href || "#/")}"><span class="u-date">${d ? `<b>${fGd.format(d)}</b><span>${fGm.format(d)}</span>` : ""}</span>
      <span class="u-body"><span class="u-pre">${esc(u.pre || "")}</span><span class="u-t">${esc(u.title)}</span>
      ${u.place ? `<span class="u-m">${ico("pin")}${esc(u.place)}</span>` : ""}${d ? `<span class="u-m">${ico("cal")}${fG.format(d)}${e ? " – " + fG.format(e) : ""}</span>` : ""}
      ${days != null && days >= 0 ? `<span class="u-c">بعد ${arN(days)} يومًا</span>` : ""}</span></a>`;
  }).join("");
  const books = [...BOOKS].sort((x, y) => !!y.file - !!x.file).slice(0, 16);
  const stats = [[ALL.length, "تسجيلًا"], [hours(ALL), "ساعة"], [PROGRAMS.length, "سلسلة وبرنامجًا"], [LECTURES.length + KHUTAB.length, "محاضرة وخطبة"]];
  const tops = TOPICS.map(t => [t, ALL.filter(x => x.topic === t.id).length]).filter(([, n]) => n).sort((x, y) => y[1] - x[1]).slice(0, 7);
  const ms = (S.cv || []).filter(e => /[0-9٠-٩]/.test(e.year || "")).slice(0, 4);
  V(`
  <section class="hm-hero on-night">
    <div class="hero-c wrap">
      <div class="h-txt">
        ${p.pre ? `<p class="h-pre">${esc(p.pre)}</p>` : ""}
        <h1 class="h-name">${esc(p.name || "")}</h1>
        ${p.cred ? `<p class="h-cred">${esc(p.cred)}</p>` : ""}
        ${p.role ? `<p class="h-role">${ico("cap")}${esc(p.role)}</p>` : ""}
        <div class="h-act"><a class="btn-acc" href="#/about">${ico("user")}نبذة عن الشيخ</a><a class="glass" href="#/programs"><span class="dl" aria-hidden="true"></span>تصفّح البرامج</a></div>
      </div>
      ${p.photo ? `<figure class="h-pic"><img class="cut" src="${esc(p.photo)}" alt="${esc((p.pre ? p.pre + " " : "") + (p.name || ""))}" fetchpriority="high"></figure>` : ""}
    </div>
    ${marq ? `<div class="h-band"><div class="marq"><div class="marq-in">${marq}</div><div class="marq-in" aria-hidden="true" inert>${marq}</div></div></div>` : ""}
  </section>

  <section class="hm-about">
    <span class="wm" aria-hidden="true">السنة النبوية</span>
    <div class="wrap ab-c rv">
      <h2 class="h-xl">عن الشيخ:</h2>
      ${intro ? `<p class="ab-t">${esc(intro)}</p>` : ""}
      ${ms.length ? `<ol class="ab-ms">${ms.map(e => `<li><b>${esc(e.year)}</b><span>${esc(e.title)}</span>${e.place ? `<small>${esc(e.place)}</small>` : ""}</li>`).join("")}</ol>` : ""}
      <div class="ab-act"><a class="glass" href="#/about"><span class="dl" aria-hidden="true"></span>السيرة الذاتية كاملة</a>${BOOKS.length ? `<a class="glass" href="#/books">${ico("library")}مؤلفاته وتحقيقاته</a>` : ""}</div>
    </div>
  </section>

  ${tabs.length ? `<section class="hm-progs on-night">
    <div class="wrap">
      <div class="sh rv"><p class="eyebrow">المكتبة المرئية</p><h2 class="h-xl">البرامج العلمية</h2>
        <p class="lead">شروح الشيخ لكتب أهل العلم مجلسًا مجلسًا، وبرامجه ودوراته المرئية، مرتبةً في سلاسل يسهل متابعتها.</p>
        <div class="sh-row"><div class="tabs" id="ptabs">${tabs.map(([k, t, l], i) => `<button class="pill" type="button" data-tab="${k}" aria-pressed="${i === 0}">${t} <span class="n">${arN(l.length)}</span></button>`).join("")}</div>
          <a class="btn ghost" href="#/programs">${ico("grid")}كل البرامج</a></div></div>
      <div class="car rv" data-car><div class="car-track" id="ptrack">${tabs[0][2].map(pcard).join("")}</div>${carCtl()}</div>
    </div>
  </section>` : ""}

  <section class="hm-visual on-night">
    <div class="mosaic" aria-hidden="true">${[0, 1, 2, 3].map(c => { const l = vids.slice(c * 6, c * 6 + 6).map(v => `<img src="https://i.ytimg.com/vi/${encodeURIComponent(v.media.id)}/mqdefault.jpg" alt="" loading="lazy">`).join(""); return `<div class="mcol"><div class="mtrack">${l}${l}</div></div>`; }).join("")}</div>
    <div class="wrap vis-c rv">
      <p class="eyebrow">دروس ومحاضرات وخطب</p>
      <h2 class="h-xl">النتاج المرئي</h2>
      <p class="lead">${esc(p.lede || "")} تُضاف المقاطع الجديدة من قناة الشيخ تلقائيًا.</p>
      <form class="gsearch" id="home-search" role="search"><label><span class="sr">ابحث في المكتبة</span>${ico("search")}<input id="home-q" type="search" autocomplete="off" enterkeyhint="search" placeholder="ابحث في نتاج الشيخ…"></label><button type="submit">ابحث</button></form>
      ${tops.length ? `<nav class="h-tops" aria-label="المواضيع"><span>تصفّح حسب الموضوع:</span>${tops.map(([t, n]) => `<a class="chip" href="#/topic/${esc(t.id)}">${esc(t.title)} <small>${arN(n)}</small></a>`).join("")}<a class="chip" href="#/topics">${ico("grid")}كل المواضيع</a></nav>` : ""}
      <ul class="bigstats">${stats.map(([n, l]) => `<li><b>${arN(n)}</b><span>${l}</span></li>`).join("")}</ul>
      <a class="glass" href="#/archive"><span class="dl" aria-hidden="true"></span>كل النتاج المرئي</a>
    </div>
  </section>

  <section class="hm-latest">
    <div class="wrap">
      ${S.notice ? `<a class="m-alert rv" href="${esc(S.notice.href || "#/")}">${ico("bell")}<span>${esc(S.notice.text)}</span>${ico("arrow", "i end")}</a>` : ""}
      ${ups ? `<div class="sh rv"><h2 class="h-lg">قادم</h2></div><div class="ups rv">${ups}</div>` : ""}
      <div class="sh rv"><p class="eyebrow">جديد المكتبة</p><div class="sh-row"><h2 class="h-lg">أحدث التسجيلات</h2><a class="btn ghost" href="#/archive">الأرشيف كاملًا${ico("arrow")}</a></div></div>
      <div class="vgrid rv">${vids.slice(0, 8).map(vcard).join("")}</div>
    </div>
  </section>

  ${books.length ? `<section class="hm-books">
    <div class="wrap">
      <div class="sh rv"><p class="eyebrow">مؤلفات الشيخ</p><div class="sh-row"><h2 class="h-xl">الكتب</h2><a class="btn ghost" href="#/books">${ico("grid")}كل الكتب (${arN(BOOKS.length)})</a></div>
        <p class="lead">مؤلفات الشيخ وبحوثه المحكّمة وتحقيقاته، وما قدّم له وراجعه من كتب، ومنها ما يُقرأ في الموقع نفسه.</p></div>
      <div class="car rv" data-car><div class="car-track books">${books.map(wcard).join("")}</div>${carCtl()}</div>
    </div>
  </section>` : ""}

  ${POSTS.length ? `<section class="hm-posts">
    <div class="wrap">
      <div class="sh rv"><p class="eyebrow">بقلم الشيخ</p><div class="sh-row"><h2 class="h-xl">المقالات</h2><a class="btn ghost" href="#/blog">${ico("pen")}كل المقالات (${arN(POSTS.length)})</a></div></div>
      <div class="posts rv">${POSTS.slice(0, 3).map(x => postCard(x)).join("")}</div>
    </div>
  </section>` : ""}
  ${cv.length ? cvSection(cv) : ""}`);
  $("#home-search").addEventListener("submit", e => { e.preventDefault(); location.hash = "#/search?q=" + encodeURIComponent($("#home-q").value.trim()); });
  carousels();
  $("#ptabs")?.addEventListener("click", e => {
    const b = e.target.closest("[data-tab]"); if (!b) return;
    $$("#ptabs .pill").forEach(x => x.setAttribute("aria-pressed", x === b));
    const tr = $("#ptrack"); tr.innerHTML = tabs.find(t => t[0] === b.dataset.tab)[2].map(pcard).join(""); tr.scrollLeft = 0; tr.closest("[data-car]")._upd?.();
  });
  if (cv.length) bootCV();
}

/* ---------- CV (3D) ---------- */
function cvLinks(e) {
  return (e.links || []).map(l => {
    const href = l.href || (l.id && BY_ID[l.id] ? "#/lesson/" + l.id : "");
    return href ? `<li><a href="${esc(href)}">${ico(l.id ? "play" : "arrow")}<span>${esc(l.t)}</span></a></li>` : "";
  }).join("");
}
window.__cvLinks = cvLinks;
function cvSection(cv) {
  const n = cv.length, e = cv[0];
  return `<section class="cv" id="cv" style="height:${Math.round(n * 42 + 40)}svh" aria-labelledby="cv-title">
    <div class="cv-pin">
      <canvas aria-hidden="true"></canvas>
      <div class="cv-head"><h2 id="cv-title">السيرة الذاتية</h2></div>
      <div class="cv-panel" aria-live="polite"><div class="in"><div class="y">${esc(e.year)}</div><h3>${esc(e.title)}</h3><div class="pl"${e.place ? "" : " hidden"}>${ico("pin")}<span>${esc(e.place || "")}</span></div><p>${esc(e.text || "")}</p><ul class="lk">${cvLinks(e)}</ul></div></div>
      <ol class="cv-rail" aria-label="محطات السيرة">${cv.map((x, i) => `<li><button type="button" data-go="${i}" aria-current="${i === 0}" aria-label="${esc(x.year + " — " + x.title)}"><span class="yr">${esc(x.year)}</span></button></li>`).join("")}</ol>
      <div class="cv-count" aria-hidden="true"><span><b id="cv-n">١</b> / ${arN(n)}</span><span class="cv-bar"><i id="cv-bar"></i></span><span>مرّر للأسفل</span></div>
    </div>
  </section>`;
}
function cvFallback(root, cv) {
  root.classList.add("static"); root.style.height = "auto";
  $(".cv-pin", root).innerHTML = `<div class="wrap"><div class="cv-head" style="position:static;padding-top:40px"><h2>السيرة الذاتية</h2></div>
   <ol class="cv-fallback">${cv.map(e => `<li><b>${esc(e.year)}</b><h3>${esc(e.title)}</h3>${e.place ? `<p>${esc(e.place)}</p>` : ""}<p>${esc(e.text || "")}</p><ul class="lk">${cvLinks(e)}</ul></li>`).join("")}</ol></div>`;
}
function bootCV() {
  const root = $("#cv"), cv = S.cv;
  let destroyed = false, handle = null;
  onCleanup(() => { destroyed = true; handle?.destroy(); });
  const io = new IntersectionObserver(async ents => {
    if (!ents.some(e => e.isIntersecting)) return;
    io.disconnect();
    try {
      const mod = await import("./cv3d.js?v=19");
      if (destroyed) return;
      handle = await mod.mountCV(root, cv, { reduced });
      if (destroyed) handle?.destroy(); else if (!handle) cvFallback(root, cv);
    } catch (err) { console.warn(err); if (!destroyed) cvFallback(root, cv); }
  }, { rootMargin: "700px 0px" });
  io.observe(root);
  onCleanup(() => io.disconnect());
}

/* ---------- books: the sheikh's own works ---------- */
function viewBooks() {
  const types = WTYPES.filter(t => BOOKS.some(b => b.type === t));
  const st = { t: "all" }, nRead = BOOKS.filter(b => b.file).length;
  V(`${pageHead("الكتب", `مؤلفات الشيخ وبحوثه المحكّمة وتحقيقاته، وما قدّم له وراجعه من كتب. أما شروحه المرئية للكتب ففي <a href="#/programs">البرامج</a>.`, [], `<div class="ph-meta"><span>${ico("library")}${arN(BOOKS.length)} كتابًا</span>${nRead ? `<span>${ico("file")}${arN(nRead)} تُقرأ في الموقع</span>` : ""}</div>`)}
  <div class="wrap page">
    <div class="toolbar"><label class="tfield">${ico("search")}<span class="sr">ابحث في الكتب</span><input id="wq" type="search" placeholder="ابحث عن كتاب بالاسم…" autocomplete="off"></label>
    ${types.length > 1 ? `<div class="pills" id="wt"><button class="pill" type="button" data-t="all" aria-pressed="true">الكل <span class="n">${arN(BOOKS.length)}</span></button>${types.map(t => `<button class="pill" type="button" data-t="${esc(t)}" aria-pressed="false">${esc(t)} <span class="n">${arN(BOOKS.filter(b => b.type === t).length)}</span></button>`).join("")}${nRead ? `<button class="pill" type="button" data-t="read" aria-pressed="false">${ico("file")}تُقرأ في الموقع <span class="n">${arN(nRead)}</span></button>` : ""}</div>` : ""}</div>
    <p class="count" id="wcnt"></p>
    <div class="wgrid" id="lst"></div>
  </div>`);
  const draw = () => {
    const ws = qWords($("#wq").value.trim());
    $$("#wt .pill").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === st.t));
    const l = BOOKS.filter(b => (st.t === "all" || (st.t === "read" ? b.file : b.type === st.t)) && (!ws.length || matches(b.title + " " + (b.note || ""), ws)));
    $("#wcnt").textContent = `${arN(l.length)} كتابًا`;
    $("#lst").innerHTML = l.length ? l.map(wcard).join("") : `<div class="empty">لا نتائج</div>`;
  };
  $("#wt")?.addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (b) { st.t = b.dataset.t; draw(); } });
  $("#wq").addEventListener("input", draw);
  draw();
}

/* ---------- read a book (PDF inside the site) ---------- */
function viewRead(id) {
  const b = BOOKS.find(x => x.id === id);
  if (!b || !b.file) return viewNotFound();
  /* الجوال لا يعرض ملفات PDF داخل الصفحة، فنعرض الغلاف وزر فتح الكتاب */
  const inline = !matchMedia("(pointer:coarse)").matches;
  V(`${pageHead(b.title, `<span class="tag">${esc(b.type)}</span>${b.note ? " " + esc(b.note) : ""}`, [["#/books", "الكتب"]])}
  <div class="wrap page">
    ${inline ? `<div class="read-bar"><a class="btn-acc" href="${esc(b.file)}" download>${ico("file")}<span>تنزيل الكتاب</span></a><a class="btn" href="${esc(b.file)}" target="_blank" rel="noopener">${ico("link")}<span>فتح في نافذة مستقلة</span></a><a class="btn ghost" href="#/books">${ico("library")}<span>كل الكتب</span></a></div>
    <div class="reader"><iframe src="${esc(b.file)}#view=FitH" title="${esc(b.title)}"></iframe></div>`
    : `<div class="read-m">${wcover(b)}<div class="read-m-b"><p>يُفتح الكتاب في عارض الملفات على جهازك، ويمكنك حفظه للقراءة لاحقًا.</p>
      <a class="btn-acc" href="${esc(b.file)}" target="_blank" rel="noopener">${ico("book")}<span>افتح الكتاب</span></a>
      <a class="btn" href="${esc(b.file)}" download>${ico("file")}<span>تنزيل الكتاب</span></a></div></div>`}
  </div>`);
}

/* ---------- book / course page ---------- */
function viewSeries(id) {
  const s = SERIES[id];
  if (!s) return viewNotFound();
  const isBook = !!s.sharh;
  const st = { asc: isBook };
  const crumbs = [["#/programs", "البرامج"]];
  const th = sThumb(s, "hqdefault"), h = hours(s.lessons), n = s.lessons.length;
  const first = [...s.lessons].sort((a, b) => (a._d || 0) - (b._d || 0))[0];
  V(`<header class="s-hero on-night">${th ? `<img class="s-bg" src="${th}" alt="">` : ""}
    <div class="wrap s-in"><div class="s-txt">
      ${crumbNav(crumbs)}
      <p class="eyebrow">${isBook ? "شرح كتاب" : "برنامج علمي"}</p>
      <h1>${esc(s.title)}</h1>
      <div class="bstats">${s.author ? `<span>${ico("pen")}${isBook ? "الكتاب للمؤلف: " : ""}${esc(s.author)}</span>` : ""}${s.book ? `<span>${ico("book")}${esc(s.book)}</span>` : ""}${s.place ? `<span>${ico("pin")}${esc(s.place)}</span>` : ""}${s._first ? `<span>${ico("cal")}${fG.format(s._first)} – ${fG.format(s._last)}</span>` : ""}</div>
      ${s.desc ? `<p class="s-desc">${esc(s.desc)}</p>` : ""}
      ${first ? `<div class="s-act"><a class="btn-acc" href="#/lesson/${esc(first.id)}">${ico("play")}ابدأ من ${isBook ? "المجلس الأول" : "الحلقة الأولى"}</a></div>` : ""}
      <ul class="bigstats"><li><b>${arN(n)}</b><span>${unitWord(s)}</span></li>${h ? `<li><b>${arN(h)}</b><span>ساعة</span></li>` : ""}${s._first ? `<li><b>${yearSpan(s)}</b><span>تاريخ الإلقاء</span></li>` : ""}</ul>
      <div class="prog"><span id="pg-t"></span><span class="bar"><i id="pg-b"></i></span></div>
    </div>${th ? `<span class="s-pic" aria-hidden="true"><img src="${th}" alt=""></span>` : ""}</div></header>
  <div class="wrap page">
    <div class="sh"><div class="sh-row"><h2 class="h-lg">${isBook ? "مجالس الشرح" : "حلقات البرنامج"}</h2><span class="count" style="margin:0">${nUnits(s)}</span></div></div>
    <div class="toolbar"><div class="seg" id="ord"><button type="button" data-a="1">الأقدم أولًا</button><button type="button" data-a="0">الأحدث أولًا</button></div>
      <div class="pills" id="yrs"></div></div>
    <div id="lst"></div>
  </div>`);
  const prog = () => { const hd = s.lessons.filter(l => store.heard[l.id]).length; $("#pg-t").textContent = `سمعت ${arN(hd)} من ${arN(n)}`; $("#pg-b").style.width = (hd / n * 100) + "%"; };
  const draw = () => {
    $$("#ord button").forEach(b => b.setAttribute("aria-pressed", (b.dataset.a === "1") === st.asc));
    const list = [...s.lessons].sort((a, b) => st.asc ? (a._d || 0) - (b._d || 0) : (b._d || 0) - (a._d || 0));
    const g = groupByYear(list, !st.asc);
    $("#yrs").innerHTML = g.length > 1 ? g.map(([y]) => `<a class="pill" href="#y-${y}" data-y="${y}">${arD(y)}</a>`).join("") : "";
    $("#lst").innerHTML = yearGroups(list, { chip: false, plain: true, thumb: true }, !st.asc);
    prog();
  };
  $("#ord").addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (b) { st.asc = b.dataset.a === "1"; draw(); } });
  $("#yrs").addEventListener("click", e => { const a = e.target.closest("[data-y]"); if (a) { e.preventDefault(); $("#y-" + a.dataset.y)?.scrollIntoView({ behavior: "smooth" }); } });
  const hh = () => prog(); document.addEventListener("heard", hh); onCleanup(() => document.removeEventListener("heard", hh));
  draw();
}

/* ---------- programs ---------- */
function viewPrograms() {
  V(`${pageHead("البرامج العلمية", "شروح الشيخ للكتب، ودوراته، وبرامجه وسلاسله المرئية.", [], `<div class="ph-meta"><span>${ico("book")}${arN(SHUROH.length)} كتب مشروحة</span><span>${ico("clip")}${arN(PROGS.length)} برنامجًا ودورة</span><span>${ico("clock")}${arN(hours(PROGRAMS.flatMap(s => s.lessons)))} ساعة</span></div>`)}
  <div class="wrap page">
    ${SHUROH.length ? `<section class="sec"><div class="sh"><p class="eyebrow">مجلسًا مجلسًا</p><div class="sh-row"><h2 class="h-lg">شروح الكتب</h2><span class="count" style="margin:0">${arN(SHUROH.length)} كتب، مرتبة حسب عدد المجالس</span></div></div><div class="pgrid">${SHUROH.map(pcard).join("")}</div></section>` : ""}
    <section class="sec"><div class="sh"><p class="eyebrow">سلاسل مرئية</p><div class="sh-row"><h2 class="h-lg">البرامج والدورات</h2><span class="count" style="margin:0">${arN(PROGS.length)} برنامجًا ودورة، مرتبة بأحدث حلقة</span></div></div><div class="pgrid">${PROGS.map(pcard).join("")}</div></section>
  </div>`);
}

function viewTopics() {
  const list = TOPICS.map(t => [t, ALL.filter(x => x.topic === t.id).length]).filter(([, n]) => n);
  V(`${pageHead("المواضيع", "المحاضرات والخطب والمقاطع مصنفة حسب الموضوع.")}
  <div class="wrap page"><div class="tiles">${list.map(([t, n]) => `<a class="tile" href="#/topic/${esc(t.id)}"><span class="ti">${ico("grid")}</span><span><b>${esc(t.title)}</b><span>${arN(n)} مادة</span></span></a>`).join("")}</div></div>`);
}

/* ---------- courses ---------- */
function viewCourses() {
  const g = groupByYear(COURSES.map(c => ({ ...c, _d: c._first })));
  V(`${pageHead("الدورات العلمية", `${arN(COURSES.length)} دورة، مرتبة من الأحدث.`)}
  <div class="wrap page">${(S.upcoming || []).length ? `<section class="sec"><div class="sec-h"><h2>قادم</h2></div><div class="dgrid" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">${(S.upcoming || []).map(u => { const d = parseDate(u.date); return `<a class="ucard" href="${esc(u.href || "#/")}"><span class="u-date">${d ? `<b>${fGd.format(d)}</b><span>${fGm.format(d)}</span>` : ""}</span><span class="u-body"><span class="badge">قادم</span><span class="u-pre">${esc(u.pre || "")}</span><span class="u-t">${esc(u.title)}</span>${u.place ? `<span class="u-m">${ico("pin")}${esc(u.place)}</span>` : ""}</span></a>`; }).join("")}</div></section>` : ""}
    ${g.map(([y, list]) => `<section class="ygrp"><div class="ygrp-h"><b>${arD(y)}</b><small>${arN(list.length)} دورة</small></div><div class="dgrid" style="grid-template-columns:repeat(auto-fill,minmax(340px,1fr))">${list.map(c => ccard(SERIES[c.id])).join("")}</div></section>`).join("")}
  </div>`);
}

function topicPills(items) {
  const tc = TOPICS.map(t => [t, items.filter(i => i.topic === t.id).length]).filter(([, n]) => n);
  if (tc.length < 2) return "";
  return `<div class="pills" id="tops" style="width:100%"><button class="pill" type="button" data-t="" aria-pressed="true">كل المواضيع</button>${tc.map(([t, n]) => `<button class="pill" type="button" data-t="${t.id}" aria-pressed="false">${esc(t.title)} <span class="n">${arN(n)}</span></button>`).join("")}</div>`;
}

/* ---------- simple year-grouped lists (khutab / lectures / clips / archive) ---------- */
function viewList(items, title, desc, crumbs = [], opts = {}) {
  V(`${pageHead(title, desc, crumbs)}
  <div class="wrap page">
    <div class="toolbar"><label class="tfield">${ico("search")}<span class="sr">تصفية</span><input id="flt" type="search" placeholder="تصفية بالعنوان…" autocomplete="off"></label>
      ${opts.topics !== false ? topicPills(items) : ""}
      ${opts.kinds ? `<div class="pills" id="kinds"><button class="pill" type="button" data-k="" aria-pressed="true">الكل</button>${Object.entries(KIND).filter(([k]) => items.some(i => i.kind === k)).map(([k, t]) => `<button class="pill" type="button" data-k="${k}" aria-pressed="false">${t}</button>`).join("")}</div>` : ""}</div>
    <p class="count" id="cnt"></p><div id="yrs" class="pills" style="margin-bottom:6px"></div><div id="lst"></div>
  </div>`);
  let kind = "", topic = "";
  const draw = () => {
    const q = $("#flt").value.trim(), n = norm(q);
    const l = items.filter(it => (!kind || it.kind === kind) && (!topic || it.topic === topic) && (!n || matches(titleOf(it) + " " + (it.desc || "") + " " + (TOPIC[it.topic]?.title || ""), qWords(q))));
    $("#cnt").textContent = `${arN(l.length)} من ${arN(items.length)}`;
    const ys = groupByYear(l).map(([y]) => y).filter(Boolean);
    $("#yrs").innerHTML = ys.length > 2 ? ys.map(y => `<a class="pill" href="#y-${y}" data-y="${y}">${arD(y)}</a>`).join("") : "";
    $("#lst").innerHTML = l.length ? yearGroups(l, { q }) : `<div class="empty">لا نتائج</div>`;
  };
  $("#flt").addEventListener("input", draw);
  $("#tops")?.addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (!b) return; topic = b.dataset.t; $$("#tops .pill").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
  $("#kinds")?.addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (!b) return; kind = b.dataset.k; $$("#kinds .pill").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
  $("#yrs").addEventListener("click", e => { const a = e.target.closest("[data-y]"); if (a) { e.preventDefault(); $("#y-" + a.dataset.y)?.scrollIntoView({ behavior: "smooth" }); } });
  draw();
}

/* ---------- lesson page ---------- */
function viewLesson(id) {
  const it = BY_ID[id];
  if (!it) return viewNotFound();
  const s = it.parent && SERIES[it.parent], m = it.media || {};
  let player = `<div class="player"><span class="pi">${ico("play")}</span><span>سيُضاف التسجيل قريبًا</span></div>`;
  if (m.type === "youtube") {
    const v = encodeURIComponent(m.id), tall = it.short;
    player = `<div class="player yt${tall ? " tall" : ""}" data-yt="${esc(m.id)}">
      <button class="poster" type="button" aria-label="تشغيل «${esc(titleOf(it))}»">
        <img src="https://i.ytimg.com/vi/${v}/${tall ? "oar2" : "hq720"}.jpg" alt="" loading="eager" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${v}/hqdefault.jpg'">
        <span class="play">${ico("play")}</span>${it.dur ? `<span class="pdur" dir="ltr">${arD(it.dur)}</span>` : ""}
      </button></div>`;
  }
  else if (m.type === "audio") player = `<div class="player audio"><audio controls preload="none" src="${esc(m.src)}"></audio></div>`;
  else if (m.type === "pdf") player = `<div class="player" style="aspect-ratio:3/4"><iframe src="${esc(m.src)}" title="${esc(it.title)}"></iframe></div>`;
  else if (m.type === "link") player = `<div class="player"><a class="btn-acc" href="${esc(m.href)}" target="_blank" rel="noopener">${ico("link")} فتح الرابط</a></div>`;
  const listPage = { khutbah: ["#/khutab", "الخطب"], lecture: ["#/lectures", "المحاضرات"], clip: ["#/clips", "المقاطع"] }[it.kind];
  const top = { program: ["#/programs", "البرامج"] };
  const crumbs = s ? [top[s.type], [`#/${s.type}/${s.id}`, s.title]] : [listPage];
  const pool = s ? s.lessons : ALL.filter(x => x.kind === it.kind);
  const idx = pool.findIndex(x => x.id === id);
  const sib = s ? pool : pool.slice(Math.max(0, idx - 3), idx + 4);
  const heard = !!store.heard[id];
  V(`${pageHead(s ? s.title : it.title, s ? esc(it.title) : `<span style="color:var(--teal)">${KIND[it.kind]}</span>`, crumbs)}
  <div class="wrap page"><div class="item-wrap">
    <article>
      ${player}
      <div class="rm" style="font-size:13.5px;margin:14px 0">${it._d ? `<span>${ico("cal")} ${hijri(it._d)}</span><span>${fG.format(it._d)}</span>` : ""}${it.dur ? `<span dir="ltr">${arD(it.dur)}</span>` : ""}${it.topic && TOPIC[it.topic] ? `<a class="chip" href="#/topic/${esc(it.topic)}">${esc(TOPIC[it.topic].title)}</a>` : ""}${it.src ? `<span>${ico("video")} من قناة ${esc(it.src)}</span>` : ""}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px">
        <button class="btn${heard ? " on" : ""}" type="button" data-heard="${esc(id)}" aria-pressed="${heard}">${ico("check")}<span>${heard ? "مسموع" : "علِّم كمسموع"}</span></button>
        ${idx > 0 ? `<a class="btn" href="#/lesson/${esc(pool[idx - 1].id)}">السابق</a>` : ""}${idx < pool.length - 1 ? `<a class="btn" href="#/lesson/${esc(pool[idx + 1].id)}">التالي</a>` : ""}
        ${m.type === "youtube" ? `<a class="btn" href="https://www.youtube.com/watch?v=${encodeURIComponent(m.id)}" target="_blank" rel="noopener">${ico("video")}<span>على يوتيوب</span></a>` : ""}
      </div>
      ${it.desc ? `<div class="prose"><p>${esc(it.desc).replace(/\n+/g, "</p><p>")}</p></div>` : ""}
    </article>
    <aside class="side"><div class="pane"><h3>${s ? (s.type === "program" ? "حلقات البرنامج" : "مجالس الكتاب") : "من " + esc(listPage[1])}</h3><ol class="rows">${sib.map(x => row(x, { chip: false, plain: true })).join("")}</ol></div></aside>
  </div></div>`);
  $(`.side .row[data-id="${CSS.escape(id)}"]`)?.classList.add("cur");
  $(".player.yt .poster")?.addEventListener("click", e => {
    const box = e.currentTarget.parentElement;
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(box.dataset.yt)}?autoplay=1&rel=0&playsinline=1" title="${esc(titleOf(it))}" allow="autoplay; accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  });
}

/* ---------- articles (المقالات) ---------- */
const excerpt = p => { const t = (p.body || []).find(x => typeof x === "string" && !x.startsWith("## ")) || ""; return t.length > 170 ? t.slice(0, 170).replace(/\s+\S*$/, "") + "…" : t; };
const postCard = (p, showCat = true) => `<a class="post" href="#/post/${esc(p.id)}">${showCat && p.cat && PCAT[p.cat] ? `<span class="date">${esc(PCAT[p.cat].title)}</span>` : ""}<h3>${esc(p.title)}</h3><p>${esc(excerpt(p))}</p></a>`;
function viewBlog(cat) {
  const c = cat && PCAT[cat];
  if (cat && !c) return viewNotFound();
  const list = c ? POSTS.filter(p => p.cat === cat) : POSTS;
  const cats = PCATS.length > 1 ? `<div class="pills" style="margin-bottom:22px"><a class="pill" href="#/blog" aria-pressed="${!c}">كل المقالات <span class="n">${arN(POSTS.length)}</span></a>${PCATS.map(x => `<a class="pill" href="#/blog/${esc(x.id)}" aria-pressed="${x.id === cat}">${esc(x.title)} <span class="n">${arN(x.n)}</span></a>`).join("")}</div>` : "";
  const f = !c && POSTS[0];
  const feat = f ? `<a class="post feat" href="#/post/${esc(f.id)}"><span class="eyebrow">${ico("pen")}أحدث مقال${f.cat && PCAT[f.cat] ? " · " + esc(PCAT[f.cat].title) : ""}</span><h2>${esc(f.title)}</h2><p>${esc(excerpt(f))}</p><span class="more">اقرأ المقال${ico("arrow")}</span></a>` : "";
  V(`${pageHead(c ? c.title : "المقالات", c ? (c.desc ? esc(c.desc) + " · " : "") + `${arN(list.length)} مقالًا.` : `${arN(POSTS.length)} مقالًا وفائدة بقلم الشيخ، مصنفة حسب الموضوع.`, c ? [["#/blog", "المقالات"]] : [])}
  <div class="wrap page">${cats}${feat}${!list.length ? `<div class="empty">لا مقالات بعد</div>`
    : c || PCATS.length < 2 ? `<div class="posts">${list.map(p => postCard(p)).join("")}</div>`
    : PCATS.map(x => { const l = POSTS.filter(p => p.cat === x.id); return `<section class="sec"><div class="sec-h"><h2>${esc(x.title)}</h2>${l.length > 6 ? `<a href="#/blog/${esc(x.id)}">كل المقالات (${arN(l.length)})</a>` : ""}</div><div class="posts">${l.slice(0, 6).map(p => postCard(p, false)).join("")}</div></section>`; }).join("")}</div>`);
}
function viewPost(id) {
  const p = POSTS.find(x => x.id === id); if (!p) return viewNotFound();
  const c = PCAT[p.cat], sib = c ? POSTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 12) : [];
  const meta = [p._d ? `${hijri(p._d)} · ${fG.format(p._d)}` : "", p.src ? `المصدر: ${esc(p.src)}` : ""].filter(Boolean).join(" · ");
  const block = t => typeof t !== "string" ? "" : t.startsWith("## ") ? `<h2>${esc(t.slice(3))}</h2>` : t.startsWith("> ") ? `<blockquote>${esc(t.slice(2))}</blockquote>` : `<p>${esc(t)}</p>`;
  V(`${pageHead(p.title, meta, [["#/blog", "المقالات"], ...(c ? [["#/blog/" + c.id, c.title]] : [])])}
  <div class="wrap page"><div class="item-wrap">
    <article class="prose article">${(p.body || []).map(block).join("")}${p.url ? `<p class="src-link"><a href="${esc(p.url)}" target="_blank" rel="noopener">${ico("link")}الأصل</a></p>` : ""}</article>
    ${sib.length ? `<aside class="side"><div class="pane"><h3>من ${esc(c.title)}</h3><ul class="plist">${sib.map(x => `<li><a href="#/post/${esc(x.id)}">${esc(x.title)}</a></li>`).join("")}</ul>${POSTS.filter(x => x.cat === p.cat).length > 13 ? `<a class="more-l" href="#/blog/${esc(c.id)}">كل مقالات ${esc(c.title)}</a>` : ""}</div></aside>` : ""}
  </div></div>`);
}

/* ---------- more / about / search ---------- */
function viewMore() {
  const T = [
    ["#/archive", "archive", "الأرشيف بالتاريخ", "كل التسجيلات مرتبة بالسنة"],
    ...(BOOKS.length ? [["#/books", "book", "الكتب", `${arN(BOOKS.length)} من مؤلفات الشيخ وتحقيقاته`]] : []),
    ["#/programs", "clip", "البرامج وشروح الكتب", `${arN(SHUROH.length)} كتب مشروحة · ${arN(PROGS.length)} برنامجًا ودورة`],
    ...(COURSES.length ? [["#/courses", "layers", "الدورات العلمية", `${arN(COURSES.length)} دورة`]] : []),
    ["#/khutab", "minbar", "الخطب", `${arN(KHUTAB.length)} خطبة`],
    ["#/lectures", "mic", "المحاضرات والكلمات", `${arN(LECTURES.length)} محاضرة`],
    ["#/clips", "clip", "مقاطع وفوائد", `${arN(CLIPS.length)} مقطعًا`],
    ["#/search", "search", "البحث في المكتبة", "في العناوين والكتب والخطب"],
    ["#/topics", "grid", "المواضيع", `${arN(TOPICS.length)} موضوعًا`],
    ...(POSTS.length ? [["#/blog", "pen", "المقالات", `${arN(POSTS.length)} مقالًا مصنفة حسب الموضوع`]] : [])
  ];
  V(`${pageHead("المزيد", "")}
  <div class="wrap page">
    <div class="tiles">${T.map(([h, i, t, s]) => `<a class="tile" href="${h}"><span class="ti">${ico(i)}</span><span><b>${t}</b><span>${s}</span></span></a>`).join("")}</div>
    ${(S.accounts || []).length ? `<section class="sec" style="margin-top:40px"><div class="sec-h"><h2>حسابات الشيخ</h2></div><div class="tiles">${S.accounts.map(a => `<a class="tile" href="${esc(a.href)}" target="_blank" rel="noopener"><span class="ti">${ico(a.icon || "link")}</span><span><b>${esc(a.label)}</b><span dir="ltr">${esc(a.sub || "")}</span></span></a>`).join("")}</div></section>` : ""}
  </div>`);
}
function viewAbout() {
  const a = S.about || {}, p = S.person || {}, cv = S.cv || [];
  const facts = [[BOOKS.length, "مؤلفًا وتحقيقًا", "#/books"], [PROGRAMS.length, "برنامجًا وشرحًا", "#/programs"], [LECTURES.length + KHUTAB.length, "محاضرة وخطبة", "#/lectures"], [POSTS.length, "مقالًا", "#/blog"]].filter(f => f[0]);
  V(`<header class="ab-hero on-night"><div class="wrap ab-in">
      <div class="ab-txt">
        ${crumbNav([])}
        <p class="eyebrow">السيرة الذاتية</p>
        ${p.pre ? `<p class="h-pre">${esc(p.pre)}</p>` : ""}
        <h1 class="ab-name">${esc(p.name || "")}</h1>
        ${p.cred ? `<p class="h-cred">${esc(p.cred)}</p>` : ""}
        ${p.role ? `<p class="h-role">${ico("cap")}${esc(p.role)}</p>` : ""}
        ${facts.length ? `<ul class="ab-facts">${facts.map(([n, l, h]) => `<li><a href="${h}"><b>${arN(n)}</b><span>${l}</span></a></li>`).join("")}</ul>` : ""}
      </div>
      ${p.photo ? `<figure class="h-pic small"><img class="cut" src="${esc(p.photo)}" alt="${esc((p.pre ? p.pre + " " : "") + (p.name || ""))}"></figure>` : ""}
    </div></header>
  <div class="wrap page"><div class="prose ab-prose">${(a.paragraphs || []).map(t => `<p>${esc(t)}</p>`).join("")}</div></div>
  ${cv.length ? cvSection(cv) : ""}
  ${BOOKS.length ? `<div class="wrap page ab-end"><a class="btn-acc" href="#/books">${ico("library")}<span>مؤلفاته وتحقيقاته (${arN(BOOKS.length)})</span></a><a class="btn" href="#/programs">${ico("playc")}<span>برامجه وشروحه</span></a></div>` : ""}`);
  if (cv.length) bootCV();
}
function viewSearch(q) {
  V(`${pageHead("البحث في المكتبة", "ابحث في عناوين الدروس والكتب والخطب والمحاضرات والمقالات.")}
  <div class="wrap page">
    <form class="toolbar" id="sf" role="search"><label class="tfield">${ico("search")}<span class="sr">ابحث</span><input id="sq" type="search" value="${esc(q)}" placeholder="اكتب كلمة…" autocomplete="off"></label><button class="btn-acc" style="height:44px">ابحث</button></form>
    <p class="count" id="cnt"></p><div id="bres"></div><div id="pres"></div><ol class="rows" id="res"></ol></div>`);
  const run = () => {
    const v = $("#sq").value.trim(), n = norm(v);
    const res = !n ? [] : ALL.filter(it => matches([titleOf(it), it.desc, SERIES[it.parent]?.title, SERIES[it.parent]?.author, TOPIC[it.topic]?.title].join(" "), qWords(v)));
    const bres = !n ? [] : PROGRAMS.filter(s => matches(s.title + " " + (s.author || ""), qWords(v)));
    const wres = !n ? [] : BOOKS.filter(b => matches(b.title, qWords(v)));
    const pres = !n ? [] : POSTS.filter(p => matches(p.title + " " + (PCAT[p.cat]?.title || "") + " " + (p.body || []).join(" "), qWords(v)));
    $("#cnt").textContent = n ? `${arN(res.length)} نتيجة${bres.length ? ` · ${arN(bres.length)} كتاب/برنامج` : ""}${pres.length ? ` · ${arN(pres.length)} مقالًا` : ""}` : "";
    $("#bres").innerHTML = bres.length ? `<div class="pills" style="margin-bottom:14px">${bres.map(s => `<a class="pill" href="#/${s.type}/${esc(s.id)}">${ico(s.sharh ? "book" : "clip")}${hl(s.title, v)}</a>`).join("")}</div>` : "";
    if (wres.length) $("#bres").innerHTML += `<div class="pills" style="margin-bottom:14px">${wres.map(b => `<a class="pill" href="#/books">${ico("pen")}${hl(b.title, v)}</a>`).join("")}</div>`;
    $("#pres").innerHTML = pres.length ? `<h2 class="res-h">المقالات</h2><div class="posts" style="margin-bottom:26px">${pres.slice(0, 30).map(p => postCard(p)).join("")}</div>${res.length ? `<h2 class="res-h">التسجيلات</h2>` : ""}` : "";
    $("#res").innerHTML = n && !res.length && !bres.length && !pres.length ? `<div class="empty">لا نتائج لـ «${esc(v)}»</div>` : res.slice(0, 200).map(it => row(it, { q: v })).join("");
  };
  $("#sf").addEventListener("submit", e => { e.preventDefault(); history.replaceState(null, "", "#/search?q=" + encodeURIComponent($("#sq").value.trim())); run(); });
  $("#sq").addEventListener("input", run);
  run(); setTimeout(() => $("#sq").focus(), 50);
}
function viewNotFound() { V(`${pageHead("الصفحة غير موجودة", "ربما نُقلت أو حُذفت.")}<div class="wrap page"><a class="btn" href="#/">${ico("arrow")}العودة للرئيسية</a></div>`); }

/* ---------- chrome & router ---------- */
const NAV = [
  ["#/", "الرئيسية", "home"],
  ...((S.cv || []).length ? [["#/about", "السيرة", "about"]] : []),
  ...(BOOKS.length ? [["#/books", "الكتب", "books"]] : []),
  ["#/programs", "البرامج", "programs"],
  ["#/lectures", "المحاضرات", "lectures"],
  ["#/khutab", "الخطب", "khutab"],
  ...(COURSES.length ? [["#/courses", "الدورات", "courses"]] : []),
  ...(POSTS.length ? [["#/blog", "المقالات", "blog"]] : []),
  ["#/more", "المزيد", "more"]
];
const NAV_OF = { read: "books", topics: "more", topic: "more", book: "books", course: "courses", program: "programs", post: "blog", archive: "more", search: "" };
/* شريط التنقل السفلي في الجوال */
const TABS = [["#/", "الرئيسية", "home", "home"], ["#/programs", "البرامج", "programs", "playc"], ...(BOOKS.length ? [["#/books", "الكتب", "books", "library"]] : []), ["#/search", "البحث", "search", "search"], ["#/more", "المزيد", "more", "grid"]];
const socialIco = a => /twitter\.com|x\.com/.test(a.href) ? "xlogo" : /facebook\.com/.test(a.href) ? "fb" : a.icon || "link";
function chrome() {
  const BRAND = `<span class="bm"><b>عاصم</b><b>القريوتي</b></span>`;
  $("#brand").innerHTML = BRAND; $("#brand").setAttribute("aria-label", S.brand || "");
  $("#tnav").innerHTML = NAV.map(([h, t, k]) => `<a href="${h}" data-k="${k}">${t}</a>`).join("");
  $("#tabbar").innerHTML = TABS.map(([h, t, k, i]) => `<a href="${h}" data-k="${k}">${ico(i)}<span>${t}</span></a>`).join("");
  $$("[data-ico]").forEach(el => el.innerHTML = ico(el.dataset.ico));
  const cols = [
    ["المكتبة", [["#/programs", "البرامج والشروح"], ["#/lectures", "المحاضرات"], ["#/khutab", "الخطب"], ["#/clips", "المقاطع"], ["#/archive", "الأرشيف"]]],
    ["المؤلفات والمقالات", [...(BOOKS.length ? [["#/books", "الكتب"]] : []), ...(POSTS.length ? [["#/blog", "المقالات"]] : []), ["#/topics", "المواضيع"], ["#/search", "البحث في المكتبة"]]],
    ["عن الشيخ", [...((S.cv || []).length ? [["#/about", "السيرة الذاتية"]] : []), ["#/more", "حسابات الشيخ"]]]
  ];
  $("#foot").innerHTML = `<div class="wrap foot-top">
      <div class="f-brand"><a class="brand big" href="#/">${BRAND}</a><p>${esc(S.brand || "")}: ${esc(S.person?.lede || "")}</p>
        ${(S.accounts || []).length ? `<div class="socials">${S.accounts.map(a => `<a class="ib" href="${esc(a.href)}" target="_blank" rel="noopener" aria-label="${esc(a.label)}" title="${esc(a.label)}">${ico(socialIco(a))}</a>`).join("")}</div>` : ""}</div>
      <nav class="f-cols" aria-label="روابط الموقع">${cols.map(([t, l]) => `<div><h4>${t}</h4>${l.map(([h, x]) => `<a href="${h}">${x}</a>`).join("")}</div>`).join("")}</nav>
    </div>
    <div class="f-giant" aria-hidden="true">القريوتي</div>
    <div class="wrap f-bottom"><span>© ${arD(new Date().getFullYear())} ${esc(S.brand || "")}</span><span>${esc(S.footer || "")}${Y.updated ? ` · آخر تحديث من يوتيوب: ${esc(Y.updated)}` : ""}</span></div>`;
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-heard]"); if (!b) return;
    const id = b.dataset.heard, on = !store.heard[id];
    if (on) store.heard[id] = 1; else delete store.heard[id];
    save();
    $$(`[data-heard="${CSS.escape(id)}"]`).forEach(x => { x.setAttribute("aria-pressed", on); if (x.classList.contains("btn")) { x.classList.toggle("on", on); const sp = x.querySelector("span"); if (sp) sp.textContent = on ? "مسموع" : "علِّم كمسموع"; } });
    $$(`.row[data-id="${CSS.escape(id)}"]`).forEach(r => r.classList.toggle("heard", on));
    document.dispatchEvent(new Event("heard"));
  });
}
function route() {
  cleanups.forEach(f => { try { f(); } catch {} }); cleanups = [];
  rvIO?.disconnect();
  const raw = location.hash.slice(1) || "/";
  const [path, qs] = raw.split("?");
  const parts = path.split("/").filter(Boolean).map(decodeURIComponent);
  const key = parts[0] || "home", arg = parts[1] || "";
  const navKey = NAV_OF[key] ?? key;
  $$("#tnav a").forEach(a => a.dataset.k === navKey ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  const tabKey = key === "search" ? "search" : TABS.some(t => t[2] === navKey) ? navKey : "more";
  $$("#tabbar a").forEach(a => a.dataset.k === tabKey ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.body.dataset.view = key;
  window.scrollTo(0, 0);
  let title = "";
  switch (key) {
    case "home": viewHome(); break;
    case "books": viewBooks(); title = "الكتب"; break;
    case "read": viewRead(arg); title = BOOKS.find(x => x.id === arg)?.title; break;
    case "book": case "course": location.replace("#/program/" + encodeURIComponent(arg)); return;   // old links
    case "program": viewSeries(arg); title = SERIES[arg]?.title; break;
    case "programs": viewPrograms(); title = "البرامج"; break;
    case "topics": viewTopics(); title = "المواضيع"; break;
    case "topic": { const t = TOPIC[arg]; if (!t) { viewNotFound(); break; } const l = ALL.filter(x => x.topic === arg); viewList(l, t.title, `${arN(l.length)} مادة في هذا الموضوع.`, [["#/topics", "المواضيع"]], { topics: false, kinds: true }); title = t.title; break; }
    case "courses": location.replace("#/programs"); return;
    case "khutab": viewList(KHUTAB, "الخطب", `${arN(KHUTAB.length)} خطبة جمعة، مرتبة من الأحدث.`); title = "الخطب"; break;
    case "lectures": viewList(LECTURES, "المحاضرات والكلمات", `${arN(LECTURES.length)} محاضرة.`); title = "المحاضرات"; break;
    case "clips": viewList(CLIPS, "المقاطع", `${arN(CLIPS.length)} مقطعًا قصيرًا منتقًى.`); title = "المقاطع"; break;
    case "archive": viewList(ALL, "الأرشيف", `كل التسجيلات (${arN(ALL.length)}) مرتبة بالسنة.`, [], { kinds: true }); title = "الأرشيف"; break;
    case "lesson": viewLesson(arg); title = BY_ID[arg] && titleOf(BY_ID[arg]); break;
    case "blog": viewBlog(arg); title = PCAT[arg]?.title || "المقالات"; break;
    case "post": viewPost(arg); title = POSTS.find(p => p.id === arg)?.title; break;
    case "more": viewMore(); title = "المزيد"; break;
    case "about": viewAbout(); title = "السيرة"; break;
    case "search": viewSearch(new URLSearchParams(qs || "").get("q") || ""); title = "البحث"; break;
    default: viewNotFound();
  }
  document.title = title ? `${title} | ${S.short || S.brand}` : `${S.person?.pre || ""} ${S.person?.name || ""} — ${S.brand}`.trim();
  $("#view").focus({ preventScroll: true });
  reveal();
}
chrome();
addEventListener("hashchange", route);
route();
