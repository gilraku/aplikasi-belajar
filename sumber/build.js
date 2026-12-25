const fs=require('fs');
// Sebar posisi jawaban benar (A-D) supaya tidak menumpuk di satu huruf
const spread=(m,seed)=>{const pat=[2,0,3,1,1,3,0,2,3,0];m.quiz.forEach((q,i)=>{const t=q.opts.length===5?[2,4,0,3,1,4,1,0,3,2][(i+seed)%10]:pat[(i+seed)%pat.length]%q.opts.length;const a=q.ans;if(t===a)return;[q.opts[a],q.opts[t]]=[q.opts[t],q.opts[a]];if(q.optExp)[q.optExp[a],q.optExp[t]]=[q.optExp[t],q.optExp[a]];q.ans=t;});return m;};
const BD=require('./data_bd_p2.js');BD.meetings.unshift(spread(require('./data_bd_p1.js'),2));{const E=require('./data_bd_p2_erd.js'),m2=BD.meetings.find(m=>m.id==='p2');m2.flashcards.push(...E.flashcards);m2.quiz.push(...E.quiz);spread(m2,6);}BD.meetings.push(spread(require('./data_bd_p3.js'),4));BD.meetings.push(spread(require('./data_bd_p4.js'),7));[['p5',1],['p6',5],['p7',8],['p8',3]].forEach(([p,s])=>BD.meetings.push(spread(require('./data_bd_'+p+'.js'),s)));
// Basis Data P9–P14 (menuju UAS)
[[9,6],[10,9],[11,2],[12,5],[13,8],[14,1]].forEach(([n,sd])=>BD.meetings.push(spread(require('./data_bd_p'+n+'.js'),sd)));
require('./data_bindo_tutor.js');
const lib=[BD, {
  id: 'bahasa-indonesia', nama: 'Bahasa Indonesia', prodi: 'PJJ Sistem Informasi', kampus: 'Universitas Siber Muhammadiyah', dosen: 'Tri Wahyono, M.Pd.',
  meetings: [spread(require('./data_bindo_p1.js'),0), spread(require('./data_bindo_p2.js'),3), spread(require('./data_bindo_p3.js'),6), spread(require('./data_bindo_p4.js'),9), spread(require('./data_bindo_p5.js'),2), spread(require('./data_bindo_p6.js'),5), spread(require('./data_bindo_p7.js'),8), spread(require('./data_bindo_p8.js'),1)]
}, {
  id: 'aik', nama: 'AIK (Al-Islam & Kemuhammadiyahan)', prodi: 'PJJ Sistem Informasi', kampus: 'Universitas Siber Muhammadiyah',
  meetings: [spread(require('./data_aik_p1.js'),1), spread(require('./data_aik_p2.js'),4), spread(require('./data_aik_p3.js'),7), spread(require('./data_aik_p4.js'),0), spread(require('./data_aik_p5.js'),5), spread(require('./data_aik_p6.js'),8), spread(require('./data_aik_p7.js'),2), spread(require('./data_aik_p8.js'),3), ...[[9,6],[10,9],[11,2],[13,5],[14,8]].map(([n,sd])=>spread(require('./data_aik_p'+n+'.js'),sd))]
}, {
  id: 'pemrograman-web-dinamis', nama: 'Pemrograman Web Dinamis', prodi: 'PJJ Sistem Informasi', kampus: 'Universitas Siber Muhammadiyah', dosen: 'Wicaksono Yuli Sulistyo, S.Kom., M.Kom., CSA.',
  meetings: [spread(require('./data_pwd_p1.js'),5), spread(require('./data_pwd_p2.js'),8), spread(require('./data_pwd_p3.js'),1), spread(require('./data_pwd_p4.js'),4), spread(require('./data_pwd_p5.js'),7), spread(require('./data_pwd_p6.js'),0), spread(require('./data_pwd_p7.js'),3), spread(require('./data_pwd_p8.js'),6), ...[[9,2],[10,5],[11,8],[12,1],[13,4]].map(([n,sd])=>spread(require('./data_pwd_p'+n+'.js'),sd))]
}, {
  id: 'dasar-sistem-informasi', nama: 'Dasar-dasar Sistem Informasi', prodi: 'PJJ Sistem Informasi', kampus: 'Universitas Siber Muhammadiyah', dosen: 'Khairina Eka Setyaputri',
  meetings: [spread(require('./data_dsi_p1.js'),2), spread(require('./data_dsi_p2.js'),5), spread(require('./data_dsi_p3.js'),8), spread(require('./data_dsi_p4.js'),1), spread(require('./data_dsi_p5.js'),4), spread(require('./data_dsi_p6.js'),7), spread(require('./data_dsi_p7.js'),0), spread(require('./data_dsi_p8.js'),3), ...[[9,6],[10,9],[11,2],[12,5],[13,8],[14,1],[15,4]].map(([n,sd])=>spread(require('./data_dsi_p'+n+'.js'),sd))]
}, {
  id: 'algoritma-pemrograman', nama: 'Algoritma dan Pemrograman', prodi: 'PJJ Sistem Informasi', kampus: 'Universitas Siber Muhammadiyah', dosen: 'Muhamad Rosidin, M.Kom.',
  meetings: [[1,4],[2,7],[3,0],[4,3],[5,6],[6,9],[7,2],[8,5]].map(([n,sd])=>spread(require('./data_alp_p'+n+'.js'),sd))
}, {
  id: 'bahasa-inggris', nama: 'Bahasa Inggris', prodi: 'PJJ Sistem Informasi', kampus: 'Universitas Siber Muhammadiyah', dosen: 'Septia Ayu Pratiwi, M.Pd',
  meetings: [[1,3],[2,6],[3,9],[4,2],[5,5],[6,8],[7,1],[8,4]].map(([n,sd])=>spread(require('./data_bing_p'+n+'.js'),sd))
}];
// Algoritma dan Pemrograman P9–P15 (menuju UAS)
{const ALP=lib.find(c=>c.id==='algoritma-pemrograman');[[9,1],[10,4],[11,7],[12,0],[13,3],[14,6],[15,9]].forEach(([n,sd])=>ALP.meetings.push(spread(require('./data_alp_p'+n+'.js'),sd)));}
// Bahasa Indonesia P9–P15 (menuju UAS); P12–P15 disusun mandiri karena LMS tidak memuat modulnya
{const BI=lib.find(c=>c.id==='bahasa-indonesia');[[9,4],[10,7],[11,0],[12,3],[13,6],[14,9],[15,2]].forEach(([n,sd])=>BI.meetings.push(spread(require('./data_bindo_p'+n+'.js'),sd)));}
// Bahasa Inggris P9–P15 (menuju UAS)
{const EN=lib.find(c=>c.id==='bahasa-inggris');[[9,7],[10,0],[11,3],[12,6],[13,9],[14,2],[15,5]].forEach(([n,sd])=>EN.meetings.push(spread(require('./data_bing_p'+n+'.js'),sd)));}
// AIK P15 (hafalan, menuju UAS)
lib.find(c=>c.id==='aik').meetings.push(spread(require('./data_aik_p15.js'),1));
// Section mandiri di luar jadwal kuliah (tidak ikut peta P1–P16)
{const SDA=require('./sda.js');SDA.meetings.forEach((m,i)=>spread(m,(i*3)%10));lib.push(SDA);}
{const DG=require('./diagram.js');DG.meetings.forEach((m,i)=>spread(m,(i*3+1)%10));lib.push(DG);}
{const AW=require('./alat_web.js');AW.meetings.forEach((m,i)=>spread(m,(i*3+2)%10));lib.push(AW);}
{const JKW=require('./jaringan_web.js');JKW.meetings.forEach((m,i)=>spread(m,(i*3+1)%10));lib.push(JKW);}
{const SD=require('./sistem_design.js');SD.meetings.forEach((m,i)=>spread(m,(i*3+2)%10));lib.push(SD);}
// 📖 Materi lengkap per pertemuan
const MAT={'dasar-sistem-informasi':require('./materi_dsi.js'),'bahasa-indonesia':require('./materi_bindo.js'),'aik':require('./materi_aik.js'),'pemrograman-web-dinamis':require('./materi_pwd.js'),'sif002-basis-data':require('./materi_bd.js'),'algoritma-pemrograman':require('./materi_alp.js'),'bahasa-inggris':require('./materi_bing.js')};
// AIK P9–P14 (menuju UAS) ada di berkas materi terpisah
MAT.aik=Object.assign({},MAT.aik,require('./materi_aik_uas.js'));
// AIK P15 (hafalan QS. al-Baqarah 284–286)
Object.assign(MAT.aik,require('./materi_aik_p15.js'));
// PWD P9–P13 (menuju UAS) juga di berkas materi terpisah
MAT['pemrograman-web-dinamis']=Object.assign({},MAT['pemrograman-web-dinamis'],require('./materi_pwd_uas.js'));
// ALP P9–P15 (menuju UAS) juga di berkas materi terpisah
MAT['algoritma-pemrograman']=Object.assign({},MAT['algoritma-pemrograman'],require('./materi_alp_uas_a.js'),require('./materi_alp_uas_b.js'));
// BD P9–P14 (menuju UAS) juga di berkas materi terpisah
MAT['sif002-basis-data']=Object.assign({},MAT['sif002-basis-data'],require('./materi_bd_uas.js'));
// DSI P9–P15 (menuju UAS) juga di berkas materi terpisah
MAT['dasar-sistem-informasi']=Object.assign({},MAT['dasar-sistem-informasi'],require('./materi_dsi_uas.js'));
// Bahasa Indonesia P9–P11 (menuju UAS) juga di berkas materi terpisah
MAT['bahasa-indonesia']=Object.assign({},MAT['bahasa-indonesia'],require('./materi_bindo_uas.js'));
// P12–P15 (esai argumentasi ilmiah) disusun mandiri, berkasnya sendiri
MAT['bahasa-indonesia']=Object.assign({},MAT['bahasa-indonesia'],require('./materi_bindo_esai.js'));
Object.entries(MAT).forEach(([cid,mm])=>{const c=lib.find(x=>x.id===cid);Object.entries(mm).forEach(([mid,blocks])=>{const m=c.meetings.find(x=>x.id===mid);if(!m)throw new Error('materi '+cid+'/'+mid);m.materi=blocks;});});
// Tebak dulu & duel (matkul jurusan, P9 ke atas): disisipkan ke materi di atas
require('./tebak_duel.js')(lib);
// ➕ Materi tambahan di luar modul
const T=require('./tambahan.js');
Object.entries(T).forEach(([key,add])=>{const [cid,mid]=key.split('/');const c=lib.find(x=>x.id===cid);const m=c&&c.meetings.find(x=>x.id===mid);if(!m)throw new Error('tambahan: '+key+' tidak ditemukan');
  m.cheatsheet.push(...(add.cheatsheet||[]));m.flashcards.push(...(add.flashcards||[]));});
