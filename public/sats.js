/* 「우리의 우주」 우주 망원경 3대 — 허블(지구 저궤도) · 제임스 웹 · 로먼(태양-지구 L2)
   본 화면의 천체 목록(bodies)에 isSat 천체로 들어가 이름표·가리키기·고르기·따라가기·정보 카드를 함께 쓴다.
   window.SATS.view() = 망원경 전체 보기. 크기는 보이도록 크게 키웠고, 허블의 공전 속도는 빠를 때 눈으로 따라갈 수 있게 늦춘다. */
(function(){
'use strict';
const S={ready:false};
window.SATS=S;
let OU,T,earth,bodies=[],viewB,lineL2,distEl,tipEl,secEl,satBtn,pickBtn,lastDays=null,lastWall=0;
const TAU=Math.PI*2, DEG=Math.PI/180;
const L2_KM=1.5e6, HUB_ALT=540, R_E=6371;
const lg=()=>{ const l=OU.lang(); return TX[l]? l : 'en'; };
const tx=()=>Object.assign({},TX.en,TX[lg()]);
const pick=o=>o? (o[lg()]||o.en||o.ko) : '';

/* ───── 글 ───── */
const TX={
 ko:{view:'망원경 전체 보기',viewSub:'지구 둘레와 L2를 도는 우주 망원경',pickName:'망원경',kind:'우주 망원경',viewKind:'우주 망원경 3대',
  mirror:'주경 지름',dist:'지구에서 거리',launch:'발사',active:'활동',yrs:'{n}년째',soon:'2027년 1월 관측 시작',
  more:'비교표에서 자세히 보기 →',hint:'눌러서 자세히 보기',near:'지구 둘레 우주 망원경',toEarth:'지구로',
  orbit:'위치·궤도',period:'공전',light:'보는 빛',mass:'무게',cost:'비용',build:'제작 기간',rocket:'로켓',role:'역할',
  scale:'모형 크기는 보이도록 크게 키웠습니다.',hubSlow:'허블의 공전(실제 약 95분에 한 바퀴)은 시간이 빠르게 흐를 때 눈으로 따라갈 수 있게 늦춰 보여 줍니다.',
  l2:'L2 · 지구에서 약 150만 km (달 거리의 약 4배)',viewNotes:['허블은 지구 바로 위 약 540 km를 95분마다 한 바퀴 돕니다.','제임스 웹과 로먼은 지구에서 150만 km 떨어진 태양-지구 L2 둘레를 약 6개월마다 크게 돕니다.','L2에서는 태양·지구·달이 늘 한쪽에 있어, 차양막으로 가리고 어둡고 차가운 우주를 볼 수 있습니다.'],
  tips:{hubble:'지구 위 540 km · 36년째 우주를 찍는 사진가',jwst:'L2 · 첫 은하를 찾는 적외선 눈',roman:'L2 · 허블보다 100배 넓게 찍는 지도 제작자'}},
 en:{view:'All three telescopes',viewSub:'Space telescopes around Earth and at L2',pickName:'Telescopes',kind:'Space telescope',viewKind:'Three space telescopes',
  mirror:'Primary mirror',dist:'From Earth',launch:'Launched',active:'In service',yrs:'year {n}',soon:'science from Jan 2027',
  more:'See the full comparison (Korean) →',hint:'Click for details',near:'Space telescopes near Earth',toEarth:'To Earth',
  orbit:'Orbit',period:'Period',light:'Light',mass:'Mass',cost:'Cost',build:'Built in',rocket:'Rocket',role:'Role',
  scale:'Models are enlarged so you can see them.',hubSlow:'Hubble really circles Earth every ~95 minutes; when time runs fast it is slowed down so you can follow it.',
  l2:'L2 · about 1.5 million km from Earth (≈4× the Moon\'s distance)',viewNotes:['Hubble circles just 540 km above Earth every 95 minutes.','Webb and Roman loop around Sun–Earth L2, 1.5 million km away, about every six months.','At L2 the Sun, Earth and Moon always sit on one side, so a sunshield can block them and the telescope sees cold, dark sky.'],
  tips:{hubble:'540 km up · photographing the cosmos for 36 years',jwst:'At L2 · an infrared eye hunting the first galaxies',roman:'At L2 · mapping the sky 100× wider than Hubble'}},
 ja:{view:'宇宙望遠鏡をまとめて見る',viewSub:'地球のまわりとL2を回る宇宙望遠鏡',pickName:'望遠鏡',kind:'宇宙望遠鏡',viewKind:'宇宙望遠鏡3機',mirror:'主鏡の直径',dist:'地球からの距離',launch:'打ち上げ',active:'運用',yrs:'{n}年目',soon:'2027年1月観測開始',hint:'クリックで詳しく',toEarth:'地球へ',
  tips:{hubble:'高度540 km・36年間宇宙を撮り続ける',jwst:'L2・最初の銀河を探す赤外線の目',roman:'L2・ハッブルの100倍の広さを撮る'}},
 zh:{view:'查看全部望远镜',viewSub:'绕地球和L2运行的太空望远镜',pickName:'望远镜',kind:'太空望远镜',viewKind:'三台太空望远镜',mirror:'主镜直径',dist:'距地球',launch:'发射',active:'运行',yrs:'第{n}年',soon:'2027年1月开始观测',hint:'点击查看详情',toEarth:'回到地球',
  tips:{hubble:'高度540公里 · 拍摄宇宙36年',jwst:'L2 · 寻找最早星系的红外之眼',roman:'L2 · 视野是哈勃的100倍'}},
 es:{view:'Ver los tres telescopios',viewSub:'Telescopios espaciales alrededor de la Tierra y en L2',pickName:'Telescopios',kind:'Telescopio espacial',viewKind:'Tres telescopios espaciales',mirror:'Espejo primario',dist:'Desde la Tierra',launch:'Lanzamiento',active:'En servicio',yrs:'año {n}',soon:'ciencia desde ene. 2027',hint:'Haz clic para ver más',toEarth:'A la Tierra',
  tips:{hubble:'A 540 km · fotografiando el cosmos desde hace 36 años',jwst:'En L2 · un ojo infrarrojo que busca las primeras galaxias',roman:'En L2 · cartografía el cielo 100 veces más amplio que Hubble'}},
 fr:{view:'Voir les trois télescopes',viewSub:'Télescopes spatiaux autour de la Terre et en L2',pickName:'Télescopes',kind:'Télescope spatial',viewKind:'Trois télescopes spatiaux',mirror:'Miroir primaire',dist:'Depuis la Terre',launch:'Lancement',active:'En service',yrs:'{n}ᵉ année',soon:'science dès janv. 2027',hint:'Cliquez pour en savoir plus',toEarth:'Vers la Terre',
  tips:{hubble:'À 540 km · photographie le cosmos depuis 36 ans',jwst:'En L2 · un œil infrarouge en quête des premières galaxies',roman:'En L2 · cartographie le ciel 100 fois plus large que Hubble'}}
};

/* ───── 망원경 자료 (기준 2026-12) ───── */
const DATA=[
 {id:'hubble',color:'#8fc3ff',year:1990,start:1990.3,
  names:['허블','Hubble','ハッブル','哈勃','Hubble','Hubble'],full:['허블 우주 망원경','Hubble Space Telescope','ハッブル宇宙望遠鏡','哈勃空间望远镜','Telescopio espacial Hubble','Télescope spatial Hubble'],
  agency:'NASA · ESA',
  tiles:{mirror:'2.4 m',dist:{ko:'약 540 km',en:'≈540 km'},launch:'1990-04-24'},
  stats:{orbit:{ko:'지구 저궤도 (적도와 28.5°)',en:'Low Earth orbit (28.5° to the equator)'},period:{ko:'약 95분 (하루 15바퀴)',en:'≈95 min (15 orbits a day)'},
   light:{ko:'자외선 · 가시광 · 근적외선 (0.1–2.5 μm)',en:'UV · visible · near-IR (0.1–2.5 μm)'},mass:{ko:'약 11톤 · 길이 13.2 m',en:'≈11 t · 13.2 m long'},
   cost:{ko:'발사까지 약 15억 달러',en:'≈$1.5 billion to launch'},build:{ko:'약 13년 (1977–1990)',en:'≈13 years (1977–1990)'},rocket:{ko:'우주왕복선 디스커버리호',en:'Space Shuttle Discovery'}},
  notes:{ko:['자외선부터 근적외선까지 선명하게 찍는 「만능」 망원경입니다.','우주왕복선으로 다섯 번(1993–2009) 수리·성능 개선을 받은 유일한 우주 망원경입니다.','우주 나이 약 138억 년 측정, 가속 팽창(암흑에너지) 발견에 기여, 허블 딥 필드로 유명합니다.','2024년 6월부터 자이로 1개로 관측 중이며, 궤도를 올리지 않으면 2033–2034년쯤 대기권에 들어올 것으로 봅니다.'],
         en:['An all-round telescope that takes sharp pictures from ultraviolet to near-infrared.','The only space telescope ever serviced by astronauts — five Shuttle missions from 1993 to 2009.','It pinned the age of the universe at about 13.8 billion years, helped discover the accelerating expansion, and gave us the Hubble Deep Field.','Since June 2024 it points with a single gyro; without a reboost it is expected to re-enter around 2033–2034.']}},
 {id:'jwst',color:'#f4b968',year:2021,start:2022.53,
  names:['제임스 웹','James Webb','ジェイムズ・ウェッブ','詹姆斯·韦布','James Webb','James-Webb'],full:['제임스 웹 우주 망원경','James Webb Space Telescope','ジェイムズ・ウェッブ宇宙望遠鏡','詹姆斯·韦布空间望远镜','Telescopio espacial James Webb','Télescope spatial James-Webb'],
  agency:'NASA · ESA · CSA',
  tiles:{mirror:'6.5 m',dist:{ko:'약 150만 km',en:'≈1.5 million km'},launch:'2021-12-25'},
  stats:{orbit:{ko:'태양-지구 L2 둘레 헤일로 궤도',en:'Halo orbit around Sun–Earth L2'},period:{ko:'L2 둘레 약 6개월',en:'≈6 months around L2'},
   light:{ko:'근적외선 · 중적외선 (0.6–28.5 μm)',en:'Near- & mid-infrared (0.6–28.5 μm)'},mass:{ko:'약 6.2톤 · 차양막 21×14 m',en:'≈6.2 t · sunshield 21×14 m'},
   cost:{ko:'약 100억 달러',en:'≈$10 billion'},build:{ko:'약 25년 (1996–2021)',en:'≈25 years (1996–2021)'},rocket:{ko:'아리안 5 (프랑스령 기아나)',en:'Ariane 5 (French Guiana)'}},
  notes:{ko:['금을 입힌 육각 거울 18장(지름 6.5 m)과 테니스장만 한 5겹 차양막을 우주에서 펼쳤습니다.','약 −233 °C로 식혀 아주 먼 은하의 희미한 열(적외선)을 봅니다.','빅뱅 뒤 약 3억 년 된 은하, 외계행성 대기의 이산화탄소(2022)를 처음 찾았습니다.','정확한 발사 덕분에 연료가 남아 2040년대까지 쓸 수 있을 것으로 봅니다.'],
         en:['It unfolded 18 gold-coated hexagonal mirrors (6.5 m) and a tennis-court-sized, five-layer sunshield in space.','Cooled to about −233 °C, it sees the faint heat (infrared) of very distant galaxies.','It found galaxies from ~300 million years after the Big Bang and the first CO₂ in an exoplanet atmosphere (2022).','A precise launch left enough fuel to work into the 2040s.']}},
 {id:'roman',color:'#b99cff',year:2026,start:2027.0,
  names:['로먼','Roman','ローマン','罗曼','Roman','Roman'],full:['낸시 그레이스 로먼 우주 망원경','Nancy Grace Roman Space Telescope','ナンシー・グレース・ローマン宇宙望遠鏡','南希·格雷斯·罗曼空间望远镜','Telescopio espacial Nancy Grace Roman','Télescope spatial Nancy-Grace-Roman'],
  agency:'NASA',
  tiles:{mirror:'2.4 m',dist:{ko:'약 150만 km',en:'≈1.5 million km'},launch:'2026-08-30'},
  stats:{orbit:{ko:'태양-지구 L2 둘레 헤일로 궤도',en:'Halo orbit around Sun–Earth L2'},period:{ko:'L2 둘레 약 6개월',en:'≈6 months around L2'},
   light:{ko:'가시광 · 근적외선 (0.48–2.3 μm)',en:'Visible · near-IR (0.48–2.3 μm)'},mass:{ko:'약 4.2톤',en:'≈4.2 t'},
   cost:{ko:'약 43억 달러 (운영 5년 포함)',en:'≈$4.3 billion (incl. 5 years of operations)'},build:{ko:'약 10년 (2016–2026)',en:'≈10 years (2016–2026)'},rocket:{ko:'스페이스X 팰컨 헤비',en:'SpaceX Falcon Heavy'}},
  notes:{ko:['거울은 허블과 같은 2.4 m지만 한 번에 찍는 넓이가 약 100배(3억 화소 카메라)입니다.','은하 수억 개의 3D 지도로 암흑에너지를, 미시중력렌즈로 외계행성 수천 개를 찾습니다.','2026년 8월 30일 발사, 12월 초 L2 도착, 12월 7일 첫 사진 7장을 공개했습니다.','2027년 1월 본 관측을 시작하며 자료는 독점 기간 없이 바로 공개합니다.'],
         en:['Its mirror is the same 2.4 m as Hubble\'s, but each picture covers about 100× more sky (a 300-megapixel camera).','It will map hundreds of millions of galaxies in 3D to study dark energy, and find thousands of exoplanets by microlensing.','Launched 30 August 2026, reached L2 in early December, and released its first seven images on 7 December.','Science operations begin in January 2027, with all data public right away.']}}
];

/* ───── 재질 ───── */
let M;
function mats(){
  const cv=document.createElement('canvas'); cv.width=128; cv.height=64; const c=cv.getContext('2d');
  c.fillStyle='#16234d'; c.fillRect(0,0,128,64); c.strokeStyle='#5a6fa8'; c.lineWidth=1;
  for(let x=0;x<=128;x+=8){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,64); c.stroke(); } for(let y=0;y<=64;y+=8){ c.beginPath(); c.moveTo(0,y); c.lineTo(128,y); c.stroke(); }
  c.strokeStyle='#c9a24a'; c.lineWidth=3; c.strokeRect(1.5,1.5,125,61);
  const pt=new T.CanvasTexture(cv); pt.encoding=T.sRGBEncoding;
  const st=(o)=>new T.MeshStandardMaterial(Object.assign({roughness:0.45,metalness:0.6},o));
  M={silver:st({color:0xd5dae2,metalness:0.8,roughness:0.32}),white:st({color:0xe8ebf0,metalness:0.25,roughness:0.55}),gold:st({color:0xe0b04a,metalness:0.9,roughness:0.3,emissive:0x5a3c0c}),
     foil:st({color:0xc99a3c,metalness:0.85,roughness:0.5}),dark:st({color:0x30343d,metalness:0.4,roughness:0.6}),
     panel:new T.MeshStandardMaterial({map:pt,metalness:0.35,roughness:0.5,side:T.DoubleSide,emissive:0x0a1230}),
     shield:st({color:0xd7b8d6,metalness:0.6,roughness:0.4,side:T.DoubleSide,emissive:0x2a1c2e}),shield2:st({color:0xb79ac2,metalness:0.6,roughness:0.45,side:T.DoubleSide,emissive:0x1c1222}),
     black:st({color:0x0b0d12,metalness:0.2,roughness:0.9})};
}
const box=(w,h,d,m)=>new T.Mesh(new T.BoxGeometry(w,h,d),m);
const cyl=(r1,r2,h,m,seg=28,open=false)=>new T.Mesh(new T.CylinderGeometry(r1,r2,h,seg,1,open),m);
function strut(a,b,r,m){ const A=new T.Vector3(...a),B=new T.Vector3(...b),len=A.distanceTo(B),mesh=cyl(r,r,len,m,6);
  mesh.position.copy(A).add(B).multiplyScalar(0.5); mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize()); return mesh; }

