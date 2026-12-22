/* Original, bilingual 1.16.1 bastion routing reference.
 * Route-choice and landmark sequences are paraphrased from the linked community
 * guides and published chapter indices. They are NOT block-by-block video
 * transcriptions or claims of tested optimality. Exact digging/building positions
 * are deliberately deferred to the corresponding demonstrations.
 */
Object.assign(SOURCES,{
  bastionIdentify:["mcsr.info — identify bastions and orientation","https://mcsr.info/speedrunning/bastions"],
  bastionRoutes:["mcsr.info — route each layout","https://mcsr.info/speedrunning/bastions?lesson=routes"],
  bastionGeometry:["Minecraft Wiki — bastion geometry and loot (use 1.16.1, not later brute advice)","https://minecraft.wiki/w/Tutorial:Looting_a_bastion_remnant"],
  bastionPractice:["Llama's Bastion Practice — 1.16.1 practice map","https://github.com/LlamaPag/bastion"],
  bastionTerms:["Community — rampart, gap and route terminology","https://www.reddit.com/r/MinecraftSpeedrun/comments/1lt78ke/"],
  bastionChoices:["Community — routes by entry and rampart configuration","https://www.reddit.com/r/MinecraftSpeedrun/comments/1uhavy7/"],
  bridgeChoices:["Community — choosing DK, CS and Soog","https://www.reddit.com/r/MinecraftSpeedrun/comments/1qbnfas/"],
  stablesGold:["Community — triple-to-gap trading overlap","https://www.reddit.com/r/MinecraftSpeedrun/comments/1qbu7uu/"],
  stablesDoubles:["Community — upper double-triple trading","https://www.reddit.com/r/MinecraftSpeedrun/comments/1rujylo/"],
  stablesBuried:["Community — buried triple and gap identification","https://www.reddit.com/r/MinecraftSpeedrun/comments/1vx6st3/"],
  treasureLandmarks:["Community — 1.16-era treasure gold and rampart landmarks","https://www.reddit.com/r/MinecraftSpeedrun/comments/l0vc71/"],
  treasureChoices:["Community — alternate treasure routes","https://www.reddit.com/r/MinecraftSpeedrun/comments/1mmdcr5/"],
  bridge2026:["MCSR Wiki — How to SPEEDRUN BRIDGE (2026)","https://www.youtube.com/watch?v=FoNy438g1GM"],
  housing2026:["MCSR Wiki — How to SPEEDRUN HOUSING (2026)","https://www.youtube.com/watch?v=y7fG2L4FZLU"],
  stables2026:["HiTrippy — Stables Bastion Guide (1.16.1, 2026)","https://www.youtube.com/watch?v=D8Mt1bNNWtg"],
  treasure2026:["MCSR Wiki — How to SPEEDRUN TREASURE (2026)","https://www.youtube.com/watch?v=lAHuewSOQG4"],
  treasure2026b:["HiTrippy — Treasure Bastion Guide (1.16.1, 2026)","https://www.youtube.com/watch?v=grmlChvqxN8"],
  treasureClassic:["MCSR Wiki — 2024 treasure guide (historical, not current default)","https://www.youtube.com/watch?v=u4-KxRhNsUc"]
});
function bastionChapter(id,source,seconds,label){
  const mins=Math.floor(seconds/60),secs=String(seconds%60).padStart(2,"0");
  SOURCES[id]=[label+" · "+mins+":"+secs,SOURCES[source][1]+"&t="+seconds+"s"];
  return id;
}
const BC=bastionChapter;
const BR={
  dk:BC("brDK","bridge2026",134,"Donkey Kong · beginner"),
  dkAdvanced:BC("brDKAdvanced","bridge2026",188,"Donkey Kong · advanced"),
  dkVariants:BC("brDKVariants","bridge2026",245,"DK variants"),
  cs:BC("brCS","bridge2026",280,"Cracksmoker"),
  soog:BC("brSoog","bridge2026",353,"Soog"),
  single:BC("brSingle","bridge2026",412,"Single–single"),
  buried:BC("brBuried","bridge2026",440,"Buried bridge"),
  manhunt:BC("brManhunt","housing2026",54,"Manhunt"),
  wet:BC("brWet","housing2026",144,"Wet Manhunt"),
  topdown:BC("brTopdown","housing2026",206,"Topdown"),
  lavaManhunt:BC("brLavaManhunt","housing2026",321,"Lava Manhunt"),
  lavaTopdown:BC("brLavaTopdown","housing2026",402,"Lava Topdown"),
  strRampart:BC("brStrRampart","stables2026",56,"Identify top ramparts"),
  strGap:BC("brStrGap","stables2026",123,"Identify gaps"),
  strGold:BC("brStrGold","stables2026",201,"Triple gold"),
  double:BC("brDouble","stables2026",284,"Double Triple"),
  middle:BC("brMiddle","stables2026",376,"Middle Triple to Gap"),
  leftLantern:BC("brLeftLantern","stables2026",399,"Left Triple / Middle Lantern"),
  rightLantern:BC("brRightLantern","stables2026",453,"Right Triple / Middle Lantern"),
  leftSingle:BC("brLeftSingle","stables2026",494,"Left Triple / Middle Single"),
  rightSingle:BC("brRightSingle","stables2026",531,"Right Triple / Middle Single"),
  good:BC("brGood","stables2026",561,"Good Gap Classic"),
  funnel:BC("brFunnel","stables2026",617,"Auto Funnel / Beef Salad hole"),
  leftGood:BC("brLeftGood","stables2026",647,"Left Triple to Left Good"),
  rightSide:BC("brRightSide","stables2026",675,"Right Side"),
  hourglass:BC("brHourglass","stables2026",700,"Hourglass"),
  treasureGold:BC("brTreasureGold","treasure2026b",66,"Treasure gold locations"),
  treasureEntry:BC("brTreasureEntry","treasure2026b",163,"Treasure entries"),
  safe:BC("brSafeBoomer","treasure2026",30,"Safe Boomer (2026)"),
  safeAlt:BC("brSafeAlt","treasure2026b",260,"Safe Boomer example"),
  blockBreaks:BC("brBlockBreaks","treasure2026b",396,"Safe Boomer block breaks"),
  boomer:BC("brBoomer","treasure2026b",430,"Boomer (advanced)"),
  twagz:BC("brTwagz","treasureClassic",17,"TwagZ (historical alternative)"),
  bottom:BC("brBottom","treasure2026b",520,"Pearl hanging / bottom loot"),
  lavaTreasure:BC("brLavaTreasure","treasure2026b",580,"Lava-filled treasure"),
  findFort:BC("brFindFort","treasure2026",170,"Finding the fortress")
};
const pair=(en,ko)=>[en,ko];
/* A checkpoint is a short named stage followed by an actionable cue. */
const checkpoint=(en,ko,bodyEn,bodyKo)=>[pair(en,ko),pair(bodyEn,bodyKo)];
const routeB=(name,ko,level,entry,checkpoints,notes,links)=>({name:pair(name,ko),level,entry,checkpoints,notes,links});
const BASTION_GUIDES=[
 {
  id:"bastion-bridge",title:pair("Bridge bastion routes","브릿지 바스티온 라우팅"),
  desc:pair("Choose DK, Cracksmoker or Soog according to the ramparts, bridge access and blocks.","램파트 구성·다리 접근성·블록 수에 따라 DK, Cracksmoker, Soog를 선택합니다."),
  prep:pair("Iron pickaxe, food, building blocks; gold armor if practical. Read the structure from the chalice side or rotate mentally to that viewpoint. If the route crosses an exposed gap, budget blocks before aggro.","철 곡괭이·음식·블록을 준비하고 가능하면 금 방어구를 착용합니다. 챌리스 쪽에서 바라보는 기준으로 좌우 램파트를 판별하세요. 노출된 틈을 건너는 루트라면 어그로 전에 필요한 블록을 계산합니다."),
  landmarks:pair("Identify the projecting bridge and gold chalice (16 gold blocks in the normal intact pile). There are two ramparts; each can have a single chest or a triple (one single plus one double). Check both before selecting the route. The chalice is a gold source; the ramparts provide chest loot and most of the trade organization.","돌출된 긴 다리와 금 챌리스(온전한 기본 금 더미는 16블록)를 찾습니다. 램파트는 두 개이며 각각 싱글 또는 트리플(싱글 상자+더블 상자)입니다. 양쪽을 확인한 뒤 라우팅을 결정하세요. 챌리스는 금 공급원, 램파트는 상자 루팅과 거래의 중심입니다."),
  reference:["bridge2026","bridgeChoices","bastionChoices","bastionGeometry","bastionTerms"],
  routes:[
   routeB("Donkey Kong (DK)","Donkey Kong (DK)","core",pair("Left triple, or double triple when the left approach/exit is useful. Learn this first.","왼쪽 트리플 또는 왼쪽 접근·리브가 유리한 더블 트리플. 첫 브릿지 루트로 추천."),
    [checkpoint("Chalice","챌리스","Secure gold; reserve a few ingots to distract piglins.","금 확보 후 어그로 대응용 주괴를 일부 남깁니다."),
     checkpoint("Connect sides","램파트 연결","Use the DK connection to bring piglins from both sides when accessible.","DK 연결부를 활용해 접근 가능한 양쪽 피글린을 모읍니다."),
     checkpoint("Triple & hole","트리플·피글린 홀","Contain the group at the chosen triple, then give gold.","선택한 트리플에서 피글린을 가두고 금을 줍니다."),
     checkpoint("Loot / leave","루팅·리브","Check chests during trades; leave toward the fortress if supplied.","거래 중 상자를 확인하고 자원이 충분하면 네더요새로 리브합니다.")],
    [pair("The central advantage is pooling piglins across ramparts rather than relying on the nearest chest alone. Check that the connecting route is traversable for the pigs, not just for you. With only a right triple, prefer the dedicated right route or the documented mirrored DK variant.","핵심 이점은 가까운 상자만 사용하는 대신 두 램파트의 피글린을 합치는 데 있습니다. 연결부는 플레이어뿐 아니라 피글린도 통과할 수 있어야 합니다. 오른쪽만 트리플이면 전용 오른쪽 루트나 영상에서 설명하는 DK 변형을 선택합니다."),
     pair("Practice the beginner connection before advanced skips; if the second side is buried, do not keep angry mobs around while digging an improvised bridge. Finish with the accessible group or pivot to CS.","고급 스킵보다 입문용 연결을 먼저 연습합니다. 반대편이 매립됐을 때 적대 피글린을 주변에 둔 채 임의의 길을 오래 파지 마세요. 접근 가능한 그룹으로 마무리하거나 CS로 전환합니다.")],
    [BR.dk,BR.dkAdvanced,BR.dkVariants]),
   routeB("Cracksmoker (CS)","Cracksmoker (CS)","core",pair("Right triple / left single, or a double triple with an easier right exit. Useful when the full two-side connection is not worthwhile.","오른쪽 트리플·왼쪽 싱글 또는 오른쪽 출구가 유리한 더블 트리플. 양쪽 연결 비용이 클 때 유용."),
    [checkpoint("Gold","금","Reach the chalice and bring usable gold to the right rampart.","챌리스 금을 확보해 오른쪽 램파트로 이동합니다."),
     checkpoint("Right triple","오른쪽 트리플","Use the right-side circulation and keep cover while pulling the local group.","오른쪽 동선을 이용해 엄폐를 확보하고 해당 피글린을 유도합니다."),
     checkpoint("CS hole","CS 피글린 홀","Make the demonstrated containment before exposing yourself to the group.","영상의 피글린 홀 셋업으로 그룹을 가둔 뒤 거래합니다."),
     checkpoint("Chests","상자","Loot the right triple while trades run; expand only if needed.","거래 중 오른쪽 트리플을 확인하고 부족할 때만 추가 루팅합니다.")],
    [pair("CS prioritizes the right-side route instead of making the complete DK connection. This can reduce movement, but fewer usable pigs may increase waiting time. Check the group and inventory before assuming the shorter geometry is faster.","CS는 전체 DK 연결 대신 오른쪽 중심 동선을 우선합니다. 이동은 줄일 수 있지만 피글린 수가 적으면 대기 시간이 늘어날 수 있습니다. 짧은 동선만 보고 빠르다고 단정하지 말고 피글린 수와 인벤토리를 확인하세요.")],[BR.cs]),
   routeB("Soog","Soog","advanced",pair("Right rampart entry with enough blocks and strong piglin handling. Especially worth considering when bridge-side pigs can be collected.","오른쪽 램파트 접근, 충분한 블록, 숙련된 피글린 유도. 다리 쪽 피글린도 모을 수 있을 때 고려."),
    [checkpoint("Read approach","접근 확인","Check accessible bridge pigs and your block budget.","다리 쪽 피글린과 필요한 블록 수를 확인합니다."),
     checkpoint("Right route","오른쪽 동선","Build the demonstrated links and draw the additional pigs toward the right.","영상의 연결부를 만들고 추가 피글린을 오른쪽으로 유도합니다."),
     checkpoint("Contain","피글린 홀","Keep a clear escape and isolate the group before mining or opening chests.","탈출 공간을 남기고 금 채굴·상자 개봉 전에 그룹을 격리합니다."),
     checkpoint("Overlap","병행","Trade and use the right-side loot/exit while they process gold.","거래와 오른쪽 루팅·리브 준비를 병행합니다.")],
    [pair("Soog is an advanced right-side choice, not a mandatory replacement for CS. Use its dedicated demonstration rather than guessing the connection blocks from a DK setup. If bridge pigs are absent or the link is awkward, CS is a simpler pivot.","Soog는 오른쪽 고급 라우트이지 CS의 무조건적인 대체가 아닙니다. DK 셋업을 보고 연결 블록을 추측하지 말고 전용 영상을 익히세요. 다리 쪽 피글린이 없거나 연결이 어렵다면 CS가 더 간단한 전환입니다.")],[BR.soog,BR.cs]),
   routeB("Single–single / buried fallback","더블 싱글·매립 폴백","situational",pair("Neither rampart is triple, or terrain makes the normal connection impractical.","트리플이 없거나 지형 매립으로 정상 연결이 어려운 경우."),
    [checkpoint("Gold first","금 먼저","Retain the chalice gold as main supply.","챌리스 금을 주 공급원으로 확보합니다."),
     checkpoint("Read pigs","피글린 확인","Choose the accessible side and use the demonstrated single–single opening.","접근 가능한 쪽을 골라 더블 싱글 영상의 진입을 적용합니다."),
     checkpoint("Trade","거래","Contain the pigs that actually path to you; only recruit more if needed.","실제로 유도된 피글린을 가두고 필요할 때만 추가로 모읍니다."),
     checkpoint("Leave check","리브 판단","Single chests mean less backup loot; check deficits before leaving.","싱글 상자는 여분 루팅이 적으므로 부족분을 확인합니다.")],
    [pair("The exact buried dig-out varies with surrounding terrain. Don't remove blocks that are keeping piglins off you while searching for an unverified shortcut.","매립부의 정확한 채굴 동선은 주변 지형에 따라 달라집니다. 확인되지 않은 지름길을 찾다가 피글린을 막고 있는 블록까지 부수지 마세요.")],[BR.single,BR.buried])
  ],
  theory:[pair("A triple describes chest count, not a fixed number of adult piglins. Chest, gold-block and terrain rolls change route quality. If you already see the fortress, the exit direction can break a tie between two viable ramparts.","트리플은 상자 수를 뜻하며 성체 피글린 수가 고정된다는 의미는 아닙니다. 상자·추가 금·매립 지형에 따라 라우트 품질이 달라집니다. 네더요새가 이미 보이면 두 램파트의 라우트가 모두 가능할 때 리브 방향을 기준으로 결정할 수 있습니다.")]
 },
 {
  id:"bastion-housing",title:pair("Housing bastion routes","하우징 바스티온 라우팅"),
  desc:pair("Manhunt, Topdown, Wet Manhunt and lava-housing variants for different entry heights.","Manhunt, Topdown, Wet Manhunt 및 용암 하우징 변형을 진입 높이에 맞춰 선택합니다."),
  prep:pair("Iron pickaxe, blocks, food and a way out. Check whether lava occupies the central courtyard or the access to the gold chambers. The right upper rampart normally has a triple; recognize the central chest and bottom double chest.","철 곡괭이·블록·음식·탈출로를 확보합니다. 중앙 마당과 금 방 진입부에 용암이 있는지 확인하세요. 오른쪽 상단 램파트에는 기본적으로 트리플이 있으며 중앙 상자와 하단 더블 상자를 구분합니다."),
  landmarks:pair("Two ramparts overlook the housing courtyard. The regular concealed gold pockets are a middle chamber (3 blocks) and a lower/main chamber (9 blocks). The middle pocket is above the main one, not a second independent bastion. Normal Topdown and Manhunt approach roughly the same gold area from different heights.","두 램파트와 그 앞의 주거 구역 중앙 마당을 확인합니다. 일반적인 숨은 금 방은 중간 방(3블록)과 하단 메인 방(9블록)이며, 중간 방이 메인 방보다 높은 층에 있습니다. Topdown과 Manhunt는 대체로 같은 금 구역에 서로 다른 높이로 접근합니다."),
  reference:["housing2026","bastionGeometry","bastionChoices"],
  routes:[
   routeB("Manhunt (bottom / dry)","Manhunt (하부·드라이)","core",pair("Low entrance near the courtyard's central chest, without lava obstructing the normal path.","중앙 마당의 상자 근처 하부 진입. 정상 통로를 용암이 막지 않는 경우."),
    [checkpoint("Central chest","중앙 상자","Engage the nearby pigs at the courtyard chest.","중앙 마당 상자 부근의 피글린 어그로를 유도합니다."),
     checkpoint("Bottom double","하단 더블","Travel toward the rampart and locate the bottom double chest and nearby wall access.","램파트 쪽 하단 더블 상자와 옆 벽 진입 지점을 찾습니다."),
     checkpoint("Main gold / hole","메인 금·피글린 홀","Enter the lower gold chamber via the marked access, contain the pigs, start trades.","표시된 진입점에서 하단 금 방을 열고 피글린을 가둬 거래합니다."),
     checkpoint("Loot","루팅","Take the bottom chest loot while the contained group trades.","가둔 피글린이 거래하는 동안 하단 상자를 루팅합니다.")],
    [pair("A bottom Manhunt skips the long descent from the roof. The lower double chest is a useful reference for the concealed main chamber; the standard bottom guide climbs beside the chest before cutting in. Follow the linked diagram/video rather than breaking an arbitrary wall. If the courtyard is wet, do not sprint across an unverified lava crossing.","하부 Manhunt는 지붕에서 내려오는 동선을 생략합니다. 하단 더블 상자가 숨은 메인 방의 기준이며 일반 하부 가이드는 상자 옆으로 올라가 벽을 팝니다. 임의의 벽을 파지 말고 연결된 영상의 위치를 익히세요. 용암이 있으면 확인하지 않은 길을 달리지 않습니다.")],[BR.manhunt]),
   routeB("Topdown","Topdown","core",pair("High entry into an accessible upper triple or roof. Good when chest loot is available early.","상단 트리플·지붕에 바로 접근 가능한 높은 진입. 초반 상자 루팅이 유리한 경우."),
    [checkpoint("Top chest","상단 상자","Loot the upper triple and bring pigs along the descent.","상단 트리플을 루팅하고 하강 동선에서 피글린을 유도합니다."),
     checkpoint("Middle gold","중간 금 3개","Locate the intermediate wall pocket along the descent; keep cover from crossbows.","하강 중 벽의 중간 금 방을 찾고 석궁 사선에서 엄폐합니다."),
     checkpoint("Main chamber","메인 금 9개","Continue to the lower chamber, establish a piglin hole and feed ingots.","하단 금 방으로 이어가 피글린 홀을 만들고 주괴를 줍니다."),
     checkpoint("Bottom loot","하단 루팅","Check the lower double chest while trades finish.","거래가 진행되는 동안 하단 더블 상자를 확인합니다.")],
    [pair("The three-block pocket is useful distraction gold and supplements the main gold. Do not stop beneath an uncontrolled group when descending: keep cover and a place to funnel each group toward the final hole. Both gold pockets are concealed in the wall, so memorizing the exact cuts from the current Topdown demonstration is more efficient than mining around blindly.","중간 3개 금 방의 금은 어그로 대응과 메인 금 보충에 유용합니다. 하강 중 제어하지 못한 피글린 아래에 멈추지 말고 엄폐 및 최종 홀로 유도할 공간을 확보하세요. 두 금 방 모두 벽에 숨겨져 있으므로 무작정 채굴하기보다 Topdown 영상의 채굴 지점을 외우는 편이 효율적입니다.")],[BR.topdown]),
   routeB("Wet Manhunt","Wet Manhunt","situational",pair("Low entry where the ordinary dry Manhunt line is interrupted by lava, but a protected route still exists.","하부 진입에서 일반 Manhunt 동선에 용암이 있지만 보호된 우회로가 있는 경우."),
    [checkpoint("Inspect lava","용암 확인","Find solid access and a return before provoking the courtyard.","중앙 마당 어그로 전에 고체 블록 접근로와 복귀로를 찾습니다."),
     checkpoint("Wet approach","Wet 진입","Use the wet variant's protected crossing rather than the dry jump.","드라이 점프 대신 Wet 변형의 보호된 이동을 적용합니다."),
     checkpoint("Main gold","메인 금","Reach the same gold area without exposing the piglin hole to lava.","피글린 홀이 용암에 노출되지 않도록 같은 금 구역에 접근합니다."),
     checkpoint("Trade","거래","Protect the collection side and leave by the prepared route.","거래 아이템이 나오는 쪽을 보호하고 준비한 길로 리브합니다.")],
    [pair("Wet Manhunt is a terrain adaptation; do not treat every lava-filled housing as this case. If the gold chamber approach or intended hole itself is flooded, use the dedicated Lava Housing demonstration instead.","Wet Manhunt는 지형 대응 루트입니다. 모든 용암 하우징을 이 경우로 취급하지 마세요. 금 방 접근로나 피글린 홀 자체가 잠겼다면 별도의 Lava Housing 영상을 따릅니다.")],[BR.wet,BR.lavaManhunt]),
   routeB("Lava Manhunt","Lava Manhunt","advanced",pair("Lava housing from a lower approach when normal Manhunt containment is compromised.","일반 Manhunt 피글린 홀 셋업이 어려운 용암 하우징의 하부 진입."),
    [checkpoint("Lower entry","하부 진입","Choose a stable ledge and avoid committing down the normal dry line.","안정적인 발판을 골라 일반 드라이 동선으로 무작정 내려가지 않습니다."),
     checkpoint("Isolate lava","용암 차단","Use the demonstrated lava-safe route and prevent flow into the hole.","영상의 용암 대응 동선을 이용하고 홀로 용암이 흐르지 않게 합니다."),
     checkpoint("Gold / pigs","금·피글린","Collect reachable gold and guide pigs along a solid path to the safe hole.","접근 가능한 금을 캐고 고체 통로로 피글린을 안전한 홀에 유도합니다."),
     checkpoint("Recover","아이템 회수","Keep the trade collection spot and exit out of lava.","거래 아이템 회수 지점과 탈출로를 용암에서 보호합니다.")],
    [pair("This is the lower-entry Lava Housing option in the 2026 guide; use the actual footage for exact block placement because lava-filled structure variants are not identical. A slightly slower dry access is preferable to washing traded items into lava.","2026년 가이드의 하부 진입 용암 하우징 변형입니다. 용암에 잠긴 구조는 서로 같지 않으므로 정확한 블록 배치는 원본 영상을 참고하세요. 거래 아이템이 용암에 흘러가는 것보다는 조금 느린 드라이 접근이 낫습니다.")],[BR.lavaManhunt]),
   routeB("Lava Topdown","Lava Topdown","advanced",pair("Roof/top triple entry into lava housing. The normal lower descent is unsafe.","용암 하우징의 지붕·상단 트리플 진입. 일반 하강 동선이 위험한 경우."),
    [checkpoint("Upper loot","상단 루팅","Use the accessible upper chests before dropping.","낙하 전에 접근 가능한 상단 상자를 루팅합니다."),
     checkpoint("Read descent","하강 확인","Identify the lava-safe descending line in the dedicated top route.","전용 상단 라우트의 안전한 하강 동선을 확인합니다."),
     checkpoint("Safe hole","용암 대응 피글린 홀","Build the documented sheltered trade position before opening more access.","추가 통로를 열기 전에 영상의 보호된 거래 위치를 만듭니다."),
     checkpoint("Exit","탈출","Trade sufficient gold and use the planned ledge/return.","필요한 금을 거래하고 계획된 발판·복귀로를 이용합니다.")],
    [pair("Choose Lava Topdown instead of returning to the courtyard just to force a Manhunt. Piglin pathing and a dry collection point matter more than getting every gold block.","Manhunt를 강행하려고 중앙 마당까지 내려가는 대신 Lava Topdown을 선택합니다. 모든 금 블록을 캐는 것보다 피글린 유도와 용암 없는 아이템 회수 지점이 중요합니다.")],[BR.lavaTopdown])
  ],
  theory:[pair("The 2026 Housing guide warns that a piglin which first detected an unarmored player can lose its chase on loss of line of sight even after gold armor is equipped. It recommends a deliberate piglin hit for reliable recruitment in the demonstrated routes. Treat this as community execution advice; don't punch extra pigs without a ready containment path.","2026 하우징 가이드는 금 방어구 없이 먼저 감지된 피글린이 이후 방어구를 착용하고 상자를 열어도 시야가 끊기면 추격을 멈출 수 있다고 설명합니다. 필요한 피글린을 직접 한 번 공격해 확실히 어그로를 얻는 방법을 권장합니다. 커뮤니티 실행 팁이며 유도 동선이 준비되지 않은 상태에서 추가 피글린까지 공격하지 마세요.")]
 },
 {
  id:"bastion-stables",title:pair("Stables bastion routes","스테이블 바스티온 라우팅"),
  desc:pair("Read three ramparts and two gaps; select Good Gap, Double Triple, Triple to Gap or a pivot.","세 램파트와 두 갭을 읽고 Good Gap, Double Triple, Triple to Gap 및 전환 라우트를 선택합니다."),
  prep:pair("Iron pickaxe, blocks, food; gold armor is helpful for upper-rampart routing. Read the upper chest type and lower gap independently before committing. Be alert to hoglins on open lower lanes.","철 곡괭이·블록·음식을 준비하고 상단 라우팅에는 금 방어구가 유용합니다. 상단 상자 유형과 하단 갭을 각각 판별한 뒤 진입하며 열린 하부 통로의 호글린을 주의합니다."),
  landmarks:pair("Stables has three upper ramparts (left, middle, right). A triple has one double and one single chest, with four gold blocks beneath; a lantern/double or single is a different layout. At the bottom there are two gap sides: good gaps contain gold, bad gaps do not provide the standard good-gap cache. The classical outer-wall one-wide vs two-wide opening is only a cue; confirm the template with the gap demonstration, especially when buried.","스테이블은 상단 램파트가 왼쪽·중앙·오른쪽 세 개입니다. 트리플은 더블 상자+싱글 상자이며 아래에 금 4블록이 있습니다. 랜턴/더블 및 싱글은 다른 구조입니다. 하부 양쪽에는 Good Gap과 Bad Gap이 생길 수 있습니다. 굿갭에는 금이 있고 배드갭에는 일반 굿갭 금 방이 없습니다. 외벽의 1칸·2칸 구멍은 고전적 판별 단서일 뿐이며 특히 매립 비교는 갭 판별 영상으로 확인하세요."),
  reference:["stables2026","bastionGeometry","bastionTerms","stablesGold","stablesDoubles","stablesBuried"],
  routes:[
   routeB("Good Gap Classic","Good Gap Classic","core",pair("Lower/middle entry with a verified good gap; no valuable upper triple close to your entry.","굿갭이 확인된 하부·중간 진입, 또는 가까운 상단 트리플이 없는 경우."),
    [checkpoint("Find good gap","굿갭 판별","Compare the two sides instead of assuming the visible gap is good.","보이는 갭이 굿갭이라 가정하지 말고 양쪽을 비교합니다."),
     checkpoint("Lower access","하부 진입","Use the documented stairs/side access; avoid hoglin lanes.","영상의 계단·측면 접근으로 진입하고 호글린 통로는 피합니다."),
     checkpoint("Gap hole","갭 피글린 홀","Contain pigs near the gold cache; feed available ingots.","금 방 근처에서 피글린을 가두고 확보한 주괴를 줍니다."),
     checkpoint("Gap gold","갭 금","Mine the remaining accessible gap gold during trades; recheck totals.","거래 중 남은 갭 금을 채굴하고 필요 수량을 확인합니다.")],
    [pair("This is the first lower-entry route to learn. Good-gap gold amount and accessible pigs vary with terrain; a bad gap requires a different plan. A route which looks similar from outside can lead to a chest instead of the gold cache.","가장 먼저 익힐 하부 도착 라우트입니다. 굿갭 금과 피글린 접근성은 지형에 따라 달라집니다. 배드갭이면 계획을 바꾸세요. 밖에서 비슷해 보이는 구조가 금 방 대신 상자로 이어질 수 있습니다.")],[BR.strGap,BR.good]),
   routeB("Double Triple / Triple Triple","Double Triple / Triple Triple","core",pair("Two adjacent triples on top (8 gold blocks before extras); three triples offer 12. Great if chest loot or overworld resources reduce trade demand.","상단에 인접한 트리플 2개(추가 금 제외 8블록), 트리플 3개면 12블록. 상자·오버월드 자원으로 거래 요구량이 적을 때 좋음."),
    [checkpoint("Inspect triples","트리플 판별","Confirm both triples and the connection between them.","두 트리플 및 연결 동선을 확인합니다."),
     checkpoint("First 4","첫 금 4개","Mine below the first chest group and start organizing its pigs.","첫 상자 그룹 아래 금을 캐고 피글린을 모읍니다."),
     checkpoint("Next triple","다음 트리플","Collect the next gold pocket and bring ingots to the same trade group.","다음 금 방을 캐고 같은 피글린 홀에 주괴를 전달합니다."),
     checkpoint("Check loot","루팅·판단","Loot the triples during trades; descend to a good gap only if there is a deficit.","거래 중 트리플 상자를 열고 부족분이 있을 때만 굿갭으로 내려갑니다.")],
    [pair("Upper trading avoids the descent and return cost. Eight gold blocks are 72 ingots before loot, not a guarantee of enough pearls or obsidian. A split ('divorced') double triple separated by a non-triple may make Triple to Gap a better use of travel time. Three triples can use the same upper principle when connected.","상단 거래는 하강·복귀 비용을 줄입니다. 금 8블록은 상자 루팅 제외 72주괴이며 충분한 진주·흑요석을 보장하지 않습니다. 중간에 논트리플이 끼어 떨어진 더블 트리플(Divorced)은 Triple to Gap이 더 효율적일 수 있습니다. 트리플 3개가 연결되어 있다면 같은 상단 거래 원리를 적용합니다.")],[BR.strGold,BR.double]),
   routeB("Middle Triple to Gap (TTG)","Middle Triple to Gap (TTG)","core",pair("Enter the middle triple first, with at least one reachable good gap. A useful first TTG variation.","중앙 트리플로 먼저 진입하고 접근 가능한 굿갭이 하나 이상일 때. 첫 TTG 변형으로 추천."),
    [checkpoint("Middle triple","중앙 트리플","Loot the upper chest group and its four gold blocks.","상단 상자 그룹과 금 4블록을 확보합니다."),
     checkpoint("Bring pigs down","피글린 하강 유도","Use the middle descent to recruit the upper group into the lower route.","중앙 하강 동선으로 상단 피글린을 하부까지 유도합니다."),
     checkpoint("Good gap","굿갭","Choose the gold-bearing gap and contain the combined group.","금이 있는 갭을 골라 합쳐진 피글린을 가둡니다."),
     checkpoint("Trade overlap","거래 병행","Start with the upper gold, then mine lower gold while pigs trade.","상단에서 가져온 금으로 먼저 거래하고 그동안 하부 금을 캡니다.")],
    [pair("The point of TTG is not just to visit both gold locations. It combines the pigs and overlaps the first gold batch with the remainder of mining. Do not finish the whole upper trade and then backtrack through the same triple if the route can gather them into a single lower group.","TTG는 단순히 금 방 두 곳에 들르는 루트가 아닙니다. 피글린을 합치고 첫 금 배치의 거래와 남은 채굴을 병행하는 것이 핵심입니다. 하나의 하부 그룹으로 모을 수 있다면 상단 거래를 전부 끝낸 후 같은 램파트로 되돌아가는 낭비를 줄입니다.")],[BR.middle,BR.strGold]),
   routeB("Side Triple to Gap (Lantern / Single)","Side Triple to Gap (Lantern / Single)","advanced",pair("Start at a left or right triple; middle rampart is lantern/double or single. Read both the middle template and destination gap.","왼쪽 또는 오른쪽 트리플에서 시작하며 중앙 램파트가 랜턴/더블 또는 싱글. 중앙 구조와 목적지 갭을 함께 판별."),
    [checkpoint("Side triple","측면 트리플","Loot four gold blocks and attract the upper pigs.","금 4블록을 캐고 상단 피글린을 유도합니다."),
     checkpoint("Middle template","중앙 구조 판별","Use the left/right × lantern/single matching descent video.","좌/우 × 랜턴/싱글에 일치하는 하강 영상을 적용합니다."),
     checkpoint("Choose gap","굿갭 선택","Get the pigs down to the actual good gap instead of assuming symmetry.","대칭이라 가정하지 말고 실제 굿갭으로 피글린을 내립니다."),
     checkpoint("Funnel & mine","유도·채굴","Feed gold in the shared hole, mine the lower cache, collect.","공통 피글린 홀에 금을 주고 하부 금 채굴 및 아이템 회수를 진행합니다.")],
    [pair("The four combinations do not share one dig pattern. Practice each of L→middle lantern, R→middle lantern, L→middle single, R→middle single. If the middle is blocked by netherrack, inspect the side descent instead of spending the run carving an unknown central route.","네 조합은 하나의 채굴 패턴을 공유하지 않습니다. 왼쪽→중앙 랜턴, 오른쪽→중앙 랜턴, 왼쪽→중앙 싱글, 오른쪽→중앙 싱글을 따로 연습하세요. 중앙이 네더랙에 묻혀 있으면 확인되지 않은 중앙 루트를 오래 파기보다 측면 하강을 확인합니다.")],[BR.leftLantern,BR.rightLantern,BR.leftSingle,BR.rightSingle]),
   routeB("Direct side / Beef Salad / Hourglass","Direct Side / Beef Salad / Hourglass","advanced",pair("A side triple with a usable direct gap, or a bad near gap and good opposite gap requiring a pivot.","측면 트리플에서 바로 굿갭 접근이 가능하거나 가까운 갭이 배드갭이고 반대편 굿갭으로 전환해야 할 때."),
    [checkpoint("Read near gap","가까운 갭 판별","Confirm near good or near bad before the long descent.","긴 하강 전에 가까운 쪽이 굿갭인지 배드갭인지 확인합니다."),
     checkpoint("Direct / pivot","직행·전환","Use direct left/right setup if applicable; Hourglass redirects from bad to good.","가능하면 좌·우 직행 셋업, 배드갭에서 굿갭으로는 Hourglass 변형을 적용합니다."),
     checkpoint("Funnel","피글린 유도","Beef Salad is a documented auto-funnel hole option, not extra gold by itself.","Beef Salad는 자동 유도 피글린 홀 셋업이지 별도 금 공급원이 아닙니다."),
     checkpoint("Trade","거래","Use the combined group and actual gap gold; leave once inventory is ready.","합쳐진 피글린과 실제 갭 금을 활용하고 자원이 충분하면 리브합니다.")],
    [pair("A classic Hourglass example starts from a left triple, finds the adjacent gap bad and reroutes to the right good gap. Do not treat this as a simple mirror of every right-side route. Memorize the documented transition before attempting it in a buried bastion.","대표적인 Hourglass는 왼쪽 트리플에서 가까운 갭이 배드인 경우 오른쪽 굿갭으로 전환하는 루트입니다. 모든 오른쪽 라우트의 단순 대칭으로 간주하지 말고 매립된 바스티온에서 시도하기 전에 영상의 전환 동선을 익히세요.")],[BR.leftGood,BR.rightSide,BR.funnel,BR.hourglass])
  ],
  theory:[pair("If both gaps are bad, prioritize actual upper triples/chests. If no triple is accessible and both gaps lack gold, there is no normal TTG cache: inspect alternate chest loot and accessible gold, then reassess the run. Buried triple orientation can be distinguished with practiced chunk-border/template cues, but do not infer left/right from the gold pocket alone.","두 갭이 모두 배드라면 실제 상단 트리플·상자를 우선합니다. 접근 가능한 트리플도 없고 두 갭에 금도 없다면 정상 TTG 금 방이 없는 경우입니다. 대체 상자 루팅과 접근 가능한 금을 확인하고 런을 재판단합니다. 매립된 트리플의 방향은 연습한 청크 경계·구조 단서로 확인할 수 있으나 금 방 하나만 보고 좌·우를 단정할 수 없습니다.")]
 },
 {
  id:"bastion-treasure",title:pair("Treasure bastion routes","트레저 바스티온 라우팅"),
  desc:pair("Safe Boomer as the modern default, advanced Boomer and situational lower-gold approaches.","현대 기본 라우트 Safe Boomer와 고급 Boomer, 상황별 하부 금 루트를 정리합니다."),
  prep:pair("Iron pickaxe, food, blocks and optional gold armor. Check bridge gold, both ramparts, lava in the atrium, and the exit before entering. If considering lower loot, keep Fire Resistance available where possible.","철 곡괭이·음식·블록·가능하면 금 방어구. 진입 전에 다리 금, 두 램파트, 중앙 공간 용암과 리브 방향을 확인하세요. 하부 루팅을 고려한다면 가능하면 화저를 준비합니다."),
  landmarks:pair("The huge treasure chamber is the identifying silhouette, but normal fast routes trade in the ramparts rather than rushing the floor. The connector bridge has two gold blocks in the standard layout. Both ramparts have upper and lower rooms, chests and concealed gold; upper pocket generation varies. The bottom chamber is another source of loot, with lava and a magma cube spawner.","거대한 중앙 트레저 공간이 판별 단서지만 일반적인 빠른 라우트는 하부로 바로 뛰어드는 대신 램파트에서 거래합니다. 기본 연결 다리에는 금 2블록이 있습니다. 두 램파트 각각 상·하단 방, 상자, 숨은 금이 있고 상단 금 생성은 달라집니다. 트레저 하부에는 추가 루팅 아이템, 용암과 마그마 큐브 스포너가 있습니다."),
  reference:["treasure2026","treasure2026b","treasureClassic","treasureLandmarks","treasureChoices","bastionRoutes"],
  routes:[
   routeB("Safe Boomer","Safe Boomer","core",pair("The recommended modern default for normal treasure entries; prioritize controllable piglin movement.","일반 트레저 진입의 현대 기본 추천 라우트. 피글린 제어를 우선."),
    [checkpoint("Bridge gold","다리 금","Locate initial bridge gold; use available ingots to manage the first pigs.","다리 금 위치를 확인하고 주괴로 첫 피글린 어그로를 관리합니다."),
     checkpoint("Connect ramparts","램파트 연결","Create the protected connection in the demonstrated order.","영상 순서대로 보호된 램파트 연결부를 만듭니다."),
     checkpoint("Boomer hole","Boomer 피글린 홀","Direct pigs from accessible rooms into the shared trade point.","접근 가능한 방의 피글린을 공통 거래 지점으로 유도합니다."),
     checkpoint("Gold / chests","금·상자","Mine the hidden rampart pockets and loot chests while pigs trade.","거래 중 램파트 숨은 금을 채굴하고 상자를 루팅합니다.")],
    [pair("Safe Boomer uses the connected ramparts and protected containment to reduce exposed piglin interactions. The 2026 tutorial focuses on this route; the separate HiTrippy chapter shows its specific block breaks. Learn the ordering of connection, containment, and gold exposure from those demonstrations.","Safe Boomer는 두 램파트의 연결과 보호된 피글린 홀을 이용해 노출된 상태의 피글린 접촉을 줄이는 루트입니다. 2026년 가이드는 이 라우트를 중심으로 설명하며 HiTrippy의 별도 챕터에 정확한 채굴 블록이 나옵니다. 영상에서 연결·가두기·금 노출 순서를 익히세요."),
     pair("Do not count random upper gold before exposing the pocket. When combined gold and chests meet your inventory budget, skip the main treasure floor and look for the fortress during the trade window.","금 방을 열기 전에 생성이 랜덤인 상단 금을 확정 수량으로 계산하지 마세요. 금과 상자 루팅으로 요구량이 충족되면 트레저 하부는 생략하고 거래 시간에 네더요새 방향을 확인합니다.")],[BR.safe,BR.safeAlt,BR.blockBreaks,BR.findFort]),
   routeB("Boomer (advanced)","Boomer (고급)","advanced",pair("Same overall rampart economy, but confident timing and an unobstructed connection permit faster handling.","같은 램파트 금 공급원이나 숙련된 타이밍과 막히지 않은 연결로 더 빠른 유도가 가능한 경우."),
    [checkpoint("Read first pigs","첫 피글린 확인","Use the bridge-gold opening with the advanced timing.","다리 금 확보와 함께 고급 변형 타이밍을 적용합니다."),
     checkpoint("Quick link","빠른 연결","Use the exact advanced connection rather than improvising an exposed shortcut.","노출된 임의 지름길 대신 고급 변형의 연결부를 사용합니다."),
     checkpoint("Combined pigs","피글린 합치기","Contain the group before committing to the remaining mining.","남은 금 채굴 전에 합쳐진 그룹을 가둡니다."),
     checkpoint("Trade overlap","거래 병행","Feed gold promptly and loot the remaining rooms.","금 주괴를 빠르게 주고 남은 방을 루팅합니다.")],
    [pair("Advanced Boomer is a variant of the same strategy, not a different gold source. A crowd blocking the connection, missing distraction gold or an unfavorable lava opening is a reason to use Safe Boomer. Learn the exact faster sequence from the advanced chapter separately.","Advanced Boomer는 같은 전략의 변형이며 별도 금 공급원은 아닙니다. 연결부를 피글린이 막거나 어그로 대응용 금이 없고 용암 진입이 불리하면 Safe Boomer로 전환합니다. 정확한 빠른 동선은 고급 챕터에서 별도로 익힙니다.")],[BR.boomer,BR.safe]),
   routeB("TwagZ (alternate entry)","TwagZ (대체 진입)","situational",pair("An older documented alternative when the usual bridge-gold opening is compromised. Not the normal 2026 recommendation.","일반 다리 금 진입이 어려운 경우의 과거 대체 라우트. 2026년 기본 추천은 아님."),
    [checkpoint("Read alternate","대체 접근 확인","Check other rampart access rather than force the unavailable bridge opening.","불가능한 다리 진입을 강행하지 말고 다른 램파트 접근을 확인합니다."),
     checkpoint("TwagZ route","TwagZ 동선","Use the alternate demonstration's entry and gather available gold.","대체 영상의 진입을 적용해 확보 가능한 금을 모읍니다."),
     checkpoint("Protected trades","피글린 홀 거래","Contain pigs and use the rampart loot rather than entering the bottom blindly.","피글린을 가두고 하부에 무작정 진입하기보다 램파트를 루팅합니다."),
     checkpoint("Reassess","재판단","If a modern Safe Boomer entry becomes viable, use that instead.","현대 Safe Boomer 진입이 가능해지면 그쪽을 사용합니다.")],
    [pair("The 2024 chapter is explicitly superseded by the 2026 tutorial. TwagZ remains useful as a reference for alternate access, for example if bridge gold has been lost; don't practice it as the sole treasure route.","2024년 영상은 2026년 가이드로 대체됐다고 명시되어 있습니다. TwagZ는 다리 금을 잃었을 때 등 대체 진입 참고용이며 트레저의 유일한 라우트로 연습하지 않습니다.")],[BR.twagz,BR.safe]),
   routeB("Bottom treasure / pearl hang","하부 트레저·펄행","advanced",pair("A recovery or additional loot option after insufficient rampart trades; only when a real safe landing and exit exist.","램파트 거래 후 부족한 아이템을 해결하는 리커버리·추가 루팅. 안전한 착지·탈출로가 실제로 있을 때만."),
    [checkpoint("Check deficit","부족분 확인","Decide what additional loot would solve the run's inventory problem.","부족한 인벤토리를 해결할 추가 루팅 목표를 결정합니다."),
     checkpoint("Read bottom","하부 확인","Locate lava, magma cube spawner, safe ledges and exit before descending.","하강 전 용암, 마그마 큐브 스포너, 안전한 발판 및 탈출로를 확인합니다."),
     checkpoint("Pearl hang / loot","펄행·루팅","Use the practiced pearl-hang/bottom demonstration only if the geometry matches.","지형이 연습한 조건과 맞을 때만 펄행·하부 루팅 영상의 기술을 적용합니다."),
     checkpoint("Return","복귀","Return to a protected trade or exit toward the fortress; skip unnecessary loot.","보호된 거래 위치로 복귀하거나 네더요새로 리브하고 불필요한 루팅은 생략합니다.")],
    [pair("This is an additional loot option, not a substitute for a standard rampart trade route. Lava-filled variants need their dedicated adaptation; missing health, fire resistance or a safe exit is a reason to stay above. The pearl-hang technique and exact landing are shown in the linked demonstration, not inferred here.","이는 추가 루팅 옵션으로 정상 램파트 거래 라우트의 대체가 아닙니다. 용암에 잠긴 변형은 전용 대응을 적용하며 체력·화저·안전한 탈출로가 부족하다면 상단에 남습니다. 정확한 펄행 기술 및 착지 지점은 연결 영상에 있으며 여기에서 추측하지 않습니다.")],[BR.bottom,BR.lavaTreasure])
  ],
  theory:[pair("Treasure has substantially less route-family variety than Stables. Recent community recommendations revolve around Safe Boomer with execution or entry variants. Treat historical routes and lower-treasure loot as alternatives for specific conditions, not an artificial list of equally fast routes.","트레저에는 스테이블만큼 다양한 독립 라우트가 존재하지 않습니다. 최근 커뮤니티 추천은 Safe Boomer를 중심으로 실행 및 진입 변형을 적용합니다. 과거 루트와 하부 트레저 루팅은 특수 조건의 대안이지 모두 같은 속도의 루트라는 뜻은 아닙니다.")]
 }
];

