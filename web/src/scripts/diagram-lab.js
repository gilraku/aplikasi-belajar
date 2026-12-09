// Lab Diagram & Pemodelan (blok "dg-lab").
// Pola sama untuk semua jenis diagram: setiap kalimat/potongan (items) diberi satu pilihan (opts),
// gambar di samping langsung tergambar dari pilihan itu, lalu "Cek" menandai yang tepat/keliru beserta alasannya.
// Blok: { type: "dg-lab", kind, title, desc, opts: [{ k, t }], items: [{ t, a, w, ... }], after?: html }
//   kind "usecase"  : actors [{ k, t }] (opsi yang berupa aktor), sys (nama sistem), rel? [dari, ke, "extend"|"include"]
//   kind "flowchart": items berurutan dari atas; item keputusan boleh punya no (indeks tujuan cabang Tidak),
//                     item lain boleh punya loop (indeks tujuan panah balik)
//   kind "pos"      : setiap item punya x, y (pusat) di kanvas w × h; shapes { opsi: bentuk }; edges [[i, j]];
//                     item berbentuk "flow" punya edge [i, j] dan digambar sebagai panah berlabel (DFD)
//   kind "activity" : opts = lajur (swimlane); items berurutan; item dec: true = keputusan, back = indeks tujuan
//                     cabang gagal, ya/tidak = label cabang
//   kind "class"    : classes [{ k, t }]; opsi "<k>.a" = atribut kelas k, "<k>.m" = method, "X" = bukan anggota;
//                     link { mult: ["1", "1..*"], label }
// Jawaban yang benar ada di a; w = alasan (tampil setelah Cek).

const dgEsc = s => esc(String(s == null ? '' : s));
// Pecah teks menjadi paling banyak dua baris di spasi yang paling dekat ke tengah
function dgWrap(s, max = 16) {
  s = String(s); if (s.length <= max) return [s];
  let best = -1;
  for (let i = 0; i < s.length; i++) if (s[i] === ' ' && (best < 0 || Math.abs(i - s.length / 2) < Math.abs(best - s.length / 2))) best = i;
  return best < 0 ? [s] : [s.slice(0, best), s.slice(best + 1)];
}
function dgText(x, y, s, cls = 'dg-tx', max) {
  const ln = dgWrap(s, max);
  return ln.map((t, k) => `<text class="${cls}" x="${x}" y="${(y + 4.5 + (k - (ln.length - 1) / 2) * 15).toFixed(1)}">${dgEsc(t)}</text>`).join('');
}
const dgSt = (d, s, i) => !s.cek || !s.pick[i] ? '' : s.pick[i] === d.items[i].a ? 'ok' : 'no';
const dgAllOk = (d, s) => s.cek && d.items.every((it, i) => s.pick[i] === it.a);
const dgArrow = id => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#17202a"/></marker></defs>`;