/* 허블: 경통은 +y(앞=구멍), 태양전지판은 x 방향으로 펼침(앞뒤 면 = z) */
function modelHubble(){
  const g=new T.Group();
  const aft=cyl(0.33,0.33,0.62,M.silver); aft.position.y=-0.55; g.add(aft);
  const band=cyl(0.335,0.335,0.08,M.dark); band.position.y=-0.22; g.add(band);
  const fwd=cyl(0.3,0.3,1.0,M.silver); fwd.position.y=0.32; g.add(fwd);
  const ring=cyl(0.305,0.305,0.04,M.dark); ring.position.y=0.05; g.add(ring);
  const lip=cyl(0.31,0.31,0.05,M.dark,28,true); lip.position.y=0.82; g.add(lip);
  const hole=new T.Mesh(new T.CircleGeometry(0.29,28),M.black); hole.rotation.x=-Math.PI/2; hole.position.y=0.8; g.add(hole);
  const door=cyl(0.31,0.31,0.025,M.silver); door.geometry.translate(0,0,0.31); door.position.set(0,0.845,-0.31); door.rotation.x=-1.25; g.add(door);
  const bot=cyl(0.33,0.2,0.08,M.dark); bot.position.y=-0.9; g.add(bot);
  for(const s of [-1,1]){ const mast=strut([s*0.33,-0.38,0],[s*0.5,-0.38,0],0.018,M.silver); g.add(mast);
    const p=box(0.95,0.36,0.012,M.panel); p.position.set(s*0.98,-0.38,0); g.add(p);
    const arm=strut([0,-0.62,s*0.33],[0,-0.62,s*0.62],0.012,M.silver); g.add(arm);
    const dish=new T.Mesh(new T.SphereGeometry(0.1,16,8,0,TAU,0,Math.PI/2.6),M.white); dish.material=M.white; dish.position.set(0,-0.62,s*0.66); dish.rotation.x=s*Math.PI/2; g.add(dish); }
  return g;
}
/* 제임스 웹: 차양막은 xz 평면(태양 = -y 쪽), 거울은 위쪽에서 +z 방향을 본다 */
function modelWebb(){
  const g=new T.Group();
  const sh=new T.Shape(); [[-1.05,0],[-0.55,0.68],[0.55,0.68],[1.05,0],[0.55,-0.68],[-0.55,-0.68]].forEach(([x,y],i)=> i? sh.lineTo(x,y) : sh.moveTo(x,y)); sh.closePath();
  const sg=new T.ShapeGeometry(sh); sg.rotateX(-Math.PI/2);
  for(let i=0;i<5;i++){ const m=new T.Mesh(sg,i===4?M.shield:M.shield2); const k=1-i*0.035; m.scale.set(k,1,k); m.position.y=-0.12+i*0.035; g.add(m); }
  const bus=box(0.34,0.16,0.3,M.foil); bus.position.y=-0.26; g.add(bus);
  const sp=box(0.6,0.012,0.22,M.panel); sp.position.set(0,-0.36,-0.32); sp.rotation.x=0.15; g.add(sp);
  const ant=new T.Mesh(new T.SphereGeometry(0.07,14,8,0,TAU,0,Math.PI/2.4),M.white); ant.position.set(0.12,-0.36,0.1); ant.rotation.x=Math.PI; g.add(ant);
  const tower=cyl(0.04,0.04,0.3,M.dark,10); tower.position.set(0,0.13,-0.08); g.add(tower);
  // 주경: 육각 18장(가운데는 비움), 뒤판
  const mg=new T.Group(); mg.position.set(0,0.52,-0.08); mg.rotation.x=-0.42; g.add(mg);
  const s=0.088, hex=new T.CylinderGeometry(s*0.95,s*0.95,0.02,6); hex.rotateX(Math.PI/2); hex.rotateZ(Math.PI/6);
  for(let q=-2;q<=2;q++) for(let r=-2;r<=2;r++){ const d=Math.max(Math.abs(q),Math.abs(r),Math.abs(-q-r)); if(d<1||d>2) continue;
    const m=new T.Mesh(hex,M.gold); m.position.set(s*Math.sqrt(3)*(q+r/2),s*1.5*r,0); mg.add(m); }
  const back=box(0.55,0.6,0.04,M.dark); back.position.z=-0.04; mg.add(back);
  const sec=cyl(0.05,0.05,0.02,M.gold,12); sec.rotation.x=Math.PI/2; sec.position.z=0.58; mg.add(sec);
  [[0,0.33],[-0.29,-0.17],[0.29,-0.17]].forEach(([x,y])=> mg.add(strut([x,y,0.01],[0,0,0.57],0.008,M.dark)));
  const aft=box(0.1,0.16,0.08,M.dark); aft.position.z=0.03; mg.add(aft);
  return g;
}
/* 로먼: 경통 +y, 태양전지 차양판은 -x 쪽(태양을 향함) */
function modelRoman(){
  const g=new T.Group();
  const bus=cyl(0.45,0.45,0.34,M.foil,6); bus.position.y=-0.62; g.add(bus);
  const ic=cyl(0.4,0.42,0.22,M.dark,18); ic.position.y=-0.36; g.add(ic);
  const tube=cyl(0.36,0.36,0.95,M.white,32); tube.position.y=0.22; g.add(tube);
  const hood=cyl(0.37,0.37,0.5,M.silver,32,true); const pos=hood.geometry.attributes.position;
  for(let i=0;i<pos.count;i++){ if(pos.getY(i)>0) pos.setY(i,pos.getY(i)-pos.getX(i)*0.45); } pos.needsUpdate=true; hood.geometry.computeVertexNormals(); hood.material=M.silver.clone(); hood.material.side=T.DoubleSide;
  hood.position.y=0.92; g.add(hood);
  const hole=new T.Mesh(new T.CircleGeometry(0.35,28),M.black); hole.rotation.x=-Math.PI/2; hole.position.y=0.7; g.add(hole);
  for(let k=-1;k<=1;k++){ const p=box(0.012,0.6,0.38,M.panel); const a=Math.PI+k*0.55; p.position.set(Math.cos(a)*0.56,-0.5,Math.sin(a)*0.56); p.rotation.y=-a; g.add(p); }
  const boom=strut([0.4,-0.62,0],[0.72,-0.8,0],0.015,M.silver); g.add(boom);
  const dish=new T.Mesh(new T.SphereGeometry(0.16,18,10,0,TAU,0,Math.PI/2.6),M.white); dish.position.set(0.76,-0.82,0); dish.rotation.z=-Math.PI/2-0.5; g.add(dish);
  return g;
}