/* Route information is presented before theory; each named route is a separate
 * tutorial checkpoint group, searchable by the original English name in both locales. */
const bastionLevel=(level,ko)=>({core:ko?"기본":"Core",advanced:ko?"고급":"Advanced",situational:ko?"상황별":"Situational"})[level];
const bastionScope=pair("These are route selection and execution checkpoints, based on published guides and written landmark/route discussions. The diagrams are schematic sequences, not exact block maps; use the linked timestamped demonstration for the precise dig, jump and hole placements. Video chapter labels were checked, but footage was not replay-tested in Minecraft.","공개 가이드의 챕터와 구조·라우트 설명을 바탕으로 선택 조건 및 실행 체크포인트를 정리했습니다. 도해는 실제 블록 지도가 아닌 순서 개략도이며 정확한 채굴·점프·피글린 홀 블록 배치는 연결된 영상에서 확인합니다. 영상 챕터는 확인했으나 실제 마인크래프트에서 재현 테스트한 것은 아닙니다.");
for(const guide of BASTION_GUIDES){
  const sections=guide.routes.map(r=>S(r.name[0]+" — execution notes",r.name[1]+" — 실행 팁",r.notes));
  sections.push(S("Layout and mechanics notes","구조 및 메커니즘",guide.theory));
  sections.push(S("Verification and practice","검증 범위와 연습",[
    bastionScope,
    pair("Install Llama's Bastion Practice in Java 1.16.1. First repeat one viable route on an intact structure, then force different ramparts, lava and buried access. Record time to first contained piglins, time to first trade, leave inventory and failures. Change entry direction and learn one documented pivot for each bad template.","Java 1.16.1 Llama's Bastion Practice로 먼저 온전한 구조에서 라우트를 반복하고 이후 램파트 구성·용암·매립 접근을 바꿔 연습합니다. 처음 피글린을 모은 시각, 첫 거래 시각, 리브 인벤토리 및 실패를 기록하세요. 진입 방향을 바꿔 각 불리한 구조에 맞는 문서화된 전환 라우트 하나씩을 익힙니다.")
  ]));
  const refs=[...new Set([...guide.reference,...guide.routes.flatMap(r=>r.links),"bastionIdentify","bastionPractice","bastionGeometry"])];
  const article=A(guide.id,"nether","intermediate",...guide.title,...guide.desc,sections,refs);
  const after=ARTICLES.findIndex(a=>a.id==="bastions")+1+BASTION_GUIDES.indexOf(guide);
  ARTICLES.splice(after,0,article);
  const firstRefs=guide.id==="bastion-stables"?[BR.strRampart,BR.strGap]:guide.id==="bastion-treasure"?[BR.treasureGold,BR.treasureEntry]:[guide.reference[0]];
  PRACTICAL_GUIDES[guide.id]=pg(guide.prep,[
    ps("Read the layout and choose a route","구조 판별 및 라우트 선택",...guide.landmarks,["bastion-guide:landmarks","bastion-guide:choose"],firstRefs),
    ...guide.routes.map((r,i)=>ps(r.name[0]+" · "+bastionLevel(r.level,false),r.name[1]+" · "+bastionLevel(r.level,true),...r.entry,["bastion-guide:"+i],r.links)),
    ps("Trade, verify inventory and leave","거래·인벤토리 확인 후 리브","Check the actual deficits before mining another pocket. Let contained adults barter while you loot, craft and plan your fortress exit. No route guarantees sufficient items.","추가 금 방을 캐기 전에 실제 부족분을 확인합니다. 가둔 성체 피글린이 거래하는 동안 루팅·제작·네더요새 이동을 준비하세요. 어느 라우트도 충분한 아이템을 보장하지 않습니다.",["bastion-process"],["article:barters","bastionPractice"])
  ],guide.routes.map((_,i)=>i),[guide.routes.length,guide.routes.length+1]);
}
const bastionOverview=ARTICLES.find(a=>a.id==="bastions");
bastionOverview.descEn="Identify all four bastions, choose a route by their shape and entry, and learn the common trading workflow.";
bastionOverview.descKo="네 가지 바스티온 유형을 판별하고 구조·진입에 맞는 라우트와 공통 거래 절차를 익힙니다.";
bastionOverview.sources=[...new Set([...bastionOverview.sources,"bastionIdentify","bastionRoutes","bastionPractice","bridge2026","housing2026","stables2026","treasure2026"])];
const bg=PRACTICAL_GUIDES.bastions;
bg.steps.splice(1,0,ps("Choose your type-specific route","유형별 라우트 선택","Select a guide by the bastion's main shape. Then identify the entry height, rampart chests, gaps, lava and usable piglins. Do not force one route on all generations.","바스티온 주요 구조로 유형별 가이드를 선택한 뒤 진입 높이·램파트 상자·갭·용암·피글린을 확인합니다. 모든 생성 형태에 라우트 하나를 강요하지 않습니다.",["bastion-guide:index"],[]));
bg.steps[2].links=["bastionRoutes","bastionPractice"];

