// Lab "Alat kerja web": tiga blok tiruan yang berjalan sepenuhnya di halaman (tidak ada perintah sungguhan yang dijalankan).
//   http-lab     : pilih permintaan, tebak status code, lalu lihat request dan response lengkap
//   devtools-lab : halaman tiruan + panel Elements (pilih elemen, matikan aturan CSS), Console (perintah di tombol),
//                  Network (daftar berkas yang dimuat, cari yang gagal)
//   git-lab      : terminal Git tiruan dengan folder kerja, staging, repositori, remote, dan grafik commit
// Semua teks dari sumber/ ditulis lewat esc() atau rich(); halaman tiruan dibangun dari data terstruktur, bukan HTML mentah.

const wlEsc = s => esc(String(s == null ? '' : s));
const wlTab = (n, action, arg, label, on) => `<button class="wl-tab" ${act(n, action, arg)} aria-pressed="${!!on}">${label}</button>`;
function wlFocus(n, sel) { setTimeout(() => { const b = document.querySelector(`#blk-${n} ${sel}`); if (b) b.focus({ preventScroll: true }); }); }

// =====================================================================
//  HTTP
// =====================================================================
// def: { cases: [{ label, req: { method, url, host, headers: [[k, v]], body }, status, opts: [status…], res: { headers, body }, why }] }
const wlStatusCls = st => { const c = +String(st).slice(0, 1); return c === 2 ? 'ok' : c === 3 ? 'go' : c === 4 ? 'bad' : 'err'; };
const HTTP_LAB = {
  init: () => ({ sel: 0, guess: {} }),
  render(d, s, n) {
    const c = d.cases[s.sel] || d.cases[0], g = s.guess[s.sel], done = g != null;
    const head = (h = []) => h.map(([k, v]) => `<span class="wl-hk">${wlEsc(k)}:</span> ${wlEsc(v)}`).join('\n');
    const req = `<span class="wl-m">${wlEsc(c.req.method)}</span> ${wlEsc(c.req.url)} HTTP/1.1\n<span class="wl-hk">Host:</span> ${wlEsc(c.req.host)}${c.req.headers && c.req.headers.length ? '\n' + head(c.req.headers) : ''}${c.req.body ? '\n\n' + wlEsc(c.req.body) : ''}`;
    const cls = wlStatusCls(c.status);
    const res = `HTTP/1.1 <span class="wl-st ${cls}">${wlEsc(c.status)}</span>${c.res.headers && c.res.headers.length ? '\n' + head(c.res.headers) : ''}${c.res.body ? '\n\n' + wlEsc(c.res.body) : ''}`;
    return `<div class="wl">
      <div class="wl-tabs" role="group" aria-label="Pilih permintaan">${d.cases.map((x, i) => wlTab(n, 'sel', i, `${s.guess[i] != null ? (s.guess[i] === x.status ? '✓ ' : '✗ ') : ''}${wlEsc(x.label)}`, i === s.sel)).join('')}</div>
      <div class="wl-http">
        <div class="wl-pane"><div class="wl-cap">Browser mengirim <b>request</b></div><pre class="wl-pre">${req}</pre></div>
        <div class="wl-pane">
          <div class="wl-cap">Server membalas <b>response</b></div>
          ${done ? `<pre class="wl-pre">${res}</pre>` : `<div class="wl-guess"><p>Status code apa yang akan dibalas server?</p><div class="wl-opts">${c.opts.map(o => `<button class="al-btn" ${act(n, 'tebak', o)}>${wlEsc(o)}</button>`).join('')}</div></div>`}
        </div>
      </div>
      ${done ? `<div class="al-note ${g === c.status ? '' : 'wl-no'}"><b>${g === c.status ? 'Tebakanmu tepat' : 'Tebakanmu ' + wlEsc(g) + ', yang benar ' + wlEsc(c.status)}</b><span class="rich">${rich(c.why)}</span></div>
        <div class="dg-btns">${s.sel < d.cases.length - 1 ? `<button class="al-btn is-main" ${act(n, 'sel', s.sel + 1)}>Permintaan berikutnya</button>` : ''}<button class="al-btn" ${act(n, 'ulang')}>Tebak ulang semua</button></div>` : ''}
    </div>`;
  },
  on: {
    sel(d, s, arg, n) { s.sel = +arg; wlFocus(n, `[data-act="sel"][data-arg="${+arg}"]`); },
    tebak(d, s, arg, n) { s.guess[s.sel] = arg; wlFocus(n, '.al-note'); },
    ulang(d, s) { s.guess = {}; s.sel = 0; }
  }
};