/* ───── 미리보기 그림(카드·고르기 줄) ───── */
function drawIcon(id,size){
  const s=size*2,cv=document.createElement('canvas'); cv.width=cv.height=s; const c=cv.getContext('2d'); const u=s/100;
  const grd=c.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2); grd.addColorStop(0,'rgba(40,52,80,.9)'); grd.addColorStop(1,'rgba(10,14,24,.95)');
  c.fillStyle=grd; c.beginPath(); c.arc(s/2,s/2,s/2-1,0,TAU); c.fill();
  c.save(); c.translate(s/2,s/2);
  const panel=(x,y,w,h)=>{ c.fillStyle='#1d2f66'; c.fillRect(x,y,w,h); c.strokeStyle='#c9a24a'; c.lineWidth=u*1.2; c.strokeRect(x,y,w,h); c.strokeStyle='rgba(120,150,220,.6)'; c.lineWidth=u*0.5; for(let i=1;i<4;i++){ c.beginPath(); c.moveTo(x+w*i/4,y); c.lineTo(x+w*i/4,y+h); c.stroke(); } };
  if(id==='hubble'){ c.rotate(-0.5); panel(-44*u,-6*u,26*u,12*u); panel(18*u,-6*u,26*u,12*u);
    const gr=c.createLinearGradient(-9*u,0,9*u,0); gr.addColorStop(0,'#8b929e'); gr.addColorStop(0.5,'#f1f3f6'); gr.addColorStop(1,'#7d8490'); c.fillStyle=gr; c.fillRect(-9*u,-30*u,18*u,58*u);
    c.fillStyle='#3a3f48'; c.fillRect(-9.5*u,-2*u,19*u,3*u); c.fillStyle='#d9dde3'; c.save(); c.translate(0,-30*u); c.rotate(-0.9); c.fillRect(0,-1.5*u,18*u,3*u); c.restore(); }
  else if(id==='jwst'){ c.fillStyle='#c7a8c9'; c.beginPath(); [[-40,14],[-22,30],[22,30],[40,14],[22,0],[-22,0]].forEach(([x,y],i)=> i? c.lineTo(x*u,y*u) : c.moveTo(x*u,y*u)); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=u; c.stroke();
    const hs=7*u; for(let q=-2;q<=2;q++) for(let r=-2;r<=2;r++){ const d=Math.max(Math.abs(q),Math.abs(r),Math.abs(-q-r)); if(d<1||d>2) continue; const x=hs*Math.sqrt(3)*(q+r/2), y=-14*u+hs*1.5*r;
      c.beginPath(); for(let i=0;i<6;i++){ const a=Math.PI/6+i*Math.PI/3; c.lineTo(x+hs*0.92*Math.cos(a),y+hs*0.92*Math.sin(a)); } c.closePath(); c.fillStyle='#e7b54c'; c.fill(); c.strokeStyle='#8a6420'; c.lineWidth=u*0.6; c.stroke(); } }
  else { const gr=c.createLinearGradient(-16*u,0,16*u,0); gr.addColorStop(0,'#9aa1ad'); gr.addColorStop(0.5,'#f4f6f9'); gr.addColorStop(1,'#8a909c'); c.fillStyle=gr;
    c.beginPath(); c.moveTo(-16*u,-36*u); c.lineTo(16*u,-26*u); c.lineTo(16*u,16*u); c.lineTo(-16*u,16*u); c.closePath(); c.fill();
    c.fillStyle='#c99a3c'; c.fillRect(-20*u,16*u,40*u,14*u); panel(-38*u,8*u,14*u,26*u); }
  c.restore(); return cv.toDataURL();
}
function drawAll(size){ const s=size*2,cv=document.createElement('canvas'); cv.width=cv.height=s; const c=cv.getContext('2d');
  const im=DATA.map(d=>{ const i=new Image(); i.src=d.thumb; return i; });
  c.fillStyle='rgba(10,14,24,.95)'; c.beginPath(); c.arc(s/2,s/2,s/2-1,0,TAU); c.fill();
  return new Promise(res=>{ let n=0; im.forEach(i=>{ i.onload=()=>{ if(++n<3) return; const k=s*0.52; c.drawImage(im[1],s*0.24,s*0.04,k,k); c.drawImage(im[0],s*0.02,s*0.44,k,k); c.drawImage(im[2],s*0.46,s*0.44,k,k); res(cv.toDataURL()); }; }); }); }

