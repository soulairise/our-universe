/* 「우리의 우주」 메뉴: 탐험 화면에서 모든 이야기와 기능을 한곳에서 고른다.
   위쪽 버튼 줄 맨 앞의 「메뉴」 → 컴퓨터는 오른쪽 위에서 펼쳐지는 판, 휴대폰은 아래에서 올라오는 시트. */
(function(){
'use strict';
const TX={
 ko:{menu:'메뉴',stories:'이야기',explore:'탐험',new:'새로',hist:['우주를 이해해 온 길','아리스타르코스부터 보이저까지 15개 시대'],voy:['보이저 1호의 여정','지구를 떠나 뒤돌아 찍은 창백한 푸른 점'],mars:['화성 탐사 이야기','바이킹부터 퍼서비어런스까지 6장면, 360° 파노라마'],poem:['이 점에 부치는 글','보이저 사진 위에 흐르는 글'],tour:['우리의 우주 주소','한국에서 관측 가능한 우주까지'],bday:['내 생일의 하늘','태어난 날 행성들은 어디 있었을까'],gem:['쌍둥이자리 유성우 2026','12월 14일 밤 별똥별 영상 9편'],tele:['우주 망원경 세 대','허블 · 제임스 웹 · 로먼 비교표'],sats:['우주 망원경 3D','지구 둘레와 L2를 도는 허블·웹·로먼'],home:['태양계 전체 보기','처음 자리로 돌아가기']},
 en:{menu:'Menu',stories:'Stories',explore:'Explore',new:'New',hist:['How we came to understand the cosmos','From Aristarchus to Voyager, 15 eras'],voy:['Voyager 1\'s journey','Leaving Earth and looking back at the pale blue dot'],mars:['The Mars exploration story','From Viking to Perseverance in 6 scenes, with a 360° panorama'],poem:['A note to this dot','Words over Voyager\'s photograph'],tour:['Our cosmic address','From Korea to the observable universe'],bday:['My birthday sky','Where were the planets on the day you were born?'],gem:['Geminid meteors 2026','9 videos from the December 14 peak (in Korean)'],tele:['Three space telescopes','Hubble · Webb · Roman compared (in Korean)'],sats:['Space telescopes in 3D','Hubble, Webb and Roman around Earth and at L2'],home:['The whole Solar System','Back to the starting view']},
 ja:{menu:'メニュー',stories:'物語',explore:'探検',new:'新着',hist:['宇宙を理解してきた道','アリスタルコスからボイジャーまで15の時代'],voy:['ボイジャー1号の旅','地球を離れ、振り返って撮ったペイル・ブルー・ドット'],mars:['火星探査の物語','バイキングからパーサビアランスまで6場面、360°パノラマ'],poem:['この点に寄せて','ボイジャーの写真の上に流れる言葉'],tour:['私たちの宇宙の住所','韓国から観測可能な宇宙まで'],bday:['私の誕生日の空','生まれた日、惑星はどこにあった？'],gem:['ふたご座流星群 2026','12月14日の極大の夜の動画9本（韓国語）'],tele:['宇宙望遠鏡3機','ハッブル・ウェッブ・ローマン比較表（韓国語）'],sats:['宇宙望遠鏡を3Dで','地球のまわりとL2を回るハッブル・ウェッブ・ローマン'],home:['太陽系全体を見る','最初の視点に戻る']},
 zh:{menu:'菜单',stories:'故事',explore:'探索',new:'新',hist:['理解宇宙之路','从阿里斯塔克斯到旅行者号的15个时代'],voy:['旅行者1号的旅程','离开地球，回头拍下暗淡蓝点'],mars:['火星探测的故事','从海盗号到毅力号的6个场景与360°全景'],poem:['写给这个点','在旅行者号照片上流动的文字'],tour:['我们的宇宙地址','从韩国到可观测宇宙'],bday:['我生日的天空','我出生那天，行星都在哪里？'],gem:['双子座流星雨 2026','12月14日极大之夜的9段视频（韩语）'],tele:['三台太空望远镜','哈勃·韦布·罗曼对比表（韩语）'],sats:['3D太空望远镜','绕地球和L2运行的哈勃·韦布·罗曼'],home:['查看整个太阳系','回到最初的视角']},
 es:{menu:'Menú',stories:'Historias',explore:'Explorar',new:'Nuevo',hist:['Cómo llegamos a entender el cosmos','De Aristarco a la Voyager: 15 épocas'],voy:['El viaje de la Voyager 1','Deja la Tierra y mira atrás al punto azul pálido'],mars:['La exploración de Marte','De Viking a Perseverance en 6 escenas, con panorámica 360°'],poem:['Unas palabras para este punto','Palabras sobre la foto de la Voyager'],tour:['Nuestra dirección cósmica','De Corea al universo observable'],bday:['El cielo de mi cumpleaños','¿Dónde estaban los planetas el día que naciste?'],gem:['Gemínidas 2026','9 vídeos del máximo del 14 de diciembre (en coreano)'],tele:['Tres telescopios espaciales','Hubble · Webb · Roman comparados (en coreano)'],sats:['Telescopios espaciales en 3D','Hubble, Webb y Roman alrededor de la Tierra y en L2'],home:['Todo el sistema solar','Volver a la vista inicial']},
 fr:{menu:'Menu',stories:'Récits',explore:'Explorer',new:'Nouveau',hist:['Comment nous avons compris le cosmos','D\'Aristarque à Voyager : 15 époques'],voy:['Le voyage de Voyager 1','Quitter la Terre et se retourner vers le point bleu pâle'],mars:['L\'exploration de Mars','De Viking à Perseverance en 6 scènes, avec panorama à 360°'],poem:['Quelques mots pour ce point','Des mots sur la photo de Voyager'],tour:['Notre adresse cosmique','De la Corée à l\'Univers observable'],bday:['Le ciel de mon anniversaire','Où étaient les planètes le jour de votre naissance ?'],gem:['Géminides 2026','9 vidéos du maximum du 14 décembre (en coréen)'],tele:['Trois télescopes spatiaux','Hubble · Webb · Roman comparés (en coréen)'],sats:['Télescopes spatiaux en 3D','Hubble, Webb et Roman autour de la Terre et en L2'],home:['Tout le Système solaire','Revenir à la vue de départ']}};
const lang=()=>{ const l=(window.OU&&OU.lang&&OU.lang())||document.documentElement.lang||'ko'; return TX[l]? l : 'en'; };
const tx=()=>TX[lang()], $=id=>document.getElementById(id);
// 그림 아이콘(선 그림) — 위쪽 버튼과 같은 굵기
const IC={
 hist:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="9" ry="3.5"/><circle cx="12" cy="12" r="1.6"/>',
 voy:'<path d="M4 8a8 8 0 0 0 12 12z"/><path d="M10 14l8.5-8.5"/><circle cx="19.5" cy="4.5" r="1.4"/>',
 mars:'<circle cx="12" cy="12" r="8.5"/><path d="M6 9c3 1 5-1 8 0s4 2 5 1M5 14c3-1 6 1 9 0"/>',
 poem:'<circle cx="12" cy="12" r="1.6"/><path d="M14.5 3.5l-3 17"/><path d="M4 18c3-2 13-2 16 0"/>',
 tour:'<circle cx="12" cy="12" r="2"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="10"/>',
 bday:'<path d="M4 20h16M5 20v-7h14v7M5 16c2 1.5 4.7 1.5 7 0s5-1.5 7 0M12 13V9M12 6.5c-.9-.8-.9-2 0-3 .9 1 .9 2.2 0 3z"/>',
 gem:'<path d="M20 4L10 14M14 3.5L9 8.5M20.5 10l-5 5"/><circle cx="7.5" cy="16.5" r="2.5"/>',
 tele:'<path d="M4 15l11-6 2 4-11 6z"/><path d="M15 9l3-1.5 2 4-3 1.5"/><path d="M9 17l-2 4M11 16l2 5"/>',
 sats:'<circle cx="9" cy="14" r="5"/><path d="M15.5 4.5l4 4M17.5 6.5l-3 3M13 10l1.5 1.5"/>',
 home:'<circle cx="12" cy="12" r="3.2"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-20 12 12)"/>'};
const ITEMS=[['stories',[['gem',()=>{ location.href='/geminids'; },true],['hist',()=>window.HIST&&HIST.open(0)],['voy',()=>{ const b=$('voyBtn'); if(b) b.click(); }],['mars',()=>window.MARS&&MARS.open(0),true],['poem',()=>window.POEM&&POEM.open()],['tele',()=>{ location.href='/telescopes'; },true]]],
 ['explore',[['sats',()=>window.SATS&&SATS.view(),true],['tour',()=>{ const b=$('tourBtn'); if(b) b.click(); }],['bday',()=>{ const b=$('bdayBtn'); if(b) b.click(); }],['home',()=>{ const b=$('brand'); if(b) b.click(); }]]]];
let built=false;
function build(){
  if(built) return; const top=document.querySelector('#top .topbtns'); if(!top) return; built=true;
  const b=document.createElement('button'); b.className='iconbtn'; b.id='menuBtn'; b.type='button'; b.setAttribute('aria-expanded','false');
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg><span class="lbltxt" id="menuLbl"></span>';
  top.insertBefore(b,top.firstChild); b.onclick=()=>toggle();
  const p=document.createElement('nav'); p.id='menuPanel'; p.hidden=true; document.body.appendChild(p);
  ITEMS.forEach(([g,list])=>{ const h=document.createElement('h3'); h.className='mgrp'; h.dataset.g=g; p.appendChild(h);
    list.forEach(([k,fn,isNew])=>{ const it=document.createElement('button'); it.type='button'; it.className='mitem'; it.dataset.k=k;
      it.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg><span><b></b><small></small></span>'+(isNew?'<em></em>':'');
      it.onclick=()=>{ close(); fn(); }; p.appendChild(it); }); });
  document.addEventListener('pointerdown',e=>{ if(p.hidden) return; if(!p.contains(e.target)&&e.target.closest('#menuBtn')==null) close(); },true);
  document.addEventListener('keydown',e=>{ if(!p.hidden&&e.key==='Escape'){ close(); e.stopImmediatePropagation(); } },true);
  const css=document.createElement('style'); css.textContent=
   '#menuPanel{position:fixed;z-index:30;top:calc(64px + env(safe-area-inset-top,0px));right:calc(18px + env(safe-area-inset-right,0px));width:340px;max-height:calc(100% - 90px);overflow:auto;padding:10px;border-radius:16px;background:var(--glass-strong);border:1px solid var(--line);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);display:flex;flex-direction:column;gap:2px;animation:rise .25s ease}'+
   '#menuPanel[hidden]{display:none!important}'+
   '.mgrp{margin:8px 8px 2px;font-size:11px;letter-spacing:.1em;color:var(--muted);font-weight:500}'+
   '.mitem{display:grid;grid-template-columns:34px 1fr auto;align-items:center;gap:10px;width:100%;padding:9px 10px;border:0;border-radius:12px;background:none;color:inherit;text-align:left;cursor:pointer;font:inherit}'+
   '.mitem:hover,.mitem:focus-visible{background:rgba(255,255,255,.06);outline:none}'+
   '.mitem svg{width:34px;height:34px;padding:7px;border-radius:10px;border:1px solid var(--line);fill:none;stroke:currentColor;stroke-width:1.5;box-sizing:border-box}'+
   '.mitem span{display:flex;flex-direction:column;min-width:0;line-height:1.35}.mitem b{font-size:14px;font-weight:600}.mitem small{font-size:12px;color:var(--muted)}'+
   '.mitem em{font-style:normal;font-size:10.5px;padding:1px 8px;border-radius:999px;color:var(--sun);border:1px solid var(--sun)}'+
   '#menuBtn[aria-expanded="true"]{border-color:var(--sun);color:var(--sun)}'+
   'body.intro #menuBtn,body.tour #menuBtn{opacity:0;pointer-events:none}'+
   /* 버튼이 많아지므로 1100px 이하에서는 우주 주소·내 생일 버튼을 메뉴 안으로만 둔다 */
   '@media (max-width:1100px){#top #tourBtn,#top #bdayBtn{display:none}}'+
   '@media (max-width:760px){#menuPanel{top:auto;bottom:0;left:0;right:0;width:auto;max-height:78%;border-radius:20px 20px 0 0;padding:12px max(12px,env(safe-area-inset-right,0px)) calc(16px + env(safe-area-inset-bottom,0px)) max(12px,env(safe-area-inset-left,0px));animation:mup .3s cubic-bezier(.2,.7,.2,1)}}'+
   '@keyframes mup{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}';
  document.head.appendChild(css); relang();
}
function relang(){ if(!built) return; const T=tx(); $('menuLbl').textContent=T.menu; $('menuBtn').setAttribute('aria-label',T.menu); $('menuPanel').setAttribute('aria-label',T.menu);
  document.querySelectorAll('#menuPanel .mgrp').forEach(h=>h.textContent=T[h.dataset.g]);
  document.querySelectorAll('#menuPanel .mitem').forEach(it=>{ const v=T[it.dataset.k]; it.querySelector('b').textContent=v[0]; it.querySelector('small').textContent=v[1]; const em=it.querySelector('em'); if(em) em.textContent=T.new; }); }
function open(){ build(); const p=$('menuPanel'); p.hidden=false; $('menuBtn').setAttribute('aria-expanded','true'); const s=$('settings'); if(s&&!s.hidden){ const sb=$('setBtn'); if(sb) sb.click(); } }
function close(){ const p=$('menuPanel'); if(!p||p.hidden) return; p.hidden=true; $('menuBtn').setAttribute('aria-expanded','false'); }
function toggle(){ const p=$('menuPanel'); if(p&&!p.hidden) close(); else open(); }
window.MENU={open,close,relang};
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',build); else build();
})();