/* HTML diagrams use semantic ordered checkpoints and responsive existing wiki
 * styles so text remains readable on a phone. No fictitious scale/layout. */
function renderBastionGuideVisual(key,a,ko,esc){
  const v=ko?1:0,L=(en,kr)=>ko?kr:en;
  const fig=(title,note,body)=>'<figure class="pg-figure bastion-route-figure"><figcaption><strong>'+esc(title)+'</strong><span>'+esc(note)+'</span></figcaption>'+body+'</figure>';
  const scope=L("Landmark sequence, not a fixed block-by-block map. Follow the linked video chapter for exact placements.","주요 지점의 순서 개략도입니다. 정확한 블록 배치는 해당 영상 챕터를 참고하세요.");
  if(key==="bastion-guide:index"){
    const summary=[
      pair("DK · Cracksmoker · Soog","DK · Cracksmoker · Soog"),
      pair("Manhunt · Topdown · Lava variants","Manhunt · Topdown · 용암 변형"),
      pair("Good Gap · Double Triple · Triple to Gap · Hourglass","Good Gap · Double Triple · Triple to Gap · Hourglass"),
      pair("Safe Boomer · Advanced Boomer · bottom loot","Safe Boomer · Advanced Boomer · 하부 루팅")
    ];
    return fig(L("Route guides by layout","유형별 라우트 가이드"),L("Open the guide that matches your bastion.","현재 바스티온 유형에 해당하는 문서를 엽니다."),'<div class="bastion-route-index">'+BASTION_GUIDES.map((g,i)=>'<a href="#article/'+esc(g.id)+'"><strong>'+esc(g.title[v])+'</strong><span>'+esc(summary[i][v])+'</span><span class="bastion-route-open" aria-hidden="true">↗</span></a>').join("")+'</div>');
  }
  const data=BASTION_GUIDES.find(g=>g.id===a.id);
  if(!data)return "";
  if(key==="bastion-guide:landmarks"){
    const col={bg:"#111c1b",panel:"#263833",edge:"#59766b",text:"#eaf3ec",muted:"#b1c7bc",gold:"#ffd28b",purple:"#bc9af6",red:"#f4a79e"};
    const t=(x,y,text,size=13,fill=col.text)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="'+fill+'">'+esc(text)+'</text>';
    const box=(x,y,w,h,fill=col.panel,stroke=col.edge)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.4"/>';
    const line=(x1,y1,x2,y2,dash=false)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col.muted+'" stroke-width="1.5" '+(dash?'stroke-dasharray="5 4"':'')+'/>';
    const node=(x,y,w,h,title,sub,stroke=col.edge)=>box(x,y,w,h,col.panel,stroke)+t(x+w/2,y+h/2+(sub?-2:5),title,14)+(sub?t(x+w/2,y+h/2+16,sub,11,stroke===col.gold?col.gold:col.muted):"");
    let g="",note="",h=234;
    if(a.id==="bastion-bridge"){
      g+=line(141,81,280,100)+line(419,81,280,100)+line(280,122,280,158);
      g+=node(60,20,162,65,L("Left rampart","왼쪽 램파트"),L("Triple / single","트리플 / 싱글"));
      g+=node(338,20,162,65,L("Right rampart","오른쪽 램파트"),L("Triple / single","트리플 / 싱글"));
      g+=node(207,91,146,36,L("Bridge","다리"),"");
      g+=node(196,157,168,54,L("Chalice","챌리스"),L("16 gold blocks","금 16블록"),col.gold);
      note=L("Read left/right from the chalice-facing approach. Both rampart types are variable.","챌리스 쪽에서 램파트를 바라보는 기준. 양쪽 램파트 유형은 달라집니다.");
    }else if(a.id==="bastion-housing"){
      g+=line(152,70,152,164,true)+line(408,70,408,164,true)+line(280,119,280,157);
      g+=node(69,17,166,54,L("Upper rampart","상단 램파트"),L("Left chest group","왼쪽 상자 그룹"));
      g+=node(325,17,166,54,L("Upper rampart","상단 램파트"),L("Right triple","오른쪽 트리플"));
      g+=node(213,80,134,47,L("Middle gold","중간 금 방"),L("3 blocks","3블록"),col.gold);
      g+=node(213,155,134,58,L("Main gold","메인 금 방"),L("9 blocks","9블록"),col.gold);
      g+=node(17,155,173,58,L("Courtyard","중앙 마당"),L("Central chest","중앙 상자"));
      g+=node(370,155,173,58,L("Lower rampart","하단 램파트"),L("Double chest","더블 상자"));
      g+=line(190,184,213,184)+line(347,184,370,184);
      note=L("Relative levels and landmarks only: not the precise wall cuts or side of an entry.","상대적인 높이와 주요 지점만 표시합니다. 정확한 채굴 지점 또는 진입 방향은 아닙니다.");
    }else if(a.id==="bastion-stables"){
      g+=line(102,80,165,163,true)+line(280,80,165,163,true)+line(280,80,395,163,true)+line(458,80,395,163,true);
      g+=node(18,20,168,59,L("Left rampart","왼쪽 램파트"),L("Triple / lantern / single","트리플 / 랜턴 / 싱글"));
      g+=node(196,20,168,59,L("Middle rampart","중앙 램파트"),L("Triple / lantern / single","트리플 / 랜턴 / 싱글"));
      g+=node(374,20,168,59,L("Right rampart","오른쪽 램파트"),L("Triple / lantern / single","트리플 / 랜턴 / 싱글"));
      g+=t(280,13,L("Triple: 4 gold underneath","트리플 아래: 금 4블록"),11,col.gold);
      g+=node(72,158,186,56,L("Left gap","왼쪽 갭"),L("Good or bad","굿갭 또는 배드갭"));
      g+=node(302,158,186,56,L("Right gap","오른쪽 갭"),L("Good or bad","굿갭 또는 배드갭"));
      note=L("Dashed links show the gap-side decisions, not physical passages. Each side can roll good or bad.","점선은 갭 선택 관계이며 실제 통로가 아닙니다. 양쪽은 각각 굿갭 또는 배드갭이 될 수 있습니다.");
    }else{
      g+=line(159,80,280,107)+line(401,80,280,107)+line(280,141,280,161);
      g+=node(65,19,188,60,L("Left rampart","왼쪽 램파트"),L("Upper / lower gold & chests","상·하단 금·상자"),col.gold);
      g+=node(307,19,188,60,L("Right rampart","오른쪽 램파트"),L("Upper / lower gold & chests","상·하단 금·상자"),col.gold);
      g+=node(192,99,176,43,L("Connector bridge","연결 다리"),L("2 gold blocks","금 2블록"),col.gold);
      g+=node(151,162,258,54,L("Lower treasure room","트레저 하부"),L("Lava / magma-cube spawner","용암 / 마그마 큐브 스포너"),col.red);
      note=L("Normal Boomer routes focus on the ramparts. The bottom is optional and has its own hazards.","일반 Boomer 라우트는 램파트 중심입니다. 하부는 별도 위험이 있는 선택 사항입니다.");
    }
    return fig(L("Landmark map","구조·금 위치 개념도"),note,'<div class="pg-visual"><svg class="pg-svg" role="img" aria-label="'+esc(L("Bastion landmark relationships, schematic","바스티온 주요 지점의 관계 개략도"))+'" viewBox="0 0 560 '+h+'" xmlns="http://www.w3.org/2000/svg"><rect width="560" height="'+h+'" rx="8" fill="'+col.bg+'"/><g font-family="system-ui,sans-serif">'+g+'</g></svg></div>');
  }
  if(key==="bastion-guide:choose"){
    return fig(L("Route selection at a glance","라우트 선택표"),L("Start with a core route; learn the alternatives after the basic containment is consistent.","기본 라우트의 피글린 홀 셋업을 안정화한 뒤 대체 라우트에 익숙해지세요."),'<div class="pg-table-scroll"><table class="pg-table bastion-choice-table"><thead><tr><th scope="col">'+L("Route","라우트")+'</th><th scope="col">'+L("When to use","선택 조건")+'</th></tr></thead><tbody>'+data.routes.map((r,i)=>'<tr><th scope="row"><a href="#tutorial-step-'+(i+2)+'" data-scroll="tutorial-step-'+(i+2)+'">'+esc(r.name[v])+'</a><span class="br-tier '+r.level+'">'+esc(bastionLevel(r.level,ko))+'</span></th><td>'+esc(r.entry[v])+'</td></tr>').join("")+'</tbody></table></div>');
  }
  const r=data.routes[Number(key.split(":")[1])];
  if(!r)return "";
  const nodes=r.checkpoints.map((c,i)=>'<li class="br-checkpoint"><span class="br-checkpoint-num" aria-hidden="true">'+(i+1)+'</span><div><strong>'+esc(c[0][v])+'</strong><span>'+esc(c[1][v])+'</span></div></li>').join("");
  return fig(L("Route checkpoints","라우트 실행 순서"),scope,'<ol class="br-checkpoints">'+nodes+'</ol>');
}