// ---------- Bentuk dasar ----------
function dgShape(shape, x, y, t, cls, key) {
  const c = `dg-sh ${cls || ''}`;
  switch (shape) {
    case 'rect': return `<rect class="${c}" x="${x - 66}" y="${y - 22}" width="132" height="44"/>` + dgText(x, y, t);
    case 'round': return `<rect class="${c}" x="${x - 70}" y="${y - 21}" width="140" height="42" rx="14"/>` + dgText(x, y, t);
    case 'term': return `<rect class="${c}" x="${x - 62}" y="${y - 19}" width="124" height="38" rx="19"/>` + dgText(x, y, t);
    case 'io': return `<path class="${c}" d="M${x - 58} ${y - 21}H${x + 74}L${x + 58} ${y + 21}H${x - 74}Z"/>` + dgText(x, y, t);
    case 'diamond': return `<path class="${c}" d="M${x} ${y - 30}L${x + 82} ${y}L${x} ${y + 30}L${x - 82} ${y}Z"/>` + dgText(x, y, t, 'dg-tx', 14);
    case 'ellipse': return `<ellipse class="${c}" cx="${x}" cy="${y}" rx="62" ry="22"/>` + dgText(x, y, t, key ? 'dg-tx dg-key' : 'dg-tx');
    case 'circle': return `<circle class="${c}" cx="${x}" cy="${y}" r="44"/>` + dgText(x, y, t, 'dg-tx', 11);
    case 'store': return `<path class="${c} dg-open" d="M${x + 70} ${y - 20}H${x - 70}V${y + 20}H${x + 70}"/><line class="dg-ln" x1="${x - 46}" y1="${y - 20}" x2="${x - 46}" y2="${y + 20}"/>` + dgText(x + 12, y, t, 'dg-tx', 14);
    default: return `<rect class="dg-sh dg-q" x="${x - 66}" y="${y - 20}" width="132" height="40" rx="6"/>` + dgText(x, y, t, 'dg-tx dg-qt');
  }
}
// Titik tepi bentuk ke arah (tx, ty), supaya garis berhenti di tepi, bukan di tengah
function dgEdge(shape, x, y, tx, ty) {
  const dx = tx - x, dy = ty - y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  if (shape === 'ellipse' || shape === 'circle') { const a = shape === 'circle' ? 44 : 62, b = shape === 'circle' ? 44 : 22; const k = 1 / Math.sqrt((ux * ux) / (a * a) + (uy * uy) / (b * b)); return [x + ux * k, y + uy * k]; }
  if (shape === 'diamond') { const k = 1 / (Math.abs(ux) / 82 + Math.abs(uy) / 30); return [x + ux * k, y + uy * k]; }
  const hw = shape === 'store' ? 70 : 66, hh = shape === 'store' ? 20 : 22;
  const k = Math.min(hw / (Math.abs(ux) || 1e-9), hh / (Math.abs(uy) || 1e-9)); return [x + ux * k, y + uy * k];
}

