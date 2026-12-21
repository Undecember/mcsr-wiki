/* Original instructional diagrams. Spatial figures use block/coordinate geometry;
   schematic drawings explicitly do not reproduce exact in-game layouts. */
function renderPracticeVisual(key,a,ko,esc){
  const L=(en,kr)=>ko?kr:en;
  if(key.startsWith("end:"))return renderEndDiagrams(a,Number(key.split(":")[1]),ko,esc);
  if(key==="oneshot-explorer")return renderOneShotResearch(ko,esc,"explorer");
  const C={bg:"#111c1b",grid:"#2c4039",white:"#eaf3ec",muted:"#b1c7bc",green:"#8fe6ac",blue:"#83c6ef",purple:"#bc9af6",gold:"#ffd28b",red:"#f3a6a1",stone:"#b8b78e",obs:"#43354f",iron:"#7d8c88"};
  const t=(x,y,v,extra="")=>'<text x="'+x+'" y="'+y+'" '+extra+'>'+esc(v)+'</text>';
  const r=(x,y,w,h,fill,stroke="none",extra="")=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="'+stroke+'" '+extra+'/>';
  const c=(x,y,rad,fill,stroke="none",extra="")=>'<circle cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="'+fill+'" stroke="'+stroke+'" '+extra+'/>';
  const ln=(x1,y1,x2,y2,col,extra="")=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" '+extra+'/>';
  const ar=(x1,y1,x2,y2,col,dash=false)=>{let a=Math.atan2(y2-y1,x2-x1),d=9;return ln(x1,y1,x2,y2,col,'stroke-width="2.4" '+(dash?'stroke-dasharray="5 4"':''))+'<path d="M '+x2+' '+y2+' L '+(x2-d*Math.cos(a-.48))+' '+(y2-d*Math.sin(a-.48))+' L '+(x2-d*Math.cos(a+.48))+' '+(y2-d*Math.sin(a+.48))+' Z" fill="'+col+'"/>'};
  const b=(x,y,s,col)=>r(x,y,s,s,col,C.grid,'stroke-width="1.4"')+ln(x+3,y+3,x+s-3,y+3,C.white,'stroke-opacity=".18"');
  const svg=(w,h,label,g)=>'<svg class="pg-svg" role="img" aria-label="'+esc(label)+'" viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg">'+r(0,0,w,h,C.bg,"none",'rx="8"')+'<g font-family="system-ui,sans-serif" font-size="13" fill="'+C.white+'" stroke-linejoin="round" stroke-linecap="round">'+g+'</g></svg>';
  const mid='text-anchor="middle"',bold='font-weight="700"',sm='font-size="11" fill="'+C.muted+'"';
  const fig=(title,body,note="")=>'<figure class="pg-figure"><figcaption><strong>'+esc(title)+'</strong>'+(note?'<span>'+esc(note)+'</span>':'')+'</figcaption><div class="pg-visual">'+body+'</div></figure>';
  const cards=(items)=>'<div class="pg-vcards">'+items.map(([title,copy,color])=>'<div class="pg-vcard" style="--pg-key:'+(color||C.green)+'"><strong>'+esc(title)+'</strong><span>'+esc(copy)+'</span></div>').join("")+'</div>';
  const flow=items=>'<div class="pg-flow">'+items.map(([title,desc],i)=>'<div class="pg-flow-box"><strong>'+esc(title)+'</strong>'+(desc?'<span>'+esc(desc)+'</span>':'')+'</div>'+(i<items.length-1?'<span class="pg-arrow" aria-hidden="true">→</span>':'')).join("")+'</div>';
  const sourceLink=(id,label)=>SOURCES[id]?'<a href="'+esc(SOURCES[id][1])+'" target="_blank" rel="noreferrer">'+esc(label)+' ↗</a>':"";
  const table=(head,rows)=>'<div class="pg-table-scroll"><table class="pg-table"><thead><tr>'+head.map(x=>'<th scope="col">'+esc(x)+'</th>').join("")+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,i)=>i===0?'<th scope="row">'+esc(x)+'</th>':'<td>'+esc(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
  let g="";
  switch(key){
    case "route":
      return fig(L("Run route","전체 런 흐름"),flow([[L("Overworld","오버월드"),L("Gather","자원 확보")],[L("Nether","네더"),L("Pearls + rods","진주·막대")],[L("Stronghold","스트롱홀드"),L("Eyes → portal","눈 → 포탈")],[L("End","엔드"),L("Dragon finish","드래곤 처치")]]));
    case "leave-kit":
      return fig(L("Leave inventory","리브 체크리스트"),cards([[L("Pearls","진주"),L("Eyes + travel + reserve","눈 제작 + 이동 + 여유"),C.purple],[L("Obsidian 10","흑요석 10"),L("New minimum portal + ignition","새 최소 포탈 + 점화"),C.blue],[L("Explosives","폭발물"),L("Beds / anchor materials","침대 / 앵커 재료"),C.gold],[L("Survival","생존"),L("Food, blocks, fire resistance if available","음식·블록·가능하면 화저"),C.green]]));
    case "instances":
      return fig(L("Separate the environments","환경 분리"),cards([[L("Run · 1.16.1","기록용 · 1.16.1"),L("Only allowed settings and mods; category rules","허용 설정·모드 및 카테고리 규칙"),C.green],[L("Practice · 1.16.1","연습용 · 1.16.1"),L("Reset maps, commands, overlays, experimental setups","리셋 맵·명령·오버레이·실험 셋업"),C.gold]]));
    case "review-loop": return fig(L("Review loop","연습 리뷰 루프"),flow([[L("Fix baseline","기준 고정"),L("Seed + inventory","시드·인벤토리")],[L("Repeat","반복"),L("Same input","동일 조건")],[L("Measure","기록"),L("Time + success","시간·성공률")],[L("Adjust","개선"),L("One variable","변수 하나")]]));
    case "drill-record":return fig(L("Record a drill","연습 기록 항목"),table([L("Result","결과"),L("Record","기록")],[[L("Complete","완전 성공"),L("Count + elapsed time","횟수·소요 시간")],[L("Recoverable","복구 가능"),L("Cause + recovery time","원인·복구 시간")],[L("Terminal failure","치명적 실패"),L("Cause + starting conditions","원인·시작 조건")]]));
    case "spawn-choice":return fig(L("Choose by missing resources","부족한 재료에 따른 선택"),cards([[L("Village","마을"),L("Food, iron, beds","음식·철·침대"),C.green],[L("Shipwreck","난파선"),L("Accessible treasure and supplies","접근 가능한 보물·보급"),C.blue],[L("Ruined portal","루인드 포탈"),L("Usable frame, chest, ignition","사용 가능한 프레임·상자·점화"),C.purple]]),L("Compare actual travel costs and missing wood/iron/food before committing.","이동 비용과 부족한 나무·철·음식을 비교한 뒤 선택합니다."));
    case "portal-frame":{
      const s=36,x=177,y=24;
      for(let j=0;j<5;j++)for(let i=0;i<4;i++){
        const corner=(j===0||j===4)&&(i===0||i===3),edge=(j===0||j===4||i===0||i===3);
        g+=edge?b(x+i*s,y+j*s,s,corner?"#27332f":C.obs):r(x+i*s,y+j*s,s,s,"#211d2b","#40374d");
        if(corner)g+=t(x+i*s+s/2,y+j*s+23,"·",mid+' fill="'+C.muted+'"');
      }
      g+=t(x+72,y+88,"2 × 3",mid+' '+bold)+t(x+72,224,L("10 obsidian","흑요석 10개"),mid+' '+bold);
      g+=ar(156,44,176,44,C.muted)+t(150,38,L("Corners optional","모서리 생략"),'text-anchor="end" '+sm);
      g+=ar(343,95,274,95,C.green)+t(350,91,L("Clear opening","빈 내부"),bold+' fill="'+C.green+'"');
      g+=t(350,110,L("2 wide · 3 high","가로 2 · 세로 3"),sm);
      return fig(L("Minimum portal frame","최소 포탈 프레임"),svg(540,246,L("10 obsidian blocks surrounding a 2 by 3 opening","가로 2 세로 3 내부를 둘러싼 흑요석 10개"),g));
    }
    case "portal-cast":{
      const x=66,y=45,s=44;
      g+=b(x,y,s,C.blue)+b(x+s,y+s,s,C.gold)+b(x+s,y,s,"#5c6d62")+b(x-s/1,y+s,s,"#5c6d62");
      g+=ar(88,94,120,115,C.blue);
      g+=t(88,34,L("Water","물"),mid+' fill="'+C.blue+'" '+bold)+t(132,146,L("Lava source","용암 소스"),mid+' fill="'+C.gold+'"');
      g+=ar(207,93,273,93,C.green)+b(306,89,44,C.obs)+t(328,151,L("Obsidian","흑요석"),mid+' '+bold);
      g+=t(420,78,L("Repeat at required","필요한 프레임"),mid+' '+sm)+t(420,94,L("frame positions","위치마다 반복"),mid+' '+sm);
      return fig(L("Casting one frame block","프레임 한 블록 변환"),svg(540,178,L("Water contacting a lava source creates obsidian","물이 용암 소스에 닿아 흑요석을 생성"),g),L("Schematic principle, not a fixed bucket sequence.","원리 개략도이며 모든 지형의 고정 양동이 순서는 아닙니다."));
    }
    case "ship-chests":return fig(L("Chest priority","상자 우선순위"),cards([[L("Treasure","보물"),L("Iron / gold","철·금"),C.gold],[L("Supply","보급"),L("Food and supplies","음식·보급품"),C.green],[L("Map","지도"),L("Buried treasure if close","가까운 묻힌 보물"),C.blue]]));
    case "bt-grid":{
      const s=16,x=45,y=40;
      for(let j=0;j<16;j++)for(let i=0;i<16;i++)g+=r(x+i*s,y+j*s,s,s,i===9&&j===9?C.gold:"#21312e",C.grid);
      const tx=x+9.5*s,ty=y+9.5*s;
      g+=t(x,27,"X →",bold)+t(22,54,"Z ↓",bold)+t(x,311,"0",sm)+t(x+15*s,311,"15",sm);
      g+=ar(350,ty-20,tx+8,ty,C.gold)+t(357,ty-24,"X=9, Z=9",bold+' fill="'+C.gold+'"')+t(357,ty-5,L("Dig the marked column","표시된 기둥 채굴"),sm)+t(357,ty+13,L("after locating map chunk","지도 청크를 찾은 뒤"),sm);
      return fig(L("Java buried treasure · chunk-local coordinates","Java 묻힌 보물 · 청크 내부 좌표"),svg(540,327,L("16 by 16 chunk grid with local 9,9 highlighted","청크 16×16 격자의 9,9 강조"),g));
    }
    case "nether-route":{
      g+=r(38,35,464,168,"#23332e",C.grid,'rx="6"')+r(225,35,91,168,"#563a32",C.red,'stroke-dasharray="4 4"');
      g+=t(270,48,L("Dangerous gap","위험한 틈"),mid+' fill="'+C.red+'"');
      g+=r(220,149,100,22,"#627d65",C.green,'rx="2"');
      g+=c(74,100,7,C.green)+c(467,100,7,C.purple);
      g+=ar(82,100,457,100,C.red,true)+ar(74,112,202,160,C.green)+ar(202,160,331,160,C.green)+ar(331,160,460,112,C.green);
      g+=t(74,84,L("Portal","포탈"),mid+' '+bold)+t(467,84,L("Target","목표"),mid+' '+bold);
      g+=t(270,184,L("Longer but reachable route","멀어도 접근 가능한 루트"),mid+' fill="'+C.green+'" '+bold);
      return fig(L("Route cost vs. straight-line distance","이동 비용과 직선거리 비교"),svg(540,228,L("Unsafe direct route and an accessible detour","위험한 직선 루트와 접근 가능한 우회"),g),L("Terrain example; choose the actual viable landing point.","지형 예시이며 실제로 도달 가능한 착지점을 선택합니다."));
    }
    case "bastion-types":{
      const types=[
        [L("Bridge","브릿지"),L("Long exposed bridge","노출된 긴 다리"),[[12,50,58,24],[70,57,88,10],[158,39,62,42]]],
        [L("Housing","하우징"),L("Repeated rooms and center","반복 주거 구역·중앙"),[[15,22,45,34],[15,62,45,34],[159,22,45,34],[159,62,45,34],[86,36,47,48]]],
        [L("Stables","스테이블"),L("Multiple levels and passages","여러 층의 통로"),[[16,27,193,16],[16,56,193,16],[16,85,193,16],[25,43,15,42],[186,43,15,42]]],
        [L("Treasure","트레저"),L("Large atrium, lower gold","넓은 중앙 공간·하부 금"),[[16,19,30,86],[182,19,30,86],[16,94,196,17],[83,88,62,10]]]
      ];
      const cells=types.map(([name,desc,rects],i)=>{let k=rects.map(([x,y,w,h],j)=>r(x,y,w,h,i===3&&j===3?C.gold:"#665973",C.purple,'stroke-width="1.2"')).join("");return '<div class="pg-bastion"><strong>'+esc(name)+'</strong>'+svg(228,122,name,k)+'<span>'+esc(desc)+'</span></div>'}).join("");
      return fig(L("Recognize four types","4개 유형 판별"),'<div class="pg-bastion-grid">'+cells+'</div>',L("Abstract silhouettes only; use the linked route guide for exact block placements.","추상적인 구조 실루엣입니다. 정확한 블록 배치는 연결된 라우팅 가이드를 참고합니다."));
    }
    case "bastion-process":return fig(L("Gold-to-trade sequence","금 채굴부터 거래까지"),flow([[L("Identify","판별"),L("Type + approach","유형·접근")],[L("Plan","계획"),L("Gold + piglin hole","금·피글린 홀")],[L("Trade","거래"),L("Adults in parallel","성체 병렬")],[L("Leave","리브"),L("Required inventory","필수 자원")]]));
    case "explosive-recipes":return fig(L("Explosive materials","폭발물 재료"),cards([[L("1 bed","침대 1개"),L("12 string → 3 wool + 3 planks","실 12개 → 양털 3개 + 판자 3개"),C.green],[L("1 charged anchor","충전 앵커 1개"),L("6 crying obsidian + 4 glowstone blocks","우는 흑요석 6개 + 발광석 블록 4개"),C.purple]]));
    case "rod-math":return fig(L("Eye crafting example","눈 제작 예시"),flow([[L("6 rods","막대 6개"),L("×2","×2")],[L("12 powder","가루 12개"),L("+12 pearls","진주 12개 추가")],[L("12 eyes","눈 12개"),L("12 empty frames","빈 프레임 12개")]]),L("Add reserves for eyes lost in travel.","이동 중 파손되는 눈의 여분을 추가합니다."));
    case "spawner":{
      g+=c(235,130,102,"#233a31",C.green,'stroke-dasharray="5 5" stroke-width="1.5"');
      g+=r(222,117,26,26,C.gold,"#8c764a",'rx="3"')+t(235,155,L("Spawner","스포너"),mid+' '+bold);
      g+=ln(235,130,337,130,C.muted,'stroke-dasharray="4 4"')+t(286,120,L("16 blocks","16블록"),mid+' '+sm);
      g+=r(162,75,15,55,C.iron,C.grid)+c(150,126,7,C.green)+t(142,147,L("Cover","엄폐"),mid+' '+sm);
      g+=t(384,102,L("Stay within range","활성화 범위 안"),bold)+t(384,121,L("Collect drops safely","드롭 안전 회수"),sm);
      return fig(L("Spawner activation distance","스포너 활성화 거리"),svg(540,245,L("Illustrative horizontal projection of a sixteen block activation radius","16블록 활성화 반경의 수평 투영 예시"),g),L("Horizontal projection only; actual activation also depends on vertical distance.","수평 투영 예시이며 실제 활성화에는 높이 차이도 포함됩니다."));
    }
    case "blind-ring":{
      g+=c(190,117,78,"#3b4b36",C.green,'stroke-dasharray="5 4"')+c(190,117,54,C.bg,C.green,'stroke-dasharray="5 4"');
      g+=ln(85,117,295,117,C.grid)+ln(190,17,190,217,C.grid)+c(190,117,4,C.white);
      g+=ar(190,117,249,157,C.gold)+c(249,157,6,C.gold)+t(190,107,"(0,0)",mid+' '+sm);
      g+=t(305,81,L("Radius from origin","원점 기준 반경"),bold)+t(305,101,L("Compare route cost","이동 비용을 비교"),sm)+t(305,120,L("Not a guaranteed location","위치 보장 아님"),sm);
      return fig(L("Blind travel is a radial decision","블라인드 트래블은 반경 기준"),svg(540,235,L("Qualitative ring around the world origin and a candidate point","원점 기준 확률 구간 개략도와 후보 위치"),g),L("Band is qualitative; it is not a measured or exact stronghold ring.","띠는 개념도이며 실제 스트롱홀드 링의 정확한 반경이 아닙니다."));
    }
    case "travel-conversion":return fig(L("Coordinate conversion example","좌표 변환 예시"),flow([[L("Overworld estimate","오버월드 추정"),"(1600, −1280)"],["X,Z ÷ 8",L("Y unchanged","Y 변환 없음")],[L("Nether target","네더 목표"),"(200, −160)"]]),L("Example coordinates, not a prescribed target.","설명용 좌표이며 고정 목표가 아닙니다."));
    case "triangulate":{
      const A=[75,198],B=[217,198],G=[330,45];
      for(let x=40;x<=510;x+=47)g+=ln(x,25,x,217,C.grid);
      for(let y=25;y<=217;y+=32)g+=ln(40,y,510,y,C.grid);
      g+=ar(...A,...G,C.green)+ar(...B,...G,C.blue)+ar(86,212,207,212,C.muted,true);
      g+=c(...A,6,C.green)+c(...B,6,C.blue)+c(...G,7,C.gold);
      g+=t(A[0]-7,A[1]-12,"A",bold)+t(B[0]-7,B[1]-12,"B",bold)+t(344,38,L("Estimated target","추정 목표"),bold+' fill="'+C.gold+'"');
      g+=t(145,237,L("Lateral movement","횡이동"),mid+' '+sm)+t(390,192,L("Avoid parallel rays","평행 광선 피하기"),sm);
      return fig(L("Two eye measurements","눈 두 번 측정"),svg(540,250,L("Two eye direction rays beginning at separate points meet at a stronghold estimate","두 지점에서 측정한 눈 방향 광선의 추정 교점"),g));
    }
    case "stronghold-maze":{
      const nodes=[[83,92],[204,92],[204,42],[204,171],[343,92],[343,171],[459,171]];
      for(const [i,j] of [[0,1],[1,2],[1,3],[1,4],[3,5],[5,6]])g+=ln(...nodes[i],...nodes[j],C.muted,'stroke-width="9"');
      for(let i=0;i<nodes.length;i++){
        const [x,y]=nodes[i];g+=r(x-23,y-17,46,34,i===6?"#466a51":i===2?"#623d3a":"#334945",i===2?C.red:i===6?C.green:C.grid,'rx="4"');
      }
      g+=ar(107,92,180,92,C.green)+ar(204,115,204,148,C.green)+ar(228,171,318,171,C.green)+ar(368,171,434,171,C.green);
      g+=ar(189,57,189,78,C.red,true);
      g+=t(83,69,L("Start","입구"),mid+' '+sm)+t(204,19,L("Dead end","막다른 길"),mid+' fill="'+C.red+'"')+t(343,69,L("Unvisited","미탐색"),mid+' '+sm)+t(459,211,L("Portal room","포탈 룸"),mid+' fill="'+C.green+'" '+bold);
      return fig(L("Branch search and backtracking","분기 탐색 및 되돌아가기"),svg(540,228,L("Schematic branching rooms, backtrack from a dead end and search another branch","막다른 방에서 분기로 복귀하여 미탐색 방을 찾는 개념도"),g),L("Abstract room graph, not a generated stronghold layout.","실제 생성 구조가 아닌 추상적인 방 그래프입니다."));
    }
    case "bed-shield":{
      const x=70,y=146,s=36;
      for(let i=0;i<11;i++)g+=b(x+i*s,y,s,C.stone);
      g+=b(x+4*s,y-s,s,C.iron)+b(x+5*s,y-s,s,C.red)+b(x+6*s,y-s,s,C.red);
      g+=r(x+5*s+6,y-s+8,24,14,"#e8ddd3",C.grid)+c(x+6.5*s,y-s/2,5,C.gold);
      g+=r(x+2.5*s,y-58,22,44,C.green,C.grid,'rx="3"')+c(x+2.5*s+11,y-67,9,C.green);
      g+=c(x+7.2*s,y-72,15,C.purple)+ar(x+10*s,y-89,x+7.6*s,y-74,C.purple);
      g+=t(x+2.5*s,y-83,L("Player","플레이어"),mid+' fill="'+C.green+'"')+t(x+4.5*s,y-42,L("Shield","실드"),mid+' '+bold)+t(x+6.5*s,y+53,L("Bed head = blast","침대 머리 = 폭발 중심"),mid+' fill="'+C.gold+'" '+bold);
      g+=t(x+7.2*s,y-98,L("Dragon head","드래곤 머리"),mid+' fill="'+C.purple+'" '+bold);
      return fig(L("Protect the player, expose the head","플레이어 보호·머리 노출"),svg(540,215,L("Conceptual relative placement of player shield bed and dragon head","플레이어 실드 침대 드래곤 머리의 상대 위치 개념도"),g),L("Explosion-exposure schematic, not block-accurate placement or standing Y; see linked one-cycle video.","폭발 노출 원리 그림입니다. 정확한 블록 배치와 스탠딩 Y는 연결 영상에서 확인합니다."));
    }
    case "bed-loop":return fig(L("Blast timing loop","폭발 타이밍 루프"),flow([[L("Ready","준비"),L("Place explosive","폭발물 설치")],[L("Watch","관찰"),L("Head close + exposed","머리 접근·노출")],[L("Blast","폭발"),L("Shield yourself","실드로 보호")],[L("Reassess","재판단"),L("Repeat or stop","반복 또는 중단")]]));
    case "zero-nodes":{
      const cx=270,cy=148,S=2.65;const pt=(x,z)=>[cx+x*S,cy+z*S];
      for(let i=0;i<10;i++){const an=2*(-Math.PI+Math.PI/10*i),x=Math.floor(42*Math.cos(an)),z=Math.floor(42*Math.sin(an)),p=pt(x+.5,z+.5);g+=c(...p,7,"#493e5b",C.purple)}
      g+=ln(cx-135,cy,cx+135,cy,C.grid)+ln(cx,cy-135,cx,cy+135,C.grid)+c(cx,cy,5,C.white);
      const routes=[[[42,0],[28,-29],C.green,"7/8"],[[42,0],[20,0],C.gold,"1/8"],[[-42,-1],[-29,28],C.green,"7/8"],[[-42,-1],[-20,0],C.gold,"1/8"]];
      for(const [from,to,col,label] of routes){const [x1,y1]=pt(...from),[x2,y2]=pt(...to);g+=ar(x1,y1,x2,y2,col,label==="1/8")+c(x2,y2,5,col);g+=t(x2+(to[0]>0?10:-10),y2+(label==="1/8"?-10:5),label,'text-anchor="'+(to[0]>0?"start":"end")+'" fill="'+col+'" '+bold)}
      for(const [x,z] of [[28,-29],[20,0],[-29,28],[-20,0]]){const [px,py]=pt(x,z);g+=t(px,py+(z<0?-13:18),"("+x+", "+z+")",mid+' '+sm)}
      g+=t(cx,21,L("N / −Z","북 / −Z"),mid+' '+bold)+t(cx,289,L("S / +Z","남 / +Z"),mid+' '+bold)+t(16,cy+4,L("West","서쪽"),bold)+t(524,cy+4,L("East","동쪽"),'text-anchor="end" '+bold);
      return fig(L("Typical opening branches","일반 오프닝 분기"),svg(540,307,L("East and west opening branches with 7/8 and 1/8 node coordinates","동서쪽 오프닝 7/8 및 1/8 노드 좌표"),g),L("Horizontal node points only; height and player setup positions are separate.","수평 노드 좌표입니다. 높이 및 플레이어 셋업 위치는 별도로 판단합니다."));
    }
    case "zero-setup":return fig(L("Setup selector","셋업 선택 순서"),flow([[L("Tower","타워"),L("East / west, height","동·서, 높이")],[L("Branch","분기"),"7/8 · 1/8"],[L("Variant","변형"),L("Front / back / side","프론트·백·사이드")],[L("Placement","배치"),L("Standing Y + orientation","스탠딩 Y·방향")]])+'<div class="pg-diagram-links">'+sourceLink("zeroSheet",L("Open setup coordinates table","셋업 좌표 표 열기"))+'</div>',L("Hybrid beds are N/S; Modern beds E/W. Do not mix setups.","Hybrid는 남북 축, Modern은 동서 축. 서로 다른 셋업을 혼용하지 않습니다."));
    case "mint-node":{
      for(let i=0;i<12;i++)g+=b(42+i*38,151,38,C.stone);
      g+=r(111,71,50,80,C.obs,C.grid)+c(136,65,6,C.purple)+c(270,136,6,C.gold)+c(415,61,6,C.green);
      g+=t(136,47,L("High position","높은 위치"),mid+' '+sm)+t(270,125,L("Low 1/8","낮은 1/8"),mid+' fill="'+C.gold+'"')+t(415,42,L("Higher node","높은 노드"),mid+' fill="'+C.green+'"');
      g+=ln(136,65,270,136,C.gold,'stroke-width="1.8" stroke-dasharray="5 4"')+ln(136,65,415,61,C.green,'stroke-width="1.8" stroke-dasharray="5 4"');
      g+=t(270,204,L("Compare 3D distances from actual player position","실제 플레이어 위치 기준 3D 거리 비교"),mid+' '+bold);
      return fig(L("Node selection changes with player height","플레이어 높이가 노드 선택에 미치는 영향"),svg(540,222,L("Conceptual lower and higher node candidates","낮은 노드와 높은 노드의 후보 개념도"),g),L("Hypothetical geometry only; a high tower is not automatically the nearest node.","가상 기하학 예시입니다. 높은 타워가 자동으로 최근접 노드가 되는 것은 아닙니다."));
    }
    case "mint-los":return fig(L("Crystal break and visibility","크리스탈 브레이크와 시야 흐름"),flow([[L("Break","브레이크"),L("Holding → strafe (conditional)","조건부 홀딩 → 스트레이프")],[L("Hide","엄폐"),L("Block LOS","시야 차단")],[L("Observe","관찰"),L("Rising / turning","상승·회전")],[L("Reveal","엄폐 해제"),L("Charge / fire if conditions met","조건 충족 시 충전·발사")]]),L("No universal reveal tick; movement and setup must still line up.","고정 엄폐 해제 틱은 없습니다. 실제 궤적이 셋업과 정렬되어야 합니다."));
    case "pearl-ceiling":{
      const s=34,x=57,y=22;
      for(let i=0;i<11;i++){g+=b(x+i*s,y,s,C.stone);if(i<3||i>8)g+=b(x+i*s,y+s,s,C.stone);g+=b(x+i*s,y+4*s,s,C.obs)}
      g+=r(x+4*s,y+s,3*s,s,C.bg,C.green,'stroke-dasharray="5 4"')+t(x+5.5*s,y+s+20,L("Mine to thin layer","얇은 층까지 채굴"),mid+' '+sm);
      g+=ar(x+5.5*s,y+4*s-6,x+5.5*s,y+2,C.green,true)+c(x+5.5*s,y+4*s-9,5,C.green);
      g+=t(451,21,L("O = first air","O = 첫 빈 Y"),'text-anchor="end" fill="'+C.gold+'"')+t(270,206,L("Obsidian platform","흑요석 플랫폼"),mid+' '+sm);
      return fig(L("Inspect column thickness and exit","천장 두께·출구 확인"),svg(540,225,L("Side view of platform and roof with a thin exit column","플랫폼과 얇은 탈출 기둥의 단면도"),g),L("Example roof; mine as required by actual geometry, not O alone.","천장 예시이며 O 값만으로 채굴량을 결정하지 않습니다."));
    }
    case "pearl-back":case "pearl-forward":{
      const forward=key==="pearl-forward",s=32,x=53,y=33;
      for(let i=0;i<12;i++){g+=b(x+i*s,y+5*s,s,C.obs);if(forward?i<4:i<8)g+=b(x+i*s,y,s,C.stone)}
      for(let j=1;j<=4;j++)g+=b(x,y+j*s,s,C.stone);
      const px=x+1.45*s,py=y+5*s-10;g+=r(px-8,py-42,16,42,C.green,C.grid,'rx="3"')+c(px,py-49,7,C.green);
      const targetX=forward?px+18:px-3;
      g+=ar(px,py-47,targetX,y+s,C.purple)+c(targetX,y+s+2,5,C.purple);
      const qx=forward?x+4.5*s:x+1.5*s;g+=ar(targetX,y+s-2,qx,y-8,C.green,true);
      g+=t(195,91,forward?L("Throw toward island","섬 방향 투척"):L("Near-vertical throw","거의 수직 투척"),'fill="'+C.purple+'" '+bold);
      g+=t(195,109,forward?L("Face away from wall","백월 반대 방향"):L("Face the back wall","백월 바라보기"),sm);
      g+=t(195,128,L("Hold jump; seek open space","점프 홀드·빈 공간 이동"),'fill="'+C.green+'" '+bold);
      g+=t(270,238,L("Cross-section · schematic only","측면 개략도"),mid+' '+sm);
      return fig(forward?L("Forward clip movement","포워드 클립 이동"):L("Backward clip movement","백워드 클립 이동"),svg(540,255,L("Schematic pearl path and post-teleport movement","진주 궤적과 텔레포트 후 이동 개념도"),g),L("Purple: throw direction. Green: intended escape, not a guaranteed teleport path.","보라색: 투척 방향. 초록색: 목표 탈출 방향이며 확정 텔레포트 경로가 아닙니다."));
    }
    case "pearl-angle":return fig(L("O57 starting trials","O57 초기 시도"),table([L("Posture","자세"),L("F3 pitch","F3 피치"),L("After throw","투척 후")],[[L("Standing","노크라우치"),"−88.5°",L("Hold jump","점프 홀드")],[L("Crouching","웅크리기"),"−89°",L("Release crouch + hold jump","웅크리기 해제·점프 홀드")]]),L("Runner observations, not universal success thresholds.","러너 관찰 기반이며 보편적인 성공 경계값이 아닙니다."));
    case "one-hit-table":return fig(L("Priming counts · unenchanted, full cooldown","사전 타격 횟수 · 인챈트 없음·풀차징"),table([L("Weapon","무기"),L("Head hits","머리 타격"),L("General / BMW body hit","일반 / BMW 몸통 타격")],[[L("9-damage axe","9 대미지 도끼"),"5","1 / 0"],[L("Iron sword","철 검"),"8","1 / 0"]]),L("Ordinary non-critical hits. Previous sitting damage changes the count; do not force extra hits.","일반 노크리티컬 타격입니다. 이전 착지 대미지가 있다면 횟수를 재계산하고 추가 타격을 강행하지 않습니다."));
    case "oneshot-input":return fig(L("Jumpshot input sequence","점프샷 입력 순서"),flow([[L("Fixed camera","시점 고정"),L("Bow off-hand","보조 손 활")],[L("Together","동시 입력"),"Space + LMB + RMB"],[L("Near jump apex","점프 정점 부근"),L("Release RMB","우클릭 해제")],[L("After shot","발사 후"),L("Hold camera, recover","시점 고정·리커버리")]]));
    default:return "";
  }
}
