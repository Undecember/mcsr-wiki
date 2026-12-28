/* Original instructional diagrams. Spatial figures use block/coordinate geometry;
   schematic drawings explicitly do not reproduce exact in-game layouts. */
function renderPracticeVisual(key,a,ko,esc){
  const L=(en,kr)=>ko?kr:en;
  if(key.startsWith("bastion-guide:"))return renderBastionGuideVisual(key,a,ko,esc);
  if(key.startsWith("end:"))return renderEndDiagrams(a,Number(key.split(":")[1]),ko,esc);
  if(key==="oneshot-explorer")return renderOneShotResearch(ko,esc,"explorer");
  if(key==="oneshot-patterns")return renderOneShotResearch(ko,esc,"patterns");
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
    case "aemz-map":{
      const cx=270,cy=180,S=2.65,pt=(x,z)=>[cx-z*S,cy+x*S];
      g+=ln(96,cy,444,cy,C.grid)+ln(cx,18,cx,457,C.grid);
      for(let i=0;i<10;i++){
        const a=2*(-Math.PI+Math.PI/10*i),p=pt(Math.floor(42*Math.cos(a)),Math.floor(42*Math.sin(a)));
        g+=c(...p,7,C.obs,C.purple);
      }
      g+=c(cx,cy,5,C.white)+t(cx+10,cy+4,L("Fountain","둥지"),sm);
      for(const side of [-1,1]){
        const p=pt(side*40,0),q=pt(side*20,0);
        g+=r(p[0]-8,p[1]-8,16,16,C.green,C.grid,'stroke-width="2"')+c(...q,5,C.gold);
        g+=ln(p[0]+10,p[1],360,p[1],C.green,'stroke-dasharray="3 4"')+t(369,p[1]-4,side===1?L("Front N12 · (40, 0)","프론트 N12 · (40, 0)"):L("Back N16 · (−40, 0)","백 N16 · (−40, 0)"),bold+' fill="'+C.green+'"');
        g+=t(369,p[1]+12,L("Bait near straight tower","직선 타워 부근 유도"),sm);
        g+=t(q[0]-10,q[1]+4,L("1/8 · not bait","1/8 · 유도 위치 아님"),'text-anchor="end" fill="'+C.gold+'" '+bold);
      }
      const [sx,sy]=pt(100,0);
      g+=r(sx-7,sy-7,14,14,C.obs,C.purple)+t(sx,sy+23,L("Spawn platform · +X","스폰 플랫폼 · +X"),mid+' '+bold)+t(sx,sy+39,"(100, 0)",mid+' '+sm);
      g+=t(cx,23,L("Back · −X","백 · −X"),mid+' '+bold)+t(cx,356,L("Front · +X","프론트 · +X"),mid+' '+bold);
      g+=t(18,cy-12,"+Z",bold)+t(522,cy-12,"−Z",'text-anchor="end" '+bold);
      return fig(L("Choose the straight middle-ring region","직선 중간 링 영역 선택"),svg(540,497,L("Spawn at bottom, bait near front or back straight tower rather than the inner 1/8 nodes","스폰 아래, 안쪽 1/8 노드가 아닌 프론트 또는 백 직선 타워 부근 유도"),g),L("Green: intended straight-node regions (X/Z approximate). Gold: inner 1/8 nodes. Purple: tower positions. The player's exact standing block may differ from the graph node.","초록: 목표 직선 노드 영역(X/Z 근삿값). 금색: 안쪽 1/8 노드. 보라: 타워 위치. 실제 플레이어의 스탠딩 블록은 그래프 노드와 다를 수 있습니다."));
    }
    case "aemz-height":{
      g+=r(79,38,382,54,"#203f33",C.green,'rx="7"')+t(270,58,L("Recommended bait","권장 유도 높이"),mid+' '+sm)+t(270,81,"Y135",mid+' font-size="24" '+bold+' fill="'+C.green+'"');
      g+=ar(270,97,270,126,C.muted)+r(79,130,382,50,"#3f3326",C.gold,'rx="7"')+t(270,149,L("Minimum bait","최소 유도 높이"),mid+' '+sm)+t(270,170,"Y130",mid+' font-size="21" '+bold+' fill="'+C.gold+'"');
      return fig(L("Bait height = player feet Y","유도 높이는 플레이어 발 Y"),svg(540,198,L("Y135 recommended, minimum Y130","권장 Y135, 최소 Y130"),g),L("These are player heights, not dragon reveal or fireball heights.","플레이어 높이이며 드래곤 엄폐 해제·화염구 발사 높이가 아닙니다."));
    }
    case "aemz-marker-blocks":{
      const q=44, top=48, at=Y=>top+(121-Y)*q, cap="#9a524b", pillar="#6f4540";
      const panel=(x,after)=>{
        let h=t(x+q,22,after?L("After contact","교차 후"):L("Before ascent","상승 전"),mid+' '+bold);
        for(let Y=115;Y<=121;Y++)h+=b(x,at(Y),q,pillar)+r(x+q,at(Y),q,q,"none",C.grid,'stroke-dasharray="3 5"');
        h+=b(x+q,at(117),q,C.obs)+r(x+q+2,at(117)+2,q-4,q-4,"none",C.purple);
        if(!after)h+=b(x+q,at(118),q,cap)+r(x+q+2,at(118)+2,q-4,q-4,"none",C.gold);
        else h+=r(x+q+2,at(118)+2,q-4,q-4,"none",C.green,'stroke-width="2" stroke-dasharray="5 4"')+t(x+1.5*q,at(118)+27,L("Air","공기"),mid+' '+sm);
        h+=ln(x+q/2,at(121)-7,x+q/2,at(121)-16,C.muted)+ar(x+1.5*q,at(121)+4,x+1.5*q,at(119)+q-5,C.blue,true);
        h+=t(x+q/2,at(115)+q+18,L("Pillar","필러"),mid+' '+sm)+t(x+1.5*q,at(115)+q+18,L("Offset","옆 1칸"),mid+' '+sm);
        return h;
      };
      g+=panel(112,false)+panel(335,true);
      for(let Y=115;Y<=121;Y++)g+=t(96,at(Y)+27,"Y"+Y,'text-anchor="end" '+sm);
      g+=ar(231,at(118)+22,307,at(118)+22,C.green)+t(270,at(118)+9,L("Break","파괴"),mid+' '+sm);
      g+=r(78,390,13,13,cap,C.gold)+t(97,401,L("Y118 · Netherrack cap","Y118 · 네더랙 덮개"),sm);
      g+=r(283,390,13,13,C.obs,C.purple)+t(302,401,L("Y117 · Obsidian / end stone","Y117 · 흑요석 / 엔드 돌"),sm);
      g+=r(78,414,13,13,pillar,C.grid)+t(97,425,L("Destructible column","파괴 가능 필러"),sm)+ln(283,421,301,421,C.blue,'stroke-dasharray="5 4"')+t(307,425,L("View from above","위쪽 관측 시선"),sm);
      return fig(L("Build the optional Y117/Y118 marker","선택적 Y117/Y118 표시기 배치"),svg(540,443,L("Block-scale side view: place a protected marker one horizontal block from the pillar at Y117 and a destructible cap above at Y118; after contact the cap is gone","블록 단위 측면도: 필러 옆 한 칸 Y117에 파괴 저항 기준 블록, Y118에 파괴 가능한 덮개, 교차 후 덮개가 사라짐"),g),L("Marker block Y values are absolute, not relative to the bait room. The offset column above Y118 stays clear; either obsidian or end stone can be used at Y117. Diagram isolates this local pair; ordinary pillar blocks may also be destroyed.","표시기 블록 Y는 엄폐실 상대 높이가 아닌 절대 높이입니다. Y118 위의 옆 열은 비워 두며 Y117은 흑요석 또는 엔드 돌을 사용합니다. 표시기의 두 블록만 강조한 그림이며 일반 필러 블록도 파괴될 수 있습니다."));
    }
    case "aemz-marker-view":{
      const q=40,x=160,top=42,pillar="#6f4540",cap="#9a524b";
      const boundary=top+4*q;
      g+=t(270,22,L("Side view · example glass floor","단면 예시 · 유리 바닥"),mid+' '+bold);
      for(let Y=134;Y<=137;Y++){
        const y=top+(137-Y)*q;
        g+=t(148,y+25,"Y"+Y,'text-anchor="end" '+sm);
        if(Y===137){g+=b(x+q,y,q,C.iron);continue;}
        if(Y===134){g+=b(x,y,q,pillar)+r(x+q,y,q,q,"#1a3340",C.blue,'stroke-width="2"')+ln(x+q+4,y+5,x+2*q-5,y+q-5,C.blue,'stroke-opacity=".5"');continue;}
        g+=b(x,y,q,C.iron)+b(x+2*q,y,q,C.iron);
      }
      const eyeX=x+1.5*q,eyeY=top+q+16;
      g+=c(eyeX,eyeY,8,C.green)+r(eyeX-7,eyeY+8,14,55,C.green,C.grid,'rx="3"');
      g+=c(eyeX+4,eyeY+2,2,C.white);
      g+=ln(eyeX,eyeY+4,eyeX,boundary+14,C.blue,'stroke-width="2" stroke-dasharray="5 4"');
      // Middle interval compressed to avoid implying a one-block distance; dashed view resumes below it.
      g+=r(x,boundary,q,17,pillar,C.grid)+ln(x-9,boundary+8,x+2*q+9,boundary+8,C.muted,'stroke-dasharray="4 5"')+t(x+2*q+56,boundary+13,L("Y133–119 omitted","Y133~119 생략"),sm);
      const lower=boundary+35;
      g+=b(x,lower,q,pillar)+b(x,lower+q,q,pillar)+b(x+q,lower,q,cap)+b(x+q,lower+q,q,C.obs);
      g+=r(x+q+2,lower+q+2,q-4,q-4,"none",C.purple);
      g+=ar(eyeX,boundary+23,eyeX,lower+3,C.blue,true);
      g+=t(148,lower+25,"Y118",'text-anchor="end" '+sm)+t(148,lower+q+25,"Y117",'text-anchor="end" '+sm);
      g+=ln(x+2*q,top+3*q+19,335,top+3*q+19,C.blue)+t(343,top+3*q+23,L("Closed glass floor","닫힌 유리 바닥"),bold+' fill="'+C.blue+'"');
      g+=ln(x+2*q,lower+20,334,lower+20,C.gold)+t(342,lower+24,L("Watch the cap","덮개 관측"),bold+' fill="'+C.gold+'"');
      g+=ln(x+2*q,lower+q+20,334,lower+q+20,C.purple)+t(342,lower+q+24,L("Protected marker","파괴 저항 기준 블록"),sm);
      g+=t(270,lower+2*q+27,L("Keep door and other cover closed","문과 나머지 엄폐는 닫힌 상태"),mid+' '+bold);
      return fig(L("Observe from inside the room","엄폐실 내부에서 관측"),svg(540,lower+2*q+44,L("Illustrative section of a sealed room with offset glass floor at Y134, view down to a marker cap Y118 and protected block Y117; vertical interval compressed","엄폐실 안쪽에서 옆 열의 Y134 유리 바닥을 통해 Y118 덮개와 Y117 기준 블록을 관측하는 단면 예시, 높이 일부 생략"),g),L("Optional layout: a full glass block instead of an air hole, offset from the pillar. Heights Y133–119 are compressed; the doorway is out of this section. Test visibility and actual dragon line of sight; glass may also be destroyed. This layout is not validated in live runs.","선택적 배치: 공기 구멍 대신 필러 옆쪽의 유리 블록을 사용합니다. Y133~119 구간은 생략했으며 출입구는 이 단면 밖에 있습니다. 덮개 관측 및 드래곤의 실제 시야 차단 상태를 확인합니다. 유리도 파괴될 수 있고 실전 검증은 아직 필요합니다."));
    }
    case "aemz-marker-trigger":{
      const q=30, x=250, base=179, at=Y=>base-(Y-115)*q;
      const by=at(118.08);
      g+=t(270,24,L("Body intersection · rising","몸통 교차 · 상승 중"),mid+' '+bold);
      for(let Y=115;Y<=120;Y++){g+=ln(67,at(Y),478,at(Y),C.grid,'stroke-dasharray="3 5"')+t(57,at(Y)+4,"Y"+Y,'text-anchor="end" '+sm);}
      // Body volume starts at body Y≈115 and extends three blocks above. Positive intersection is needed.
      g+=r(100,by,250,q*3,"#512f62",C.purple,'fill-opacity=".6" stroke-width="2" stroke-dasharray="5 4"');
      g+=t(122,at(117)+12,L("Body AABB","몸통 충돌 상자"),bold+' fill="'+C.purple+'"');
      g+=ar(186,at(116)+6,186,at(119)+10,C.purple);
      g+=b(x,at(119),q,"#9a524b")+r(x+1,at(119)+1,q-2,q-2,"none",C.gold,'stroke-width="2"');
      g+=b(x,at(118),q,C.obs)+r(x+2,at(118)+2,q-4,q-4,"none",C.purple);
      g+=ln(x+q,at(119)+q/2,384,at(119)+q/2,C.gold)+t(391,at(119)+q/2+4,L("Y118 cap","Y118 덮개"),bold+' fill="'+C.gold+'"');
      g+=ln(x+q,at(118)+q/2,384,at(118)+q/2,C.purple)+t(391,at(118)+q/2+4,L("Y117 marker","Y117 기준 블록"),sm);
      g+=t(110,base+19,L("Body Y ≈ 115","몸통 Y ≈ 115"),bold+' fill="'+C.blue+'"');
      const yl=227;g+=ln(80,yl,460,yl,C.muted)+t(80,yl+19,"115",mid+' '+sm)+t(460,yl+19,"119",mid+' '+sm);
      const px=Y=>80+(Y-115)*95;
      g+=ln(px(115.02),yl,px(118.34),yl,C.green,'stroke-width="7"')+c(px(115.02),yl,4,C.green)+c(px(118.34),yl,4,C.green)+c(px(116.33),yl,6,C.gold);
      g+=t(px(115.02),yl-10,"115.02",mid+' '+sm)+t(px(118.34),yl-10,"118.34",mid+' '+sm)+t(px(116.33),yl-13,"116.33",mid+' '+bold+' fill="'+C.gold+'"');
      g+=t(270,267,L("120/120 sampled activations · median 116.33","표본 120/120 신호 · 중앙값 116.33"),mid+' '+sm);
      return fig(L("Read the cap as a cue, not a timer","덮개는 타이머가 아닌 보조 신호"),svg(540,282,L("A three-block-tall dragon body can start intersecting the cap just above body Y115. Previous simulation sampled trigger body Y115.02 to 118.34 with median 116.33.","높이 3블록 몸통이 Y115를 조금 넘으면 덮개와 교차할 수 있음. 기존 시뮬레이션에서 신호 몸통 Y115.02~118.34, 중앙값 116.33."),g)+cards([[L("Cap gone + ascending","덮개 사라짐 + 상승 중"),L("Reveal if the straight-node approach still works.","직선 노드 접근이 유효하면 엄폐 해제."),C.green],[L("Cap gone too early / never breaks","이른 파괴 / 미파괴"),L("Use normal body-height and route judgment; never wait blindly.","몸통 높이·경로 직접 판단. 무조건 기다리지 않기."),C.gold]]),L("Conceptual intersection, not exact dragon shape. The body box must actually reach the cap; the head/neck can trigger separately. Numbers are from the project's Y135-bait simulation, not in-game success data.","교차 개념도이며 실제 드래곤 모양이 아닙니다. 몸통 상자가 실제 덮개에 닿아야 하며 머리·목도 따로 파괴할 수 있습니다. 수치는 프로젝트 Y135 유도 시뮬레이션 결과이며 인게임 성공 데이터가 아닙니다."));
    }
    case "aemz-f5-room":{
      const q=38,x=213,top=182, floor=top+2*q, eyeX=x+1.5*q,eyeY=floor-1.62*q;
      const camX=eyeX+4*q*Math.cos(70*Math.PI/180),camY=eyeY-4*q*Math.sin(70*Math.PI/180);
      const dragonX=58,dragonY=302;
      const yAtWall=dragonY+(eyeY-dragonY)*(x-dragonX)/(eyeX-dragonX);
      g+=t(270,21,L("Remove roof only · keep both wall levels","천장만 제거 · 두 층 벽 그대로"),mid+' '+bold);
      // Two physical wall columns surround the 1×1 interior; other walls/door are out of this section.
      for(let i=0;i<3;i++)g+=b(x+i*q,floor,q,C.stone);
      for(let j=0;j<2;j++){g+=b(x,top+j*q,q,C.iron)+b(x+2*q,top+j*q,q,C.iron);}
      g+=r(x+q,top-q,q,q,"none",C.muted,'stroke-dasharray="5 4"');
      g+=ln(x+q+7,top-q+7,x+2*q-7,top-7,C.red,'stroke-width="2"')+ln(x+2*q-7,top-q+7,x+q+7,top-7,C.red,'stroke-width="2"');
      g+=t(x+q/2,top+17,"Y136",mid+' font-size="10" fill="#152321" '+bold)+t(x+q/2,top+q+25,"Y135",mid+' font-size="10" fill="#152321" '+bold)+t(x+q/2,floor+23,"Y134",mid+' font-size="10" fill="#152321" '+bold);
      g+=c(eyeX,eyeY,7,C.green)+r(eyeX-7,eyeY+8,14,floor-eyeY-8,C.green,C.grid,'rx="3"')+c(eyeX,eyeY,3,C.white);
      g+=ln(eyeX+6,eyeY,361,eyeY,C.green,'stroke-dasharray="4 4"')+t(367,eyeY-5,L("Real eye","실제 눈"),bold+' fill="'+C.green+'"')+t(367,eyeY+10,"Y136.62",sm);
      // Camera position is illustrative rear third-person, drawn from the 4-block, +70° ideal offset.
      g+=ln(eyeX,eyeY,camX,camY,C.blue,'stroke-width="1.8" stroke-dasharray="5 4"');
      g+=r(camX-10,camY-7,20,14,C.blue,C.white,'rx="3"')+'<path d="M '+(camX-10)+' '+(camY-4)+' l -6 -4 v 16 l 6 -4 Z" fill="'+C.blue+'"/>';
      g+=t(camX+19,camY-2,L("F5 camera","F5 카메라"),bold+' fill="'+C.blue+'"')+t(camX+19,camY+14,L("Up to 4 blocks","최대 4블록"),sm);
      g+=ar(camX-14,camY+8,dragonX+9,dragonY-8,C.blue,true);
      // Separate unobstructed camera view and blocked eye-to-eye sight; lower height interval compressed.
      g+=ln(dragonX,dragonY,x,yAtWall,C.red,'stroke-width="2.5"')+ln(x,yAtWall,eyeX,eyeY,C.red,'stroke-width="1.4" stroke-dasharray="3 5" stroke-opacity=".5"');
      g+=c(x,yAtWall,6,C.red,C.bg,'stroke-width="1"')+ln(x-3,yAtWall-3,x+3,yAtWall+3,C.bg,'stroke-width="1.8"')+ln(x-3,yAtWall+3,x+3,yAtWall-3,C.bg,'stroke-width="1.8"');
      g+=c(dragonX,dragonY,7,C.purple,C.white)+t(dragonX,dragonY+20,L("Dragon eye","드래곤 엔티티 눈"),mid+' '+sm)+t(dragonX,dragonY+35,"Y121.8",mid+' '+bold+' fill="'+C.purple+'"');
      g+=t(155,286,L("Blocked","차단"),mid+' '+bold+' fill="'+C.red+'"')+t(116,114,L("Camera can see","카메라 관측"),mid+' '+sm+' fill="'+C.blue+'"');
      g+=ln(299,top-5,352,top-27,C.muted)+t(358,top-30,L("Open top · Y137","열린 천장 · Y137"),bold)+t(358,top-15,L("No jump","점프 금지"),sm);
      g+=t(270,355,L("Door remains closed; vertical distance to dragon compressed","문은 닫힌 상태 · 드래곤까지 수직 거리 일부 생략"),mid+' '+sm);
      return fig(L("F5 observation with intact two-block walls","온전한 두 칸 벽에서 F5 관측"),svg(540,370,L("Illustrative cross-section. With roof omitted, the detached third-person camera looks over the walls, while the ray from dragon entity eye to standing player eye hits the closed wall or floor.","단면 개념도. 천장만 없어 후방 3인칭 카메라가 벽 위로 관측하는 동안 드래곤 엔티티 눈에서 실제 플레이어 눈까지의 시야선은 벽이나 바닥에 막힘."),g),L("Camera example uses a downward +70° pitch and ideal 4-block offset, clipped in actual play as necessary. The room uses block scale; the dragon distance/view ray is schematic. Stay on the floor, keep every wall and door intact, and return to first person before revealing.","카메라는 아래 방향 pitch +70° 및 이상적 4블록 오프셋 예시이며 실제 거리는 장애물에 의해 줄어듭니다. 엄폐실은 블록 단위, 드래곤 거리·시야선은 개념도입니다. 원래 바닥에 서서 벽·문을 모두 유지하고 엄폐 해제 전 1인칭으로 돌아갑니다."));
    }
    case "aemz-f5-limits":
      return fig(L("Height check · open-top variant","개방형 변형 · 시야 높이 기준"),
        table([L("Player feet Y","플레이어 발 Y"),L("Wall top / player eye","벽 상단 / 플레이어 눈"),L("Body Y below this keeps dragon eye below wall","드래곤 눈이 벽 상단보다 낮은 몸통 Y")],[["135","137 / 136.62","<130.2"],["130","132 / 131.62","<125.2"]])
        +cards([[L("Usual reveal target","기존 엄폐 해제 목표"),L("Body Y115; optional Y118–120 if the route remains good.","몸통 Y115 · 경로가 유효하면 Y118~120 선택."),C.green],[L("Do not wait for the bound","경계까지 기다리지 않기"),L("A broken wall, close contact, jump or high approach can invalidate cover.","벽 파괴·근접·점프·높은 접근은 엄폐를 무효화할 수 있음."),C.gold]]),
        L("Dragon entity eye = body Y + 6.8; standing player eye = feet Y + 1.62. The bound is a sufficient height condition for intact, closed walls/floor, not a firing or reveal trigger. A ray may still be blocked above the bound. The roofless layout remains untested in live runs.","드래곤 엔티티 눈 = 몸통 Y + 6.8, 서 있는 플레이어 눈 = 발 Y + 1.62. 경계는 온전한 닫힌 벽·바닥의 높이 충분조건이지 발사 또는 엄폐 해제 신호가 아닙니다. 경계 위에서도 시야선이 차단될 수 있습니다. 개방형 변형은 실전 검증 전입니다."));
    case "aemz-room":{
      // Example 1×1 cell enclosed by a ring of solid blocks; outward doorway in the front-side example.
      const s=42,x=74,y=62;
      g+=t(137,22,L("Plan · Y135 / Y136","평면 · Y135 / Y136"),mid+' '+bold)+t(137,44,L("Fountain side","둥지 방향"),mid+' '+sm);
      for(let j=0;j<3;j++)for(let i=0;i<3;i++){
        const door=i===1&&j===2,cell=i===1&&j===1;
        g+=cell?r(x+i*s,y+j*s,s,s,C.bg,C.green,'stroke-width="2"'):door?b(x+i*s,y+j*s,s,C.gold):b(x+i*s,y+j*s,s,C.iron);
      }
      g+=c(x+1.5*s,y+1.5*s,11,C.green)+r(x+s,y+3*s,s,s,C.blue,C.grid,'stroke-width="2"')+ar(x+1.5*s,y+2.55*s,x+1.5*s,y+3.68*s,C.white);
      g+=t(137,y+4*s+18,L("Outward · +X front","바깥 방향 · 프론트 +X"),mid+' '+bold)+t(137,y+4*s+35,L("−X on back","백 −X"),mid+' '+sm);
      g+=t(137,y+4*s+60,L("Roof over room only","엄폐실 위 지붕"),mid+' '+sm);
      const bx=307,by=62,q=42;
      g+=t(391,22,L("Section · block Y","단면 · 블록 Y"),mid+' '+bold);
      // Y137 roof over the sealed interior only; Y135–136 walls/door; each support Y134.
      const yAt=Y=>by+(137-Y)*q;
      for(let i=0;i<4;i++)g+=b(bx+i*q,yAt(134),q,i===3?C.blue:C.stone);
      g+=b(bx,yAt(135),q,C.iron)+b(bx,yAt(136),q,C.iron)+b(bx+q,yAt(137),q,C.iron);
      for(const level of [135,136])g+=b(bx+2*q,yAt(level),q,C.gold);
      g+=c(bx+1.5*q,yAt(136)+12,7,C.green)+r(bx+1.5*q-7,yAt(136)+22,14,56,C.green,C.grid,'rx="3"');
      g+=ar(bx+1.5*q,yAt(135)+21,bx+3.5*q,yAt(135)+21,C.white,true);
      for(const level of [137,136,135,134])g+=t(488,yAt(level)+25,"Y"+level,sm);
      g+=t(bx+2*q,yAt(134)+q+18,L("Feet Y135 → balcony","발 Y135 → 발코니"),mid+' '+bold);
      g+=r(54,328,13,13,C.iron,C.grid)+t(72,339,L("Solid cover","고체 엄폐"),sm)+r(194,328,13,13,C.gold,C.grid)+t(212,339,L("Door / plugs","문·마개"),sm)+r(341,328,13,13,C.blue,C.grid)+t(359,339,L("Open balcony floor","노출 발코니 바닥"),sm);
      return fig(L("Hiding room layout · 1×1 interior","엄폐실 블록 배치 · 내부 1×1"),svg(540,354,L("Plan and section with floor Y134, walls and door Y135–136, roof Y137, and exposed outward balcony","평면·단면: 바닥 Y134, 벽과 문 Y135~136, 지붕 Y137 및 바깥쪽 노출 발코니"),g),L("Block-scale example, front orientation; reverse +X to −X for the back. The blue balcony is at Y134, not a ceiling. Roofed baseline; the roof can be omitted in the experimental F5 variant. All room levels shift down 5 for Y130.","프론트 기준 블록 단위 예시이며 백은 +X를 −X로 반전합니다. 파란 발코니는 Y134 바닥이며 지붕이 아닙니다. 지붕 있는 기본형입니다. 실험적 F5 변형에서는 천장만 생략합니다. Y130이라면 엄폐실의 모든 층을 5칸 낮춥니다."));
    }
    case "aemz-door":{
      const s=44,base=125;
      for(let i=0;i<3;i++){
        const x=92+i*178;
        g+=b(x,base,s,C.stone)+b(x-s,base,s,C.stone)+b(x+s,base,s,C.blue);
        for(let j=1;j<=2;j++)g+=b(x-s,base-j*s,s,C.iron);
        if(i===0)g+=b(x,base-2*s,s,C.gold);
        if(i<=1)g+=r(x+1,base-s+1,s-2,s-2,C.bg,C.gold,'stroke-dasharray="4 4"');
        if(i===1)g+=r(x+1,base-2*s+1,s-2,s-2,C.bg,C.gold,'stroke-dasharray="4 4"');
        if(i===2)g+=ar(x-8,base-24,x+s+25,base-24,C.green);
        g+=t(x+22,22,[L("1 · Lower off","1 · 하단 제거"),L("2 · Upper off","2 · 상단 제거"),L("3 · Walk out","3 · 직진")][i],mid+' '+bold);
      }
      return fig(L("Doorway reveal · no wooden door","문이 없을 때 엄폐 해제"),svg(540,182,L("Break lower plug, break upper plug, then walk to the balcony","하단 마개, 상단 마개 순서로 제거하고 발코니로 직진"),g),L("A wooden door is faster: open once, walk out. Two plugs require both blocks removed. Use fast-breakable blocks.","나무 문은 한 번 열고 나가면 됩니다. 마개 방식은 두 블록 모두 제거하며 빨리 캘 수 있는 블록을 사용합니다."));
    }
    case "aemz-shot":{
      const q=30,x=105,y=99;
      g+=b(x,y-q,q,C.iron)+b(x,y-2*q,q,C.iron)+b(x+q,y-3*q,q,C.iron);
      for(let i=0;i<4;i++)g+=b(x+i*q,y,q,i===3?C.blue:C.stone);
      g+=r(x+q*2,y-2*q,q,2*q,C.bg,C.muted,'stroke-dasharray="3 3"');
      const px=x+3.67*q;g+=c(px,y-46,7,C.green)+r(px-7,y-38,14,38,C.green,C.grid,'rx="3"');
      g+=ar(px-6,y-14,x+1.5*q,y-14,C.green,true);
      g+=t(35,31,L("Retreat + close","복귀 후 닫기"),bold+' fill="'+C.green+'"')+ar(122,34,145,66,C.green,true);
      g+=r(420,184,40,70,C.obs,C.purple,'rx="2"')+'<path d="M440 152 L453 168 L440 184 L427 168 Z" fill="'+C.purple+'" stroke="'+C.white+'"/>';
      g+=ar(px+8,y-44,427,165,C.gold,true)+t(309,80,L("Shoot downward","사선 아래 사격"),mid+' fill="'+C.gold+'" '+bold);
      g+=t(440,143,L("Exposed crystal","노출 크리스탈"),mid+' '+bold)+t(224,141,L("Balcony edge","발코니 가장자리"),mid+' '+sm);
      g+=r(148,129,30,125,C.stone,C.grid)+t(164,269,L("Bait pillar","유도 필러"),mid+' '+sm);
      return fig(L("Shoot from the exposed edge","노출 발코니 가장자리에서 사격"),svg(540,284,L("Player shoots diagonally downward toward exposed crystal then immediately retreats behind a closed door","플레이어가 노출 크리스탈로 사선 아래 사격 후 즉시 엄폐실로 복귀"),g),L("Schematic: the actual crystal and angles vary. Avoid the crystal directly under your own pillar; retreat/close before impact whenever possible.","개념도이며 실제 크리스탈과 각도는 달라집니다. 자신의 필러 바로 아래 크리스탈은 피하고 가능하면 명중 전에 복귀·봉쇄합니다."));
    }
    case "aemz-timing":{
      const gy=Y=>231-(Y-95)*4.2;
      const path='M 105 '+gy(97)+' C 166 '+gy(100)+' 190 '+gy(109)+' 239 '+gy(115)+' S 309 '+gy(123)+' 376 '+gy(124)+' L 456 '+gy(114);
      g+=r(78,gy(135)-8,400,16,"#203f33",C.green,'stroke-opacity=".42"')+t(274,gy(135)-13,L("Player bait Y135","플레이어 유도 Y135"),mid+' '+bold+' fill="'+C.green+'"');
      g+=r(78,gy(120),400,gy(118)-gy(120),"#3e3427",C.gold,'stroke-opacity=".6"')+ln(78,gy(115),478,gy(115),C.blue,'stroke-dasharray="5 4"');
      for(const Y of [135,120,115,100])g+=t(65,gy(Y)+4,"Y"+Y,'text-anchor="end" '+sm);
      g+='<path d="'+path+'" fill="none" stroke="'+C.purple+'" stroke-width="3"/>';
      g+=c(239,gy(115),6,C.blue)+t(239,gy(115)+20,L("Reveal","엄폐 해제"),mid+' '+bold+' fill="'+C.blue+'"');
      g+=c(323,gy(123),6,C.gold)+t(323,gy(123)-14,L("Fireball","화염구"),mid+' '+bold+' fill="'+C.gold+'"');
      g+=ar(323,gy(123)+5,376,gy(124)+24,C.green)+t(418,gy(115)+33,L("Read → pearl","판별 → 진주"),mid+' '+bold+' fill="'+C.green+'"');
      g+=t(115,gy(97)+14,L("Hidden ascent","엄폐 중 상승"),mid+' '+sm)+t(83,gy(120)-5,L("Optional later","선택적 지연"),sm);
      return fig(L("Reveal timing · dragon body Y","엄폐 해제 타이밍 · 드래곤 몸통 Y"),svg(540,257,L("Conceptual rising dragon body height; reveal near Y115, optionally Y118–120, then wait for the fireball","드래곤 몸통 상승 개념도: Y115 또는 Y118~120 엄폐 해제, 화염구까지 대기"),g),L("Conceptual height trace, not tick data. Y115 is the default reveal; Y118–120 is optional. The example shot point is illustrative; actual shot Y is separate. Prefer straight-node region over waiting for an exact apex.","실측 틱 데이터가 아닌 높이 개념도입니다. 기본 공개 Y115, 선택 Y118~120. 화염구 위치는 예시이며 실제 발사 Y는 별도입니다. 정확한 정점보다 직선 노드 영역을 우선합니다."));
    }
    case "aemz-margin":
      return fig(L("Estimated fireball height margin · +37","화염구 발사 높이 여유 추정 · +37"),table([L("Diagonal node Y","Diagonal 노드 Y"),L("Suggested minimum fireball body Y","권장 최소 발사 몸통 Y")],[["75","112"],["78","115"],["80","117"],["85","122"],["90","127"]]),L("Heuristic: shot Y ≳ node Y + 37, roughly 5 seconds of vertical separation in the model, not a hard rule. Do not confuse node Y with tower height or shot Y with reveal Y.","발사 Y ≳ 노드 Y + 37은 모델에서 약 5초 수직 여유를 추정하는 휴리스틱이지 절대 조건이 아닙니다. 노드 Y와 타워 높이, 발사 Y와 엄폐 해제 Y를 구분합니다."));
    case "aemz-branch":{
      const cx=270,cy=180,S=2.45,pt=(x,z)=>[cx-z*S,cy+x*S];
      const arrow=(p,q,col,dashed)=>{const a=Math.atan2(q[1]-p[1],q[0]-p[0]);return ar(p[0]+8*Math.cos(a),p[1]+8*Math.sin(a),q[0]-9*Math.cos(a),q[1]-9*Math.sin(a),col,dashed);};
      g+=ln(120,cy,420,cy,C.grid)+ln(cx,34,cx,451,C.grid)+c(cx,cy,4,C.white)+t(cx+11,cy+4,L("Fountain","둥지"),sm);
      for(const front of [false,true]){
        const start=pt(front?40:-40,0),normal=pt(front?28:-29,front?-29:28),mirror=[2*cx-normal[0],normal[1]];
        g+=arrow(start,normal,C.green,false)+arrow(start,mirror,C.blue,true);
        g+=c(...start,8,C.gold)+c(...normal,7,C.green)+c(...mirror,7,C.blue);
        const normDir=normal[0]>cx?1:-1,mirDir=mirror[0]>cx?1:-1;
        g+=t(start[0],start[1]+(front?31:-19),front?"N12 · "+L("Front shot","프론트 발사"):"N16 · "+L("Back shot","백 발사"),mid+' '+bold+' fill="'+C.gold+'"');
        g+=t(normal[0]+normDir*9,normal[1]-4,"Normal", 'text-anchor="'+(normDir===1?"start":"end")+'" '+bold+' fill="'+C.green+'"');
        g+=t(normal[0]+normDir*9,normal[1]+12,front?"N19 (28, −29)":"N15 (−29, 28)",'text-anchor="'+(normDir===1?"start":"end")+'" '+sm);
        g+=t(mirror[0]+mirDir*9,mirror[1]-4,"Mirrored",'text-anchor="'+(mirDir===1?"start":"end")+'" '+bold+' fill="'+C.blue+'"');
        g+=t(mirror[0]+mirDir*9,mirror[1]+12,L("Opposite diagonal","반대 Diagonal"),'text-anchor="'+(mirDir===1?"start":"end")+'" '+sm);
      }
      const [sx,sy]=pt(100,0);
      g+=r(sx-7,sy-7,14,14,C.obs,C.purple)+t(sx,sy+24,L("Spawn platform · +X","스폰 플랫폼 · +X"),mid+' '+bold);
      g+=t(270,20,L("Back · −X","백 · −X"),mid+' '+bold)+t(270,371,L("Front · +X","프론트 · +X"),mid+' '+bold);
      return fig(L("Read the actual post-fireball diagonal","발사 이후 실제 Diagonal 분기 판별"),svg(540,477,L("Map with two possible diagonal directions from each straight region; choose sustained actual dragon direction, spawn at bottom","직선 영역 양쪽의 가능한 Diagonal 방향과 실제 이동 방향에 따른 선택, 스폰 아래"),g),L("Normal nodes use the project's example coordinates; Mirrored markers show schematic opposite directions, not measured node IDs/flight curves. Follow the sustained direction after the shot; pearl immediately once clear.","Normal은 연구에서 제시한 좌표이며 Mirrored는 반대 방향을 보여 주는 개념도(실측 노드 ID·비행 궤적 아님)입니다. 발사 후 실제 지속 이동 방향을 읽고 명확해지는 즉시 진주를 던집니다."));
    }
    case "aemz-decision":
      return fig(L("After the fireball · decision table","화염구 후 판단표"),table([L("Observation","관찰"),L("Action","행동")],[[L("Normal diagonal, reachable","Normal Diagonal · 도달 가능"),L("Pearl now → matching zero","즉시 진주 → 해당 제로")],[L("Mirrored diagonal, reachable","Mirrored Diagonal · 도달 가능"),L("Pearl now → mirrored zero","즉시 진주 → 대칭 제로")],[L("Lower selected diagonal","선택된 Diagonal이 더 낮음"),L("Follow it if still viable","시도 가능하면 그대로 따라감")],[L("Other route, late, unsafe","다른 경로·시간 부족·위험"),L("Abort → planned finish","포기 → 계획한 마무리")]]));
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
    case "oneshot-center":{
      const x=111,y=115,u=52;
      // Original schematic; not a reproduction of the dragon's actual texture.
      for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)g+=r(x+i*u,y+j*u,u,u,(i===0&&j===-1)||(i===-1&&j===0)?"#b9c7c1":"#283d36",C.grid);
      g+=ln(x-u,y,x,y,C.gold,'stroke-width="3"')+ln(x,y,x,y-u,C.gold,'stroke-width="3"')+c(x,y,5,C.white,C.bg,'stroke-width="1.5"');
      g+=t(137,32,L("Belly reference","배 중심 기준"),mid+' '+bold)+ar(205,80,x+6,y-5,C.gold,true);
      g+=t(211,74,"C",bold+' fill="'+C.gold+'"')+t(137,234,L("Four-pixel junction (schematic)","픽셀 교차점 (개념도)"),mid+' '+sm);
      // Animation chart, qualitative.
      g+=ln(306,48,306,199,C.grid)+ln(306,199,513,199,C.grid);
      g+='<path d="M 311 173 Q 338 185 360 137 T 404 82 T 452 138 T 508 173" fill="none" stroke="'+C.purple+'" stroke-width="3"/>';
      g+=c(404,82,6,C.green)+t(404,62,L("Highest belly","배가 가장 높은 순간"),mid+' '+bold+' fill="'+C.green+'"');
      g+=ln(404,89,404,198,C.green,'stroke-dasharray="4 4"')+t(404,218,L("Align once; do not chase","한 번 정렬 · 움직임 추적 금지"),mid+' '+sm);
      g+=t(312,37,L("Rendered belly height","렌더링 배 높이"),bold);
      return fig(L("Find the visual proxy for the true tickle spot","실제 tickle spot의 시각적 기준 찾기"),svg(540,251,L("Schematic light-gray texel junction and highest belly animation reference","연한 회색 텍스처 교차점 개념도와 배 애니메이션 정점"),g),L("The grid illustrates a junction, not copied texture art. Use the light-gray belly junction at its highest animation position when settled. The true C is server-side; do not chase rendered oscillation.","격자는 텍스처 교차점의 개념도이며 실제 텍스처 복제가 아닙니다. 착지가 안정되면 배 애니메이션이 가장 높을 때 연한 회색 픽셀 교차점을 기준으로 정렬합니다. 실제 C는 서버 기준이며 렌더링 움직임을 따라가지 않습니다."));
    }
    case "oneshot-friction":{
      const x=166,w=272,y=51,rows=[0,1,2,3];
      g+=t(17,23,L("Grounded ticks","지상 판정 틱"),bold)+t(x,23,L("Velocity retained · 3 ticks","3틱 후 속도 보존률"),bold)+t(523,23,L("Retained","보존률"),'text-anchor="end" '+sm);
      for(const n of rows){
        const rate=.546**n*.91**(3-n),py=y+n*44,col=n===0?C.green:n===1?C.gold:C.red;
        g+=t(20,py+17,n+" "+L("grounded","지상"),bold)+r(x,py,w,25,"#2a3733",C.grid,'rx="3"')+r(x,py,w*rate,25,col,"none",'rx="3"')+t(503,py+17,(rate*100).toFixed(1)+"%",'text-anchor="end" '+bold+' fill="'+col+'"');
      }
      g+=t(x,237,L("Air: 0.91 / Ground: 0.546 per tick","공중: 0.91 / 지상: 0.546 (틱당)"),sm);
      return fig(L("Why the standing shot can lose damage","스탠딩샷 대미지가 낮아질 수 있는 이유"),svg(540,255,L("Three-tick retained horizontal velocity, zero to three grounded ticks","지상 0~3틱일 때 3틱 후 수평 속도 보존률"),g),L("Simplified coasting model with no fresh force or collision. Ground/air state must be checked in real play; not every standing attempt spends three grounded ticks.","추가 넉백과 충돌이 없는 단순 감쇠 모델입니다. 실제 지상·공중 판정을 확인해야 하며 스탠딩 시도마다 3틱 모두 지상이라는 뜻은 아닙니다."));
    }
    case "oneshot-height":{
      const base=208,S=57,Y=h=>base-h*S;
      for(const [i,h,name] of [[0,1.52,L("Bare stand","일반 서기")],[1,1.94,L("Jump t1","점프 1틱")],[2,2.27,L("Jump t2","점프 2틱")],[3,2.52,L("Jump t3","점프 3틱")],[4,2.52,L("Extra block","추가 블록")]]){
        const x=64+i*103;
        g+=b(x-21,base,42,C.iron);
        if(i===4)g+=r(x-21,base-S,42,S,C.obs,C.purple,'stroke-width="1.5"');
        const fy=Y(i===4?1:h-1.52),eye=Y(h);
        g+=r(x-8,fy-1.36*S,16,1.36*S,C.green,C.grid,'rx="3"')+c(x,fy-1.58*S,11,C.green);
        g+=ln(x,eye,x+27,eye,C.gold,'stroke-dasharray="3 3"')+c(x+27,eye,4,C.gold)+t(x+28,eye-8,"+"+h.toFixed(2),mid+' '+sm+' fill="'+C.gold+'"');
        g+=t(x,base+59,name,mid+' '+bold);
      }
      g+=ln(50,Y(2.52),517,Y(2.52),C.purple,'stroke-dasharray="5 6" opacity=".8"');
      g+=t(270,27,L("Same arrow origin height, not same friction","같은 화살 시작 높이, 다른 마찰"),mid+' '+bold);
      return fig(L("Standing extra block vs ordinary jump","추가 블록 스탠딩과 일반 점프 비교"),svg(540,285,L("Arrow origin relative to bare bedrock standing feet, jump ticks and standing extra block","맨 기반암 위 발 높이 기준 화살 생성 위치와 추가 블록"),g),L("Numbers are arrow spawn Y measured from bare-bedrock standing feet, not the physical feet Y. Extra block after fully settled perch only. Vertical positions are proportional; player silhouettes are illustrative.","수치는 맨 기반암 위 발 높이 기준 화살 생성 Y이며 실제 발 Y가 아닙니다. 드래곤 착지가 완전히 안정된 뒤에만 블록을 추가합니다. 높이는 비례하며 플레이어 그림은 개략적입니다."));
    }
    case "oneshot-errors":{
      return fig(L("Invisible alignment error · yaw only","보이지 않는 정렬 오차 · yaw 성분"),table([L("Yaw discrepancy","yaw 차이"),L("Center shift (texture px)","중심 이동 (텍스처 픽셀)"),L("Compared with ¼ px","¼픽셀 대비")],[["0.5°","0.070",L("28%","28%")],["1°","0.140","56%"],["2°","0.279","112%"]]),L("Server center shift from 0.5-block headward offset alone. Render animation, exact position, collisions, and timing can add further error; the theoretical minimum over every possible failure is zero damage.","서버 중심의 머리 방향 0.5블록 회전 성분만 분리한 값입니다. 배 애니메이션·실제 위치·충돌·타이밍 오차도 존재합니다. 모든 실패 조건을 포함한 이론적 최소 대미지는 0입니다."));
    }
    case "oneshot-input":return fig(L("Jumpshot input sequence","점프샷 입력 순서"),flow([[L("Fixed camera","시점 고정"),L("Bow off-hand","보조 손 활")],[L("Together","동시 입력"),"Space + LMB + RMB"],[L("Near jump apex","점프 정점 부근"),L("Release RMB","우클릭 해제")],[L("After shot","발사 후"),L("Hold camera, recover","시점 고정·리커버리")]]));
    default:return "";
  }
}