/* ───── 만들기 ───── */
function build(){
  mats(); const {scene,THREE}=OU;
  for(const d of DATA){
    const b={id:'sat_'+d.id,key:d.id,isSat:true,names:d.names,color:d.color,data:d,year:d.year,group:new THREE.Group(),moons:[]};
    b.model=d.id==='hubble'? modelHubble() : d.id==='jwst'? modelWebb() : modelRoman(); b.group.add(b.model);
    // 가리키기용 투명 공(작은 모형도 잘 잡히게)
    b.mesh=new THREE.Mesh(new THREE.SphereGeometry(1.5,12,8),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,colorWrite:false}));
    b.mesh.userData.body=b; b.group.add(b.mesh); scene.add(b.group);
    d.thumb=b.thumb=drawIcon(d.id,72); OU.makeLabel(b,'sat'); b.label.style.setProperty('--c',d.color); b.label.querySelector('span').textContent=OU.nameOf(b);
    OU.bodies.push(b); OU.pickables.push(b.mesh); bodies.push(b);
  }
  // 허블 궤도(지구 적도와 28.5°)
  const hb=bodies[0]; hb.frame=new THREE.Group(); hb.frame.rotation.set(28.5*DEG,0.7,0); earth.pole.add(hb.frame);
  const circ=[]; for(let k=0;k<=160;k++){ const q=k/160*TAU; circ.push(Math.cos(q),0,-Math.sin(q)); }
  const cg=new THREE.BufferGeometry(); cg.setAttribute('position',new THREE.Float32BufferAttribute(circ,3));
  hb.orbit=new THREE.Line(cg,new THREE.LineBasicMaterial({color:0x8fc3ff,transparent:true,opacity:0.45})); hb.frame.add(hb.orbit);
  hb.ang=1.3;
  // L2 헤일로 궤도(웹·로먼)
  const halo=(c)=>{ const pts=[]; for(let k=0;k<=128;k++){ const q=k/128*TAU; pts.push(0,Math.sin(q),Math.cos(q)); }
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3)); return new THREE.Line(g,new THREE.LineBasicMaterial({color:c,transparent:true,opacity:0.4})); };
  S.l2=new THREE.Group(); scene.add(S.l2);
  bodies[1].halo=halo(0xf4b968); bodies[1].ph=0.6; S.l2.add(bodies[1].halo);
  bodies[2].halo=halo(0xb99cff); bodies[2].ph=3.4; bodies[2].halo.rotation.x=0.35; S.l2.add(bodies[2].halo);
  const mk=new THREE.Mesh(new THREE.OctahedronGeometry(1,0),new THREE.MeshBasicMaterial({color:0xf4b968,wireframe:true,transparent:true,opacity:0.6})); S.l2mark=mk; S.l2.add(mk);
  // 지구 → L2 점선
  const lg2=new THREE.BufferGeometry(); lg2.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(6),3));
  lineL2=new THREE.Line(lg2,new THREE.LineDashedMaterial({color:0xf4b968,dashSize:0.06,gapSize:0.05,transparent:true,opacity:0.55})); lineL2.frustumCulled=false; scene.add(lineL2);
  // 전체 보기용 가상 천체(목록에는 넣지 않음)
  viewB={id:'sat_view',isSat:true,satView:true,names:[],mesh:new THREE.Object3D(),moons:[]}; scene.add(viewB.mesh);
  viewB.names=['우주 망원경 3대','Three space telescopes','宇宙望遠鏡3機','三台太空望远镜','Tres telescopios espaciales','Trois télescopes spatiaux'];
  // 화면 글(거리 이름표 · 가리키기 풍선 · 카드 칸)
  distEl=document.createElement('div'); distEl.className='satdist'; distEl.style.display='none'; document.getElementById('labels').appendChild(distEl);
  tipEl=document.createElement('div'); tipEl.id='satTip'; tipEl.hidden=true; document.body.appendChild(tipEl);
  const info=document.getElementById('info');
  secEl=document.createElement('div'); secEl.className='sec'; secEl.id='iSats'; secEl.hidden=true; secEl.innerHTML='<h3 class="h3"></h3><div class="chips"></div>';
  const notesSec=document.getElementById('iNotes').closest('.sec'); info.insertBefore(secEl,notesSec);
  satBtn=document.createElement('a'); satBtn.className='primary satlink'; satBtn.href='/telescopes'; satBtn.hidden=true; info.querySelector('.actions').prepend(satBtn);
  // 아래 고르기 줄에 「망원경」
  pickBtn=document.createElement('button'); pickBtn.type='button'; pickBtn.className='pick'; pickBtn.dataset.id='sats'; pickBtn.innerHTML='<img alt=""><span></span>'; pickBtn.onclick=()=>S.view();
  document.getElementById('picker').appendChild(pickBtn);
  drawAll(72).then(u=>{ viewB.thumb=u; pickBtn.querySelector('img').src=u; });
  document.addEventListener('pointermove',e=>{ S.px=e.clientX; S.py=e.clientY; if(!tipEl.hidden) placeTip(); },{passive:true});
  css();
}
function css(){ const st=document.createElement('style'); st.textContent=
  '.lbl.sat span{font-size:11.5px;border:1px solid color-mix(in srgb,var(--c) 45%,transparent)}.lbl.sat i{border-radius:2px;transform:rotate(45deg);width:7px;height:7px}'+
  '.satdist{position:absolute;left:0;top:0;pointer-events:none;font-size:11.5px;color:#f4d7a8;white-space:nowrap;text-shadow:0 0 6px #000,0 0 2px #000;padding:2px 8px;border-radius:999px;background:rgba(10,14,24,.55);border:1px dashed rgba(244,185,104,.45)}'+
  '#satTip{position:fixed;z-index:40;left:0;top:0;max-width:260px;pointer-events:none;padding:10px 12px;border-radius:12px;background:var(--glass-strong);border:1px solid var(--line);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 8px 28px rgba(0,0,0,.45);font-size:12.5px;line-height:1.45}'+
  '#satTip b{display:block;font-size:14px;margin-bottom:2px;color:var(--c,#fff)}#satTip .d{color:var(--fg)}#satTip .m{display:block;margin-top:5px;font-family:var(--font-mono,monospace);font-size:11.5px;color:#cfd7e8}#satTip .k{display:block;margin-top:6px;color:var(--muted);font-size:11.5px}'+
  '#info .satlink{text-decoration:none;display:inline-flex;align-items:center}#iSats .chip.on{border-color:var(--sun);color:var(--sun)}';
  document.head.appendChild(st); }