// =====================================================================
//  DevTools
// =====================================================================
// def: { title, url, nodes: [{ id, tag, depth, text?, attrs?: [[k, v]], css: [[prop, val]], why? }],
//        console: [{ cmd, out, err?, why }], network: [{ name, type, status, size, why }] }
// css berisi aturan yang berlaku pada elemen itu; aturan yang dimatikan di panel Elements tidak dipakai di halaman tiruan.
const WL_CSS_OK = /^[a-z-]+$/;
const wlCssVal = v => String(v).replace(/[;{}<>"]/g, '');
const DEVTOOLS_LAB = {
  init: () => ({ tab: 'elements', sel: '', off: {}, log: [], net: -1, netOn: false }),
  render(d, s, n) {
    const nodes = d.nodes || [], byId = Object.fromEntries(nodes.map(x => [x.id, x]));
    const style = x => (x.css || []).filter(([p]) => WL_CSS_OK.test(p) && !(s.off[x.id] || {})[p]).map(([p, v]) => `${p}:${wlCssVal(v)}`).join(';');
    // halaman tiruan: susun pohon dari depth
    const kids = {}; const stack = [];
    nodes.forEach(x => { while (stack.length && stack[stack.length - 1].depth >= x.depth) stack.pop(); const par = stack.length ? stack[stack.length - 1].id : ''; (kids[par] = kids[par] || []).push(x); stack.push(x); });
    const TAGS = new Set(['header', 'nav', 'main', 'section', 'article', 'footer', 'div', 'h1', 'h2', 'h3', 'p', 'a', 'ul', 'li', 'button', 'img', 'span', 'strong', 'label', 'form']);
    const INLINE = new Set(['a', 'span', 'strong']);
    // Elemen tiruan selalu div/span berkelas wl-t-<tag>, supaya judul halaman tiruan tidak ikut menjadi judul halaman Sinau
    const page = par => (kids[par] || []).map(x => { const tag = TAGS.has(x.tag) ? x.tag : 'div', el = INLINE.has(tag) ? 'span' : 'div';
      const inner = tag === 'img' ? `<span class="wl-img">${wlEsc(x.text || 'gambar')}</span>` : wlEsc(x.text || '') + page(x.id);
      return `<${el} class="wl-el wl-t-${tag}${s.sel === x.id ? ' is-sel' : ''}" data-dt="${wlEsc(x.id)}" style="${style(x)}">${inner}</${el}>`; }).join('');
    const tree = nodes.map(x => { const at = (x.attrs || []).map(([k, v]) => ` <span class="wl-ak">${wlEsc(k)}</span>=<span class="wl-av">"${wlEsc(v)}"</span>`).join('');
      return `<button class="wl-node${s.sel === x.id ? ' is-on' : ''}" style="padding-left:${0.5 + x.depth * 0.9}rem" ${act(n, 'pilih', x.id)}><span class="wl-tg">&lt;${wlEsc(x.tag)}</span>${at}<span class="wl-tg">&gt;</span>${x.text ? `<span class="wl-txt">${wlEsc(x.text.length > 28 ? x.text.slice(0, 26) + '…' : x.text)}</span>` : ''}</button>`; }).join('');
    const cur = byId[s.sel];
    const styles = cur ? `<div class="wl-styles"><div class="wl-cap">Styles untuk <code>${wlEsc(cur.tag)}${(cur.attrs || []).filter(a => a[0] === 'class').map(a => '.' + wlEsc(a[1]).split(' ').join('.')).join('')}</code> (centang untuk menyalakan atau mematikan)</div>
        ${(cur.css || []).length ? (cur.css || []).map(([p, v]) => { const on = !(s.off[cur.id] || {})[p];
          return `<label class="wl-rule${on ? '' : ' is-off'}"><input type="checkbox" ${on ? 'checked' : ''} ${act(n, 'css', cur.id + '|' + p)}><span><span class="wl-p">${wlEsc(p)}</span>: <span class="wl-v">${wlEsc(v)}</span>;</span></label>`; }).join('') : '<p class="wl-dim">Elemen ini tidak punya aturan CSS sendiri.</p>'}
        ${cur.why ? `<p class="wl-why rich">${rich(cur.why)}</p>` : ''}</div>` : '<p class="wl-dim">Klik salah satu baris di pohon Elements. Elemennya akan disorot di halaman.</p>';
    const cons = `<div class="wl-console"><div class="wl-out" aria-live="polite">${s.log.map(i => { const c = d.console[i];
        return `<div class="wl-ln"><span class="wl-pr">&gt;</span> ${wlEsc(c.cmd)}</div><div class="wl-ln ${c.err ? 'wl-err' : 'wl-res'}">${wlEsc(c.out)}</div>${c.why ? `<div class="wl-ln wl-why2 rich">${rich(c.why)}</div>` : ''}`; }).join('') || '<div class="wl-dim">Ketuk perintah di bawah untuk menjalankannya di halaman ini.</div>'}</div>
      <div class="wl-chips">${d.console.map((c, i) => `<button class="wl-chip" ${act(n, 'jalan', i)}>${wlEsc(c.cmd)}</button>`).join('')}</div>${s.log.length ? `<button class="al-btn" ${act(n, 'bersih')}>Bersihkan console</button>` : ''}</div>`;
    const net = s.netOn ? `<div class="wl-net"><table><thead><tr><th>Nama</th><th>Status</th><th>Jenis</th><th>Ukuran</th></tr></thead><tbody>${d.network.map((f, i) =>
        `<tr class="${+f.status >= 400 ? 'is-bad' : ''}${s.net === i ? ' is-on' : ''}"><td><button ${act(n, 'berkas', i)}>${wlEsc(f.name)}</button></td><td>${wlEsc(f.status)}</td><td>${wlEsc(f.type)}</td><td>${wlEsc(f.size)}</td></tr>`).join('')}</tbody></table>
        ${s.net >= 0 ? `<div class="al-note"><b>${wlEsc(d.network[s.net].name)}</b><span class="rich">${rich(d.network[s.net].why)}</span></div>` : '<p class="wl-dim">Klik nama berkas untuk melihat keterangannya. Berkas berwarna merah gagal dimuat.</p>'}</div>`
      : `<div class="wl-dim wl-netempty">Panel Network hanya mencatat permintaan yang terjadi <b>setelah</b> panel dibuka. <button class="al-btn is-main" ${act(n, 'muat')}>Muat ulang halaman</button></div>`;
    return `<div class="wl wl-dt-grid">
      <div class="wl-browser"><div class="wl-bar"><span class="wl-dot"></span><span class="wl-dot"></span><span class="wl-dot"></span><span class="wl-url">${wlEsc(d.url)}</span></div><div class="wl-page">${page('')}</div></div>
      <div class="wl-dev"><div class="wl-tabs wl-dtabs" role="group" aria-label="Panel DevTools">${[['elements', 'Elements'], ['console', 'Console'], ['network', 'Network']].map(([k, t]) => wlTab(n, 'tab', k, t, s.tab === k)).join('')}</div>
        <div class="wl-panel">${s.tab === 'elements' ? `<div class="wl-tree">${tree}</div>${styles}` : s.tab === 'console' ? cons : net}</div></div>
    </div>`;
  },
  on: {
    tab(d, s, arg, n) { s.tab = arg; wlFocus(n, `[data-act="tab"][data-arg="${arg}"]`); },
    pilih(d, s, arg, n) { s.sel = arg; wlFocus(n, `[data-act="pilih"][data-arg="${CSS.escape(arg)}"]`); },
    css(d, s, arg, n) { const [id, p] = String(arg).split('|'); s.off[id] = s.off[id] || {}; s.off[id][p] = !s.off[id][p]; wlFocus(n, `[data-act="css"][data-arg="${CSS.escape(arg)}"]`); },
    jalan(d, s, arg, n) { s.log.push(+arg); wlFocus(n, `[data-act="jalan"][data-arg="${+arg}"]`); setTimeout(() => { const o = document.querySelector(`#blk-${n} .wl-out`); if (o) o.scrollTop = o.scrollHeight; }); },
    bersih(d, s) { s.log = []; },
    muat(d, s, arg, n) { s.netOn = true; wlFocus(n, '.wl-net button'); },
    berkas(d, s, arg, n) { s.net = +arg; wlFocus(n, `[data-act="berkas"][data-arg="${+arg}"]`); }
  }
};

// =====================================================================
//  Git
// =====================================================================
// def: { start: "awal" | "remote", files: ["index.html", …], missions: [{ t, cmd, head?, chips: [perintah…] }],
//        incoming?: { m, file } (commit teman yang muncul di remote; diambil dengan git pull) }
// cmd yang dikenali untuk misi: edit, status, add, commit, log, branch, switch, switchc, merge, merge-ff, push, pull
const WL_HASH = ['a1f3c9e', '7b2d04a', 'c58e1f2', 'e09a7d3', '4f6b8c1', '92d3e5a', '3c7a9b0', 'd41e6f8', '5b9c2a7', '8e0f3d1'];
function wlGitInit(d) {
  const G = { files: Object.fromEntries((d.files || ['index.html', 'style.css']).map(f => [f, 'cl'])), commits: [{ h: WL_HASH[0], m: 'Awal proyek', b: 'main', p: [] }], br: { main: 0 }, head: 'main', step: 0, out: [], hx: 1, remote: null, pulled: false, note: '' };
  if (d.start === 'remote') { G.commits.push({ h: WL_HASH[1], m: 'Tambah halaman jadwal', b: 'main', p: [0] }); G.br.main = 1; G.remote = { main: 1 }; G.hx = 2; }
  G.out.push({ c: 'm', t: d.start === 'remote' ? 'Repositori hasil git clone. Kamu di cabang main, sama dengan origin/main di GitHub.' : 'Repositori siap. Kamu di cabang main.' });
  return G;
}
const wlAnc = (G, a, b) => { const seen = new Set(), st = [b]; while (st.length) { const i = st.pop(); if (i === a) return true; if (seen.has(i)) continue; seen.add(i); st.push(...G.commits[i].p); } return false; };
function wlGitRun(d, G, raw) {
  const c = String(raw).trim().replace(/\s+/g, ' '); if (!c) return null;
  const say = (t, k = '') => G.out.push({ c: k, t }); say('$ ' + c, 'c');
  const f = G.files, dirty = Object.values(f).some(v => v !== 'cl');
  const newHash = () => WL_HASH[G.hx++ % WL_HASH.length];
  let m, kind = null;
  if ((m = c.match(/^ubah (\S+)$/))) { if (f[m[1]] != null) { f[m[1]] = 'mod'; say(`(kamu mengedit ${m[1]} di editor)`, 'm'); kind = 'edit'; } else say('berkas tidak ada di folder ini', 'e'); }
  else if (c === 'git status') {
    const md = Object.keys(f).filter(k => f[k] === 'mod'), sg = Object.keys(f).filter(k => f[k] === 'stg');
    say(`On branch ${G.head}`);
    if (G.remote && G.remote[G.head] != null) { const r = G.remote[G.head], l = G.br[G.head]; say(r === l ? `Your branch is up to date with 'origin/${G.head}'.` : wlAnc(G, r, l) ? `Your branch is ahead of 'origin/${G.head}'. (git push untuk mengirim)` : `Your branch and 'origin/${G.head}' have diverged.`); }
    if (sg.length) say('Changes to be committed:\n' + sg.map(k => '\tmodified:   ' + k).join('\n'), 'g');
    if (md.length) say('Changes not staged for commit:\n' + md.map(k => '\tmodified:   ' + k).join('\n'), 'e');
    if (!sg.length && !md.length) say('nothing to commit, working tree clean');
    kind = 'status';
  }
  else if ((m = c.match(/^git add (\S+)$/))) {
    if (m[1] !== '.' && f[m[1]] == null) say(`fatal: pathspec '${m[1]}' did not match any files`, 'e');
    else { const ks = m[1] === '.' ? Object.keys(f) : [m[1]]; let any = false; ks.forEach(k => { if (f[k] === 'mod') { f[k] = 'stg'; any = true; } }); if (!any) say('(tidak ada perubahan untuk ditambahkan)', 'm'); kind = 'add'; }
  }
  else if ((m = c.match(/^git commit -m ["“'](.+?)["”']$/))) {
    const sg = Object.keys(f).filter(k => f[k] === 'stg');
    if (!sg.length) say('nothing added to commit (pakai git add dulu)', 'e');
    else { const h = newHash(); G.commits.push({ h, m: m[1], b: G.head, p: [G.br[G.head]] }); G.br[G.head] = G.commits.length - 1; sg.forEach(k => { f[k] = 'cl'; });
      say(`[${G.head} ${h}] ${m[1]}\n ${sg.length} file changed`, 'g'); kind = 'commit'; }
  }
  else if (/^git commit\b/.test(c)) say('Tulis pesan dalam tanda kutip: git commit -m "pesan"', 'e');
  else if (c === 'git log --oneline' || c === 'git log') {
    const ls = [], seen = new Set(), q = [G.br[G.head]];
    while (q.length) { const i = q.shift(); if (seen.has(i)) continue; seen.add(i); ls.push(i); q.push(...G.commits[i].p); }
    ls.sort((a, b) => b - a);
    say(ls.map(i => { const k = G.commits[i], tags = Object.keys(G.br).filter(b => G.br[b] === i).map(b => (b === G.head ? 'HEAD -> ' : '') + b).concat(Object.keys(G.remote || {}).filter(b => G.remote[b] === i).map(b => 'origin/' + b)); return `${k.h}${tags.length ? ' (' + tags.join(', ') + ')' : ''} ${k.m}`; }).join('\n'));
    kind = 'log';
  }
  else if ((m = c.match(/^git (?:switch -c|checkout -b) (\S+)$/))) { if (G.br[m[1]] != null) say(`fatal: a branch named '${m[1]}' already exists`, 'e'); else { G.br[m[1]] = G.br[G.head]; G.head = m[1]; say(`Switched to a new branch '${m[1]}'`); kind = 'switchc'; } }
  else if (c === 'git branch') say(Object.keys(G.br).map(b => (b === G.head ? '* ' : '  ') + b).join('\n'));
  else if ((m = c.match(/^git branch (\S+)$/))) { if (G.br[m[1]] != null) say(`fatal: a branch named '${m[1]}' already exists`, 'e'); else { G.br[m[1]] = G.br[G.head]; say(`(cabang ${m[1]} dibuat; kamu masih di ${G.head})`, 'm'); kind = 'branch'; } }
  else if ((m = c.match(/^git (?:switch|checkout) (\S+)$/))) {
    if (G.br[m[1]] == null) say(`fatal: invalid reference: ${m[1]}`, 'e');
    else if (dirty) say('error: ada perubahan yang belum di-commit. Commit dulu sebelum pindah cabang.', 'e');
    else if (m[1] === G.head) say(`Already on '${m[1]}'`);
    else { G.head = m[1]; say(`Switched to branch '${m[1]}'`); kind = 'switch'; }
  }
  else if ((m = c.match(/^git merge (\S+)$/))) {
    const t = G.br[m[1]], h = G.br[G.head];
    if (t == null) say(`merge: ${m[1]} - not something we can merge`, 'e');
    else if (dirty) say('error: commit dulu perubahanmu sebelum merge.', 'e');
    else if (m[1] === G.head || wlAnc(G, t, h)) say('Already up to date.');
    else if (wlAnc(G, h, t)) { say(`Updating ${G.commits[h].h}..${G.commits[t].h}\nFast-forward`, 'g'); G.br[G.head] = t; kind = 'merge-ff'; }
    else { const hh = newHash(); G.commits.push({ h: hh, m: `Merge branch '${m[1]}'`, b: G.head, p: [h, t] }); G.br[G.head] = G.commits.length - 1; say(`Merge made by the 'ort' strategy.\n[${G.head} ${hh}] Merge branch '${m[1]}'`, 'g'); kind = 'merge'; }
  }
  else if (/^git pull( origin \S+)?$/.test(c)) {
    if (!G.remote) say('fatal: tidak ada remote. Repositori ini belum terhubung ke GitHub.', 'e');
    else if (dirty) say('error: commit dulu perubahanmu sebelum pull.', 'e');
    else if (G.head !== 'main') say(`(cabang ${G.head} belum ada di GitHub; pindah ke main untuk pull)`, 'm');
    else {
      if (d.incoming && !G.pulled) { const hh = newHash(); G.commits.push({ h: hh, m: d.incoming.m, b: 'main', p: [G.remote.main] }); G.remote.main = G.commits.length - 1; G.pulled = true; }
      const r = G.remote.main, l = G.br.main;
      if (r === l || wlAnc(G, r, l)) say('Already up to date.');
      else if (wlAnc(G, l, r)) { say(`remote: Counting objects… done.\nUpdating ${G.commits[l].h}..${G.commits[r].h}\nFast-forward\n ${d.incoming ? d.incoming.file : 'file'} | 4 ++--`, 'g'); G.br.main = r; kind = 'pull'; }
      else { const hh = newHash(); G.commits.push({ h: hh, m: "Merge branch 'main' of github.com", b: 'main', p: [l, r] }); G.br.main = G.commits.length - 1; say('Merge made by the \'ort\' strategy.', 'g'); kind = 'pull'; }
    }
  }
  else if ((m = c.match(/^git push(?: (?:-u )?origin (\S+))?$/))) {
    const b = m[1] || G.head;
    if (!G.remote) say('fatal: tidak ada remote. Repositori ini belum terhubung ke GitHub.', 'e');
    else if (G.br[b] == null) say(`error: src refspec ${b} does not match any`, 'e');
    else if (G.remote[b] == null && !m[1]) say(`fatal: The current branch ${b} has no upstream branch.\nPakai: git push -u origin ${b}`, 'e');
    else if (G.remote[b] != null && !wlAnc(G, G.remote[b], G.br[b])) say(`! [rejected] ${b} -> ${b} (fetch first)\nhint: Di GitHub ada commit yang belum kamu punya. Jalankan git pull dulu.`, 'e');
    else if (G.remote[b] === G.br[b]) say('Everything up-to-date');
    else { const old = G.remote[b]; G.remote[b] = G.br[b]; say(`To github.com:kelas/proyek.git\n   ${old != null ? G.commits[old].h + '..' : '* [new branch]      '}${G.commits[G.br[b]].h}  ${b} -> ${b}`, 'g'); kind = 'push'; }
  }
  else if (/^git (clone|init|diff|reset|rebase|stash|fetch|restore|rm|remote)\b/.test(c)) say('Perintah ini benar ada di Git, tetapi tidak dipakai di lab ini. Ikuti misi di sebelah kiri.', 'm');
  else say(`perintah tidak dikenal: ${c}`, 'e');
  const ms = (d.missions || [])[G.step];
  if (ms && kind && (ms.cmd === kind || (ms.cmd === 'merge' && kind === 'merge-ff')) && (!ms.head || ms.head === G.head)) G.step++;
  if (kind) G.note = kind;
  return kind;
}
function wlGitGraph(G) {
  const lanes = ['main'], X = i => 46 + i * 92;
  G.commits.forEach(k => { if (!lanes.includes(k.b)) lanes.push(k.b); });
  const Y = b => 68 + lanes.indexOf(b) * 78, last = G.commits.length - 1, W = Math.max(380, X(last) + 64), H = 68 + (lanes.length - 1) * 78 + (lanes.length > 1 ? 92 : 46);
  let h = '';
  G.commits.forEach((k, i) => k.p.forEach(p => { const a = G.commits[p], y1 = Y(a.b), y2 = Y(k.b), f = k.b !== 'main' || a.b !== 'main';
    h += `<path class="wl-gl${f ? ' f' : ''}" d="M${X(p)} ${y1}${y1 === y2 ? 'L' : `C${X(p) + 46} ${y1},${X(i) - 46} ${y2},`}${X(i)} ${y2}"/>`; }));
  G.commits.forEach((k, i) => { h += `<circle class="wl-gc${k.b !== 'main' ? ' f' : ''}${i === last && i > 0 ? ' new' : ''}${k.p.length > 1 ? ' mg' : ''}" cx="${X(i)}" cy="${Y(k.b)}" r="12"/><text class="wl-gh" x="${X(i)}" y="${Y(k.b) + 29}">${wlEsc(k.h)}</text>`; });
  const tags = {}; Object.keys(G.br).forEach(b => (tags[G.br[b]] = tags[G.br[b]] || []).push({ t: b, b }));
  Object.keys(G.remote || {}).forEach(b => (tags[G.remote[b]] = tags[G.remote[b]] || []).push({ t: 'origin/' + b, r: true }));
  // Label cabang di atas commit untuk lajur main, di bawah kode commit untuk lajur lain (supaya tidak menimpa garis)
  Object.keys(tags).forEach(i => { const k = G.commits[i], list = tags[i], below = lanes.indexOf(k.b) > 0, y = below ? Y(k.b) + 50 : Y(k.b) - 32;
    const tw = list.reduce((a, o) => a + o.t.length * 7.4 + 16, 0) - 6;
    let x = Math.min(Math.max(4, X(+i) - tw / 2), W - 4 - tw);
    list.forEach(o => { const w = o.t.length * 7.4 + 10, cls = o.r ? 'r' : o.t !== 'main' ? 'f' : '';
      h += `<g class="wl-tag ${cls}"><rect x="${x.toFixed(1)}" y="${y - 10}" width="${w.toFixed(1)}" height="19" rx="5"/><text x="${(x + w / 2).toFixed(1)}" y="${y + 4}">${wlEsc(o.t)}</text></g>`;
      if (o.b === G.head) h += `<text class="wl-head" x="${(x + w / 2).toFixed(1)}" y="${below ? y + 24 : y - 15}">HEAD</text>`;
      x += w + 6; });
  });
  return `<svg class="wl-gsvg" viewBox="0 0 ${W} ${H}" style="max-width:${Math.round(W * 1.3)}px;min-width:${Math.round(W * .8)}px" role="img" aria-label="Grafik commit">${h}</svg>`;
}
const WL_GIT_NOTE = {
  edit: '<b>Merah = berubah, belum dipilih.</b> Git tahu berkasnya berubah, tetapi belum akan memotretnya.',
  status: '<b>git status</b> menunjukkan berkas mana yang berubah dan apakah cabangmu sama dengan GitHub. Biasakan menjalankannya sebelum add, commit, dan push.',
  add: '<b>Kuning = di staging.</b> Hanya berkas di staging yang ikut ke commit berikutnya, jadi kamu bisa memilih perubahan mana yang dipotret.',
  commit: '<b>Commit baru muncul di grafik.</b> Label cabang yang aktif ikut maju ke commit itu. HEAD menunjukkan posisimu sekarang.',
  log: '<b>git log --oneline</b> menampilkan riwayat: kode commit (hash) dan pesannya, dari yang terbaru.',
  branch: '<b>Cabang hanyalah label</b> yang menunjuk ke satu commit. Membuatnya tidak menyalin berkas.',
  switchc: '<b>Cabang baru dibuat dan langsung dipakai.</b> Commit berikutnya akan menggerakkan label cabang ini, bukan main.',
  switch: '<b>Pindah cabang.</b> Isi folder kerja berganti menjadi isi commit yang ditunjuk cabang itu.',
  'merge-ff': '<b>Fast-forward.</b> Main tidak punya commit baru sejak bercabang, jadi merge cukup memajukan label main. Tidak ada commit gabungan.',
  merge: '<b>Commit gabungan (merge commit).</b> Kedua cabang sama-sama punya commit baru, jadi Git membuat commit dengan dua induk. Kalau kedua cabang mengubah baris yang sama, di sini akan terjadi konflik.',
  pull: '<b>git pull</b> mengambil commit dari GitHub lalu menggabungkannya ke cabangmu. Sekarang main lokal sama dengan origin/main.',
  push: '<b>git push</b> mengirim commit ke GitHub. Label origin/… menunjukkan posisi cabang di GitHub.'
};
const GIT_LAB = {
  init: d => wlGitInit(d),
  render(d, G, n) {
    const f = G.files, ks = Object.keys(f), chip = (k, cls) => `<span class="wl-file ${cls}">${wlEsc(k)}</span>`;
    const hc = G.commits[G.br[G.head]], miss = d.missions || [], ms = miss[G.step];
    const remote = G.remote ? `<div class="wl-area"><h4>GitHub (origin)</h4>${Object.keys(G.remote).map(b => `<div class="wl-rrow"><span class="wl-file">${wlEsc(G.commits[G.remote[b]].h)}</span> <span class="wl-dim">${wlEsc(b)}</span></div>`).join('')}</div>` : '';
    return `<div class="wl wl-git">
      <div class="dg-left"><div class="wl-stage">
        <div class="wl-areas${G.remote ? ' four' : ''}">
          <div class="wl-area"><h4>Folder kerja</h4>${ks.map(k => chip(k, f[k] === 'mod' ? 'mod' : 'cl')).join('')}</div>
          <div class="wl-area"><h4>Staging</h4>${ks.filter(k => f[k] === 'stg').map(k => chip(k, 'stg')).join('') || '<span class="wl-dim">kosong</span>'}</div>
          <div class="wl-area"><h4>Repositori</h4><span class="wl-file">${wlEsc(hc.h)}</span><div class="wl-dim">${wlEsc(hc.m)}</div></div>
          ${remote}
        </div>
        <div class="wl-graph">${wlGitGraph(G)}</div>
      </div>
      ${G.note && WL_GIT_NOTE[G.note] ? `<div class="al-note wl-gnote"><span class="rich">${WL_GIT_NOTE[G.note]}</span></div>` : ''}</div>
      <div class="dg-right">
        <div class="wl-mis"><span class="al-kind">Misi</span><ol>${miss.map((x, i) => `<li class="${i < G.step ? 'done' : i === G.step ? 'on' : ''}"><span class="rich">${rich(x.t)}</span></li>`).join('')}</ol>${G.step >= miss.length ? '<p class="wl-fin"><b>Semua misi selesai.</b> Coba <code>git log --oneline</code> untuk melihat seluruh riwayat, atau Ulang untuk mencoba lagi.</p>' : ''}</div>
        <div class="wl-term">
          <div class="wl-tout" aria-live="polite">${G.out.slice(-40).map(o => `<div class="${o.c}">${wlEsc(o.t)}</div>`).join('')}</div>
          <form class="wl-prompt" data-wl-git="${n}"><span aria-hidden="true">$</span><input name="cmd" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ketik perintah" placeholder="ketik perintah git…"><button class="wl-run" type="submit">Jalankan</button></form>
          <div class="wl-chips">${(ms ? ms.chips || [] : ['git log --oneline', 'git status']).map(c => `<button class="wl-chip${c.startsWith('ubah ') ? ' edit' : ''}" ${act(n, 'git', c)}>${wlEsc(c.startsWith('ubah ') ? 'Ubah ' + c.slice(5) : c)}</button>`).join('')}</div>
        </div>
        <div class="dg-btns"><button class="al-btn" ${act(n, 'ulang')}>Ulang dari awal</button></div>
      </div>
    </div>`;
  },
  on: {
    git(d, G, arg, n) { wlGitRun(d, G, arg); wlGitAfter(n, `[data-act="git"]`); },
    ulang(d, G) { Object.keys(G).forEach(k => delete G[k]); Object.assign(G, wlGitInit(d)); }
  }
};
// Di layar sempit grafik commit bisa digeser; tampilkan ujung kanannya (commit terbaru)
function wlGraphEnd(n) { const g = document.querySelector(`#blk-${n} .wl-graph`); if (g) g.scrollLeft = g.scrollWidth; }
function wlGitAfter(n, sel) { setTimeout(() => { const o = document.querySelector(`#blk-${n} .wl-tout`); if (o) o.scrollTop = o.scrollHeight; wlGraphEnd(n); const b = sel && document.querySelector(`#blk-${n} ${sel}`); if (b) b.focus({ preventScroll: true }); }); }
document.addEventListener('submit', e => {
  const form = e.target.closest && e.target.closest('[data-wl-git]'); if (!form) return;
  e.preventDefault();
  const n = +form.dataset.wlGit, b = BLOCKS[n], inp = form.querySelector('input'); if (!b || !inp.value.trim()) return;
  wlGitRun(b.def, b.state, inp.value); markInteract(n); refreshBlock(n);
  setTimeout(() => { wlGraphEnd(n); const i = document.querySelector(`#blk-${n} [data-wl-git] input`); if (i) i.focus({ preventScroll: true }); const o = document.querySelector(`#blk-${n} .wl-tout`); if (o) o.scrollTop = o.scrollHeight; });
});
