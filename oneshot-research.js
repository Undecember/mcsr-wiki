/* Original, source-derived diagrams of arbitrary-yaw damageless jumpshot.
   This is a horizontal geometric model, not a game physics simulator. */
Object.assign(SOURCES,{
  oneShotParts:["1.16.1 decompiled source: body, wing and head positions (EnderDragon.aiStep)","https://github.com/MCFireworkDev/MinecraftDeobfuscated-Mojang/blob/1.16.1/minecraft/src/net/minecraft/world/entity/boss/enderdragon/EnderDragon.java#L266-L290"],
  oneShotPush:["1.16.1 decompiled source: wing knockback (EnderDragon.knockBack)","https://github.com/MCFireworkDev/MinecraftDeobfuscated-Mojang/blob/1.16.1/minecraft/src/net/minecraft/world/entity/boss/enderdragon/EnderDragon.java#L375-L391"],
  oneShotMovement:["1.16.1 decompiled source: velocity after collision (Entity.move)","https://github.com/MCFireworkDev/MinecraftDeobfuscated-Mojang/blob/1.16.1/minecraft/src/net/minecraft/world/entity/Entity.java#L500-L521"],
  oneShotYawUpdate:["1.16.1 decompiled source: continuous flight yaw (EnderDragon.aiStep)","https://github.com/MCFireworkDev/MinecraftDeobfuscated-Mojang/blob/1.16.1/minecraft/src/net/minecraft/world/entity/boss/enderdragon/EnderDragon.java#L233-L243"],
  oneShotScanYaw:["1.16.1 decompiled source: sitting scanning yaw (DragonSittingScanningPhase)","https://github.com/MCFireworkDev/MinecraftDeobfuscated-Mojang/blob/1.16.1/minecraft/src/net/minecraft/world/entity/boss/enderdragon/phases/DragonSittingScanningPhase.java#L20-L45"],
  oneShotAxes:["1.16.1 decompiled source: collision axis order (Entity.collideBoundingBox)","https://github.com/MCFireworkDev/MinecraftDeobfuscated-Mojang/blob/1.16.1/minecraft/src/net/minecraft/world/entity/Entity.java#L719-L785"]
});
{
  const a=ARTICLES.find(a=>a.id==="one-shot");
  a.sources.push("oneShotParts","oneShotPush","oneShotMovement","oneShotAxes","oneShotYawUpdate","oneShotScanYaw","spikeCode");
  a.sections.splice(4,0,["Arbitrary dragon direction — theory & alignment selector","임의 방향 정렬 — 이론과 조준점 선택",[
    "The July tutorial demonstrates X-facing, 45° and Z-facing dragons. The following extension comes from analysis of the Java 1.16.1 decompiled code, not from tested arbitrary-yaw runs. It separates the direction of the push, the projected hitbox that an arrow might enter, and the risk of losing velocity to a block. The interactive diagram uses world X/Z viewed from above; rotate the picture mentally to match the camera you actually use.",
    "Find the body center C, not the dragon entity origin D. With dragon model yaw θ (θ = 0 means head toward −Z), define the unit head vector H = (sin θ, −cos θ), tail T = −H and wing axis W = (cos θ, sin θ). The code places C = D + 0.5H and the wing centers at D ± 4.5W = C ± 4.5W + 0.5T. Head and neck are approximately C + 6H and C + 5H when settled, with additional rotation and vertical terms in the code. Each wing has a world-axis-aligned 4 × 4 block horizontal hitbox, not a rotated rectangle. The approximate gray-pixel junction from the general setup is a visual reference for C; do not use the entity origin or a fixed fountain pixel when the dragon has shifted.",
    "General wing rule: offset from C by ½ texture pixel toward either wing and ¼ toward the tail. In a flat 1/16-block model texel plane, P = C + (±0.03125W + 0.015625T) blocks. This is a dragon-local vector, not a fixed screen-right and screen-up move. Knockback points away from C along the offset, i.e. along ±2W + T, at arctan(1/2) = 26.565° tailward from the wing axis. At a wingward distance of 4.5 blocks, that horizontal ray is 2.25 blocks tailward while the wing center is only 0.5 tailward. The difference is 1.75 blocks along T; every world-axis component is at most 1.75, inside the wing's ±2-block horizontal bounds at any yaw. This proves a horizontal projection intersection, not a real arrow hit: Y, neck/body interception, exact alignment, the dragon's motion, and tick timing are separate.",
    "The push vector is Δv = 4(P−C)/|P−C|² in X/Z for each qualifying wing, plus 0.2 vertically. At the wing offset, r = √5/64 ≈ 0.03494 blocks and the horizontal magnitude is about 114.49 blocks/tick per push (about 228.97 if both wing pushes apply with the same position before collision/damping). The code checks both wings' expanded boxes; the player must also overlap the vertical range and satisfy the server/dragon hurt-time condition. These are instantaneous mathematical estimates, not a measured launch speed or guaranteed damage. The arrow inherits the player's horizontal velocity at firing; phase and collision determine whether it can do useful damage.",
    "Why Z-facing differs: for a dragon whose head/tail point along Z, both wing candidates are mainly X-directed. At high speed a player moving near the island center along X can collide with the east/west obsidian towers and lose that velocity component before firing. Entity.move zeros a collided component, and the bounding-box routines resolve Y first, then whichever horizontal displacement has larger magnitude (X first in a tie). The ten generated tower centers leave a wider corridor along X≈0 in the Z direction than along Z≈0 in X. This is a reason to prefer a Z-dominant candidate; exact collision depends on height, obstacles, current speed, and position. The tutorial's Z-facing alternative is P = C + (1/32)H (½ pixel headward), providing a head-directed horizontal ray through the neck/head region instead of a wing. It has a nominal push of 128 blocks/tick per wing before collisions. The bonk explanation is source-supported inference, not a measured comparison of the two methods.",
    "Final alignment rule: compare all three candidates at every yaw. From the body center C, in texture pixels, they are ½H (head), ½W + ¼T (one wing), and −½W + ¼T (other wing). Choose the horizontal direction closest to either world Z direction (+Z or −Z). Calculate α = atan2(|dX|, |dZ|) in degrees for each offset d; choose the smallest α. Equivalently maximize |dZ|/√(dX²+dZ²), not raw |dZ| or |dZ|−|dX|, because head and wing offsets differ in length. A wing being merely Z-dominant does not give it priority over the head. At an exact angular tie both candidates are equivalent by the rule; the explorer highlights W+, then W−, then head only as a deterministic display convention, not a proven advantage. When tied or nearly tied, choose the clearer actual route.",
    "Derived switching angle: φ = atan2(|Hx|, |Hz|) is the smallest head-axis deviation from Z in 0°–90°. The head candidate has deviation φ; the nearer wing candidate has deviation |63.43495° − φ|. The head wins for φ < approximately 31.7175°, the nearer wing wins for φ > approximately 31.7175°, and they tie at the exact boundary. At φ=90° both wings are equally close to Z. The source updates floating-point yaw by angular velocity in flight and while sitting/scanning, so yaw is not snapped to 45° directions. Intermediate orientations are possible; the actual settled-angle distribution has not been measured.",
    "Other towers can also cancel momentum. If Z movement is resolved first but its endpoint stays inside the tower ring, the following X motion can hit another tower intersecting the segment and the player's height. Standard towers have Z block centers from −40 to +39 and radius 2–5 blocks. Reaching an absolute world Z endpoint of at least 46 blocks before X movement is a conservative sufficient condition to clear the normal tower footprints, assuming no other obstacles; not a necessary threshold or a guaranteed safe launch. Z dominance alone does not guarantee enough first-axis travel, hitbox intersection, or momentum at firing.",
    "The diagram recommends a candidate only by horizontal geometry and axis order. It does not model the exact rendered UV mapping, the live server's subpixel position, vertical hitbox overlap, delayed head/neck rotations, velocity resets, collision shapes, the arrow's spread, the takeoff tick, or category-specific mods. In particular, the tutorial's fixed screen offsets for X/45°/Z above remain the demonstrated reference patterns; this continuous rotation predicts different world-axis offsets (for example at model yaw 45°, one wing candidate is about +0.177 X, +0.530 Z texels). Do not equate them with the video's fixed screen-axis ½ + ½ example; this is a hypothesis for practice across intermediate directions, not a replacement proven to have the same success rate."
  ],[
    "7월 튜토리얼은 X축·45°·Z축 드래곤을 시연합니다. 아래의 임의 방향 확장은 Java 1.16.1 디컴파일 코드와 기하학을 바탕으로 한 이론이며, 임의 yaw에서 인게임 성공률을 검증한 결과는 아닙니다. 넉백 방향, 화살이 통과할 가능성이 있는 히트박스의 수평 투영, 블록 충돌로 인한 속도 손실 위험을 분리하여 판단합니다. 대화형 도해는 월드 X/Z의 하향 평면도이며 실제 카메라 방향에 맞게 회전해서 이해합니다.",
    "드래곤 엔티티 원점 D가 아니라 몸통 중심 C를 찾습니다. 모델 yaw θ(θ=0이면 머리가 −Z)를 기준으로 머리 단위벡터 H=(sin θ, −cos θ), 꼬리 T=−H, 날개 축 W=(cos θ, sin θ)로 정의합니다. 코드에서 C=D+0.5H, 날개 중심은 D±4.5W=C±4.5W+0.5T입니다. 드래곤이 안정된 상태의 머리와 목은 각각 대략 C+6H, C+5H에 있고 실제 코드는 회전·수직 보정도 적용합니다. 각 날개의 수평 히트박스는 월드 축에 정렬된 4×4블록 사각형이며 드래곤과 함께 회전하는 사각형이 아닙니다. 일반 셋업의 회색 텍스처 접점은 C를 찾기 위한 시각적 기준입니다. 드래곤이 움직였다면 엔티티 원점이나 둥지의 고정 픽셀을 기준으로 삼지 않습니다.",
    "일반 날개 정렬 규칙: C에서 한쪽 날개 방향으로 텍스처 ½픽셀, 꼬리 방향으로 ¼픽셀 이동합니다. 평평한 1/16블록 텍스처 픽셀을 가정하면 P=C+(±0.03125W+0.015625T)블록입니다. 이는 드래곤에 상대적인 벡터이며 항상 화면 오른쪽·위쪽을 뜻하지 않습니다. 넉백은 C에서 P로 향하므로 ±2W+T 방향, 즉 날개 축에서 꼬리 쪽으로 arctan(1/2)=26.565° 기울어집니다. 날개 축을 따라 4.5블록 떨어진 곳에서 이 직선은 꼬리 쪽으로 2.25블록에 도달하고, 날개 중심은 꼬리 쪽 0.5블록이므로 차이는 1.75블록입니다. 모든 월드 축 성분의 절댓값이 1.75 이하로 날개 히트박스의 ±2블록 범위 안에 들어갑니다. 따라서 모든 yaw에 대해 수평 투영상 교차가 성립합니다. 단, 실제 화살의 적중을 증명하는 것은 아닙니다. 높이·목/몸통의 선행 충돌·드래곤 움직임·틱 타이밍은 별도 조건입니다.",
    "한 날개 조건을 만족할 때 X/Z 속도 증가량은 Δv=4(P−C)/|P−C|²이며 수직 성분은 +0.2입니다. 날개 정렬의 r=√5/64≈0.03494블록에서 수평 증가량의 크기는 날개당 약 114.49블록/틱(두 날개가 동일 위치에서 연속 적용되면 충돌·감쇠 전 약 228.97)입니다. 코드는 두 날개의 확장된 히트박스를 각각 검사하며 플레이어의 수직 범위 겹침 및 서버/드래곤 피격 쿨다운 조건도 충족해야 합니다. 이 수치는 순간적인 이론상 속도 증가량이지 실측 발사 속도 또는 보장된 대미지가 아닙니다. 화살은 발사 시 플레이어의 수평 속도를 상속하므로 실제 대미지는 페이즈와 충돌 여부에 달려 있습니다.",
    "Z축 예외의 이유: 드래곤 머리·꼬리가 Z축을 향하면 두 날개 정렬 후보 모두 X축 성분이 큽니다. 섬 중앙 부근에서 X축으로 고속 이동하면 동·서쪽 흑요석 타워에 부딪혀 발사 전에 속도 성분을 잃을 수 있습니다. Entity.move는 충돌한 속도 성분을 0으로 만들며, 충돌 계산은 Y축을 먼저 처리한 다음 절대 이동량이 큰 수평 축을 먼저 처리합니다(동률이면 X가 먼저). 실제 타워 10개 중심을 보면 X≈0인 Z축 방향 통로가 Z≈0인 X축 방향보다 넓습니다. 따라서 Z축 성분이 큰 후보를 선호할 근거가 있으나 충돌 여부는 높이·장애물·현재 속도·위치에도 의존합니다. 튜토리얼의 Z축 대안은 P=C+(1/32)H, 즉 머리 방향 ½픽셀입니다. 날개 대신 목/머리 영역을 향하는 수평 후보이며 충돌 전 이론상 넉백은 날개당 128블록/틱입니다. 타워에 부딪히는 현상(본크)에 대한 설명은 소스 기반 추론이지 두 방식의 성공률 실험 결과가 아닙니다.",
    "최종 정렬 규칙: 모든 yaw에서 세 후보를 동등하게 비교합니다. 몸통 중심 C로부터 텍스처 픽셀 기준 ½H(머리), ½W+¼T(한쪽 날개), −½W+¼T(반대쪽 날개) 중 월드 +Z 또는 −Z에 가장 가까운 수평 방향을 선택합니다. 후보 벡터 d마다 Z축 이격각 α=atan2(|dX|, |dZ|)를 도 단위로 계산해 가장 작은 것을 고릅니다(0°이면 Z축과 일치). 동치로 정규화된 |dZ|/√(dX²+dZ²)가 최대인 후보를 선택합니다. 머리와 날개 오프셋 길이가 다르므로 원시 |dZ|나 |dZ|−|dX|로 비교하지 않습니다. 날개가 단순히 Z축 우세라는 이유로 먼저 선택하지 않습니다. 정확한 각도 동률의 후보는 동등하며 탐색기는 표시를 일관되게 하기 위해 W+, W−, 머리 순서로 선택할 뿐, 실전 우위를 뜻하지 않습니다. 동률 또는 근소한 차이라면 실제로 경로가 더 뚫린 후보를 선택합니다.",
    "전환각 유도: 머리 방향 H가 Z축과 이루는 최소각을 φ=atan2(|Hx|, |Hz|)로 정의합니다(0°–90°). 머리 후보의 이격각은 φ이고, 두 날개 후보 중 Z축에 더 가까운 후보의 이격각은 |63.43495°−φ|입니다. 따라서 약 31.7175° 미만이면 머리, 초과하면 더 가까운 날개를 선택하고 정확한 경계에서는 동률입니다. φ=90°이면 두 날개 후보가 동률입니다. 코드는 비행 중 및 착지 후 탐색 중 부동소수점 각속도로 yaw를 갱신하며 45° 단위로 고정하지 않습니다. 중간 각도도 발생할 수 있지만 실제 착지 방향 분포를 측정한 것은 아닙니다.",
    "다른 타워도 속도를 상쇄할 수 있습니다. Z축 이동이 먼저 처리되어도 첫 이동의 끝점이 타워 링 안이면 이어지는 X축 이동이 플레이어 높이와 겹치는 다른 타워에 충돌할 수 있습니다. 일반 타워의 정수 Z 중심은 −40~+39, 반경은 2~5블록입니다. X축 이동 전에 절대 월드 Z 좌표가 46블록 이상이면 일반 타워의 수평 범위를 벗어나는 보수적인 충분조건입니다(다른 장애물이 없다고 가정). 이는 필수 거리나 실제 성공 보장이 아닙니다. Z축 우세만으로 첫 축의 이동 거리, 히트박스 교차, 화살 발사 시점의 속도 보존을 보장하지 않습니다.",
    "아래 도해의 추천은 수평 기하와 축 처리 순서만 반영합니다. 정확한 렌더링 UV 매핑, 서버의 실제 서브픽셀 위치, 수직 히트박스 겹침, 목/머리 회전 지연, 속도 초기화, 충돌 모양, 화살의 오차, 이륙 틱, 카테고리별 모드를 시뮬레이션하지 않습니다. 위의 튜토리얼에서 공개적으로 시연된 X/45°/Z축 화면 오프셋은 그대로 참고하며, 연속 회전 규칙의 월드 축 오프셋은 다를 수 있습니다(예: 모델 yaw 45°에서 날개 후보 하나는 약 X +0.177, Z +0.530픽셀). 이를 영상의 고정 화면 축 ½+½ 예시와 동일시하지 않습니다. 중간 각도를 연습하기 위한 가설입니다."
  ]]);
}
let oneShotResearchYaw=30;
const osaVec=(x,z)=>({x,z});
const osaScale=(v,k)=>osaVec(v.x*k,v.z*k);
const osaAdd=(a,b)=>osaVec(a.x+b.x,a.z+b.z);
function oneShotYawModel(yaw){
  const angle=yaw*Math.PI/180,H=osaVec(Math.sin(angle),-Math.cos(angle)),T=osaScale(H,-1),W=osaVec(Math.cos(angle),Math.sin(angle));
  const choices=[
    {id:"w1",delta:osaAdd(osaScale(W,.5),osaScale(T,.25)),wing:W},
    {id:"w2",delta:osaAdd(osaScale(W,-.5),osaScale(T,.25)),wing:osaScale(W,-1)},
    {id:"head",delta:osaScale(H,.5),wing:null}
  ].map(c=>({...c,angleToZ:Math.atan2(Math.abs(c.delta.x),Math.abs(c.delta.z))*180/Math.PI,zFirst:Math.abs(c.delta.z)>Math.abs(c.delta.x)+1e-10}));
  // Minimize angular deviation, not unnormalized components.
  // Exact geometric ties use W+, W−, head for display only.
  const min=Math.min(...choices.map(c=>c.angleToZ));
  const tied=choices.filter(c=>Math.abs(c.angleToZ-min)<1e-9),best=tied[0];
  const ranked=[...choices].sort((a,b)=>a.angleToZ-b.angleToZ);
  return {H,T,W,choices,best,tied,nearTie:ranked[1].angleToZ-min<1};
}
function oneshotResearchGraphics(yaw,ko,esc){
  const L=(en,kr)=>ko?kr:en,m=oneShotYawModel(yaw),{H,T,W,choices,best}=m;
  const C={bg:"#111c1b",grid:"#344944",white:"#eaf3ec",muted:"#b1c7bc",green:"#8fe6ac",yellow:"#ffd28b",purple:"#bc9af6",blue:"#82c8f5",red:"#f4a79e"};
  const n=x=>Math.abs(x)<.0005?"0.000":((x>0?"+":"")+x.toFixed(3));
  const t=(x,y,s,attr="")=>'<text x="'+x+'" y="'+y+'" '+attr+'>'+esc(s)+'</text>';
  const r=(x,y,w,h,fill,stroke="none",attr="")=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="'+stroke+'" '+attr+'/>';
  const c=(x,y,rad,fill,stroke="none",attr="")=>'<circle cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="'+fill+'" stroke="'+stroke+'" '+attr+'/>';
  const line=(x1,y1,x2,y2,col,attr="")=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" '+attr+'/>';
  const arrow=(p,q,col,dash=false)=>{
    const a=Math.atan2(q[1]-p[1],q[0]-p[0]),h=8;
    return line(...p,...q,col,'stroke-width="2.4" '+(dash?'stroke-dasharray="5 5"':''))+'<path d="M '+q[0]+' '+q[1]+' L '+(q[0]-h*Math.cos(a-.55))+' '+(q[1]-h*Math.sin(a-.55))+' L '+(q[0]-h*Math.cos(a+.55))+' '+(q[1]-h*Math.sin(a+.55))+' Z" fill="'+col+'"/>';
  };
  const svg=(w,h,label,g)=>'<svg class="end-diagram-svg" role="img" aria-label="'+esc(label)+'" viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg"><title>'+esc(label)+'</title>'+r(0,0,w,h,C.bg,"none",'rx="10"')+'<g fill="'+C.white+'" font-family="system-ui,sans-serif" font-size="12" stroke-linecap="round" stroke-linejoin="round">'+g+'</g></svg>';
  const center='text-anchor="middle"',small='font-size="11" fill="'+C.muted+'"', bold='font-weight="700"', col=ch=>ch.id===best.id?C.green:ch.id==="head"?C.yellow:C.blue;
  // Actual world-AABB projected footprints: no rotation of the bounding boxes.
  let g="",S=18,px=190,py=196;
  const proj=v=>[px+v.x*S,py+v.z*S],box=(v,w,fill,stroke)=>{let [x,y]=proj(v);return r(x-w*S/2,y-w*S/2,w*S,w*S,fill,stroke,'stroke-width="1.3"')};
  for(let i=-8;i<=8;i+=2){g+=line(px+i*S,py-8*S,px+i*S,py+8*S,C.grid)+line(px-8*S,py+i*S,px+8*S,py+i*S,C.grid)}
  g+=line(px-151,py,px+151,py,C.muted,'stroke-dasharray="3 6" opacity=".55"')+line(px,py-151,px,py+151,C.muted,'stroke-dasharray="3 6" opacity=".55"');
  g+=t(px,28,"−Z",center+' '+bold)+t(px,369,"+Z",center+' '+bold)+t(17,py+4,"−X",small)+t(361,py+4,"+X",'text-anchor="end" '+small);
  g+=box(osaVec(0,0),5,"#33413e",C.muted);
  for(let s of [1,-1]){
    const w=osaAdd(osaScale(W,s*4.5),osaScale(T,.5)),p=proj(w);
    g+=box(w,4,"#423851",C.purple)+c(...p,4,C.purple);
    const sign=s===1?"W+":"W−";g+=t(p[0],p[1]-8,sign,center+' '+bold+' fill="'+C.purple+'"');
  }
  const head=osaScale(H,6),neck=osaScale(H,5);
  g+=box(neck,3,"#674e3e",C.yellow)+box(head,1,"#9c7456",C.yellow);
  g+=arrow(proj(osaVec(0,0)),proj(osaScale(H,7.6)),C.yellow,true);
  const hp=proj(osaScale(H,7.85));g+=t(hp[0],hp[1]+4,L("H","머리"),center+' '+bold+' fill="'+C.yellow+'"');
  const tp=proj(osaScale(T,7.1));g+=t(tp[0],tp[1]+4,L("T","꼬리"),center+' '+bold+' fill="'+C.muted+'"');
  // Horizontal trajectory reaches 4.5 W + 2.25 T; the head candidate reaches neck/head zone.
  for(const ch of [...choices].sort((a,b)=>(a.id===best.id)-(b.id===best.id))){
    const q=ch.id==="head"?osaScale(H,5.7):osaAdd(osaScale(ch.wing,4.5),osaScale(T,2.25));
    g+=arrow(proj(osaVec(0,0)),proj(q),col(ch),ch.id!==best.id);
    if(ch.id!=="head")g+=c(...proj(q),4,C.bg,col(ch),'stroke-width="2"');
  }
  g+=c(px,py,5,C.white,C.bg,'stroke-width="1.5"')+t(px+8,py-8,"C",bold);
  const d=proj(osaScale(T,.5));g+=c(...d,3,C.red)+t(d[0]+7,d[1]+13,"D",'fill="'+C.red+'"');
  const geom=svg(380,388,L("Projected dragon hitboxes and three candidate trajectories","드래곤 히트박스 수평 투영과 조준 후보 3개의 경로"),g);
  // Zoomed-world coordinate texel grid; plotted offsets are measured from body center.
  g="";const P=190,Q=184,U=100,gridP=v=>[P+U*v.x,Q+U*v.z];
  // Four central texels for clear ±1-pixel scale.
  for(let i=-1;i<1;i++)for(let j=-1;j<1;j++)g+=r(P+i*U,Q+j*U,U,U,(i===j?"#233733":"#2c403a"),"#536c62",'stroke-width="1"');
  for(const k of [-.5,-.25,.25,.5]){
    g+=line(P+k*U,Q-U,P+k*U,Q+U,C.grid,'stroke-dasharray="2 4"')+line(P-U,Q+k*U,P+U,Q+k*U,C.grid,'stroke-dasharray="2 4"');
  }
  g+=t(P,30,"−Z",center+' '+bold)+t(P,329,"+Z",center+' '+bold)+t(18,Q+4,"−X",small)+t(362,Q+4,"+X",'text-anchor="end" '+small);
  for(const [v,txt] of [[H,L("H","머리")],[T,L("T","꼬리")],[W,"W+"],[osaScale(W,-1),"W−"]]){
    const far=gridP(osaScale(v,.89)),labelp=gridP(osaScale(v,1.12));
    g+=arrow([P,Q],far,C.muted,true)+t(labelp[0],labelp[1]+4,txt,center+' '+small);
  }
  for(const ch of [...choices].sort((a,b)=>(a.id===best.id)-(b.id===best.id))){
    const q=gridP(ch.delta);g+=arrow([P,Q],q,col(ch),ch.id!==best.id)+c(...q,ch.id===best.id?7:5,C.bg,col(ch),'stroke-width="2.5"');
  }
  g+=c(P,Q,4,C.white)+t(P+9,Q-10,"C",bold);
  g+=line(20,350,120,350,C.muted,'stroke-width="1.8"')+line(20,345,20,355,C.muted)+line(120,345,120,355,C.muted)+t(70,369,L("1 texture px","텍스처 1픽셀"),center+' '+small);
  g+=t(355,351,L("Green = suggested","초록 = 추천 후보"),'text-anchor="end" fill="'+C.green+'" '+bold)+t(355,369,L("Top view, not screen axes","월드 평면도 · 화면 축 아님"),'text-anchor="end" '+small);
  const aim=svg(380,388,L("Magnified texel grid with computed offset points","텍스처 픽셀 격자와 계산된 후보 정렬 위치"),g);
  const values=choices.map(ch=>'<tr class="'+(ch.id===best.id?'osa-selected':'')+'"><th scope="row">'+esc(ch.id==="head"?L("Head ½","머리 ½"):L("Wing ","날개 ")+(ch.id==="w1"?"+":"−")+' · ½ + ¼')+'</th><td>'+n(ch.delta.x)+'</td><td>'+n(ch.delta.z)+'</td><td>'+ch.angleToZ.toFixed(2)+'°</td><td>'+esc(ch.zFirst?L("Z first","Z 우선"):L("X first","X 우선"))+'</td></tr>').join("");
  const recommendation=best.id==="head"?L("Headward ½ pixel","머리 방향 ½픽셀"):L("Wing ","날개 ")+(best.id==="w1"?"+":"−")+L(": ½ toward wing + ¼ toward tail"," 방향 ½ + 꼬리 방향 ¼픽셀");
  return '<div class="osa-panels"><div><h4>'+L("Hitbox projection","히트박스 수평 투영")+'</h4>'+geom+'</div><div><h4>'+L("Alignment points · enlarged","정렬 위치 · 확대")+'</h4>'+aim+'</div></div><div class="osa-legend"><span style="--osa-key:'+C.green+'">'+L("Suggested candidate","추천 후보")+'</span><span style="--osa-key:'+C.blue+'">'+L("Other wing candidate","다른 날개 후보")+'</span><span style="--osa-key:'+C.yellow+'">'+L("Head / neck candidate","머리 / 목 후보")+'</span><span style="--osa-key:'+C.purple+'">'+L("Wing hitbox","날개 히트박스")+'</span></div><div class="osa-result"><strong>'+esc(recommendation)+' · '+best.angleToZ.toFixed(2)+'° '+L("from Z","Z축 이격각")+'</strong><p>'+L("Plane model only; verify clear route and actual hitbox height. ","수평 모델이며 경로 및 실제 히트박스 높이를 확인해야 합니다. ")+(m.tied.length>1?L("Angular tie: tied candidates are equivalent; display prefers W+, W−, then head. Check the actual route.","각도 동률입니다. 동률 후보는 동등하며 표시는 W+, W−, 머리 순입니다. 실제 경로를 확인하세요."):m.nearTie?L("Nearly tied: verify the actual route.","이격각 차이가 매우 작습니다. 실제 경로를 확인하세요."):"")+'</p></div><div class="osa-table-wrap"><table class="osa-table"><thead><tr><th>'+L("Candidate","후보")+'</th><th>ΔX (px)</th><th>ΔZ (px)</th><th>'+L("Angle to Z","Z축 이격각")+'</th><th>'+L("Axis order","충돌 처리")+'</th></tr></thead><tbody>'+values+'</tbody></table></div>';
}
function oneshotBonkDiagram(ko,esc){
  const L=(en,kr)=>ko?kr:en;
  const W=660,H=442,cx=330,cy=136,S=2.55;
  let g='<rect width="'+W+'" height="'+H+'" fill="#111c1b" rx="10"/><g font-family="system-ui,sans-serif" font-size="14" fill="#eaf3ec">';
  const pt=(x,z)=>[cx-z*S,cy+x*S]; // Spawn (+X) below; Z is horizontal.
  const txt=(x,y,t,attr="")=>'<text x="'+x+'" y="'+y+'" '+attr+'>'+esc(t)+'</text>';
  const ln=(p,q,col,attr="")=>'<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" stroke="'+col+'" '+attr+'/>';
  g+='<rect x="187" y="'+(cy-10)+'" width="286" height="20" rx="7" fill="#8fe6ac" opacity=".12"/>';
  g+=ln([187,cy],[473,cy],"#72817e",'stroke-dasharray="5 5"')+ln([cx,18],[cx,391],"#72817e",'stroke-dasharray="5 5"');
  g+=txt(cx,16,L("W / −X","서 / −X"),'text-anchor="middle" font-weight="700"')+txt(18,cy+5,L("S / +Z","남 / +Z"))+txt(642,cy+5,L("N / −Z","북 / −Z"),'text-anchor="end"');
  for(let i=0;i<10;i++){
    const a=2*(-Math.PI+Math.PI/10*i),x=Math.floor(42*Math.cos(a)),z=Math.floor(42*Math.sin(a)),[px,py]=pt(x+.5,z+.5);
    g+='<circle cx="'+px+'" cy="'+py+'" r="10" fill="#433652" stroke="#bc9af6" stroke-width="1.5"/>';
  }
  g+='<circle cx="'+cx+'" cy="'+cy+'" r="6" fill="#eaf3ec"/>';
  const arrow=(p,q,col)=>{
    const a=Math.atan2(q[1]-p[1],q[0]-p[0]),d=10;
    return ln(p,q,col,'stroke-width="3"')+'<path d="M '+q[0]+' '+q[1]+' L '+(q[0]-d*Math.cos(a-.5))+' '+(q[1]-d*Math.sin(a-.5))+' L '+(q[0]-d*Math.cos(a+.5))+' '+(q[1]-d*Math.sin(a+.5))+' Z" fill="'+col+'"/>';
  };
  g+=arrow([cx,cy+8],[cx,cy+96],"#f4a79e")+arrow([cx+8,cy],[cx+114,cy],"#8fe6ac");
  const cross=(x,y,col)=>ln([x-7,y-7],[x+7,y+7],col,'stroke-width="3"')+ln([x+7,y-7],[x-7,y+7],col,'stroke-width="3"');
  const [b1,b2]=pt(42.5,.5);g+=cross(b1,b2,"#ffd28b");
  g+=txt(385,262,L("X-dominant: tower risk","X축 우세: 타워 충돌 위험"),'fill="#f4a79e" font-size="13" font-weight="700"')+ln([380,257],[b1+12,b2+2],"#f4a79e",'stroke-dasharray="3 4"');
  g+=txt(486,cy+30,L("Z corridor near X=0","X≈0의 Z축 통로"),'fill="#8fe6ac" font-size="13" font-weight="700"')+ln([480,cy+22],[468,cy+6],"#8fe6ac",'stroke-dasharray="3 4"');
  // A second-axis collision remains possible if the first Z leg ends inside the ring.
  const corner=pt(0,24.5),other=pt(33.5,24.5);
  g+=ln([cx-8,cy],corner,"#ffd28b",'stroke-width="2.5" stroke-dasharray="5 4"')+ln(corner,[other[0],other[1]-10],"#ffd28b",'stroke-width="2.5" stroke-dasharray="5 4"');
  g+=cross(...other,"#ffd28b");
  g+=txt(20,284,L("Short Z leg → X collision","짧은 Z 이동 → X축 충돌"),'fill="#ffd28b" font-size="13" font-weight="700"')+ln([193,271],[other[0]-8,other[1]+9],"#ffd28b",'stroke-dasharray="3 4"');
  const [sx,sy]=pt(100,0);
  g+='<rect x="'+(sx-6.375)+'" y="'+(sy-6.375)+'" width="12.75" height="12.75" fill="#43354f" stroke="#bc9af6" stroke-width="2"/>';
  g+=txt(sx,sy+22,L("Spawn platform · E / +X","스폰 플랫폼 · 동 / +X"),'text-anchor="middle" font-weight="700"')+txt(sx,sy+37,"(100, 0)",'text-anchor="middle" font-size="11" fill="#b1c7bc"');
  g+=txt(18,340,L("Tower centers are exact; footprints / paths schematic.","타워 중심은 실제 좌표 · 반경 및 경로는 개략도"),'font-size="11" fill="#b1c7bc"');
  g+='</g>';
  return '<svg class="end-diagram-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(L("Spawn-oriented view of potential X-first tower collision versus Z corridor","스폰 기준 평면도: X축 우선 이동의 타워 충돌 위험과 Z축 통로"))+'" xmlns="http://www.w3.org/2000/svg">'+g+'</svg>';
}
// Local wing/tail basis, drawn for a cardinal yaw. The 1.75-block residual
// has magnitude < 2, so its component along every world axis is < 2 too.
function oneshotWingProof(ko,esc){
  const L=(en,kr)=>ko?kr:en,C=[110,135],U=54,w=353,cy=162,qy=256.5;
  const t=(x,y,s,attr="")=>'<text x="'+x+'" y="'+y+'" '+attr+'>'+esc(s)+'</text>';
  const l=(x1,y1,x2,y2,col,attr="")=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" '+attr+'/>';
  const light='#b1c7bc',green='#8fe6ac',purple='#bc9af6',yellow='#ffd28b',white='#eaf3ec';
  let g='<rect width="630" height="330" rx="10" fill="#111c1b"/><g font-family="system-ui,sans-serif" font-size="13" fill="'+white+'" stroke-linecap="round">';
  g+='<rect x="245" y="54" width="216" height="216" fill="#3c354a" stroke="'+purple+'" stroke-width="1.5"/>';
  g+=l(110,135,570,135,light,'stroke-dasharray="4 5" opacity=".65"')+l(110,135,110,297,light,'stroke-dasharray="4 5" opacity=".65"');
  g+=t(570,127,L("Wing axis (W)","날개 축 (W)"),'text-anchor="end" fill="'+light+'"')+t(110,317,L("Tail axis (T)","꼬리 축 (T)"),'text-anchor="middle" fill="'+light+'"');
  // 4.5W horizontal dimension.
  g+=l(110,36,w,36,light)+l(110,30,110,42,light)+l(w,30,w,42,light)+l(110,43,110,127,light,'stroke-dasharray="3 5" opacity=".6"')+l(w,43,w,154,light,'stroke-dasharray="3 5" opacity=".6"');
  g+=t((110+w)/2,26,L("4.5 blocks wingward","날개 방향 4.5블록"),'text-anchor="middle" font-weight="700"');
  // C, D and projected hit-point. The small offset is too small to scale here.
  g+='<circle cx="110" cy="135" r="5" fill="'+white+'"/><circle cx="110" cy="162" r="4" fill="#f4a79e"/><circle cx="353" cy="162" r="5" fill="'+purple+'"/>';
  g+=t(100,129,"C",'text-anchor="end" font-weight="700"')+t(100,166,"D",'text-anchor="end" fill="#f4a79e"');
  g+=t(w+10,155,L("Wing center","날개 중심"),'fill="'+purple+'" font-weight="700"')+t(453,67,L("4 × 4 hitbox","4 × 4 히트박스"),'text-anchor="end" fill="'+purple+'"');
  // Ray 2W + T.
  g+=l(110,135,w,qy,green,'stroke-width="2.8"')+'<circle cx="'+w+'" cy="'+qy+'" r="6" fill="#111c1b" stroke="'+green+'" stroke-width="2.5"/>';
  g+='<path d="M 152 135 A 42 42 0 0 1 147.57 153.78" fill="none" stroke="'+yellow+'" stroke-width="2"/>';
  g+=t(169,153,"26.565°",'fill="'+yellow+'" font-weight="700"');
  g+=t(150,220,L("Push: 2W + T","넉백: 2W + T"),'fill="'+green+'" font-weight="700"');
  g+=l(w,cy,478,cy,light,'stroke-dasharray="3 5"')+l(w,qy,478,qy,light,'stroke-dasharray="3 5"');
  g+=l(478,cy,478,qy,yellow)+l(472,cy,484,cy,yellow)+l(472,qy,484,qy,yellow);
  g+=t(488,210,L("1.75 blocks","1.75블록"),'fill="'+yellow+'" font-weight="700"')+t(488,228,L("inside ±2","±2 이내"),'fill="'+yellow+'"');
  g+=l(545,135,545,162,light)+l(540,135,550,135,light)+l(540,162,550,162,light);
  g+=t(556,153,"0.5",'fill="'+light+'"');
  g+=l(353,263,353,287,green,'stroke-dasharray="3 5"')+t(353,301,L("Ray at 4.5W + 2.25T","직선: 4.5W + 2.25T"),'text-anchor="middle" fill="'+green+'" font-weight="700"');
  g+='</g>';
  return '<svg class="end-diagram-svg" viewBox="0 0 630 330" role="img" aria-label="'+esc(L("The 26.565-degree ray passes within 1.75 blocks of the wing center","26.565도 직선이 날개 중심에서 1.75블록 이내를 통과"))+'" xmlns="http://www.w3.org/2000/svg">'+g+'</svg>';
}
function renderOneShotResearch(ko,esc,mode='all'){
  const L=(en,kr)=>ko?kr:en;
  const proof='<figure class="end-diagram"><figcaption><strong>'+L("Why ½ wing + ¼ tail works in projection","날개 ½ + 꼬리 ¼의 기하학적 원리")+'</strong><span>'+L("Cardinal-yaw illustration in dragon-local axes. At 4.5W the ray reaches 2.25T; wing center is at 0.5T, leaving a 1.75-block difference. At any yaw each world-axis component of that difference is at most 1.75, inside the ±2 horizontal bounds. This is not a vertical or timing simulation.","월드 축과 일치하는 방향에서 그린 드래곤 상대 좌표 도해입니다. 4.5W 지점에서 직선은 2.25T, 날개 중심은 0.5T에 있으므로 차이는 1.75블록입니다. 임의 yaw에서도 차이 벡터의 월드 축 성분은 모두 1.75 이하로 수평 ±2 범위 안에 들어갑니다. 높이나 타이밍을 시뮬레이션하지 않습니다.")+'</span></figcaption><div class="end-diagram-scroll">'+oneshotWingProof(ko,esc)+'</div></figure>';
  const explorer='<figure class="end-diagram osa-research" data-osa-lang="'+(ko?'ko':'en')+'"><figcaption><strong>'+L("Arbitrary-yaw alignment explorer","임의 yaw 조준점 탐색기")+'</strong><span>'+L("Change the dragon model yaw. All three offsets are compared by smallest angular deviation from either world Z direction. The table shows offsets and angles; this is not a success predictor.","드래곤 모델 yaw를 변경하면 세 후보 중 +Z 또는 −Z와 이루는 이격각이 가장 작은 것을 선택합니다. 표에 오프셋과 이격각을 표시하며 성공률을 예측하지 않습니다.")+'</span></figcaption><label class="osa-slider-label" for="osa-yaw">'+L("Dragon yaw","드래곤 yaw")+' <output id="osa-yaw-value" for="osa-yaw">'+oneShotResearchYaw+'°</output></label><input id="osa-yaw" aria-label="'+L("Dragon model yaw","드래곤 모델 yaw")+'" type="range" min="0" max="359.9" step="0.1" value="'+oneShotResearchYaw+'"><div class="osa-presets">'+[0,15,30,31.7,31.8,45,90,135,180,270].map(x=>'<button type="button" data-osa-yaw="'+x+'">'+x+'°</button>').join("")+'</div><div id="osa-graphics">'+oneshotResearchGraphics(oneShotResearchYaw,ko,esc)+'</div><div class="end-diagram-refs"><a href="'+SOURCES.oneShotParts[1]+'" target="_blank" rel="noreferrer">'+L("Part position code","히트박스 위치 코드")+' ↗</a><a href="'+SOURCES.oneShotPush[1]+'" target="_blank" rel="noreferrer">'+L("Knockback code","넉백 코드")+' ↗</a><a href="https://www.youtube.com/watch?v=R3iebSGQPkU&t=532s" target="_blank" rel="noreferrer">'+L("Tutorial · Z / 45°","튜토리얼 · Z축 / 45°")+' ↗</a></div></figure>';
  const bonk='<figure class="end-diagram"><figcaption><strong>'+L("Why prefer Z? Collision-axis risk","왜 Z축을 선호할까? 충돌 축 위험")+'</strong><span>'+L("When the larger component is resolved first, high X velocity can reach a tower before Z movement. At equal height, a centered Z-first path has a clear gap between towers in this simplified view. If the first-axis endpoint is still inside the ring, subsequent X movement can hit another tower (dashed amber example). An endpoint at |Z| ≥ 46 is conservatively beyond standard tower footprints. Actual obstruction depends on heights, radius, terrain, launch height and position; not a guaranteed safe route.","큰 속도 성분의 축이 먼저 해결되므로 X축 우세 고속 이동은 Z축 이동 전에 타워에 도달할 수 있습니다. 이 단순화된 평면도에서는 중앙 Z축 우선 경로가 타워 사이 통로를 지납니다. 첫 Z축 이동이 링 안에서 끝나면 이어지는 X축 이동이 다른 타워에 충돌할 수도 있습니다(황색 점선 예시). |Z| ≥ 46인 끝점은 일반 타워 수평 범위 밖입니다. 실제 충돌 여부는 높이·반경, 지형, 발사 높이와 위치에 의존하므로 안전을 보장하지 않습니다.")+'</span></figcaption><div class="end-diagram-scroll">'+oneshotBonkDiagram(ko,esc)+'</div><div class="end-diagram-refs"><a href="'+SOURCES.oneShotAxes[1]+'" target="_blank" rel="noreferrer">'+L("Axis order code","충돌 축 처리 코드")+' ↗</a><a href="'+SOURCES.oneShotMovement[1]+'" target="_blank" rel="noreferrer">'+L("Velocity reset code","속도 초기화 코드")+' ↗</a><a href="'+SOURCES.spikeCode[1]+'" target="_blank" rel="noreferrer">'+L("Tower generation","타워 생성 코드")+' ↗</a></div></figure>';
  return mode==='explorer'?explorer:mode==='theory'?proof+bonk:proof+explorer+bonk;
}
function updateOneShotResearchYaw(value){
  const range=document.getElementById("osa-yaw"),graphic=document.getElementById("osa-graphics"),out=document.getElementById("osa-yaw-value");
  if(!range||!graphic||!out)return;
  oneShotResearchYaw=Math.max(0,Math.min(359.9,Math.round((Number(value)||0)*10)/10));
  range.value=oneShotResearchYaw;out.textContent=oneShotResearchYaw+"°";
  const ko=range.closest("[data-osa-lang]").dataset.osaLang==="ko";
  const escape=s=>String(s).replace(/[&<>"']/g,k=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[k]));
  graphic.innerHTML=oneshotResearchGraphics(oneShotResearchYaw,ko,escape);
}
if(typeof document!=="undefined"){
  document.addEventListener("input",e=>{if(e.target.id==="osa-yaw")updateOneShotResearchYaw(e.target.value)});
  document.addEventListener("click",e=>{const b=e.target.closest?.("[data-osa-yaw]");if(b)updateOneShotResearchYaw(b.dataset.osaYaw)});
}

