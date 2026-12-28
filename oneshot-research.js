/* Project-developed adaptive quarter-pixel alignment (December 28).
   Source-derived geometric/velocity estimates; no all-seed game guarantee. */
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
  a.underResearch=true;
  a.sources.push("oneShotParts","oneShotPush","oneShotMovement","oneShotAxes","oneShotYawUpdate","oneShotScanYaw","spikeCode","livingCode","playerCode");
  a.sections.splice(4,0,["Adaptive quarter-pixel method — theory","적응형 ¼픽셀 방식 — 이론",[
    "The new project recipe aims around a radius of 0.23–0.25 texture px from the true tickle spot. With dragon model yaw θ (0 means head toward −Z), use a head unit vector H=(sin θ, −cos θ), tail T=−H and wing W=(cos θ, sin θ). The server body-hitbox center is C=D+0.5H where D is the entity origin. The wing centers are D±4.5W=C±4.5W+0.5T. Head and neck are approximately C+6H and C+5H when settled. Each wing is a world-axis-aligned 4×4-block horizontal box. Exact Y and head/neck rotation still matter.",
    "Practical offsets from C in texture pixels: near Z, 0.25H; diagonal, ±0.22W+0.08T; near X, ±0.25W. The diagonal radius is sqrt(0.22²+0.08²)≈0.234. In a flat texel model, divide by 16 for blocks; 0.25 px≈0.015625 blocks, the diagonal radius≈0.01463 blocks. The offset points away from C along the intended knockback direction; align the player rather than simply moving the crosshair.",
    "Representative source-model samples, with φ=atan2(|Hx|,|Hz|) measured from the closest world Z direction: φ=0°,15°,30° → 0.234 headward; 45° → 0.223 wingward+0.072 tailward; 60° → 0.229 wingward+0.049 tailward; 75° → 0.233 wingward+0.024 tailward; 90° → 0.234 wingward. These are reference calculations. The practical rounded diagonal 0.22+0.08 is the adopted rule. The research did not establish exact region boundaries or a universally correct signed wing; mirror as appropriate and inspect the actual route. The explorer displays the nearest reference sample, not a newly proven switch rule.",
    "A single qualifying wing contributes horizontal magnitude 4/r, where r is true player-to-C distance in blocks; two qualifying pushes at the same position contribute 8/r (before collisions and damping). At radius 0.234 texel the idealized single/double push is about 274/547 blocks/tick; at ¼ texel it is 256/512. Do not interpret this as measured projectile speed: overlap, hurt-time, multiple ticks, movement, phase and friction change actual launch velocity. Opposite a wing, the horizontal arrow ray can traverse the wing's box; the 3D hit still depends on Y, other dragon parts, movement and projectile collision.",
    "A normal unenchanted arrow uses d=ceil(2 × speed). A non-head hit is scaled to d/4+min(d,1); a full-health 200 HP non-head kill requires approximately 398 blocks/tick on impact, while a primed dragon with 150 HP needs roughly 298. The research targeted about 450 blocks/tick as a model margin. This is why a very small offset and momentum conservation matter: doubling r halves ideal push. These are damage thresholds, not promised speed or guaranteed kill conditions.",
    "The Z corridor still has value when choosing a viable direction. Entity.move zeroes collided velocity components; collision resolves Y first, then the larger horizontal displacement (X first on a tie). Any tower whose footprint and height intersect the movement can cancel momentum; even a Z-first move can hit another tower during X movement if its first-axis endpoint remains in the ring. This does not imply that a geometric Z-aligned offset always hits the dragon or avoids collisions.",
    "True C is distinct from the rendered belly. Animation can shift the apparent reference by roughly 0.39 texture pixel in the earlier model. The server uses current yaw while the renderer may use historical rotation. A yaw difference of 0.5° displaces the center contribution (0.5 blocks from D) about 0.070 px, 1° about 0.140 px, and 2° about 0.279 px — comparable to the aim radius. Headward alignment is especially sensitive to longitudinal error. Use the highest-belly cue when settled, keep the camera fixed, recheck orientation after motion. The displacement values isolate yaw, not all combined errors."
  ],[
    "새 전략은 실제 tickle spot 기준 반경 약 0.23~0.25 텍스처 픽셀을 이용합니다. 드래곤 모델 yaw θ(0이면 머리 −Z)에서 머리 단위벡터 H=(sin θ, −cos θ), 꼬리 T=−H, 날개 W=(cos θ, sin θ)로 정의합니다. 서버의 몸통 히트박스 중심은 C=D+0.5H(D는 엔티티 원점), 날개 중심은 D±4.5W=C±4.5W+0.5T입니다. 안정된 상태에서 머리·목은 대략 C+6H·C+5H입니다. 각 날개는 월드 축에 정렬된 4×4블록 수평 히트박스이며 실제 Y 및 머리·목 회전도 영향을 줍니다.",
    "실전 텍스처 오프셋: Z축 근처는 C+0.25H, 대각선은 C±0.22W+0.08T, X축 근처는 C±0.25W입니다. 대각선 반경은 sqrt(0.22²+0.08²)≈0.234입니다. 평면 텍셀 모델의 블록 단위는 16으로 나눕니다. 0.25픽셀≈0.015625블록, 대각선 반경≈0.01463블록입니다. 오프셋은 C에서 의도한 넉백 방향으로 향합니다. 크로스헤어만 옮기는 것이 아니라 플레이어 위치를 정렬합니다.",
    "φ=atan2(|Hx|,|Hz|)를 가까운 월드 Z축과의 이격각으로 정의합니다. 대표 모델값: φ=0°·15°·30° → 머리 0.234, 45° → 날개 0.223+꼬리 0.072, 60° → 날개 0.229+꼬리 0.049, 75° → 날개 0.233+꼬리 0.024, 90° → 날개 0.234입니다. 이는 대표 계산값이며 실전 채택값은 대각선 0.22+0.08입니다. 연구에서 정확한 경계각 또는 모든 방향에서 특정 날개를 고르는 법은 확정하지 않았습니다. 실제 방향에 대칭 적용하고 경로를 확인합니다. 탐색기는 가장 가까운 대표값을 표시할 뿐 새로운 전환 규칙을 검증한 것이 아닙니다.",
    "실제 플레이어와 C 사이의 거리 r(블록)에서 조건을 만족한 날개 하나의 수평 넉백 크기는 4/r, 동일 위치에서 두 날개가 적용되면 충돌·감쇠 전 8/r입니다. 0.234픽셀에서 이상적 한 번/두 번 넉백은 약 274/547블록/틱, ¼픽셀에서는 256/512입니다. 이는 측정된 화살 속도가 아닙니다. 히트박스 겹침, 피격 쿨다운, 여러 틱, 이동, 페이즈, 마찰이 실제 속도를 바꿉니다. 날개 방향 수평 투영은 날개 히트박스를 통과할 수 있지만 실제 3차원 적중 여부는 Y, 다른 몸 부위, 이동, 화살 충돌에 좌우됩니다.",
    "인챈트 없는 일반 화살의 원대미지는 d=ceil(2×속력)입니다. 머리 외 부위는 d/4+min(d,1)로 줄어듭니다. 200 HP 풀피 드래곤의 몸통·날개 처치에는 충돌 순간 약 398블록/틱, 사전 타격 후 150 HP라면 약 298블록/틱이 필요합니다. 연구에서는 여유를 위해 약 450블록/틱을 목표값으로 삼았습니다. 오프셋을 두 배로 늘리면 이상적 넉백이 반감되므로 작은 오프셋과 운동량 보존이 중요합니다. 이는 대미지 기준값이지 보장 발사 속도나 성공 조건은 아닙니다.",
    "실행 가능한 방향을 선택할 때 Z축 통로도 중요한 요소입니다. Entity.move는 충돌한 속도 성분을 0으로 만들며 Y축 이후 이동량의 절댓값이 큰 수평 축부터 계산합니다(동률은 X축). 타워의 수평 범위와 높이가 경로와 겹치면 어느 타워든 운동량을 상쇄할 수 있습니다. Z축 우선이어도 첫 이동 후 타워 링 안에 있으면 X축 이동 중 다른 타워에 충돌할 수 있습니다. 수평 Z축 정렬이 화살 적중이나 충돌 회피를 항상 보장하지는 않습니다.",
    "실제 C와 렌더링된 배 중심은 다릅니다. 앞선 모델에서 배 애니메이션에 따른 시각적 기준의 이동은 약 0.39픽셀에 이를 수 있습니다. 서버는 현재 yaw, 렌더러는 과거 회전값을 사용할 수 있습니다. 0.5° yaw 오차는 D에서 0.5블록 떨어진 C의 회전 성분을 약 0.070픽셀, 1°는 0.140픽셀, 2°는 0.279픽셀 이동시킵니다. 조준 반경과 비슷한 크기이며 머리 방향 정렬은 특히 종방향 오차에 민감합니다. 안정된 때 가장 높은 배 위치를 기준으로 정렬하고 시점을 고정한 뒤 움직임이 있었다면 방향을 다시 확인합니다. 수치는 yaw 성분만 분리한 값입니다."
  ]]);
  a.sections.push(["Delayed top block, friction and minimum damage","착지 후 블록·지상 마찰·최소 대미지",[
    "An extra obsidian block may be placed at the center ONLY after the dragon has fully settled into its snapped sitting pose. Pre-placing it or placing during descent can change the fountain heightmap/landing target and cause a miscentered perch. Use the ordinary bare-centered jumpshot as the baseline. The delayed block is a separate standing variant to test, not the same setup with jump removed. Remove it before the next perch.",
    "Arrow origin relative to bare-bedrock standing feet: standing on bare bedrock +1.52; jump tick 1 ≈+1.94, tick 2 ≈+2.27, tick 3 ≈+2.52 blocks. Standing on one extra block gives +2.52, matching the third jump tick's arrow starting height. This is not feet Y. The extra block can intersect the dragon or change its inWall state and reduce takeoff displacement (the model discussed a 20% reduction). Equal starting Y does not guarantee equal hitbox geometry, velocity or damage.",
    "On ordinary stone-like support (slipperiness 0.6), grounded horizontal drag is 0.91×0.6=0.546; airborne is 0.91. In a simplified three-tick coast before arrow release, velocity fraction is 0.546^g × 0.91^(3−g) for g grounded ticks. With 0,1,2,3 grounded ticks retention is 75.4%,45.2%,27.1%,16.3%. Reaching ~398 blocks/tick for a full-health non-head hit would require initial speed ≈528,880,1467,2445 blocks/tick respectively (rounded calculations). The standing variant has uncertain server grounded state during a push; 2–3 grounded ticks are stress tests, not a claim of what always happens.",
    "Even a small outward error can reduce velocity: with ¼ px intended, +0.05 px radially outward makes r=0.30 px and ideal two-push speed falls from 512 to about 427 blocks/tick before damping. In the earlier stress model one grounded tick plus 0.05 px outward error could fail; two grounded ticks could produce only partial damage (one example ≈140 HP under its assumed accumulated velocity). Actual minimum depends on how many pushes apply, collisions, exact position, arrow release and hit part. A miss, immunity or collision can make damage zero. No positive damage floor across all invisible errors or yaws has been measured.",
    "For consistency, default to the ordinary jumpshot's airborne release. Do not force the standing variant until it is tested in your own run environment. Compare the two from the same perch, weapon counts and aim, recording actual arrow consumption, part hit, HP lost, launch height, release delay, and ground/air state in an allowed practice environment. If you see half or three-quarter damage, inspect ground friction, body-center mismatch, wrong wing/neck interception, release before TAKEOFF, or a tower bonk rather than increasing the aim radius."
  ],[
    "흑요석을 둥지 중앙 위에 추가하는 방식은 드래곤이 착지 위치에 스냅되어 완전히 안정된 이후에만 시도합니다. 미리 설치하거나 하강 중 설치하면 둥지 하이트맵/착지 목표가 바뀌어 중심이 어긋날 수 있습니다. 중앙을 비운 일반 점프샷이 기본입니다. 착지 이후 블록을 놓는 방식은 별도로 검증할 스탠딩 변형이며 점프만 제거한 동일 셋업이 아닙니다. 다음 착지 전 블록을 제거합니다.",
    "맨 기반암 위 스탠딩 발 Y 기준 화살 시작 높이는 일반 서기 +1.52, 점프 1틱 +1.94, 2틱 +2.27, 3틱 +2.52블록입니다. 블록 하나를 추가한 위에서 서면 +2.52로 일반 점프 3틱째의 화살 시작 높이와 거의 같습니다. 발 Y가 아닌 화살 생성 높이입니다. 추가 블록이 드래곤과 겹쳐 inWall 상태를 유발하면 이륙 변위가 줄어들 수 있습니다(모델에서는 20% 감소 가능성을 고려). 높이가 같아도 히트박스 기하, 속도, 대미지가 동일하다는 뜻은 아닙니다.",
    "일반 블록(미끄러움 계수 0.6) 위 지상 수평 감쇠는 0.91×0.6=0.546, 공중은 0.91입니다. 발사 전 3틱 동안 추가 넉백이나 충돌 없이 이동하는 단순 모델에서 지상 g틱의 속도 보존률은 0.546^g × 0.91^(3−g)입니다. 지상 0·1·2·3틱이면 각각 75.4%·45.2%·27.1%·16.3%가 남습니다. 풀피 몸통 처치 기준 약 398블록/틱을 확보하려면 초기 속도 약 528·880·1467·2445블록/틱이 필요합니다(반올림 계산). 실제 넉백 순간 스탠딩샷의 서버 지상 판정은 불확실하며 지상 2~3틱은 스트레스 테스트 조건이지 항상 발생한다는 뜻이 아닙니다.",
    "작은 바깥쪽 정렬 오차도 속도를 줄입니다. ¼픽셀 목표에서 바깥쪽 +0.05픽셀 오차가 생겨 반경 0.30픽셀이 되면 감쇠 전 이상적 두 날개 넉백은 512에서 약 427블록/틱으로 줄어듭니다. 앞선 스트레스 모델에서는 지상 1틱과 +0.05픽셀 오차의 조합으로 실패할 수 있었고 지상 2틱에서는 부분 대미지(특정 누적 속도 가정의 예시 약 140 HP)가 나올 수 있었습니다. 실제 최소 대미지는 넉백 적용 횟수, 충돌, 정렬, 발사, 적중 부위에 따라 달라집니다. 빗맞음·화살 면역·충돌 시 0도 가능하며 모든 숨은 오차와 방향을 통틀어 양의 하한을 실측한 것은 아닙니다.",
    "안정성을 위해 공중에서 발사하는 일반 점프샷을 기본으로 합니다. 스탠딩 변형은 실제 런 환경에서 비교 검증하기 전 강행하지 않습니다. 같은 착지와 무기별 타격 횟수, 조준 조건을 유지하고 허용된 연습 환경에서 화살 소비, 적중 부위, 감소 HP, 발사 높이, 발사 지연, 지상/공중 판정을 기록합니다. 절반 또는 ¾ 대미지만 들어갔다면 조준 반경을 늘리는 대신 지상 마찰, 몸통 중심 오차, 다른 부위 선행 적중, TAKEOFF 전 발사, 타워 충돌을 확인합니다."
  ]]);
}
let oneShotResearchYaw=45;
const osaVec=(x,z)=>({x,z});
const osaScale=(v,k)=>osaVec(v.x*k,v.z*k);
const osaAdd=(a,b)=>osaVec(a.x+b.x,a.z+b.z);
const oneShotReferenceSamples=[
  {phi:0,head:.234,wing:0,tail:0},{phi:15,head:.234,wing:0,tail:0},{phi:30,head:.234,wing:0,tail:0},
  {phi:45,head:0,wing:.223,tail:.072},{phi:60,head:0,wing:.229,tail:.049},{phi:75,head:0,wing:.233,tail:.024},{phi:90,head:0,wing:.234,tail:0}
];
function oneShotYawModel(yaw,pattern=null){
  const a=yaw*Math.PI/180,H=osaVec(Math.sin(a),-Math.cos(a)),T=osaScale(H,-1),W=osaVec(Math.cos(a),Math.sin(a));
  const phi=Math.atan2(Math.abs(H.x),Math.abs(H.z))*180/Math.PI;
  const ref=pattern||oneShotReferenceSamples.reduce((p,q)=>Math.abs(q.phi-phi)<Math.abs(p.phi-phi)-1e-9?q:p);
  const choices=ref.head?[{id:"head",delta:osaScale(H,ref.head)}]:[1,-1].map(s=>({id:s===1?"w1":"w2",delta:osaAdd(osaScale(W,s*ref.wing),osaScale(T,ref.tail))}));
  return {phi,H,T,W,ref,choices:choices.map(c=>({...c,radius:Math.hypot(c.delta.x,c.delta.z),angleToZ:Math.atan2(Math.abs(c.delta.x),Math.abs(c.delta.z))*180/Math.PI}))};
}
function oneShotAimSVG(yaw,ko,esc,pattern=null){
  const L=(en,kr)=>ko?kr:en,m=oneShotYawModel(yaw,pattern),{H,T,W,choices}=m;
  const cx=180,cy=153,U=112,C={bg:"#111c1b",grid:"#344944",white:"#eaf3ec",muted:"#b1c7bc",green:"#8fe6ac",blue:"#82c8f5",purple:"#bc9af6",gold:"#ffd28b"};
  const t=(x,y,s,a="")=>'<text x="'+x+'" y="'+y+'" '+a+'>'+esc(s)+'</text>';
  const ln=(x,y,u,v,col,a="")=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+col+'" '+a+'/>';
  const rect=(x,y,w,h,f,s="none",a="")=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" stroke="'+s+'" '+a+'/>';
  const c=(x,y,r,f,s="none",a="")=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" '+a+'/>';
  const at=v=>[cx+v.x*U,cy+v.z*U],mid='text-anchor="middle"',sm='font-size="10" fill="'+C.muted+'"';
  const ar=(p,q,col,dash=false)=>{let a=Math.atan2(q[1]-p[1],q[0]-p[0]),d=7;return ln(...p,...q,col,'stroke-width="2.2" '+(dash?'stroke-dasharray="4 4"':''))+'<path d="M '+q[0]+' '+q[1]+' L '+(q[0]-d*Math.cos(a-.5))+' '+(q[1]-d*Math.sin(a-.5))+' L '+(q[0]-d*Math.cos(a+.5))+' '+(q[1]-d*Math.sin(a+.5))+' Z" fill="'+col+'"/>'};
  let g=rect(0,0,360,326,C.bg,"none",'rx="8"');
  for(let i=-1;i<1;i++)for(let j=-1;j<1;j++)g+=rect(cx+i*U,cy+j*U,U,U,(i===j?"#263a36":"#304640"),C.grid);
  for(let k of [-.75,-.5,-.25,.25,.5,.75]){
    g+=ln(cx+k*U,cy-U,cx+k*U,cy+U,C.grid,'stroke-dasharray="2 3"')+ln(cx-U,cy+k*U,cx+U,cy+k*U,C.grid,'stroke-dasharray="2 3"');
  }
  g+=c(cx,cy,.25*U,"none",C.gold,'stroke-dasharray="3 4" stroke-width="1.6"');
  for(const [v,label] of [[H,L("Head","머리")],[T,L("Tail","꼬리")],[W,"W+"],[osaScale(W,-1),"W−"]]){
    const p=at(osaScale(v,.76)),q=at(osaScale(v,.94));
    g+=ar([cx,cy],p,C.purple,true)+t(q[0],q[1]+4,label,mid+' font-weight="700" fill="'+C.purple+'"');
  }
  for(const ch of choices){
    const q=at(ch.delta),col=ch.id==="w2"?C.blue:C.green;
    g+=ar([cx,cy],q,col)+c(...q,5,C.bg,col,'stroke-width="2.2"');
  }
  g+=c(cx,cy,3.5,C.white)+t(cx+7,cy+11,"C",'font-weight="700"');
  g+=t(cx,19,"−Z",mid+' font-weight="700"')+t(cx,284,"+Z",mid+' font-weight="700"')+t(11,cy+4,"−X",sm)+t(349,cy+4,"+X",'text-anchor="end" '+sm);
  g+=ln(28,303,56,303,C.gold,'stroke-width="2"')+ln(28,299,28,307,C.gold)+ln(56,299,56,307,C.gold)+t(61,307,L("¼ texel","¼텍셀"),sm);
  g+=t(348,307,L("World top view","월드 하향 평면도"),'text-anchor="end" '+sm);
  return '<svg class="end-diagram-svg" viewBox="0 0 360 326" role="img" aria-label="'+esc(L("Projected quarter-texel alignment points about true tickle spot C","실제 tickle spot C 주변 ¼텍셀 조준점"))+'" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui,sans-serif" font-size="12" fill="'+C.white+'">'+g+'</g></svg>';
}
function oneshotPatterns(ko,esc){
  const L=(en,kr)=>ko?kr:en;
  const cases=[
    [0,{head:.25,wing:0,tail:0},L("Near Z","Z축 근처"),L("¼ toward head","머리 방향 ¼")],
    [45,{head:0,wing:.22,tail:.08},L("Diagonal","대각선"),L("0.22 wing + 0.08 tail","날개 0.22 + 꼬리 0.08")],
    [90,{head:0,wing:.25,tail:0},L("Near X","X축 근처"),L("¼ toward wing","날개 방향 ¼")]
  ];
  return '<figure class="end-diagram"><figcaption><strong>'+L("The three practical aiming patterns","실전 조준 유형 세 가지")+'</strong><span>'+L("White C = true tickle spot. Gold circle = quarter-texel radius. Green/blue = orientation-dependent mirrored candidates. Purple = local dragon directions. All graphics are original geometric views; move your player to the point, not just the camera.","흰 C=실제 tickle spot, 금색 원=¼텍셀 반경, 초록·파랑=방향에 따른 대칭 후보, 보라=드래곤 상대 방향입니다. 기하학적 확대도이며 카메라가 아니라 플레이어 위치를 이동합니다.")+'</span></figcaption><div class="end-aim-grid">'+cases.map(([yaw,p,h,d])=>'<div class="end-aim-case"><strong>'+esc(h)+'</strong>'+oneShotAimSVG(yaw,ko,esc,p)+'<p style="text-align:center;color:var(--accent);font-size:13px;margin:4px 0">'+esc(d)+'</p></div>').join("")+'</div></figure>';
}
function oneshotResearchGraphics(yaw,ko,esc){
  const L=(en,kr)=>ko?kr:en,m=oneShotYawModel(yaw),p=m.ref;
  const n=x=>Math.abs(x)<.0005?"0.000":(x>0?"+":"")+x.toFixed(3);
  const row=ch=>'<tr><th scope="row">'+esc(ch.id==="head"?L("Head","머리"):ch.id==="w1"?"W+":"W−")+'</th><td>'+n(ch.delta.x)+'</td><td>'+n(ch.delta.z)+'</td><td>'+ch.radius.toFixed(3)+'</td><td>'+ch.angleToZ.toFixed(1)+'°</td></tr>';
  const summary=p.head?L("Headward ", "머리 방향 ")+p.head.toFixed(3):L("Wingward ", "날개 방향 ")+p.wing.toFixed(3)+(p.tail?L(" + tailward ", " + 꼬리 방향 ")+p.tail.toFixed(3):"");
  return '<div class="osa-panels"><div>'+oneShotAimSVG(yaw,ko,esc)+'</div><div><div class="osa-result"><strong>'+esc(summary)+' '+L("texel","텍셀")+'</strong><p>'+L("Actual angle from closest Z: ","현재 가까운 Z축 이격각: ")+m.phi.toFixed(1)+'° · '+L("Nearest reference: ","근접 대표값: ")+p.phi+'°</p><p>'+L("Both wing mirrors shown when applicable. No universal wing-selection or exact switch-angle rule was established.","날개 유형에서는 양쪽 대칭 후보를 표시합니다. 보편적 날개 선택과 정확한 전환각은 확정되지 않았습니다.")+'</p></div><div class="osa-table-wrap"><table class="osa-table"><thead><tr><th>'+L("Point","조준점")+'</th><th>ΔX</th><th>ΔZ</th><th>r (px)</th><th>'+L("From Z","Z축 이격")+'</th></tr></thead><tbody>'+m.choices.map(row).join("")+'</tbody></table></div></div></div>';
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
function renderOneShotResearch(ko,esc,mode='all'){
  const L=(en,kr)=>ko?kr:en;
  const refs='<div class="end-diagram-refs"><a href="'+SOURCES.oneShotParts[1]+'" target="_blank" rel="noreferrer">'+L("Body/wing position code","몸통·날개 위치 코드")+' ↗</a><a href="'+SOURCES.oneShotPush[1]+'" target="_blank" rel="noreferrer">'+L("Knockback code","넉백 코드")+' ↗</a></div>';
  const explorer='<figure class="end-diagram osa-research" data-osa-lang="'+(ko?'ko':'en')+'"><figcaption><strong>'+L("Orientation explorer · representative samples","방향별 탐색기 · 대표 계산값")+'</strong><span>'+L("Rotate the model; 0° means head toward −Z. Nearest of the seven research reference angles is shown as a visualization convenience, not a validated decision threshold. The display uses the unrounded model samples, whereas the practical pattern cards use rounded offsets.","모델 방향을 돌려 확인합니다(0°는 머리 −Z). 연구 대표 각도 일곱 개 중 가까운 값을 표시하는 시각화 편의 기능이며 검증된 전환각이 아닙니다. 탐색기는 연구 계산값, 실전 유형은 반올림한 오프셋입니다.")+'</span></figcaption><label class="osa-slider-label" for="osa-yaw">'+L("Dragon model yaw","드래곤 모델 yaw")+' <output id="osa-yaw-value" for="osa-yaw">'+oneShotResearchYaw+'°</output></label><input id="osa-yaw" aria-label="'+L("Dragon model yaw","드래곤 모델 yaw")+'" type="range" min="0" max="359.9" step="0.1" value="'+oneShotResearchYaw+'"><div class="osa-presets">'+[0,15,30,45,60,75,90,135,180,225,270,315].map(x=>'<button type="button" data-osa-yaw="'+x+'">'+x+'°</button>').join("")+'</div><div id="osa-graphics">'+oneshotResearchGraphics(oneShotResearchYaw,ko,esc)+'</div><div class="osa-table-wrap"><table class="osa-table"><thead><tr><th>'+L("Angle from Z","Z축 이격각")+'</th><th>'+L("Head (px)","머리 (px)")+'</th><th>'+L("Wing (px)","날개 (px)")+'</th><th>'+L("Tail (px)","꼬리 (px)")+'</th></tr></thead><tbody>'+oneShotReferenceSamples.map(p=>'<tr><th scope="row">'+p.phi+'°</th><td>'+p.head.toFixed(3)+'</td><td>'+p.wing.toFixed(3)+'</td><td>'+p.tail.toFixed(3)+'</td></tr>').join("")+'</tbody></table></div>'+refs+'</figure>';
  const bonk='<figure class="end-diagram"><figcaption><strong>'+L("Momentum and tower collision","운동량과 타워 충돌")+'</strong><span>'+L("When the larger component is resolved first, high X velocity can reach a tower before Z movement. Even Z-first movement can encounter another tower if the first step remains within the ring. Actual obstruction depends on tower heights/radii, terrain, launch position and Y. This explains one failure mode; it is not a rule for selecting an aim pattern.","큰 속도 성분 축이 먼저 해결되므로 X축 이동이 Z축 이동 전 타워에 도달할 수 있습니다. Z축 우선도 첫 이동 후 링 안에 남으면 다른 타워와 충돌할 수 있습니다. 실제 충돌은 높이·반경·지형·발사 위치와 Y에 따라 달라집니다. 실패 원인의 설명이며 조준 유형 선택 규칙은 아닙니다.")+'</span></figcaption><div class="end-diagram-scroll">'+oneshotBonkDiagram(ko,esc)+'</div><div class="end-diagram-refs"><a href="'+SOURCES.oneShotAxes[1]+'" target="_blank" rel="noreferrer">'+L("Axis order code","충돌 축 처리 코드")+' ↗</a><a href="'+SOURCES.oneShotMovement[1]+'" target="_blank" rel="noreferrer">'+L("Velocity reset code","속도 초기화 코드")+' ↗</a></div></figure>';
  return mode==='patterns'?oneshotPatterns(ko,esc):mode==='explorer'?explorer:mode==='theory'?bonk:oneshotPatterns(ko,esc)+explorer+bonk;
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