// Pertemuan 16 = UAS, disusun dari semua pertemuan di atas (cakupannya diatur di uas_p16.js)
require('./uas_p16.js')(lib,spread);

const path=require('path'),P=f=>path.join(__dirname,f);
const prompt=fs.readFileSync(P('prompt.txt'),'utf8');
const enc=o=>JSON.stringify(o).replace(/</g,'\\u003c');
// Template HTML mandiri dengan data penuh dan mesin browser yang sama dengan Astro.
const render = ({ library = lib, css, code } = {}) => {
  const web = path.join(__dirname, '../web/src/scripts');
  const script = code ?? ['stick.js', 'adegan.js', 'bertahap.js', 'duel.js', 'balapan.js', 'sistem.js', 'sql-lab.js', 'trace-lab.js', 'algo-lab.js', 'algo-lab-linear.js', 'algo-lab-dasar.js', 'algo-lab-cabang.js', 'algo-lab-strategi.js', 'algo-kompleks.js', 'diagram-lab.js', 'web-lab.js', 'labs.js', 'playground-assessment.js', 'engine.js'].map(name => fs.readFileSync(path.join(web, name), 'utf8')).join('\n');
  const semOrd = s => { const m = /(\d+)/.exec(String(s || '')); return m ? Number(m[1]) : 999; };
  const sems = [...new Set(library.filter(c => !c.jalur).map(c => (c.semester && String(c.semester).trim()) || 'Semester 1'))].sort((a, b) => (semOrd(a) - semOrd(b)) || a.localeCompare(b));
  const sem = sems[sems.length - 1] || 'Semester 1';
  return fs.readFileSync(P('engine.html'), 'utf8')
    .replace(/(\n<script data-app>\n)[\s\S]*(\n<\/script>\n<\/body>)/, (_, before, after) => before + "'use strict';\n" + script.replace(/<\/script/gi, '<\\/script') + after)
    .replace('__TWCSS__', () => css ?? fs.readFileSync(P('tw.css'), 'utf8'))
    .replace('__LIBRARY__', () => enc(library))
    .replace('__PROMPT__', () => enc(prompt))
    .replace('__CONFIG__', () => enc({ semester: sem, semesters: sems, standalone: true }));
};
module.exports={lib,prompt,render};
if(require.main===module){
const h=render();
fs.writeFileSync('out/aplikasi_belajar_semester_1.html',h);
fs.writeFileSync('out/materi_basis_data_pertemuan_2.json',JSON.stringify(lib[0],null,2));
console.log(h.length);
}
