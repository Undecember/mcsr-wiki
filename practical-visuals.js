/* Original instructional diagrams. Spatial figures use block/coordinate geometry;
   schematic drawings explicitly do not reproduce exact in-game layouts. */
function renderPracticeVisual(key,a,ko,esc){
  const L=(en,kr)=>ko?kr:en;
  if(key.startsWith("bastion-guide:"))return renderBastionGuideVisual(key,a,ko,esc);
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
    case "one-setup-profile":{
      // Z/Y section through X=0. H is the portal/rim block Y.
      const x=258,y=54,s=40,bd="#77837e",temp="#506a66";
      const cell=(z,h)=>[x+z*s,y+(4-h)*s];
      const blk=(z,h,col)=>b(...cell(z,h),s,col);
      for(let z=-2;z<=2;z++)g+=blk(z,-1,bd);
      for(const z of [-3,3]){g+=blk(z,0,bd);g+=blk(z,-1,C.stone)}
      for(let h=0;h<=3;h++)g+=blk(0,h,bd);
      g+=blk(-1,3,temp)+blk(-1,4,C.obs);
      const [ox,oy]=cell(-1,4);
      g+=r(ox,oy,s,s,"none",C.purple,'stroke-width="2"');
      g+=ln(ox+s,oy,ox+s,oy+s,C.gold,'stroke-width="4"');
      for(let h=-1;h<=4;h++){let yy=y+(4-h)*s+s/2;g+=t(52,yy+4,h===0?"H":"H"+(h>0?"+":"")+h,mid+' '+sm)+ln(70,yy,82,yy,C.grid);}
      g+=t(122,31,L("North (−Z)","북쪽 (−Z)"),mid+' '+bold)+t(420,31,L("South (+Z)","남쪽 (+Z)"),mid+' '+bold);
      g+=t(192,62,L("Obsidian","흑요석"),'text-anchor="end" fill="'+C.purple+'" '+bold)+ar(196,68,ox+11,oy+18,C.purple);
      g+=t(192,113,L("Temporary block","임시 블록"),'text-anchor="end" fill="'+C.blue+'" '+bold)+ar(196,117,ox+12,oy+s+19,C.blue);
      g+=t(326,79,L("Click this inner face","중앙 쪽 옆면 우클릭"),'fill="'+C.gold+'" '+bold)+ar(320,86,ox+s+1,oy+22,C.gold);
      g+=t(325,123,L("Highest bedrock · H+3","최고 기반암 · H+3"),bold)+ar(319,128,x+s-1,y+s+19,C.white);
      g+=t(328,201,L("Central pillar","중앙 기둥"),sm)+ar(322,205,x+s-1,y+3*s+25,C.muted);
      g+=t(278,309,L("Interior floor · standing Y = H","둥지 내부 바닥 · 스탠딩 Y = H"),mid+' '+bold);
      return fig(L("Build profile · northern setup","설치 단면 · 북쪽 셋업"),svg(540,329,L("Z/Y section: temporary support at Z −1 H+3, permanent obsidian at Z −1 H+4, bedrock pillar at Z 0 H through H+3","Z/Y 단면: 임시 받침 Z−1 H+3, 흑요석 Z−1 H+4, 중앙 기반암 Z0 H~H+3"),g),L("X=0 section. The obsidian is one block higher than the highest bedrock and adjacent to it horizontally, not on top of the pillar. Mirror for a southern setup. H is the portal/rim layer.","X=0 단면입니다. 흑요석은 최고 기반암보다 한 칸 높고 수평으로 옆 한 칸에 위치합니다. 남쪽 셋업은 대칭 적용합니다. H는 포탈·테두리 블록의 Y입니다."));
    }
    case "one-wait-map":{
      const cx=270,cy=134,S=1.6,pt=(x,z)=>[cx-z*S,cy+x*S];
      g+=c(cx,cy,111,"none",C.grid,'stroke-width="1.5" stroke-dasharray="4 5"');
      g+=ln(cx-125,cy,cx+125,cy,C.grid)+ln(cx,cy-116,cx,cy+165,C.grid);
      g+=r(cx-10,cy-10,20,20,"#77837e",C.white,'rx="3"')+r(cx+10,cy-9,15,18,C.obs,C.purple,'stroke-width="2" rx="2"');
      g+=c(cx-102,cy,8,C.green)+ar(cx-88,cy,cx-16,cy,C.green,true);
      g+=ar(cx+96,cy,cx+30,cy,C.purple);
      g+=t(cx,14,L("W · −X","서 · −X"),mid+' '+bold);
      g+=t(16,cy+5,L("S · +Z","남 · +Z"),bold)+t(524,cy+5,L("N · −Z","북 · −Z"),'text-anchor="end" '+bold);
      g+=t(362,cy-37,L("Likely approach","착지 접근 유도"),mid+' fill="'+C.purple+'" '+bold);
      g+=t(315,cy+33,L("North obsidian","북쪽 흑요석"),mid+' fill="'+C.purple+'" '+bold)+ln(301,cy+22,cx+18,cy+10,C.purple,'stroke-dasharray="3 3"');
      g+=t(cx,cy-18,L("Fountain","둥지"),mid+' '+bold);
      g+=t(171,cy+35,L("Return on landing cue","착지 포착 후 복귀"),mid+' fill="'+C.green+'" '+bold);
      g+=t(171,cy-21,L("Wait ~60–70 blocks","약 60~70블록 대기"),mid+' fill="'+C.green+'" '+bold);
      const [sx,sy]=pt(100,0);
      g+=r(sx-5,sy-5,10,10,C.obs,C.purple,'stroke-width="2"')+t(sx,sy+22,L("Spawn platform · E / +X","스폰 플랫폼 · 동 / +X"),mid+' '+bold)+t(sx,sy+37,"(100, 0)",mid+' '+sm);
      return fig(L("Wait opposite the placement block","흑요석 반대편 대기"),svg(540,342,L("Spawn-oriented view: north obsidian at right; wait south at left, dragon approaches from north and player returns to center","스폰 기준 평면도: 오른쪽(북쪽)에 흑요석, 왼쪽(남쪽)에서 대기, 북쪽 접근 유도 및 복귀"),g),L("Viewed from spawn toward the fountain. Route schematic, not a guaranteed flight path or exact scale. Reverse N/S for the south setup.","스폰 플랫폼에서 둥지를 바라보는 방향입니다. 예상 동선의 개략도이며 확정 비행 경로 또는 정확한 축척은 아닙니다. 남쪽 셋업은 좌우(남북)를 반전합니다."));
    }
    case "one-bed-plan":{
      // X/Z at bed layer H+4; marker is on the lower standing floor.
      const S=40,bd="#77837e";
      const panel=(cx,dir)=>{
        const z0=126,xx=cx-S/2,zz=z0-S/2;
        let h="";
        for(let z=-1;z<=1;z++)for(let x=-2;x<=2;x++)h+=r(xx+x*S,zz+z*S,S,S,"#24332f",C.grid,'stroke-width="1"');
        h+=r(xx,zz,S,S,bd,C.white,'stroke-width="1.5" stroke-dasharray="4 3"'); // support immediately below foot
        h+=r(xx,zz-S,S,S,C.obs,C.purple,'stroke-width="2"')+ln(xx,zz,xx+S,zz,C.gold,'stroke-width="4"');
        const footX=xx,headX=xx+dir*S;
        h+=r(footX+2,zz+2,S-4,S-4,"#ae5555","#f3a6a1",'rx="2"')+r(headX+2,zz+2,S-4,S-4,"#ae5555","#f3a6a1",'rx="2"');
        h+=r(headX+6,zz+6,S-12,S-12,"#efebe0","#d7d5c9",'rx="2"')+c(headX+S/2,z0,4,C.gold,C.bg,'stroke-width="1"');
        h+=t(cx,z0+5,L("Foot","발"),mid+' '+bold);
        h+=t(headX+S/2,zz+S+17,L("Pillow","베개"),mid+' fill="'+C.gold+'" '+bold);
        const playerX=cx-dir*S;
        h+=c(playerX,z0,10,C.green,C.bg,'stroke-width="1.6"')+ar(playerX+dir*12,z0,playerX+dir*22,z0,C.green);
        h+=t(playerX,zz+S+17,L("Player","플레이어"),mid+' fill="'+C.green+'" '+sm);
        h+=t(cx,zz-S-9,L("Obsidian","흑요석"),mid+' fill="'+C.purple+'" '+sm);
        h+=t(cx,38,dir===1?L("Face east from west","서쪽에서 동쪽 바라보기"):L("Face west from east","동쪽에서 서쪽 바라보기"),mid+' '+bold);
        h+=t(cx,214,dir===1?L("Head at X=+1","머리 블록 X=+1"):L("Head at X=−1","머리 블록 X=−1"),mid+' fill="'+C.gold+'" '+sm);
        return h;
      };
      g+=panel(136,1)+panel(404,-1);
      g+=ln(270,24,270,228,C.grid,'stroke-width="1.5"');
      g+=t(270,15,L("N ↑ (−Z)  ·  Bed layer H+4","북 ↑ (−Z) · 침대 높이 H+4"),mid+' '+sm);
      g+=ln(35,246,73,246,C.gold,'stroke-width="4"')+t(80,250,L("Placement face","설치 기준 면"),sm);
      g+=c(260,246,5,C.gold)+t(271,250,L("Blast center","폭발 중심"),sm);
      g+=c(405,246,6,C.green)+t(416,250,L("Player at H","플레이어 H"),sm);
      return fig(L("Bed placement · two mirrored positions","침대 배치 · 동서 대칭"),svg(540,266,L("Top-down diagrams: north obsidian, central bed foot; head on far side of east/west facing player standing on lower bedrock floor","평면도: 북쪽 흑요석과 중앙 침대 발, 낮은 둥지 바닥에 선 플레이어의 반대편 베개"),g),L("The gold edge is the obsidian face aimed at to place the bed; the gold dot shows its horizontal explosion center. The green marker is at the lower floor, not shoulder-height with the bed. Select the actual turning side. South setup is mirrored north/south.","금색 면에 조준해 침대를 설치하고 금색 점은 수평 폭발 중심입니다. 초록색 플레이어는 침대와 같은 높이가 아니라 둥지 바닥에 있습니다. 실제 회전에 맞춰 동서쪽을 선택하며 남쪽 셋업은 남북 대칭입니다."));
    }
    case "one-bed-section":{
      // X/Y through Z=0: obsidian at Z=-1 is outside this slice.
      const x=256,y=66,s=43,bd="#77837e";
      const blk=(i,h,col)=>b(x+i*s,y+(4-h)*s,s,col);
      for(let i=-2;i<=2;i++)g+=blk(i,-1,bd);
      for(const i of [-3,3]){g+=blk(i,0,bd);g+=blk(i,-1,C.stone)}
      for(let h=0;h<=3;h++)g+=blk(0,h,bd);
      const bedTop=y+s*(1-9/16);
      g+=r(x+1,bedTop,s-2,y+s-bedTop,"#ae5555",C.red,'rx="2"')+r(x+s+1,bedTop,s-2,y+s-bedTop,"#ae5555",C.red,'rx="2"');
      g+=r(x+s+19,bedTop+1,22,8,"#efebe0","#d7d5c9",'rx="2"');
      // Feet at H (top of H-1). A .6 x 1.8 block player hugs west face.
      const px=x-s*.34,feet=y+5*s,eye=feet-1.62*s;
      g+=r(px-s*.3,feet-s*1.38,s*.6,s*1.38,C.green,C.grid,'rx="3"')+c(px,eye,s*.2,C.green,C.grid);
      const bx=x+1.5*s,by=y+s*.5;
      g+=c(bx,by,6,C.gold,C.bg,'stroke-width="1.4"');
      g+=r(bx-22,15,44,31,"none",C.purple,'stroke-width="1.8" stroke-dasharray="5 3" rx="4"')+r(bx-8,27,16,12,"#5c4774",C.purple,'stroke-width="1.5"');
      g+=ar(bx,45,bx,by-8,C.purple,true);
      g+=t(365,27,L("Small head hitbox","작은 머리 히트박스"),'fill="'+C.purple+'" '+bold);
      g+=t(365,80,L("Blast at pillow center","베개 블록 중심 폭발"),'fill="'+C.gold+'" '+bold)+ar(360,84,bx+8,by,C.gold);
      g+=t(161,104,L("Foot on pillar","기둥 위 침대 발"),'text-anchor="end" '+bold)+ar(166,108,x+6,bedTop+9,C.white);
      g+=t(177,eye-9,L("Stay close and low","낮게 밀착"),'text-anchor="end" fill="'+C.green+'" '+bold)+ar(183,eye-4,px-12,eye,C.green);
      g+=t(323,211,L("Bedrock cover","기반암 엄폐"),bold)+ar(319,216,x+s,216,C.white);
      g+=t(118,48,L("W (−X)","서 (−X)"),mid+' '+bold)+t(436,48,L("E (+X)","동 (+X)"),mid+' '+bold);
      g+=t(267,345,"H−1 "+L("floor block","바닥 블록")+" · "+L("standing Y = H","스탠딩 Y = H"),mid+' '+sm);
      return fig(L("Execution cross-section · facing east","실행 단면 · 동쪽 바라보기"),svg(540,361,L("X/Y section: foot supported by central bedrock top, pillow one block farther east, player stands beside pillar on interior floor","X/Y 단면: 기반암 꼭대기 위 침대 발, 동쪽 한 칸 더 멀리 있는 베개, 기둥 옆 내부 바닥의 플레이어"),g),L("Z=0 slice; the north obsidian is behind this plane and is not visible here. Solid block geometry is at block scale. The purple head-hitbox marker is a timing cue only, not a measured dragon pose. Detonate while the small hitbox approaches the pillow.","Z=0 단면으로 북쪽 흑요석은 단면 밖에 있어 보이지 않습니다. 블록은 실제 상대 높이·간격이며 보라색 머리 히트박스는 타이밍 안내용으로 특정 틱의 실측 자세는 아닙니다."));
    }
    case "bed-loop":return fig(L("Blast timing loop","폭발 타이밍 루프"),flow([[L("Ready","준비"),L("Place explosive","폭발물 설치")],[L("Watch","관찰"),L("Head close + exposed","머리 접근·노출")],[L("Blast","폭발"),L("Shield yourself","실드로 보호")],[L("Reassess","재판단"),L("Repeat or stop","반복 또는 중단")]]));
    case "zero-nodes":{
      const cx=270,cy=137,S=2.35;const pt=(x,z)=>[cx-z*S,cy+x*S];
      g+=ln(cx-127,cy,cx+127,cy,C.grid)+ln(cx,cy-121,cx,cy+235,C.grid);
      for(let i=0;i<10;i++){const an=2*(-Math.PI+Math.PI/10*i),x=Math.floor(42*Math.cos(an)),z=Math.floor(42*Math.sin(an)),p=pt(x+.5,z+.5);g+=c(...p,7,"#493e5b",C.purple)}
      // These radial arrows describe node positions from the fountain, not dragon flight paths.
      const nodes=[[[28,-29],C.green,false],[[20,0],C.gold,true],[[-29,28],C.green,false],[[-20,0],C.gold,true]];
      for(const [to,col,rare] of nodes){
        const [x2,y2]=pt(...to),dir=to[0]>0?1:-1;
        const angle=Math.atan2(y2-cy,x2-cx),label=rare?"1/8":"Diagonal · 7/8";
        // Stop at the edge of the node marker so the arrowhead stays visible.
        g+=ar(cx,cy,x2-6*Math.cos(angle),y2-6*Math.sin(angle),col,rare)+c(x2,y2,5,col);
        const dx=rare?12:dir*12,anchor=dx>0?"start":"end";
        g+=t(x2+dx,y2-4,label,'text-anchor="'+anchor+'" fill="'+col+'" '+bold);
        g+=t(x2+dx,y2+12,"("+to[0]+", "+to[1]+")",'text-anchor="'+anchor+'" '+sm);
      }
      g+=c(cx,cy,5,C.white)+t(cx+12,cy+4,L("Fountain (0, 0)","둥지 (0, 0)"),sm);
      g+=t(cx,16,L("Back tower · −X","백 타워 · −X"),mid+' '+bold)+t(16,cy+4,L("S / +Z","남 / +Z"),bold)+t(524,cy+4,L("N / −Z","북 / −Z"),'text-anchor="end" '+bold);
      const [fx,fy]=pt(42,0);
      g+=t(fx,fy+25,L("Front tower · +X","프론트 타워 · +X"),mid+' '+bold);
      const [sx,sy]=pt(100,0);
      g+=r(sx-5.875,sy-5.875,11.75,11.75,C.obs,C.purple,'stroke-width="2"')+t(sx,sy+22,L("Spawn platform · +X","스폰 플랫폼 · +X"),mid+' '+bold)+t(sx,sy+37,"(100, 0)",mid+' '+sm);
      return fig(L("Typical opening branches","일반 오프닝 분기"),svg(540,418,L("Spawn-oriented map with arrows radiating from the fountain to two diagonal and two 1/8 nodes","스폰 기준 둥지에서 두 Diagonal 노드와 두 1/8 노드로 향하는 화살표"),g),L("Viewed from spawn toward the fountain. Green solid arrows: diagonal (7/8); gold dashed arrows: 1/8. Arrows indicate node directions from the fountain, not actual dragon flight paths. Coordinates are world X,Z; heights and player setup positions are separate.","스폰 플랫폼에서 둥지를 바라보는 방향입니다. 초록 실선은 Diagonal(7/8), 금색 점선은 1/8입니다. 화살표는 둥지에서 각 노드까지의 방향이며 실제 드래곤 비행 경로는 아닙니다. 실제 X,Z 좌표를 표시하며 높이 및 플레이어 셋업 위치는 별도로 판단합니다."));
    }
    case "zero-setup":return fig(L("Setup selector","셋업 선택 순서"),flow([[L("Tower","타워"),L("Front / back, height","프론트·백, 높이")],[L("Branch","분기"),"Diagonal · 1/8"],[L("Variant","변형"),L("Standard / side / offset","일반·사이드·오프셋")],[L("Placement","배치"),L("Standing Y + orientation","스탠딩 Y·방향")]])+'<div class="pg-diagram-links">'+sourceLink("zeroSheet",L("Open setup coordinates table","셋업 좌표 표 열기"))+'</div>',L("Hybrid beds use Z; Modern beds use X (front–back). Do not mix setups.","Hybrid는 Z축, Modern은 X축(프론트–백). 서로 다른 셋업을 혼용하지 않습니다."));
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
      return fig(forward?L("Forward clip movement","포워드 펄클립 이동"):L("Backward clip movement","백워드 펄클립 이동"),svg(540,255,L("Schematic pearl path and post-teleport movement","진주 궤적과 텔레포트 후 이동 개념도"),g),L("Purple: throw direction. Green: intended escape, not a guaranteed teleport path.","보라색: 투척 방향. 초록색: 목표 탈출 방향이며 확정 텔레포트 경로가 아닙니다."));
    }
    case "pearl-angle":return fig(L("O57 starting trials","O57 초기 시도"),table([L("Posture","자세"),L("F3 pitch","F3 피치"),L("After throw","투척 후")],[[L("Standing","노크라우치"),"−88.5°",L("Hold jump","점프 홀드")],[L("Crouching","웅크리기"),"−89°",L("Release crouch + hold jump","웅크리기 해제·점프 홀드")]]),L("Runner observations, not universal success thresholds.","러너 관찰 기반이며 보편적인 성공 경계값이 아닙니다."));
    case "one-hit-table":return fig(L("Priming counts · unenchanted, full cooldown","사전 타격 횟수 · 인챈트 없음·풀차징"),table([L("Weapon","무기"),L("Head hits","머리 타격"),L("Body hits","몸통 타격")],[[L("9-damage axe","9 대미지 도끼"),"5","1"],[L("Iron sword","철 검"),"8","1"]]),L("Ordinary non-critical hits. Previous sitting damage changes the count; do not force extra hits.","일반 노크리티컬 타격입니다. 이전 착지 대미지가 있다면 횟수를 재계산하고 추가 타격을 강행하지 않습니다."));
    case "oneshot-input":return fig(L("Jumpshot input sequence","점프샷 입력 순서"),flow([[L("Fixed camera","시점 고정"),L("Bow off-hand","보조 손 활")],[L("Together","동시 입력"),"Space + LMB + RMB"],[L("Near jump apex","점프 정점 부근"),L("Release RMB","우클릭 해제")],[L("After shot","발사 후"),L("Hold camera, recover","시점 고정·리커버리")]]));
    default:return "";
  }
}