/* ───── 자리 잡기 ───── */
let V1,V2,V3,UP;
S.layout=function(){ if(!S.ready&&!bodies.length) return;
  const er=earth.dispR; const hb=bodies[0];
  hb.r=er*OU.D.moonD((R_E+HUB_ALT)/R_E); hb.dispR=er*0.055; hb.model.scale.setScalar(hb.dispR); hb.mesh.scale.setScalar(hb.dispR); hb.orbit.scale.setScalar(hb.r);
  S.dL2=er*OU.D.moonD(L2_KM/R_E);
  for(const b of [bodies[1],bodies[2]]){ b.dispR=er*0.2; b.model.scale.setScalar(b.dispR); b.mesh.scale.setScalar(b.dispR); }
  bodies[1].halo.scale.set(1,S.dL2*0.1,S.dL2*0.2); bodies[2].halo.scale.set(1,S.dL2*0.09,S.dL2*0.15);
  S.l2mark.scale.setScalar(er*0.06);
  lineL2.material.dashSize=S.dL2*0.02; lineL2.material.gapSize=S.dL2*0.016;
  viewB.dispR=S.dL2*0.3;
};
S.update=function(){
  const now=performance.now(), wall=Math.min(0.1,(now-(lastWall||now))/1000); lastWall=now;
  const days=OU.getDays(); const dd=lastDays==null? 0 : days-lastDays; lastDays=days;
  // 허블: 실제 95분 주기. 한 바퀴가 12초보다 빨라지면 12초로 늦춘다
  const hb=bodies[0]; const P=95/1440; let da=dd/P*TAU; const cap=wall*TAU/12; if(Math.abs(da)>cap) da=Math.sign(da)*cap; hb.ang=(hb.ang+da)%TAU;
  const lx=Math.cos(hb.ang)*hb.r, lz=-Math.sin(hb.ang)*hb.r;
  earth.group.updateMatrixWorld(true); V1.set(lx,0,lz).applyMatrix4(hb.frame.matrixWorld);
  hb.group.position.copy(V1);
  V2.set(-Math.sin(hb.ang),0,-Math.cos(hb.ang)).transformDirection(hb.frame.matrixWorld); // 진행 방향
  hb.group.quaternion.setFromUnitVectors(UP,V2); hb.group.rotateY(now/9000);
  // L2: 태양(원점)→지구 방향으로 지구 너머
  const ep=earth.group.position; V3.copy(ep).normalize(); const L2=V1.copy(ep).addScaledVector(V3,S.dL2);
  S.l2.position.copy(L2); S.l2.quaternion.setFromUnitVectors(new OU.THREE.Vector3(1,0,0),V3); S.l2pos=L2.clone();
  for(const b of [bodies[1],bodies[2]]){ const q=b.ph+TAU*(days/180)%TAU; const h=b.halo; const p=new OU.THREE.Vector3(0,Math.sin(q),Math.cos(q)).multiply(new OU.THREE.Vector3(1,h.scale.y,h.scale.z)).applyEuler(h.rotation).applyQuaternion(S.l2.quaternion).add(L2);
    b.group.position.copy(p);
    // 차양막·태양전지판이 태양을 향하게: 웹은 -y, 로먼은 -x 를 태양 쪽으로
    const toSun=p.clone().negate().normalize(); const sway=Math.sin(now/7000+b.ph)*0.25;
    if(b.key==='jwst'){ b.group.quaternion.setFromUnitVectors(new OU.THREE.Vector3(0,-1,0),toSun); b.group.rotateY(1.2+sway); }
    else { b.group.quaternion.setFromUnitVectors(new OU.THREE.Vector3(-1,0,0),toSun); b.group.rotateX(sway); } }
  const arr=lineL2.geometry.attributes.position.array; arr[0]=ep.x; arr[1]=ep.y; arr[2]=ep.z; arr[3]=L2.x; arr[4]=L2.y; arr[5]=L2.z; lineL2.geometry.attributes.position.needsUpdate=true; lineL2.computeLineDistances();
  // 전체 보기: 지구와 L2 사이 가운데
  viewB.mesh.position.copy(ep).addScaledVector(V3,S.dL2*0.5);
};
const focusIn=()=>{ const f=OU.state.focus; return !!f&&(f.isSat||f.id==='earth'); };
S.applyVis=function(){ const st=OU.state, y=st.year; for(const b of bodies){ const k=y==null||b.year<=y; b.group.visible=k; if(b.orbit) b.orbit.visible=k&&st.showOrbits; if(b.halo) b.halo.visible=k&&st.showOrbits; }
  const anyL2=bodies.slice(1).some(b=>b.group.visible); S.l2mark.visible=anyL2; lineL2.visible=anyL2; };
