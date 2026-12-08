/* 「우리의 우주」 화성 이야기 — 바이킹부터 퍼서비어런스까지 6장면 모션그래픽
   사진: NASA 공개 사진(각 장면에 출처 표기). 화성 지도: Solar System Scope(CC BY 4.0, NASA 자료 바탕).
   window.MARS.open() 으로 연다. 언어는 window.OU.lang() 을 따른다. */
(function(){
'use strict';
const T3=window.THREE, DEG=Math.PI/180;
// 착륙지: [위도, 동경(-180~180), 연도, 이름 키, 나라 키]
const SITES=[[-45,-158,1971,'mars3','su'],[22.27,-47.95,1976,'vk1','us'],[47.64,134.29,1976,'vk2','us'],[19.13,-33.22,1997,'pf','us'],[-14.57,175.47,2004,'spirit','us'],[-1.95,-5.53,2004,'oppy','us'],
 [68.22,-125.75,2008,'phx','us'],[-4.59,137.44,2012,'msl','us'],[4.50,135.62,2018,'insight','us'],[18.44,77.45,2021,'m2020','us'],[25.07,109.93,2021,'zhurong','cn']];
const JEZ=[18.44,77.45];
const NAMES={
 ko:{mars3:'마스 3호',vk1:'바이킹 1호',vk2:'바이킹 2호',pf:'패스파인더',spirit:'스피릿',oppy:'오퍼튜니티',phx:'피닉스',msl:'큐리오시티',insight:'인사이트',m2020:'퍼서비어런스',zhurong:'주룽',su:'소련',us:'미국',cn:'중국'},
 en:{mars3:'Mars 3',vk1:'Viking 1',vk2:'Viking 2',pf:'Pathfinder',spirit:'Spirit',oppy:'Opportunity',phx:'Phoenix',msl:'Curiosity',insight:'InSight',m2020:'Perseverance',zhurong:'Zhurong',su:'USSR',us:'USA',cn:'China'},
 ja:{mars3:'マルス3号',vk1:'バイキング1号',vk2:'バイキング2号',pf:'パスファインダー',spirit:'スピリット',oppy:'オポチュニティ',phx:'フェニックス',msl:'キュリオシティ',insight:'インサイト',m2020:'パーサビアランス',zhurong:'祝融',su:'ソ連',us:'アメリカ',cn:'中国'},
 zh:{mars3:'火星3号',vk1:'海盗1号',vk2:'海盗2号',pf:'探路者',spirit:'勇气号',oppy:'机遇号',phx:'凤凰号',msl:'好奇号',insight:'洞察号',m2020:'毅力号',zhurong:'祝融号',su:'苏联',us:'美国',cn:'中国'},
 es:{mars3:'Mars 3',vk1:'Viking 1',vk2:'Viking 2',pf:'Pathfinder',spirit:'Spirit',oppy:'Opportunity',phx:'Phoenix',msl:'Curiosity',insight:'InSight',m2020:'Perseverance',zhurong:'Zhurong',su:'URSS',us:'EE. UU.',cn:'China'},
 fr:{mars3:'Mars 3',vk1:'Viking 1',vk2:'Viking 2',pf:'Pathfinder',spirit:'Spirit',oppy:'Opportunity',phx:'Phoenix',msl:'Curiosity',insight:'InSight',m2020:'Perseverance',zhurong:'Zhurong',su:'URSS',us:'États-Unis',cn:'Chine'}};
// 장면: 연출 종류, 길이(초), 사진
const SC=[{k:'viking',dur:13},{k:'sites',dur:21},{k:'jezero',dur:17},{k:'heli',dur:15},{k:'leopard',dur:19},{k:'now',dur:19}];
const TXT={
 ko:{title:'화성 이야기',ui:{open:'화성 탐사 이야기',close:'닫기',play:'재생',pause:'멈춤',prev:'이전 장면',next:'다음 장면',again:'처음부터',flights:'비행',maybe:'가능성 · 확정 아님',drag:'끌어서 360°로 둘러보세요'},
  s:[{tag:'1976년 7월 20일',t:'세이건이 기다린 사진',b:['바이킹 1호 착륙선이 화성 표면에서 처음 보낸 사진입니다. 착륙 몇 분 뒤에 찍었고, 오른쪽 아래에 착륙선의 다리가 보입니다.','칼 세이건은 바이킹 착륙선 영상팀의 과학자였습니다. 『코스모스』(1980)가 나왔을 때 화성 땅에서 제대로 사진을 보낸 기계는 바이킹 두 대뿐이었습니다.'],c:'사진: NASA/JPL (PIA00381)'},
   {tag:'1971 → 2021',t:'화성에 내려앉은 기계들',b:['처음 화성에 연착륙한 것은 1971년 소련의 마스 3호였지만, 신호는 20초 만에 끊겼습니다.','그 뒤 미국의 착륙선과 로버 9대, 그리고 중국의 주룽이 화성에 내려 일했습니다. 점이 켜지는 순서대로 연도를 따라가 보세요.'],c:'화성 지도: Solar System Scope (CC BY 4.0, NASA 자료 바탕)'},
   {tag:'2021년 2월 18일',t:'옛 호수 바닥, 예제로 분화구',b:['퍼서비어런스는 지름 약 45 km의 예제로 분화구에 내렸습니다. 약 35억 년 전 이곳은 호수였고, 강물이 흙을 쌓아 만든 삼각주가 지금도 남아 있습니다.','생명이 있었다면 흔적이 남았을 만한 곳이라 골랐습니다. 지도의 흰 선은 2021년 말까지 지나온 길, 파란 선은 삼각주로 가는 계획입니다.'],c:'지도: NASA/JPL-Caltech (PIA25027, 2021년 12월)'},
   {tag:'2021년 4월 19일',t:'다른 행성에서 처음 난 헬리콥터',b:['인저뉴어티는 다른 행성에서 처음으로 동력 비행에 성공했습니다. 공기가 지구의 100분의 1 정도로 희박해서 날개를 1분에 2,400번 넘게 돌려야 했습니다.','다섯 번만 날 계획이었지만 72번을 날았고, 2024년 1월 날개가 부서져 임무를 마쳤습니다. 작은 사진은 인저뉴어티가 내려다본 자기 그림자입니다.'],c:'사진: NASA/JPL-Caltech/ASU/MSSS (PIA24550) · 그림자: NASA/JPL-Caltech (PIA24644)'},
   {tag:'2024년 7월 · 2025년 9월',t:'표범 무늬가 있는 바위',b:['옛 강물이 호수로 흘러들던 골짜기에서 퍼서비어런스가 「체야바 폭포」라는 바위를 찾았습니다. 작은 점마다 검은 테두리가 있는 \'표범 무늬\'가 있습니다.','2025년 9월 NASA는 이 무늬가 지구에서 미생물이 만들곤 하는 화학 반응의 흔적과 닮았다며, 생명의 흔적일 수 있는 지금까지의 가장 좋은 후보라고 발표했습니다.','하지만 생물 없이도 생길 수 있습니다. 확인하려면 이 시료를 지구로 가져와 분석해야 합니다.'],c:'사진: NASA/JPL-Caltech/MSSS (PIA26368) · 지도: NASA/JPL-Caltech/University of Arizona (PIA26334)'},
   {tag:'지금',t:'지금 화성에서는',b:['퍼서비어런스는 분화구 가장자리를 오르며 화성 암석을 시료관에 담고 있고, 큐리오시티는 2012년부터 게일 분화구의 샤프산을 오르고 있습니다.','시료를 지구로 가져오는 계획은 비용 문제로 다시 짜는 중입니다(2025년 기준).','세이건이 바이킹의 첫 사진을 기다리던 곳에서, 이제 로봇들이 길을 내고 있습니다.'],c:'셀카: 2024년 7월 체야바 폭포 옆 (NASA/JPL-Caltech/MSSS, PIA26344) · 360° 파노라마: 2021년 2월 착륙지 (NASA/JPL-Caltech/ASU/MSSS, PIA24264)'}]},
 en:{title:'The Mars story',ui:{open:'The Mars exploration story',close:'Close',play:'Play',pause:'Pause',prev:'Previous scene',next:'Next scene',again:'From the start',flights:'flights',maybe:'Possible · not confirmed',drag:'Drag to look around 360°'},
  s:[{tag:'20 July 1976',t:'The picture Sagan waited for',b:['The first picture sent from the surface of Mars, taken by the Viking 1 lander minutes after touchdown. One of its footpads is at lower right.','Carl Sagan was a scientist on the Viking lander imaging team. When Cosmos came out in 1980, the two Vikings were the only machines that had sent back proper pictures from the Martian ground.'],c:'Image: NASA/JPL (PIA00381)'},
   {tag:'1971 → 2021',t:'Machines that landed on Mars',b:['The first soft landing on Mars was the Soviet Mars 3 in 1971, but its signal stopped after 20 seconds.','Since then nine American landers and rovers, and China\'s Zhurong, have landed and worked on Mars. Follow the years as each point lights up.'],c:'Mars map: Solar System Scope (CC BY 4.0, based on NASA data)'},
   {tag:'18 February 2021',t:'An old lake bed: Jezero Crater',b:['Perseverance landed in Jezero Crater, about 45 km across. Around 3.5 billion years ago it held a lake, and the delta built by an inflowing river is still there.','It was chosen because traces of life, if there was any, could have been preserved. On the map, the white line is the route driven to late 2021 and the blue line is the planned route to the delta.'],c:'Map: NASA/JPL-Caltech (PIA25027, December 2021)'},
   {tag:'19 April 2021',t:'The first helicopter on another world',b:['Ingenuity made the first powered flight on another planet. The air is about one hundredth as dense as Earth\'s, so its blades had to spin over 2,400 times a minute.','It was meant to fly five times. It flew 72, until a damaged blade ended the mission in January 2024. The small picture is Ingenuity looking down at its own shadow.'],c:'Image: NASA/JPL-Caltech/ASU/MSSS (PIA24550) · Shadow: NASA/JPL-Caltech (PIA24644)'},
   {tag:'July 2024 · September 2025',t:'A rock with leopard spots',b:['In a valley where an old river once flowed into the lake, Perseverance found a rock nicknamed "Cheyava Falls". Its small spots have dark rims, like leopard spots.','In September 2025 NASA said the pattern resembles traces of chemical reactions that microbes often drive on Earth, making it the best candidate so far for a possible sign of life.','But it could also form without life. To be sure, the sample has to be brought to Earth and analysed.'],c:'Image: NASA/JPL-Caltech/MSSS (PIA26368) · Map: NASA/JPL-Caltech/University of Arizona (PIA26334)'},
   {tag:'Now',t:'Mars today',b:['Perseverance is climbing the crater rim and sealing Martian rock in sample tubes. Curiosity has been climbing Mount Sharp in Gale Crater since 2012.','The plan to bring the samples to Earth is being reworked because of its cost (as of 2025).','Where Sagan once waited for Viking\'s first picture, robots are now making tracks.'],c:'Selfie: beside Cheyava Falls, July 2024 (NASA/JPL-Caltech/MSSS, PIA26344) · 360° panorama: landing site, February 2021 (NASA/JPL-Caltech/ASU/MSSS, PIA24264)'}]},
 ja:{title:'火星の物語',ui:{open:'火星探査の物語',close:'閉じる',play:'再生',pause:'一時停止',prev:'前の場面',next:'次の場面',again:'最初から',flights:'回飛行',maybe:'可能性・未確定',drag:'ドラッグして360°見回す'},
  s:[{tag:'1976年7月20日',t:'セーガンが待っていた写真',b:['バイキング1号着陸機が火星の地表から初めて送った写真です。着陸の数分後に撮影され、右下に着陸機の脚が写っています。','カール・セーガンはバイキング着陸機の撮像チームの科学者でした。『コスモス』（1980年）が出た時、火星の地表からきちんと写真を送った機械はバイキングの2機だけでした。'],c:'写真：NASA/JPL（PIA00381）'},
   {tag:'1971 → 2021',t:'火星に降り立った機械たち',b:['火星に初めて軟着陸したのは1971年のソ連のマルス3号でしたが、信号は20秒で途絶えました。','その後、アメリカの着陸機と探査車9機、そして中国の祝融が火星に降りて活動しました。点が灯る順に年をたどってみてください。'],c:'火星の地図：Solar System Scope（CC BY 4.0、NASAのデータに基づく）'},
   {tag:'2021年2月18日',t:'昔の湖の底、ジェゼロ・クレーター',b:['パーサビアランスは直径約45kmのジェゼロ・クレーターに着陸しました。約35億年前ここは湖で、川が運んだ土砂でできた三角州が今も残っています。','もし生命がいたなら痕跡が残っていそうな場所として選ばれました。地図の白い線は2021年末までに進んだ道、青い線は三角州へ向かう計画です。'],c:'地図：NASA/JPL-Caltech（PIA25027、2021年12月）'},
   {tag:'2021年4月19日',t:'別の惑星で初めて飛んだヘリコプター',b:['インジェニュイティは別の惑星で初めて動力飛行に成功しました。空気が地球の約100分の1と薄いため、羽根を1分に2,400回以上回す必要がありました。','5回だけ飛ぶ予定でしたが72回飛び、2024年1月に羽根が壊れて任務を終えました。小さな写真はインジェニュイティが見下ろした自分の影です。'],c:'写真：NASA/JPL-Caltech/ASU/MSSS（PIA24550）・影：NASA/JPL-Caltech（PIA24644）'},
   {tag:'2024年7月・2025年9月',t:'ヒョウ柄の岩',b:['昔の川が湖に流れ込んでいた谷で、パーサビアランスは「シェヤバ滝」と名付けた岩を見つけました。小さな斑点の一つ一つに黒い縁がある「ヒョウ柄」です。','2025年9月、NASAはこの模様が地球で微生物がよく起こす化学反応の跡に似ているとして、生命の痕跡かもしれない、これまでで最も有力な候補だと発表しました。','ただし生物がいなくてもできる可能性があります。確かめるには、この試料を地球に持ち帰って分析する必要があります。'],c:'写真：NASA/JPL-Caltech/MSSS（PIA26368）・地図：NASA/JPL-Caltech/University of Arizona（PIA26334）'},
   {tag:'いま',t:'いまの火星では',b:['パーサビアランスはクレーターの縁を登りながら火星の岩を試料管に収めており、キュリオシティは2012年からゲール・クレーターのシャープ山を登っています。','試料を地球へ持ち帰る計画は、費用の問題で見直し中です（2025年時点）。','セーガンがバイキングの最初の写真を待っていた場所で、いまロボットたちが道を切り開いています。'],c:'自撮り：2024年7月 シェヤバ滝の横（NASA/JPL-Caltech/MSSS、PIA26344）・360°パノラマ：2021年2月 着陸地点（NASA/JPL-Caltech/ASU/MSSS、PIA24264）'}]},
 zh:{title:'火星的故事',ui:{open:'火星探测的故事',close:'关闭',play:'播放',pause:'暂停',prev:'上一幕',next:'下一幕',again:'从头开始',flights:'次飞行',maybe:'可能 · 尚未确认',drag:'拖动即可360°环顾'},
  s:[{tag:'1976年7月20日',t:'萨根等待的那张照片',b:['这是海盗1号着陆器在火星表面传回的第一张照片，拍摄于着陆几分钟后，右下方能看到着陆器的一条腿。','卡尔·萨根是海盗号着陆器成像团队的科学家。《宇宙》（1980）出版时，从火星地面传回像样照片的只有两台海盗号。'],c:'图片：NASA/JPL（PIA00381）'},
   {tag:'1971 → 2021',t:'降落在火星上的机器',b:['第一个在火星软着陆的是1971年苏联的火星3号，但信号20秒后就中断了。','此后，美国的9台着陆器和火星车，以及中国的祝融号，都在火星上着陆并工作。跟着依次亮起的光点，看看年份吧。'],c:'火星地图：Solar System Scope（CC BY 4.0，基于NASA数据）'},
   {tag:'2021年2月18日',t:'古老的湖底：杰泽罗陨石坑',b:['毅力号降落在直径约45千米的杰泽罗陨石坑。约35亿年前这里是一片湖，河流带来泥沙形成的三角洲至今仍在。','选择这里，是因为如果曾有生命，痕迹可能会保存下来。地图上的白线是到2021年底走过的路，蓝线是前往三角洲的计划路线。'],c:'地图：NASA/JPL-Caltech（PIA25027，2021年12月）'},
   {tag:'2021年4月19日',t:'第一架在别的行星上飞行的直升机',b:['机智号首次在别的行星上实现了动力飞行。那里的空气只有地球的百分之一左右，旋翼每分钟要转2400多圈。','原计划只飞5次，结果飞了72次，直到2024年1月旋翼损坏才结束任务。小图是机智号俯拍到的自己的影子。'],c:'图片：NASA/JPL-Caltech/ASU/MSSS（PIA24550）· 影子：NASA/JPL-Caltech（PIA24644）'},
   {tag:'2024年7月 · 2025年9月',t:'带豹纹的岩石',b:['在古河流曾汇入湖泊的山谷里，毅力号发现了一块名为“切亚瓦瀑布”的岩石。每个小斑点都有黑色的边，像豹纹一样。','2025年9月，NASA表示这种纹路很像地球上微生物常引起的化学反应留下的痕迹，是迄今为止最有希望的可能生命迹象。','但它也可能在没有生命的情况下形成。要确认，就必须把样本带回地球分析。'],c:'图片：NASA/JPL-Caltech/MSSS（PIA26368）· 地图：NASA/JPL-Caltech/University of Arizona（PIA26334）'},
   {tag:'现在',t:'现在的火星',b:['毅力号正沿着陨石坑边缘攀登，把火星岩石封进样本管；好奇号自2012年起一直在盖尔陨石坑里攀登夏普山。','把样本带回地球的计划因成本问题正在重新规划（截至2025年）。','在萨根曾经等待海盗号第一张照片的地方，如今机器人正在开辟道路。'],c:'自拍：2024年7月 切亚瓦瀑布旁（NASA/JPL-Caltech/MSSS，PIA26344）· 360°全景：2021年2月 着陆点（NASA/JPL-Caltech/ASU/MSSS，PIA24264）'}]},
 es:{title:'La historia de Marte',ui:{open:'La exploración de Marte',close:'Cerrar',play:'Reproducir',pause:'Pausa',prev:'Escena anterior',next:'Escena siguiente',again:'Desde el principio',flights:'vuelos',maybe:'Posible · no confirmado',drag:'Arrastra para mirar en 360°'},
  s:[{tag:'20 de julio de 1976',t:'La foto que Sagan esperaba',b:['Es la primera foto enviada desde la superficie de Marte, tomada por el módulo Viking 1 minutos después de aterrizar. Abajo a la derecha se ve una de sus patas.','Carl Sagan formaba parte del equipo de imágenes de los módulos Viking. Cuando salió Cosmos (1980), los dos Viking eran las únicas máquinas que habían enviado fotos de verdad desde el suelo marciano.'],c:'Imagen: NASA/JPL (PIA00381)'},
   {tag:'1971 → 2021',t:'Máquinas que se posaron en Marte',b:['El primer aterrizaje suave en Marte fue el de la soviética Mars 3 en 1971, pero su señal se cortó a los 20 segundos.','Desde entonces, nueve módulos y rovers estadounidenses y el chino Zhurong han aterrizado y trabajado en Marte. Sigue los años a medida que se encienden los puntos.'],c:'Mapa de Marte: Solar System Scope (CC BY 4.0, basado en datos de la NASA)'},
   {tag:'18 de febrero de 2021',t:'El fondo de un antiguo lago: el cráter Jezero',b:['Perseverance aterrizó en el cráter Jezero, de unos 45 km de diámetro. Hace unos 3500 millones de años fue un lago, y el delta que formó un río sigue allí.','Se eligió porque, si hubo vida, sus huellas podrían haberse conservado. En el mapa, la línea blanca es el camino recorrido hasta finales de 2021 y la azul, la ruta prevista hacia el delta.'],c:'Mapa: NASA/JPL-Caltech (PIA25027, diciembre de 2021)'},
   {tag:'19 de abril de 2021',t:'El primer helicóptero en otro mundo',b:['Ingenuity hizo el primer vuelo propulsado en otro planeta. El aire es unas cien veces menos denso que el de la Tierra, así que sus palas giraban más de 2400 veces por minuto.','Iba a volar cinco veces. Voló 72, hasta que una pala dañada terminó la misión en enero de 2024. La foto pequeña es Ingenuity mirando su propia sombra.'],c:'Imagen: NASA/JPL-Caltech/ASU/MSSS (PIA24550) · Sombra: NASA/JPL-Caltech (PIA24644)'},
   {tag:'julio de 2024 · septiembre de 2025',t:'Una roca con manchas de leopardo',b:['En un valle por donde un antiguo río llegaba al lago, Perseverance encontró una roca llamada «Cheyava Falls». Sus manchitas tienen bordes oscuros, como las de un leopardo.','En septiembre de 2025 la NASA dijo que el patrón se parece a las huellas de reacciones químicas que en la Tierra suelen producir los microbios, y que es el mejor candidato hasta ahora a posible señal de vida.','Pero también podría formarse sin vida. Para saberlo, hay que traer la muestra a la Tierra y analizarla.'],c:'Imagen: NASA/JPL-Caltech/MSSS (PIA26368) · Mapa: NASA/JPL-Caltech/University of Arizona (PIA26334)'},
   {tag:'Ahora',t:'Marte hoy',b:['Perseverance sube por el borde del cráter guardando rocas marcianas en tubos de muestras, y Curiosity escala el monte Sharp, en el cráter Gale, desde 2012.','El plan para traer las muestras a la Tierra se está rehaciendo por su coste (a 2025).','Donde Sagan esperaba la primera foto de Viking, ahora los robots abren camino.'],c:'Autofoto: junto a Cheyava Falls, julio de 2024 (NASA/JPL-Caltech/MSSS, PIA26344) · Panorámica 360°: lugar de aterrizaje, febrero de 2021 (NASA/JPL-Caltech/ASU/MSSS, PIA24264)'}]},
 fr:{title:'L\'histoire de Mars',ui:{open:'L\'exploration de Mars',close:'Fermer',play:'Lecture',pause:'Pause',prev:'Scène précédente',next:'Scène suivante',again:'Depuis le début',flights:'vols',maybe:'Possible · non confirmé',drag:'Faites glisser pour regarder à 360°'},
  s:[{tag:'20 juillet 1976',t:'La photo qu\'attendait Sagan',b:['Voici la première photo envoyée depuis la surface de Mars, prise par l\'atterrisseur Viking 1 quelques minutes après son arrivée. On voit l\'un de ses pieds en bas à droite.','Carl Sagan faisait partie de l\'équipe d\'imagerie des atterrisseurs Viking. Quand Cosmos est paru en 1980, les deux Viking étaient les seules machines à avoir envoyé de vraies photos depuis le sol martien.'],c:'Image : NASA/JPL (PIA00381)'},
   {tag:'1971 → 2021',t:'Les machines posées sur Mars',b:['Le premier atterrissage en douceur sur Mars fut celui de la sonde soviétique Mars 3 en 1971, mais son signal s\'est arrêté au bout de 20 secondes.','Depuis, neuf atterrisseurs et rovers américains et le chinois Zhurong se sont posés et ont travaillé sur Mars. Suivez les années à mesure que les points s\'allument.'],c:'Carte de Mars : Solar System Scope (CC BY 4.0, d\'après des données de la NASA)'},
   {tag:'18 février 2021',t:'Le fond d\'un ancien lac : le cratère Jezero',b:['Perseverance s\'est posé dans le cratère Jezero, large d\'environ 45 km. Il y a environ 3,5 milliards d\'années, c\'était un lac, et le delta bâti par une rivière est toujours là.','On l\'a choisi parce que des traces de vie, s\'il y en a eu, auraient pu s\'y conserver. Sur la carte, la ligne blanche est le trajet parcouru jusqu\'à fin 2021 et la bleue, l\'itinéraire prévu vers le delta.'],c:'Carte : NASA/JPL-Caltech (PIA25027, décembre 2021)'},
   {tag:'19 avril 2021',t:'Le premier hélicoptère sur un autre monde',b:['Ingenuity a réussi le premier vol motorisé sur une autre planète. L\'air y est environ cent fois moins dense que sur Terre : ses pales devaient tourner à plus de 2 400 tours par minute.','Il devait voler cinq fois. Il a volé 72 fois, jusqu\'à ce qu\'une pale endommagée mette fin à la mission en janvier 2024. La petite image montre Ingenuity regardant sa propre ombre.'],c:'Image : NASA/JPL-Caltech/ASU/MSSS (PIA24550) · Ombre : NASA/JPL-Caltech (PIA24644)'},
   {tag:'juillet 2024 · septembre 2025',t:'Une roche à taches de léopard',b:['Dans une vallée où une ancienne rivière se jetait dans le lac, Perseverance a trouvé une roche surnommée « Cheyava Falls ». Ses petites taches sont bordées de noir, comme celles d\'un léopard.','En septembre 2025, la NASA a indiqué que ce motif ressemble aux traces de réactions chimiques que les microbes provoquent souvent sur Terre, ce qui en fait le meilleur candidat à ce jour pour un possible signe de vie.','Mais il pourrait aussi se former sans vie. Pour en être sûr, il faut rapporter l\'échantillon sur Terre et l\'analyser.'],c:'Image : NASA/JPL-Caltech/MSSS (PIA26368) · Carte : NASA/JPL-Caltech/University of Arizona (PIA26334)'},
   {tag:'Aujourd\'hui',t:'Mars aujourd\'hui',b:['Perseverance gravit le bord du cratère en scellant des roches martiennes dans des tubes, et Curiosity escalade le mont Sharp, dans le cratère Gale, depuis 2012.','Le projet de rapporter les échantillons sur Terre est en cours de révision en raison de son coût (en 2025).','Là où Sagan attendait la première photo de Viking, des robots tracent aujourd\'hui leur chemin.'],c:'Autoportrait : près de Cheyava Falls, juillet 2024 (NASA/JPL-Caltech/MSSS, PIA26344) · Panorama 360° : site d\'atterrissage, février 2021 (NASA/JPL-Caltech/ASU/MSSS, PIA24264)'}]}
};
const lang=()=>{ const l=(window.OU&&OU.lang&&OU.lang())||document.documentElement.lang||'ko'; return TXT[l]? l : 'en'; };
const tx=()=>TXT[lang()], nm=k=>(NAMES[lang()]||NAMES.en)[k];
const $=id=>document.getElementById(id);
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

// 스타일은 페이지를 열 때 미리 불러 둔다(처음 열 때 사진이 엉켜 보이지 않게)
{ const css=document.createElement('link'); css.rel='stylesheet'; css.href='mars.css?v=6'; document.head.appendChild(css); }
let built=false, idx=0, playing=true, t=0, raf=0, last=0, R=null, prevScene=null, siteShown=0;
/* ───── 화면 ───── */
function build(){
  if(built) return; built=true;
  const el=document.createElement('section'); el.id='mars'; el.hidden=true; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true');
  el.innerHTML='<div id="mStage"><canvas id="mGlobe"></canvas><div id="mPins"></div>'+
   '<div class="mimg" data-s="0"><img data-src="mars/viking1.jpg" alt=""></div>'+
   '<div class="mimg fit" data-s="2"><img data-src="mars/jezero-map.jpg" alt=""></div>'+
   '<div class="mimg" data-s="3"><img data-src="mars/ingenuity.jpg" alt=""><figure class="inset"><img data-src="mars/ingenuity-shadow.jpg" alt=""></figure></div>'+
   '<div class="mimg fit" data-s="4a"><img data-src="mars/bright-angel-map.jpg" alt=""></div>'+
   '<div class="mimg" data-s="4"><img data-src="mars/leopard.jpg" alt=""></div>'+
   '<div class="mimg" data-s="5a"><img data-src="mars/selfie.jpg" alt=""></div>'+
   '<canvas id="mPano"></canvas><div id="mDrag"></div>'+
   '<div id="mBig"></div></div>'+
   '<button type="button" class="txtbtn" id="mClose"></button>'+
   '<article id="mCard" aria-live="polite"><span id="mTag"></span><h2 id="mTitle"></h2><span class="mmaybe" id="mMaybe" hidden></span><div id="mBody"></div><p id="mCredit"></p></article>'+
   '<nav id="mBar"><button type="button" class="round" id="mPrev"><svg viewBox="0 0 16 16"><path d="M10.5 2.5L5 8l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>'+
   '<button type="button" class="round" id="mPlay"><svg viewBox="0 0 16 16"><path class="pa" d="M5 3v10M11 3v10" stroke="currentColor" stroke-width="2.2" fill="none"/><path class="pl" d="M5 3l8 5-8 5z" fill="currentColor"/></svg></button>'+
   '<button type="button" class="round" id="mNext"><svg viewBox="0 0 16 16"><path d="M5.5 2.5L11 8l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>'+
   '<div id="mDots"></div></nav>';
  document.body.appendChild(el);
  SC.forEach((s,i)=>{ const b=document.createElement('button'); b.type='button'; b.innerHTML='<i></i>'; b.onclick=()=>go(i); $('mDots').appendChild(b); });
  $('mClose').onclick=close; $('mPrev').onclick=()=>go(idx-1); $('mNext').onclick=()=>go(idx+1); $('mPlay').onclick=()=>setPlay(!playing);
  document.addEventListener('keydown',e=>{ if(el.hidden) return;
    if(e.key==='Escape') close(); else if(e.key==='ArrowRight') go(idx+1); else if(e.key==='ArrowLeft') go(idx-1); else if(e.key===' ') setPlay(!playing); else return;
    e.preventDefault(); e.stopImmediatePropagation(); },true);
  addEventListener('resize',size);
  initGlobe(); initPano();
}
function loadImgs(){ document.querySelectorAll('#mars img[data-src]').forEach(im=>{ if(!im.getAttribute('src')) im.src=im.dataset.src; }); }

/* ───── 3D 화성 ───── */
function initGlobe(){
  if(!T3) return; const cv=$('mGlobe');
  const ren=new T3.WebGLRenderer({canvas:cv,antialias:true,alpha:true}); ren.setPixelRatio(Math.min(2,devicePixelRatio||1)); if(T3.sRGBEncoding) ren.outputEncoding=T3.sRGBEncoding;
  const scene=new T3.Scene(), cam=new T3.PerspectiveCamera(35,1,0.01,100); cam.position.set(0,0,5.4);
  scene.add(new T3.AmbientLight(0xffffff,0.55)); const sun=new T3.DirectionalLight(0xfff2e0,1.0); sun.position.set(-3,1.5,4); scene.add(sun);
  const tilt=new T3.Group(), spin=new T3.Group(); tilt.add(spin); scene.add(tilt);
  const tex=new T3.TextureLoader().load('mars/mars-map.jpg'); if(T3.sRGBEncoding) tex.encoding=T3.sRGBEncoding; tex.anisotropy=4;
  const globe=new T3.Mesh(new T3.SphereGeometry(1,96,64),new T3.MeshLambertMaterial({map:tex})); spin.add(globe);
  // 얇은 대기 빛
  const halo=new T3.Mesh(new T3.SphereGeometry(1.025,64,48),new T3.MeshBasicMaterial({color:0xffa070,transparent:true,opacity:0.1,side:T3.BackSide,blending:T3.AdditiveBlending,depthWrite:false})); tilt.add(halo);
  const pins=SITES.map(([la,lo,y,k,c])=>{ const p=llv(la,lo,1.004); const m=new T3.Mesh(new T3.SphereGeometry(0.014,12,8),new T3.MeshBasicMaterial({color:c==='cn'?0xff6b6b:c==='su'?0xffd36b:0x8fd3ff})); m.position.copy(p); m.visible=false; spin.add(m);
    const el=document.createElement('div'); el.className='mpin'+(k==='m2020'?' key':''); el.innerHTML='<i></i><span><b></b><small></small></span>'; $('mPins').appendChild(el); return {m,el,la,lo,y,k,c}; });
  R={ren,scene,cam,tilt,spin,pins,rot:{y:0,x:0},to:{y:0,x:0},dist:5.4,toDist:5.4};
  size();
}
// 위도·동경 → 구의 점(지도 왼쪽 끝이 서경 180°인 등장방형 지도 기준)
function llv(la,lo,r){ const ph=(lo+180)*DEG, c=Math.cos(la*DEG); return new T3.Vector3(-Math.cos(ph)*c*r,Math.sin(la*DEG)*r,Math.sin(ph)*c*r); }
function face(la,lo){ R.to.y=(-90-lo)*DEG; R.to.x=la*DEG; }   // 그 지점이 화면 가운데로
function size(){ sizePano(); if(!R) return; const st=$('mStage'), w=st.clientWidth, h=st.clientHeight; R.ren.setSize(w,h,false); R.cam.aspect=w/h; R.cam.updateProjectionMatrix(); }
const _v=T3? new T3.Vector3() : null, _n=T3? new T3.Vector3() : null;
function drawGlobe(dt){ if(!R) return;
  const k=1-Math.exp(-dt*(RM?20:1.6)); let dy=R.to.y-R.rot.y; dy=Math.atan2(Math.sin(dy),Math.cos(dy)); R.rot.y+=dy*k; R.rot.x+=(R.to.x-R.rot.x)*k; R.dist+=(R.toDist-R.dist)*k;
  R.spin.rotation.y=R.rot.y; R.tilt.rotation.x=R.rot.x; R.cam.position.set(0,0,R.dist); R.cam.lookAt(0,0,0);
  // 화면이 넓으면 지구본을 오른쪽으로(글 카드가 왼쪽 아래)
  const st=$('mStage'), w=st.clientWidth, h=st.clientHeight, wide=w>760, off=wide? -w*0.14 : 0, offY=wide? 0 : h*0.12;
  if(off||offY) R.cam.setViewOffset(w,h,off,offY,w,h); else R.cam.clearViewOffset();
  R.ren.render(R.scene,R.cam);
  R.pins.forEach(p=>{ if(!p.m.visible){ p.el.style.opacity=0; return; } p.m.getWorldPosition(_v); _n.copy(_v).normalize();
    const front=_n.dot(R.cam.position.clone().sub(_v).normalize()); _v.project(R.cam);
    p.el.style.transform='translate('+((_v.x*0.5+0.5)*w).toFixed(1)+'px,'+((-_v.y*0.5+0.5)*h).toFixed(1)+'px)'; p.el.style.opacity=front>0.15? 1 : 0; });
}

/* ───── 360° 파노라마: 원통 안쪽에 사진을 붙이고 가운데서 둘러본다 ───── */
let P=null;
// 원본(9238×2451, 가로 360°·세로 약 95.5°)을 4조각으로 나눠 구의 안쪽에 붙인다. 지평선은 위쪽 약 6°, 아래쪽은 거의 바로 밑(로버 몸체)까지.
const PANO={w:[2310,2310,2310,2308],W:9238,top:5.35,span:80.55};   // 위 검은 테두리 32줄·아래 검은 부분을 잘라 낸 높이 2067px
function initPano(){ if(P||!T3) return; const cv=$('mPano');
  const ren=new T3.WebGLRenderer({canvas:cv,antialias:true}); ren.setPixelRatio(Math.min(2,devicePixelRatio||1)); if(T3.sRGBEncoding) ren.outputEncoding=T3.sRGBEncoding;
  const scene=new T3.Scene(), cam=new T3.PerspectiveCamera(50,1,0.01,10); cam.rotation.order='YXZ';
  const g=new T3.Group(); g.scale.x=-1; scene.add(g);   // 안쪽에서 볼 때 좌우가 뒤집히지 않게
  const th0=(90-PANO.top)*DEG, thL=PANO.span*DEG; let phi=0; const loader=new T3.TextureLoader();
  PANO.w.forEach((w,i)=>{ const pl=2*Math.PI*w/PANO.W, tex=loader.load('mars/pano-'+i+'.jpg',i===0?skyFrom:undefined); if(T3.sRGBEncoding) tex.encoding=T3.sRGBEncoding; tex.generateMipmaps=false; tex.minFilter=T3.LinearFilter;
    g.add(new T3.Mesh(new T3.SphereGeometry(5,48,40,phi,pl,th0,thL),new T3.MeshBasicMaterial({map:tex,side:T3.DoubleSide}))); phi+=pl; });
  // 하늘: 사진 맨 위 색에서 위로 갈수록 조금 어두워지는 화성 하늘(사진에 하늘이 거의 없어서)
  const sky=new T3.Mesh(new T3.SphereGeometry(6,48,24),new T3.MeshBasicMaterial({color:0x9a7a62,side:T3.BackSide})); scene.add(sky);
  const band=document.createElement('canvas'); band.width=2; band.height=64; const bandTex=new T3.CanvasTexture(band);
  const fade=new T3.Mesh(new T3.SphereGeometry(4.98,48,8,0,2*Math.PI,(90-PANO.top-6)*DEG,7*DEG),new T3.MeshBasicMaterial({map:bandTex,transparent:true,side:T3.DoubleSide,depthWrite:false})); scene.add(fade);
  function skyFrom(tex){ try{ const img=tex.image, c=document.createElement('canvas'); c.width=64; c.height=8; const x=c.getContext('2d'); x.drawImage(img,0,0,img.width,img.height*0.012,0,0,64,8);
    const d=x.getImageData(0,0,64,8).data; let r=0,gg=0,b=0,n=0; for(let k=0;k<d.length;k+=4){ r+=d[k]; gg+=d[k+1]; b+=d[k+2]; n++; } r/=n; gg/=n; b/=n;
    sky.material.color.setRGB(r/255,gg/255,b/255); if(T3.sRGBEncoding&&sky.material.color.convertSRGBToLinear) sky.material.color.convertSRGBToLinear();
    const bx=band.getContext('2d'), gr=bx.createLinearGradient(0,0,0,64); gr.addColorStop(0,'rgba('+(r|0)+','+(gg|0)+','+(b|0)+',1)'); gr.addColorStop(1,'rgba('+(r|0)+','+(gg|0)+','+(b|0)+',0)');
    bx.fillStyle=gr; bx.fillRect(0,0,2,64); bandTex.needsUpdate=true; }catch(e){} }
  P={ren,scene,cam,yaw:-0.35,pitch:-0.12,zoom:1,auto:true,pts:new Map(),d0:0,z0:1};
  const down=e=>{ cv.setPointerCapture&&cv.setPointerCapture(e.pointerId); P.pts.set(e.pointerId,{x:e.clientX,y:e.clientY}); P.auto=false; $('mDrag').classList.add('gone');
    if(P.pts.size===2){ const [a,b]=[...P.pts.values()]; P.d0=Math.hypot(a.x-b.x,a.y-b.y); P.z0=P.zoom; } };
  const move=e=>{ const p=P.pts.get(e.pointerId); if(!p) return; const h=cv.clientHeight||1;
    if(P.pts.size===1){ const k=P.cam.fov*DEG/h; P.yaw+=(e.clientX-p.x)*k; P.pitch+=(e.clientY-p.y)*k; }
    p.x=e.clientX; p.y=e.clientY;
    if(P.pts.size===2){ const [a,b]=[...P.pts.values()], d=Math.hypot(a.x-b.x,a.y-b.y); if(P.d0>0) P.zoom=Math.max(0.45,Math.min(1.25,P.z0*P.d0/d)); } };
  const up=e=>{ P.pts.delete(e.pointerId); };
  cv.addEventListener('pointerdown',down); cv.addEventListener('pointermove',move); cv.addEventListener('pointerup',up); cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{ e.preventDefault(); P.zoom=Math.max(0.45,Math.min(1.25,P.zoom*(1+e.deltaY*0.001))); P.auto=false; },{passive:false});
  sizePano(); }
function sizePano(){ if(!P) return; const st=$('mStage'), w=st.clientWidth, h=st.clientHeight; P.ren.setSize(w,h,false); P.cam.aspect=w/h; }
// 사람 눈과 비슷하게: 가로 시야 약 70°(세로는 화면 비율로 계산, 40~62°)
function drawPano(dt){ if(!P) return; if(P.auto&&!RM) P.yaw+=dt*0.04;
  const asp=P.cam.aspect||1.6, base=Math.max(40,Math.min(62,2*Math.atan(Math.tan(35*DEG)/asp)/DEG)), fov=base*P.zoom;
  const top=(PANO.top+4)*DEG-fov*DEG/2, bot=(PANO.top-PANO.span)*DEG+fov*DEG/2; P.pitch=Math.max(bot,Math.min(top,P.pitch));
  P.cam.fov=fov; P.cam.updateProjectionMatrix(); P.cam.rotation.y=P.yaw; P.cam.rotation.x=P.pitch; P.ren.render(P.scene,P.cam); }

/* ───── 장면 ───── */
function show(sel){ document.querySelectorAll('#mars .mimg').forEach(m=>m.classList.toggle('on',sel.includes(m.dataset.s))); }
function render(){ const T=tx(), s=T.s[idx], c=$('mCard');
  c.classList.remove('in'); void c.offsetWidth; c.classList.add('in');
  $('mTag').textContent=s.tag; $('mTitle').textContent=s.t; $('mCredit').textContent=s.c; $('mBody').innerHTML=''; s.b.forEach(p=>{ const e=document.createElement('p'); e.textContent=p; $('mBody').appendChild(e); });
  $('mMaybe').hidden=idx!==4; $('mMaybe').textContent=T.ui.maybe;
  [...$('mDots').children].forEach((d,i)=>{ d.classList.toggle('on',i===idx); d.classList.toggle('past',i<idx); d.setAttribute('aria-label',(i+1)+'. '+T.s[i].t); d.title=T.s[i].t; });
  $('mPrev').disabled=idx===0; R&&R.pins.forEach(p=>{ p.el.querySelector('b').textContent=nm(p.k); p.el.querySelector('small').textContent=p.y+' · '+nm(p.c); }); }
function go(i){ if(i>=SC.length){ setPlay(false); return; } idx=Math.max(0,i); t=0; siteShown=0; $('mBig').className=''; $('mBig').textContent='';
  const k=SC[idx].k, gl=$('mGlobe'); gl.classList.remove('fade'); $('mPano').classList.remove('on'); $('mDrag').classList.remove('on');
  if(R){ R.pins.forEach(p=>{ p.m.visible=(k==='jezero'); }); }
  gl.classList.toggle('on',k==='sites'||k==='jezero'); $('mPins').classList.toggle('on',k==='sites'||k==='jezero'); if(R) R.pins.forEach(p=>p.m.scale.setScalar(k==='jezero'?0.25:1));
  if(k==='viking'){ show(['0']); }
  else if(k==='sites'){ show([]); if(R){ R.toDist=5.4; face(10,-40); } }
  else if(k==='jezero'){ show([]); if(R){ R.toDist=5.4; face(JEZ[0],JEZ[1]); R.pins.forEach(p=>p.m.visible=p.k==='m2020'); } }
  else if(k==='heli'){ show(['3']); }
  else if(k==='leopard'){ show(['4a']); }
  else if(k==='now'){ show(['5a']); }
  render(); if(window.SND) SND.scene('mars'); }
function step(dt){ const k=SC[idx].k; t+=dt;
  if(k==='sites'&&R){ const per=1.55, n=Math.min(SITES.length,Math.floor((t-1.2)/per)+1);
    while(siteShown<n&&siteShown<SITES.length){ const p=R.pins[siteShown]; p.m.visible=true; p.el.classList.remove('pop'); void p.el.offsetWidth; p.el.classList.add('pop'); face(p.la*0.6,p.lo); $('mBig').textContent=p.y; $('mBig').className='on'; if(window.SND) SND.sfx('ping',{i:siteShown}); siteShown++; }
    if(t>1.2+per*SITES.length+1){ face(15,-30); $('mBig').className=''; } }
  if(k==='jezero'&&R){ if(t>2.2) R.toDist=1.9; if(t>5.2) R.toDist=1.22; if(t>6.6&&!$('mGlobe').classList.contains('fade')){ $('mGlobe').classList.add('fade'); show(['2']); } }
  if(k==='heli'){ const n=Math.max(1,Math.min(72,Math.round(Math.pow(Math.min(1,Math.max(0,(t-2.5)/5)),1.6)*72))); $('mBig').textContent=n+' '+tx().ui.flights; if(t>2.5) $('mBig').className='on low'; }
  if(k==='leopard'&&t>5&&!document.querySelector('#mars .mimg[data-s="4"].on')) show(['4']);
  if(k==='now'&&t>8&&!$('mPano').classList.contains('on')){ show([]); $('mPano').classList.add('on'); $('mDrag').classList.remove('gone'); $('mDrag').classList.add('on'); }
  if(playing&&t>=SC[idx].dur) go(idx+1); }
function frame(now){ raf=requestAnimationFrame(frame); const dt=Math.min(0.1,(now-(last||now))/1000); last=now; step(dt);
  if($('mGlobe').classList.contains('on')) drawGlobe(dt); if($('mPano').classList.contains('on')) drawPano(dt); }
function setPlay(on){ playing=on; $('mPlay').classList.toggle('paused',!on); const T=tx(); $('mPlay').setAttribute('aria-label',on?T.ui.pause:T.ui.play); if(on&&idx>=SC.length-1&&t>=SC[idx].dur) go(0); }
function labels(){ const T=tx(); $('mClose').textContent=T.ui.close; $('mDrag').textContent=T.ui.drag; $('mPrev').setAttribute('aria-label',T.ui.prev); $('mNext').setAttribute('aria-label',T.ui.next); $('mars').setAttribute('aria-label',T.title); setPlay(playing); }
function open(start){ build(); loadImgs(); prevScene=window.SND? SND.current() : null; $('mars').hidden=false; document.body.classList.add('marson'); requestAnimationFrame(()=>$('mars').classList.add('in'));
  $('mGlobe').classList.remove('fade'); size(); labels(); playing=true; go(start||0); last=0; cancelAnimationFrame(raf); raf=requestAnimationFrame(frame); }
function close(){ if(!built||$('mars').hidden) return; cancelAnimationFrame(raf); $('mars').classList.remove('in'); $('mars').hidden=true; document.body.classList.remove('marson'); if(window.SND&&prevScene) SND.scene(prevScene); }
// 화성 정보 카드용 장면 목록(누르면 그 장면부터)
function fillList(head,box){ const T=tx(); head.textContent=T.ui.open; box.innerHTML=''; box.className='mlist';
  T.s.forEach((s,i)=>{ const b=document.createElement('button'); b.type='button'; b.className='mrow'; b.innerHTML='<img alt="" loading="lazy"><span><small></small><b></b></span><i>'+(i===5?'360°':'')+'</i>';
    b.querySelector('img').src='mars/th-'+i+'.jpg'; b.querySelector('small').textContent=s.tag; b.querySelector('b').textContent=s.t; b.onclick=()=>open(i); box.appendChild(b); }); }
window.MARS={open,close,fillList,scenes:()=>tx().s.map(s=>({tag:s.tag,t:s.t})),label:()=>tx().ui.open,relang(){ const sec=$('iMars'); if(sec&&!sec.hidden) fillList($('iMarsT'),$('iMarsList')); if(!built||$('mars').hidden) return; labels(); render(); }};
})();