// ---------- Gambar per jenis ----------
const DG_VIEW = {
  usecase(d, s) {
    const W = 640, H = 480, ax = 58, ay = 200, px = 582, ox = [238, 402];
    const actors = d.actors || [];
    const cols = actors.map(a => d.items.map((it, i) => i).filter(i => s.pick[i] === a.k));
    const slot = list => { const st = Math.min(78, 370 / Math.max(list.length, 1)), top = 95 + (370 - st * list.length) / 2; return list.map((i, n) => ({ i, y: top + n * st })); };
    const actor = (x, name) => `<g class="dg-act"><circle cx="${x}" cy="${ay}" r="11"/><path d="M${x} ${ay + 11}v30M${x - 16} ${ay + 22}h32M${x} ${ay + 41}l-13 20M${x} ${ay + 41}l13 20"/>${dgText(x, ay + 80, name, 'dg-tx dg-big')}</g>`;
    let h = `<rect class="dg-box" x="128" y="18" width="384" height="450" rx="10"/><text class="dg-sys" x="142" y="40">${dgEsc(d.sys || 'Sistem')}</text>`;
    h += actors.map((a, k) => actor(k ? px : ax, a.t)).join('');
    const pos = {};
    cols.forEach((list, k) => slot(list).forEach(o => {
      const x = ox[k], lx = k ? px - 18 : ax + 18, ex = k ? x + 70 : x - 70; pos[o.i] = [x, o.y];
      h += `<line class="dg-ln" x1="${lx}" y1="${ay + 28}" x2="${ex}" y2="${o.y}"/><ellipse class="dg-sh ${dgSt(d, s, o.i)}" cx="${x}" cy="${o.y}" rx="72" ry="24"/>` + dgText(x, o.y, d.items[o.i].t);
    }));
    if (!cols.some(c => c.length)) h += `<text class="dg-empty" x="320" y="245">Pilih aktor di daftar kegiatan.</text>`;
    const r = d.rel;
    if (r && dgAllOk(d, s) && pos[r[0]] && pos[r[1]]) {
      const [x1, y1] = pos[r[0]], [, y2] = pos[r[1]], dn = y2 > y1, sy = y1 + (dn ? 24 : -24), ty = y2 + (dn ? -24 : 24);
      h += dgArrow('dgu') + `<path class="dg-rel" marker-end="url(#dgu)" d="M${x1} ${sy}L${x1} ${ty}"/><text class="dg-rel-t" x="${x1 + 8}" y="${(sy + ty) / 2 + 4}">«${dgEsc(r[2])}»</text>`;
    }
    return { w: W, h: H, svg: h };
  },

  flowchart(d, s) {
    const SH = { T: 'term', IO: 'io', P: 'rect', D: 'diamond' };
    const W = 520, cx = 230, gap = 74, top = 40, Y = i => top + i * gap, H = Y(d.items.length - 1) + 50;
    const half = i => (SH[s.pick[i]] === 'diamond' ? 30 : 21);
    const hw = i => ({ term: 62, io: 66, rect: 66, diamond: 82 })[SH[s.pick[i]]] || 66;
    let h = dgArrow('dgf');
    d.items.forEach((it, i) => {
      if (i < d.items.length - 1 && !(d.items[i + 1] && d.items[i + 1].skipIn)) {
        h += `<line class="dg-ln" marker-end="url(#dgf)" x1="${cx}" y1="${Y(i) + half(i)}" x2="${cx}" y2="${Y(i + 1) - half(i + 1) - 1}"/>`;
        if (it.no != null) h += `<text class="dg-lbl" x="${cx + 8}" y="${Y(i) + half(i) + 16}">Ya</text>`;
      }
      if (it.no != null) { const rx = cx + hw(i), lane = 440, t = it.no;
        h += `<path class="dg-ln dg-fl" marker-end="url(#dgf)" d="M${rx} ${Y(i)}H${lane}V${Y(t)}H${cx + hw(t) + 2}"/><text class="dg-lbl" x="${rx + 10}" y="${Y(i) - 8}">Tidak</text>`; }
      if (it.loop != null) { const lane = 50, t = it.loop;
        h += `<path class="dg-ln dg-fl" marker-end="url(#dgf)" d="M${cx - hw(i)} ${Y(i)}H${lane}V${Y(t)}H${cx - hw(t) - 2}"/>`; }
    });
    d.items.forEach((it, i) => { h += dgShape(SH[s.pick[i]], cx, Y(i), it.t, dgSt(d, s, i)); });
    return { w: W, h: H, svg: h };
  },

  pos(d, s) {
    const shapeOf = i => (d.shapes || {})[s.pick[i]];
    let h = dgArrow('dgp');
    (d.edges || []).forEach(([i, j]) => { const a = d.items[i], b = d.items[j], si = shapeOf(i), sj = shapeOf(j);
      if (si === 'none' || sj === 'none' || si === 'flow' || sj === 'flow') return;
      const [x1, y1] = dgEdge(si, a.x, a.y, b.x, b.y), [x2, y2] = dgEdge(sj, b.x, b.y, a.x, a.y);
      h += `<line class="dg-ln" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`; });
    d.items.forEach((it, i) => { if (shapeOf(i) !== 'flow' || !it.edge) return;
      const a = d.items[it.edge[0]], b = d.items[it.edge[1]], off = it.bend || 0;
      const [x1, y1] = dgEdge(shapeOf(it.edge[0]) || 'rect', a.x, a.y + off, b.x, b.y + off), [x2, y2] = dgEdge(shapeOf(it.edge[1]) || 'rect', b.x, b.y + off, a.x, a.y + off);
      h += `<line class="dg-ln dg-flow ${dgSt(d, s, i)}" marker-end="url(#dgp)" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
      h += `<text class="dg-lbl dg-flt ${dgSt(d, s, i)}" x="${it.lx}" y="${it.ly}">${dgEsc(it.t)}</text>`; });
    d.items.forEach((it, i) => { const sh = shapeOf(i); if (sh === 'flow' || sh === 'none' || it.x == null) return;
      h += dgShape(sh, it.x, it.y, it.t, dgSt(d, s, i), s.pick[i] === d.keyOpt); });
    (d.labels || []).forEach(l => { if (dgAllOk(d, s)) h += `<text class="dg-card" x="${l.x}" y="${l.y}">${dgEsc(l.t)}</text>`; });
    return { w: d.w || 640, h: d.h || 420, svg: h };
  },

  activity(d, s) {
    const lanes = d.opts, LW = 250, W = 40 + lanes.length * LW, top = 66, gap = 74, Y = i => top + 40 + i * gap, H = Y(d.items.length) + 40;
    const X = i => { const k = lanes.findIndex(o => o.k === s.pick[i]); return k < 0 ? W / 2 : 20 + k * LW + LW / 2; };
    let h = dgArrow('dga');
    lanes.forEach((o, k) => { h += `<rect class="dg-lane" x="${20 + k * LW}" y="14" width="${LW}" height="${H - 24}"/><text class="dg-lane-t" x="${20 + k * LW + LW / 2}" y="38">${dgEsc(o.t)}</text>`; });
    const half = i => (d.items[i].dec ? 30 : 21);
    h += `<circle class="dg-start" cx="${X(0)}" cy="${top + 4}" r="10"/><line class="dg-ln" marker-end="url(#dga)" x1="${X(0)}" y1="${top + 14}" x2="${X(0)}" y2="${Y(0) - 22}"/>`;
    const link = (i, j, lab) => { const x1 = X(i), y1 = Y(i) + half(i), x2 = X(j), y2 = Y(j) - half(j) - 1;
      h += x1 === x2 ? `<line class="dg-ln" marker-end="url(#dga)" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`
        : `<path class="dg-ln dg-fl" marker-end="url(#dga)" d="M${x1} ${y1}V${(y1 + y2) / 2}H${x2}V${y2}"/>`;
      if (lab) h += `<text class="dg-lbl" x="${x1 + 8}" y="${y1 + 15}">${dgEsc(lab)}</text>`; };
    d.items.forEach((it, i) => {
      if (i < d.items.length - 1) link(i, i + 1, it.dec ? it.ya : '');
      if (it.dec && it.back != null) { const x = X(i) - 82, t = it.back, lane = Math.max(28, Math.min(X(i), X(t)) - 104);
        h += `<path class="dg-ln dg-fl" marker-end="url(#dga)" d="M${x} ${Y(i)}H${lane}V${Y(t)}H${X(t) - 71}"/><text class="dg-lbl" x="${lane + 6}" y="${Y(i) - 8}">${dgEsc(it.tidak || '')}</text>`; }
    });
    const last = d.items.length - 1, ey = Y(last + 1) - 30;
    h += `<line class="dg-ln" marker-end="url(#dga)" x1="${X(last)}" y1="${Y(last) + half(last)}" x2="${X(last)}" y2="${ey - 13}"/><circle class="dg-end" cx="${X(last)}" cy="${ey}" r="12"/><circle class="dg-start" cx="${X(last)}" cy="${ey}" r="7"/>`;
    d.items.forEach((it, i) => { h += dgShape(s.pick[i] ? (it.dec ? 'diamond' : 'round') : '', X(i), Y(i), it.t, dgSt(d, s, i)); });
    return { w: W, h: H, svg: h };
  },

  class(d, s) {
    const cls = d.classes || [], W = 640, CW = 224, xs = [30, W - 30 - CW];
    const mem = (k, t) => d.items.map((it, i) => i).filter(i => s.pick[i] === `${k}.${t}`);
    const boxes = cls.map((c, k) => ({ c, x: xs[k], a: mem(c.k, 'a'), m: mem(c.k, 'm') }));
    const H = 60 + Math.max(4, ...boxes.map(b => b.a.length + b.m.length + 1)) * 26 + 70;
    let h = '';
    boxes.forEach(b => {
      const rowH = 26, hA = Math.max(1, b.a.length) * rowH + 12, hM = Math.max(1, b.m.length) * rowH + 12, y0 = 40, y1 = y0 + 40, y2 = y1 + hA;
      h += `<rect class="dg-box" x="${b.x}" y="${y0}" width="${CW}" height="${40 + hA + hM}"/><line class="dg-ln" x1="${b.x}" y1="${y1}" x2="${b.x + CW}" y2="${y1}"/><line class="dg-ln" x1="${b.x}" y1="${y2}" x2="${b.x + CW}" y2="${y2}"/>`;
      h += `<text class="dg-tx dg-big" x="${b.x + CW / 2}" y="${y0 + 26}">${dgEsc(b.c.t)}</text>`;
      const row = (list, y) => list.map((i, r) => `<text class="dg-mem ${dgSt(d, s, i)}" x="${b.x + 12}" y="${y + 24 + r * rowH}">${dgEsc(d.items[i].t)}</text>`).join('');
      h += row(b.a, y1) + row(b.m, y2);
      b.mid = y0 + 20;
    });
    const L = d.link;
    if (L && boxes.length === 2) { const y = 60, x1 = xs[0] + CW, x2 = xs[1];
      h += `<line class="dg-ln" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>`;
      if (dgAllOk(d, s)) h += `<text class="dg-card" x="${x1 + 8}" y="${y - 8}" style="text-anchor:start">${dgEsc(L.mult[0])}</text><text class="dg-card" x="${x2 - 8}" y="${y - 8}" style="text-anchor:end">${dgEsc(L.mult[1])}</text><text class="dg-lbl" x="${(x1 + x2) / 2}" y="${y + 18}" style="text-anchor:middle">${dgEsc(L.label || '')}</text>`; }
    return { w: W, h: H, svg: h };
  }
};

const DG_LAB = {
  init: () => ({ pick: {}, cek: false }),
  render(d, s, n) {
    const items = d.items || [], v = (DG_VIEW[d.kind] || DG_VIEW.pos)(d, s), all = dgAllOk(d, s);
    const nPick = Object.keys(s.pick).length, nOk = items.filter((it, i) => s.pick[i] === it.a).length;
    const lbl = k => (d.opts.find(o => o.k === k) || {}).t || k;
    const kind = s.cek ? (all ? ['al-k-ok', 'Benar semua'] : ['al-k-bad', 'Ada yang keliru']) : ['', 'Menyusun'];
    const list = items.map((it, i) => { const st = dgSt(d, s, i);
      const why = st ? `<div class="dg-why"><b>${st === 'ok' ? 'Tepat.' : 'Belum tepat: ' + dgEsc(lbl(it.a)) + '.'}</b> <span class="rich">${rich(it.w || '')}</span></div>` : '';
      return `<div class="dg-it ${st}"><div class="dg-it-t rich">${rich(it.t)}</div><div class="dg-pick" role="group" aria-label="${dgEsc(it.t)}">${d.opts.map(o =>
        `<button ${act(n, 'pick', i + ':' + o.k)} aria-pressed="${s.pick[i] === o.k}">${dgEsc(o.t)}</button>`).join('')}</div>${why}</div>`; }).join('');
    return `<div class="dg">
      <div class="dg-grid">
        <div class="dg-left"><div class="dg-stage"><svg class="dg-svg" viewBox="0 0 ${v.w} ${v.h}" style="--dgw:${v.w}" role="img" aria-label="${dgEsc(d.title || 'Diagram')}">${v.svg}</svg></div>
          <div class="dg-stat"><span class="al-kind ${kind[0]}">${kind[1]}</span><b>${s.cek ? `${nOk} dari ${items.length} tepat` : `${nPick} dari ${items.length} dipilih`}</b></div></div>
        <div class="dg-right">
          ${d.task ? `<div class="al-note"><b>Tugas</b><span class="rich">${rich(d.task)}</span></div>` : ''}
          <div class="dg-items">${list}</div>
          <div class="dg-btns"><button class="al-btn is-main" ${act(n, 'cek')}>Cek</button><button class="al-btn" ${act(n, 'ulang')}>Ulang</button></div>
          ${s.cek && !all ? `<p class="dg-hint">${items.length - nOk} belum tepat${nPick < items.length ? `, ${items.length - nPick} belum dipilih` : ''}. Baca alasannya, ubah pilihan, lalu Cek lagi.</p>` : ''}
          ${all && d.after ? `<div class="al-note dg-after"><b>${dgEsc(d.afterTitle || 'Langkah berikutnya')}</b><span class="rich">${rich(d.after)}</span></div>` : ''}
        </div>
      </div></div>`;
  },
  on: {
    pick(d, s, arg, n) { const [i, k] = String(arg).split(':'); s.pick[i] = k; s.cek = false;
      setTimeout(() => { const b = document.querySelector(`#blk-${n} [data-act="pick"][data-arg="${CSS.escape(arg)}"]`); if (b) b.focus({ preventScroll: true }); }); },
    cek(d, s, arg, n) { s.cek = true;
      setTimeout(() => { const b = document.querySelector(`#blk-${n} [data-act="cek"]`); if (b) b.focus({ preventScroll: true }); }); },
    ulang(d, s) { s.pick = {}; s.cek = false; }
  }
};