S.known=b=>{ const y=OU.state.year; return y==null||b.year<=y; };
/* 이름표: 지구나 망원경을 볼 때만. 허블은 지구 점과 겹치면 숨긴다 */
S.labelOn=function(b){ if(!focusIn()) return false; if(b.key!=='hubble') return true;
  const cam=OU.camera, a=b.group.position.clone().project(cam), e=earth.group.position.clone().project(cam), w=OU.canvas.clientWidth, h=OU.canvas.clientHeight;
  const dx=(a.x-e.x)*w/2, dy=(a.y-e.y)*h/2, er=earth.dispR*h/(2*Math.tan(cam.fov*DEG/2))/Math.max(1e-9,cam.position.distanceTo(earth.group.position));
  return Math.hypot(dx,dy)>Math.max(22,er*0.6) || OU.state.focus===b; };
S.frame=function(){ // 거리 이름표(지구–L2 가운데)
  const show=focusIn()&&lineL2.visible&&OU.state.showLabels;
  if(!show){ if(distEl.style.display!=='none') distEl.style.display='none'; return; }
  const p=viewB.mesh.position.clone().project(OU.camera); if(p.z>1||p.z<-1){ distEl.style.display='none'; return; }
  const ep=earth.group.position.clone().project(OU.camera), lp=S.l2pos.clone().project(OU.camera), w=OU.canvas.clientWidth,h=OU.canvas.clientHeight;
  if(Math.hypot((ep.x-lp.x)*w/2,(ep.y-lp.y)*h/2)<160){ distEl.style.display='none'; return; }
  distEl.style.display=''; distEl.textContent=tx().l2;
  distEl.style.transform='translate('+((p.x*0.5+0.5)*w).toFixed(1)+'px,'+((-p.y*0.5+0.5)*h+14).toFixed(1)+'px) translate(-50%,0)';
};

/* ───── 가리키기 풍선 ───── */
function placeTip(){ const W=innerWidth,H=innerHeight,r=tipEl.getBoundingClientRect(); let x=(S.px||0)+16,y=(S.py||0)+16; if(x+r.width>W-8) x=(S.px||0)-r.width-16; if(y+r.height>H-8) y=(S.py||0)-r.height-16; tipEl.style.transform='translate('+Math.max(8,x)+'px,'+Math.max(8,y)+'px)'; }
S.hover=function(b){ if(!b||!b.isSat||b.satView||(window.matchMedia&&matchMedia('(pointer:coarse)').matches)){ tipEl.hidden=true; return; }
  const X=tx(); tipEl.style.setProperty('--c',b.color); tipEl.innerHTML='<b></b><span class="d"></span><span class="m"></span><span class="k"></span>';
  tipEl.querySelector('b').textContent=OU.nameOf(b); tipEl.querySelector('.d').textContent=X.tips[b.key]; tipEl.querySelector('.m').textContent=(X.dist||TX.en.dist)+' '+pick(b.data.tiles.dist)+' · '+(X.mirror||TX.en.mirror)+' '+b.data.tiles.mirror; tipEl.querySelector('.k').textContent=X.hint;
  tipEl.hidden=false; placeTip(); };

/* ───── 정보 카드 ───── */
const $=id=>document.getElementById(id);
function tile(k,v){ return '<div class="tile"><div class="k">'+k+'</div><div class="v">'+v+'</div></div>'; }
function esc(s){ return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function chips(cur){ const X=tx(); secEl.hidden=false; secEl.querySelector('h3').textContent= cur&&cur.id==='earth'? X.near : X.viewKind;
  const box=secEl.querySelector('.chips'); box.innerHTML='';
  const add=(label,on,fn)=>{ const c=document.createElement('button'); c.type='button'; c.className='chip'+(on?' on':''); c.textContent=label; c.onclick=fn; box.append(c); };
  for(const b of bodies) if(b.group.visible) add(OU.nameOf(b),cur===b,()=>OU.focusOn(b));
  add(X.view,cur===viewB,()=>S.view()); }
S.info=function(b){
  const X=tx(), box=$('info'); box.hidden=false; box.style.animation='none'; void box.offsetWidth; box.style.animation='';
  ['iCmp','iMoonsWrap','iMars','marsBtn'].forEach(id=>{ const e=$(id); if(e) e.hidden=true; });
  const pb=$('parentBtn'); pb.hidden=false; pb.textContent=X.toEarth; pb.onclick=()=>OU.focusOn(earth);
  $('iFallback').hidden=true; satBtn.hidden=false; satBtn.textContent=X.more;
  const dl=$('iStats'), ul=$('iNotes'); dl.innerHTML=''; ul.innerHTML='';
  if(b.satView){
    $('iThumb').src=viewB.thumb||''; $('iName').textContent=OU.nameOf(b); $('iAlt').textContent= OU.lang()==='en'? '' : viewB.names[1]; $('iKind').textContent=X.viewSub;
    $('iTiles').innerHTML=bodies.map(s=>tile(OU.nameOf(s),esc(pick(s.data.tiles.dist))+' · '+s.data.tiles.mirror)).join('');
    dl.hidden=true; (X.viewNotes||TX.en.viewNotes).concat([X.scale||TX.en.scale]).forEach(n=>{ const li=document.createElement('li'); li.textContent=n; ul.append(li); });
    chips(b); return; }
  const d=b.data; $('iThumb').src=b.thumb; const LI=['ko','en','ja','zh','es','fr'].indexOf(OU.lang()); $('iName').textContent=d.full[LI]||d.full[1]; $('iAlt').textContent= OU.lang()==='en'? '' : d.full[1]; $('iKind').textContent=(X.kind)+' · '+d.agency;
  const yrsIn=d.start>2026.95? X.soon : X.yrs.replace('{n}',Math.floor(2026.94-d.start));
  $('iTiles').innerHTML=tile(X.mirror,d.tiles.mirror)+tile(X.dist,esc(pick(d.tiles.dist)))+tile(X.launch,d.tiles.launch)+tile(X.active,esc(yrsIn));
  const XE=Object.assign({},TX.en,TX[lg()]); dl.hidden=false;
  for(const k of ['orbit','period','light','mass','cost','build','rocket']){ const dt=document.createElement('dt'); dt.textContent=(TX[lg()]&&TX[lg()][k])||TX.en[k]; const dd=document.createElement('dd'); dd.textContent=pick(d.stats[k]); dl.append(dt,dd); }
  const notes=(d.notes[lg()]||d.notes.en).slice(); notes.push(XE.scale); if(d.id==='hubble') notes.push(XE.hubSlow);
  notes.forEach(n=>{ const li=document.createElement('li'); li.textContent=n; ul.append(li); });
  chips(b);
};
S.afterInfo=function(b){ if(!secEl) return; satBtn.hidden=true; if(b&&b.id==='earth'&&bodies.some(s=>s.group.visible)) chips(b); else secEl.hidden=true; };

/* ───── 전체 보기 ───── */
S.view=function(){ if(!S.ready) return; const st=OU.state; if(st.hist&&window.HIST) HIST.close&&HIST.close();
  OU.hidePanels&&OU.hidePanels();
  const ep=earth.group.position, dir=new OU.THREE.Vector3().copy(ep).normalize(); const side=new OU.THREE.Vector3(0,1,0).cross(dir).normalize();
  const look=side.multiplyScalar(0.82).add(new OU.THREE.Vector3(0,0.5,0)).addScaledVector(dir,-0.18).normalize();
  OU.focusOn(viewB,look); };
/* 가까이 볼 때 모형이 잘 보이는 방향(모형 기준) */
const VIEW_DIR={hubble:[0.45,0.3,1],jwst:[0.35,0.75,1],roman:[-0.7,0.35,0.9]};
S.viewDir=b=>{ if(b.satView) return null; const v=VIEW_DIR[b.key]; return v? new OU.THREE.Vector3(...v).normalize().applyQuaternion(b.group.quaternion) : null; };
S.pickName=()=>tx().pickName;
S.isView=b=>b===viewB;
S.relang=function(){ if(!S.ready) return; bodies.forEach(b=>b.label.querySelector('span').textContent=OU.nameOf(b)); if(pickBtn) pickBtn.querySelector('span').textContent=tx().pickName; tipEl.hidden=true; };

S.init=function(ou){ if(S.ready||!ou) return; OU=ou; T=OU.THREE; earth=OU.body('earth'); V1=new T.Vector3(); V2=new T.Vector3(); V3=new T.Vector3(); UP=new T.Vector3(0,1,0);
  build(); S.ready=true; S.layout(); S.update(); S.applyVis(); S.relang(); };
if(window.OU&&window.OU.scene) S.init(window.OU);
})();
