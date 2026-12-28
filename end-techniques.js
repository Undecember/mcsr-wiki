/* End fight follow-ups: source-checked Java 1.16.1 mechanics and community execution guides.
 * Updated December 2026. The drill suggestions are editorial, not measured game benchmarks. */
Object.assign(SOURCES, {
  landingCode: code161("DragonLandingApproachPhase — approach direction", "world/entity/boss/enderdragon/phases/DragonLandingApproachPhase"),
  dragonSittingCode: code161("AbstractDragonSittingPhase — arrow immunity", "world/entity/boss/enderdragon/phases/AbstractDragonSittingPhase"),
  dragonTakeoffCode: code161("DragonTakeoffPhase — transition from sitting", "world/entity/boss/enderdragon/phases/DragonTakeoffPhase"),
  arrowCode: code161("AbstractArrow — velocity-based damage", "world/entity/projectile/AbstractArrow"),
  bowCode: code161("BowItem — draw power and release", "world/item/BowItem"),
  weaponsCode: code161("Items — weapon attack attributes", "world/item/Items"),
  halfbowCommunity: ["Half-bow routing and perch positioning — community discussion (Aug 2026)", "https://www.reddit.com/r/MinecraftSpeedrun/comments/1vg06d9/beginner_in_need_of_advice_on_the_end_split_on/"],
  halfbowTradeoff: ["Half-bow versus waiting — community discussion (Feb 2026)", "https://www.reddit.com/r/MinecraftSpeedrun/comments/1r3ppwi/help_fort_to_end_split/"],
  halfbowDemo: ["One-cycle / half-bow demonstration — redibanMCSR (Feb 2026)", "https://www.youtube.com/watch?v=UsnOG-MbaXs"],
  damageless: ["Damageless Oneshot Tutorial (MCSR Ranked) — emnerson2 & thecamo6 (Jul 2026)", "https://www.youtube.com/watch?v=R3iebSGQPkU"],
  jumpshot: ["Jumpshot setup — thecamo6", "https://www.youtube.com/watch?v=bEoFqxD3wWM"],
  shotCorrections: ["TurtleMCSR — Dec 7 correction, hit counts & troubleshooting (old top-obsidian setup superseded)", "https://www.youtube.com/watch?v=6DLoZLNE_xc"],
  lagFix: ["OneShotLagFix — RedLime (check category rules before use)", "https://github.com/RedLime/OneShotLagFix"],
  mpk: ["MiniPracticeKit — Knawk", "https://github.com/Knawk/mc-MiniPracticeKit"]
});
const halfBowArticle = A("half-bow","end","intermediate","Half-bow","하프보우",
  "Destroy accessible crystals, shorten the wait for a perch, and transition to the planned finish.",
  "접근하기 쉬운 크리스탈을 파괴해 착지 대기 시간을 줄이고 원사이클 또는 원샷으로 이어갑니다.",[
  ["When to attempt","시도 조건",[
    "Half-bow is a selective crystal clear during the wait for a natural perch. It is not a mandatory stage, nor does the name mean exactly five crystals. After a skipped or failed zero-cycle / Mint Zero, it is useful when you have a bow, enough arrows, and no imminent perch.",
    "A practical objective is about 7–8 destroyed crystals if they are easy to hit. Stop earlier if several shots miss, you are losing health, the dragon starts landing, or your finish would be delayed. If planning a one-shot, reserve at least one usable arrow (preferably extras); keep explosives for the one-cycle if that is your finish.",
    "Skip half-bow on a good immediate perch, when a viable early kill is still available, or when building a shooting position and clearing crystals is slower than simply waiting. It trades active execution time for better odds at later landing decisions; it is not guaranteed to save time."
  ],[
    "하프보우는 자연 착지를 기다리는 동안 크리스탈 일부를 선택적으로 파괴하는 전략입니다. 반드시 수행하는 단계도 아니며, 정확히 5개를 부숴야 하는 것도 아닙니다. 제로사이클·민트제로를 포기했거나 실패한 뒤 활과 화살이 충분하고 곧 착지할 상황이 아닐 때 유용합니다.",
    "맞히기 쉬운 크리스탈 위주로 약 7~8개를 파괴하는 것이 실전 목표입니다. 여러 발을 놓치거나 체력이 떨어지거나 드래곤이 착지를 시작하면 목표 개수에 집착하지 말고 중단합니다. 원샷 예정이라면 최소 화살 1개(가급적 여분)를 남기고, 원사이클 예정이라면 마무리용 폭발물을 보존합니다.",
    "빠른 착지가 이미 나왔거나 초기 처치 기회가 남아 있거나, 사격 지점 구축과 크리스탈 파괴에 드는 시간이 기다리는 것보다 길 것 같다면 생략합니다. 사격에 시간을 투자해 이후 착지 확률을 높이는 전략이지, 무조건 시간을 절약하는 전략은 아닙니다."
  ]],
  ["Why it works in 1.16.1","1.16.1 착지 확률 메커니즘",[
    "DragonHoldingPatternPhase.findNewTarget attempts a transition to LANDING_APPROACH when its current path is complete. The first roll is a uniform integer in [0, n+2], with landing on zero, where n is the live-crystal count tracked by EndDragonFight. The conditional landing probability is 1/(n+3).",
    "Examples (crystals remaining → chance per eligible decision): 10 → 7.7%; 5 → 12.5%; 3 → 16.7%; 2 → 20%; 1 → 25%; 0 → 33.3%. These are not chances per second, tick, tower or arrow. The dragon must actually reach that holding-pattern decision.",
    "Crystal destruction updates the fight's crystal count and can switch a holding-pattern dragon straight into STRAFE_PLAYER if an eligible player is attributed to the destruction. It may therefore make the dragon strafe before the next landing roll. Clearing crystals rapidly, then stopping, is preferable to repeatedly interrupting the fight for one awkward crystal.",
    "With no crystals remaining, closest-node selection and pathfinding exclude the outer 12 nodes; the dragon also loses crystal healing. At one or more crystals, these nodes remain eligible. Clearing every crystal is a different routing choice, not required for half-bow."
  ],[
    "DragonHoldingPatternPhase.findNewTarget는 현재 경로가 끝났을 때 LANDING_APPROACH 전환을 시도합니다. EndDragonFight가 추적하는 생존 크리스탈 개수를 n이라 하면 0부터 n+2까지 균등하게 정수를 뽑아 0일 때 착지 경로로 전환합니다. 따라서 해당 판단 시점의 착지 확률은 1/(n+3)입니다.",
    "예시(남은 크리스탈 수 → 착지 판단 1회당 확률): 10개 → 7.7%, 5개 → 12.5%, 3개 → 16.7%, 2개 → 20%, 1개 → 25%, 0개 → 33.3%. 초당·틱당·타워당·화살당 확률이 아닙니다. 홀딩 패턴에서 해당 경로 완료 판단에 도달해야 합니다.",
    "크리스탈을 파괴하면 전투 관리 객체가 개수를 갱신하며, 홀딩 패턴 중 유효한 플레이어에 의한 파괴라면 드래곤이 즉시 STRAFE_PLAYER로 전환할 수 있습니다. 따라서 다음 착지 판단 전에 스트레이프가 발생할 수 있습니다. 까다로운 크리스탈 하나에 시간을 쓰며 계속 전투를 끊기보다는 빠르게 파괴한 뒤 사격을 중단합니다.",
    "크리스탈이 0개가 되면 최근접 노드 탐색과 경로 탐색에서 바깥쪽 12개 노드가 제외되고 크리스탈 회복도 사라집니다. 1개 이상 남아 있으면 해당 노드를 사용할 수 있습니다. 전부 파괴하는 것은 별개의 라우팅 선택이며 하프보우의 필수 조건은 아닙니다."
  ]],
  ["Shooting setup and route","사격 셋업 및 라우팅",[
    "Move toward the fountain while tracking the dragon. Choose a clear shooting position near it. If terrain or tower occlusion is awkward, build a short pillar with disposable blocks to improve your angle and visibility. Do not climb the tall towers or use a pearl for each crystal merely to reach the target count.",
    "Use a consistent sweep around the island: fully draw the bow, lead the arrow upward for distance and height, and verify each crystal actually exploded before counting it. Prioritize exposed, low and unobstructed crystals; aim higher as necessary. Leave iron-bar cages and poor-angle crystals for later unless you have an easy opening.",
    "Avoid breath clouds and fireballs; move or leave the pillar if a strafe threatens it. If a crystal does not break, adjust your elevation and aim once; then switch targets. Count live crystals rather than arrows fired. A failed shot still costs time and ammunition."
  ],[
    "드래곤의 움직임을 확인하면서 둥지 쪽으로 이동합니다. 둥지 주변에서 시야가 트인 사격 지점을 선택하고, 지형이나 타워 때문에 시야가 가려진다면 일반 블록으로 몇 칸 올라가 각도를 확보합니다. 목표 개수를 채우기 위해 높은 타워를 직접 오르거나 크리스탈마다 진주를 쓰지 않습니다.",
    "섬을 한 방향으로 훑으면서 활을 완전히 당겨 쏘고, 거리와 높이에 맞게 조준점을 올립니다. 크리스탈 폭발을 확인한 뒤 개수를 셉니다. 노출되어 있고 낮거나 장애물이 없는 크리스탈을 우선하며, 철창으로 막힌 크리스탈이나 각도가 나쁜 것은 쉽게 맞힐 수 있는 틈이 없다면 남깁니다.",
    "브레스와 파이어볼 위치를 확인하며 스트레이프가 사격 지점을 위협하면 이동하거나 기둥에서 내려옵니다. 한 발이 빗나갔다면 높이·조준점을 한 번 조정하고 그래도 어렵다면 다음 대상으로 넘어갑니다. 발사 수가 아니라 실제로 파괴된 크리스탈을 셉니다."
  ]],
  ["Waiting position and finishing direction","대기 위치와 착지 방향",[
    "After the shooting phase, prepare the one-cycle shield block or the chosen one-shot setup, then move away from the fountain along the intended axis. Keep a spare pearl in a hotbar slot if health and supply allow; otherwise use a reachable running route.",
    "Position influences the strafe roll, not the direct 1/(n+3) landing roll. The first strafe check after a failed landing roll becomes less likely with increased distance from the fountain (distance squared divided by 512, then converted to an integer); a second crystal-dependent strafe roll remains. Moving farther does not directly multiply the landing chance.",
    "In DragonLandingApproachPhase, the target approach node is selected near the point opposite the nearest eligible player's horizontal direction from the origin, approximately 40 blocks out at Y=105. Waiting north (negative Z) therefore favors a southern approach, and waiting south favors a northern approach. Terrain, current node and dragon movement prevent a guaranteed exact heading. For one-cycle, align your shield block with the expected perch axis.",
    "As soon as the dragon commits to its approach toward the fountain, stop shooting and return in time to perform your finish. Judge the landing approach from movement, not solely from a hitbox or a single downward turn."
  ],[
    "사격을 마친 후 원사이클 실드 블록 또는 선택한 원샷 셋업을 준비하고, 원하는 축을 따라 둥지에서 멀어져 대기합니다. 체력과 진주가 충분하다면 복귀용 진주를 핫바에 남겨 두고, 부족하다면 달려서 돌아올 수 있는 루트를 택합니다.",
    "대기 위치는 1/(n+3)의 착지 확률 자체가 아니라 스트레이프 판단에 영향을 줍니다. 착지 추첨에 실패한 경우 둥지에서 멀어질수록 첫 번째 스트레이프 추첨 확률이 낮아집니다(거리 제곱을 512로 나눈 값의 정수 부분 사용). 크리스탈 수에 따른 두 번째 스트레이프 추첨은 남습니다. 멀어진다고 착지 확률식 자체가 바뀌지는 않습니다.",
    "DragonLandingApproachPhase는 원점 기준 최근접 유효 플레이어의 수평 방향 반대편 약 40블록, Y=105에 가까운 노드를 착지 접근 목표로 선택합니다. 따라서 북쪽(-Z) 대기는 남쪽 접근을, 남쪽 대기는 북쪽 접근을 유도하는 데 유리합니다. 지형과 현재 노드, 드래곤 움직임 때문에 정확한 방향이 항상 보장되지는 않습니다. 원사이클이라면 예상 착지 축에 실드 블록을 맞춥니다.",
    "드래곤이 둥지로 착지하는 접근 경로에 진입했다면 즉시 사격을 중단하고 마무리 셋업에 늦지 않게 복귀합니다. 단순히 고도가 하락하는 순간이나 히트박스 하나만 보지 말고 전체 이동 경로를 관찰합니다."
  ]],
  ["Practice and recovery","연습과 리커버리",[
    "In a randomized 1.16.1 End practice map, repeat a sweep from the fountain. Track time to the last crystal break, arrows spent, crystals remaining and time to perch separately. Compare against runs where you wait without shooting; do not compare a single lucky instant perch against a single slow half-bow.",
    "Try the same drill after a simulated missed zero-cycle with reduced health and ammunition. Make stopping on a landing cue automatic. A good half-bow leaves you ready to execute the chosen finish rather than stranded high on a pillar."
  ],[
    "1.16.1 랜덤 엔드 연습 맵에서 둥지 주변 사격 루트를 반복합니다. 마지막 크리스탈 파괴까지 걸린 시간, 소비한 화살 수, 남은 크리스탈 개수, 착지까지 걸린 시간을 각각 기록합니다. 사격 없이 대기한 경우와 여러 번 비교하고, 운 좋은 즉시 착지 한 번과 느린 하프보우 한 번만 비교하지 않습니다.",
    "제로사이클 실패 상황을 가정하여 체력과 화살이 부족한 상태에서도 반복합니다. 착지 신호를 확인하면 바로 사격을 멈추는 습관을 들입니다. 좋은 하프보우는 기둥 위에 고립되지 않고 선택한 마무리 전략을 즉시 실행할 수 있는 하프보우입니다."
  ]]
],["holdingCode","dragonCode","fightCode","landingCode","halfbowDemo","halfbowCommunity","halfbowTradeoff","maps"]);

const oneShotArticle = A("one-shot","end","advanced","Damageless one-shot","대미지리스 원샷",
  "Finish with a high-speed arrow using the adaptive quarter-texture-pixel alignment, a properly primed takeoff, and momentum-preserving release.",
  "약 ¼ 텍스처 픽셀의 적응형 정렬과 이륙 유도, 운동량을 보존하는 고속 화살로 드래곤을 처치합니다.",[
  ["When to choose one-shot","시도 조건과 장비",[
    "A damageless one-shot (oneshot) uses the dragon's wing push to give an arrow extreme speed while the dragon transitions out of its sitting phase. It is still a multi-step fight: melee priming, alignment, then the finishing arrow; damageless refers to the player, not to a lack of prior dragon damage.",
    "Choose it before entering the End if explosives are insufficient for your practiced one-cycle, or after a failed zero-cycle / Mint Zero leaves too few explosives. It is also a useful option at low health, if you can reach the fountain and perform the setup without taking contact, breath or fall damage. If you have a secure early kill or a well-practiced one-cycle with sufficient explosives and health, that may be faster.",
    "Minimum for the general jumpshot: a normal bow, at least one shootable arrow, a melee weapon, and blocks to climb onto the fountain. Extra arrows let you repeat a missed final shot; reserve them when half-bowing. A water bucket or boat is valuable recovery equipment. Do not substitute a crossbow for the bow in the shot sequence.",
    "Version scope: Java 1.16.1. The modern tutorial timings are principally shown in MCSR Ranked with OneShotLagFix enabled. Vanilla RSG can behave differently without that fix; test in the same environment as your real run and follow the applicable rules. The project uses its newly developed adaptive quarter-pixel alignment; ordinary jumpshot is the default, with a delayed extra-block variant for comparison."
  ],[
    "대미지리스 원샷(oneshot)은 드래곤 날개의 넉백으로 화살에 극단적으로 높은 속도를 부여하고, 드래곤이 착지 페이즈에서 벗어나는 순간 처치하는 전략입니다. 실제 과정은 근접 타격으로 대미지를 누적하는 단계, 위치 정렬, 마무리 화살 순서이며, 대미지리스는 플레이어가 대미지를 받지 않는다는 의미이지 드래곤에게 사전 대미지를 주지 않는다는 뜻이 아닙니다.",
    "엔드 입장 전 연습한 원사이클에 필요한 폭발물이 부족하거나, 제로사이클·민트제로 실패로 폭발물이 부족해졌을 때 선택합니다. 체력이 낮아도 접촉·브레스·낙하 대미지 없이 둥지에 도달하고 셋업할 수 있다면 유용합니다. 초기 처치 조건이 좋거나 폭발물과 체력이 충분하고 원사이클에 익숙하다면 그쪽이 더 빠를 수 있습니다.",
    "일반 점프샷의 최소 장비는 일반 활, 발사 가능한 화살 1개 이상, 근접 무기, 둥지 위로 올라가기 위한 블록입니다. 마무리 실패에 대비해 여분의 화살을 준비하고 하프보우 중 남겨 둡니다. 물 양동이나 보트는 리커버리에 유용합니다. 발사 단계에서 활을 쇠뇌로 대체하지 않습니다.",
    "적용 버전은 Java 1.16.1입니다. 최신 튜토리얼의 입력 타이밍은 주로 OneShotLagFix를 켠 MCSR Ranked 환경에서 재현됩니다. 랭크드와 다른 바닐라 RSG에서는 동작 타이밍이 달라질 수 있으므로 실제 런과 동일한 환경에서 연습하고 해당 카테고리의 규칙을 준수합니다. 이 문서는 프로젝트에서 개발한 적응형 ¼픽셀 정렬을 사용하며 일반 점프샷을 기본으로 하고 착지 후 블록 설치 변형을 비교합니다."
  ]],
  ["Why a weak arrow is lethal","1.16.1 메커니즘: 넉백과 화살 대미지",[
    "EnderDragon.knockBack computes the horizontal displacement (dx, dz) from the dragon body hitbox's center to the player and adds 4 × (dx, dz)/(dx² + dz²) to horizontal velocity, with +0.2 vertical velocity per wing push. There is no minimum-distance clamp in this formula. Very close to the body center, the added horizontal velocity can be enormous.",
    "During the sitting phase, the wing push itself does not apply the normal 5-point flying wing damage. The separate head/neck contact check can still deal 10 damage; the dragon's hurt cooldown also gates those contact and push checks. Precise placement and timing matter; damageless is an achievable technique, not unconditional immunity.",
    "Projectile.shootFromRotation adds the shooter's horizontal velocity to the arrow, plus vertical velocity when airborne. AbstractArrow.onHitEntity computes damage from ceil(speed × baseDamage), with base damage 2 for an ordinary unenchanted arrow. The fast arrow can therefore deal far more than a normally drawn bow shot; it does not need a full draw.",
    "AbstractDragonSittingPhase rejects arrow damage, so a fast arrow during sitting is not sufficient. The melee priming and jump-hit timing put the dragon into TAKEOFF as the arrow is released. This is why weapon counts, exact body positioning, minimum bow charge and the phase transition all matter together."
  ],[
    "EnderDragon.knockBack는 드래곤 몸통 히트박스의 중심에서 플레이어까지의 수평 변위 (dx, dz)를 구하고, 수평 속도에 4 × (dx, dz)/(dx² + dz²), 수직 속도에 +0.2를 날개 넉백마다 더합니다. 이 식에는 최소 거리 제한이 없으므로 몸통 중심에 매우 가까우면 수평 속도가 극단적으로 커질 수 있습니다.",
    "착지 페이즈에서는 날개 넉백 자체가 비행 중의 5 대미지를 적용하지 않습니다. 그러나 머리·목 접촉 판정은 별개로 10 대미지를 줄 수 있고, 드래곤의 피격 쿨다운에 따라 넉백 및 접촉 판정이 제한됩니다. 정확한 위치와 입력이 중요하며 대미지리스가 무조건적인 피해 면역을 뜻하지 않습니다.",
    "Projectile.shootFromRotation은 발사자의 수평 속도를 화살에 더하고, 공중 상태라면 수직 속도도 더합니다. AbstractArrow.onHitEntity에서 화살 대미지는 ceil(속력 × 기본 대미지)로 계산되며, 인챈트 없는 일반 화살의 기본 대미지는 2입니다. 따라서 완전히 당긴 활의 일반 화살보다 훨씬 큰 대미지를 약한 차징의 화살로 낼 수 있습니다.",
    "AbstractDragonSittingPhase는 화살 대미지를 무효화하므로 착지 중 고속 화살을 맞히기만 해서는 안 됩니다. 근접 타격으로 대미지를 누적한 뒤 점프 타격과 화살 발사를 맞물리게 해 드래곤이 TAKEOFF로 전환하는 순간을 활용합니다. 무기별 타격 횟수, 중심 정렬, 최소 활 차징, 페이즈 전환이 모두 중요합니다."
  ]],
  ["Prime the dragon's takeoff","이륙 유도를 위한 타격 횟수",[
    "The dragon has 200 HP (100 hearts) at full health. EnderDragon.hurt accumulates actual HP lost during sitting as an integer, truncating fractional damage each time. Only when the counter exceeds 50 (25% of max HP) does it reset and move to TAKEOFF. A head hit uses the full damage; other parts use damage/4 + min(damage, 1). Accumulated sitting damage is not merely the visible health bar.",
    "For an unenchanted weapon, fully cooled noncritical head hits as a starting point: stone / iron / diamond axe (9 damage) = 5 head hits, 45 accumulated; wooden / golden axe (7) = 7 head hits, 49; iron sword (6) = 8 head hits, 48; diamond sword (7) = 7 head hits, 49. Do not accidentally add crits while priming. Swing only after the attack cooldown refills.",
    "The general alignment guide adds a controlled body hit for the 9-damage axe (45 + 3 = 48 sitting damage); an iron sword body hit yields 48 + 2 = 50. The final attack must actually cross the >50 threshold rather than merely reaching it.",
    "Earlier crystal explosions, beds/anchors during a perch, critical hits, partial charge, weapon enchantments, or hitting the wrong part invalidate blind hit counting. Crystal healing can obscure the visible health change but does not subtract from the sitting-damage counter. Assess the hits already dealt. If you cannot trust the remaining margin, use a practiced fallback rather than triggering an unplanned takeoff. Prior flight damage does not itself count as sitting damage."
  ],[
    "드래곤의 최대 체력은 200 HP(하트 100개)입니다. EnderDragon.hurt는 착지 상태에서 실제 감소한 HP를 정수로 누적하며 타격마다 소수점 아래를 버립니다. 그 값이 최대 체력의 25%인 50을 초과해야 누적값이 초기화되며 TAKEOFF로 전환합니다. 머리는 전체 대미지를 받고 다른 부위는 대미지/4 + min(대미지, 1)만 받습니다. 즉 착지 대미지 누적값은 현재 표시되는 체력바 그 자체가 아닙니다.",
    "인챈트 없는 무기로 공격 쿨다운이 완전히 찬 일반 머리 타격을 할 때 기준은 다음과 같습니다. 돌·철·다이아몬드 도끼(9 대미지): 5회, 누적 45. 나무·금 도끼(7): 7회, 누적 49. 철 검(6): 8회, 누적 48. 다이아몬드 검(7): 7회, 누적 49. 사전 타격 중 크리티컬을 내지 않도록 주의하고 공격 쿨다운을 채운 뒤 타격합니다.",
    "일반 방향별 정렬 가이드는 9 대미지 도끼 기준 몸통 타격 1회를 추가합니다(45 + 3 = 착지 대미지 48). 철 검은 몸통 타격 1회 추가 시 48 + 2 = 50입니다. 마지막 타격은 누적 50에 도달하는 것이 아니라 50을 초과시켜야 합니다.",
    "이전에 착지 중 크리스탈이나 폭발물로 대미지를 주었거나, 크리티컬·차징 부족·인챈트·다른 부위 타격이 있었다면 횟수만 믿어서는 안 됩니다. 크리스탈 회복은 체력바의 변화를 알아보기 어렵게 만들지만 착지 대미지 누적값을 감소시키지는 않습니다. 이미 준 대미지를 평가하고 누적량을 확신할 수 없다면 예기치 못한 이륙 대신 익숙한 폴백을 선택합니다. 비행 중 입힌 대미지는 착지 대미지로 누적되지 않습니다."
  ]],
  ["Adaptive quarter-pixel aiming","적응형 ¼픽셀 조준",[
    "During landing, approach the safe head side and prime the dragon as above. Keep the central fountain top clear until the dragon has completed the snap into its settled sitting pose. Use two climb blocks on the rim opposite arrival, then jump to the bare central bedrock top. If the hitbox blocks placement, step back slightly. For the 9-damage axe or iron-sword recipes, deliver the single fully cooled body hit before the final attack.",
    "In top-down third person, identify the belly-center junction around the two light-gray texture pixels when the belly animation reaches its highest position. This is a visual proxy for the true server-side tickle spot C, the dragon body hitbox center (not the entity origin or the fountain's fixed center). The belly animation and rendered yaw can temporarily move the visual cue. Wait for a stable settled pose and use the highest-belly reference once rather than chasing the texture as it oscillates.",
    "Move your player from the reference center by approximately ¼ of one TEXTURE pixel (one texel = 1/16 world block in the flat model). Near world Z: ¼ toward the head. Near diagonal: 0.22 toward the chosen wing plus 0.08 toward the tail, resulting radius ≈0.234. Near world X: ¼ toward a wing, no tail offset. Mirror/rotate the local head/wing/tail directions for the actual dragon orientation. These are not monitor pixels, and the two diagonal components use dragon-local axes.",
    "For intermediate orientations, the earlier model provided representative samples at 0°, 15°, 30°, 45°, 60°, 75°, 90° from the Z axis, not a validated exact switch angle. Use the practical three cases as a visual rule and consult the representative table below for finer offsets. Both wing mirrors are shown; the study did not fix a universal physical wing. Choose a viable mirrored direction after examining the clear path. Do not assume both sides have identical collision risk.",
    "Keep camera yaw fixed and move with small movement-key adjustments; using bow draw and crouch slows alignment. If you only have one arrow, cancel the positioning draw by switching slots before equipping the bow in the offhand. If the dragon rotates or shifts, re-identify the latest belly-center reference before shooting. Do not aim at the exact center: the knockback calculation is singular there. The quarter-pixel method is the project's finalized source/model-derived recipe, not a fully measured all-yaw guarantee."
  ],[
    "착지 중 안전한 머리 쪽으로 진입해 위의 사전 타격을 진행합니다. 드래곤이 착지 위치에 스냅되어 완전히 안정된 착지 자세가 되기 전까지 둥지 중앙 기반암 위를 비워둡니다. 접근 반대편 테두리에 빌드업 블록 두 개를 쌓고 중앙 기반암 꼭대기로 점프합니다. 히트박스로 블록 설치가 막히면 약간 물러납니다. 9 대미지 도끼 또는 철 검 셋업은 마지막 공격 전 풀차징 몸통 타격 1회를 추가합니다.",
    "3인칭 하향 시점에서 배 부분 애니메이션이 가장 높아졌을 때 연한 회색 텍스처 픽셀 두 개 주변의 교차점을 찾습니다. 이 시각적 기준은 서버의 실제 tickle spot C(드래곤 몸통 히트박스 중심)에 대응하는 근삿값으로, 드래곤 엔티티 원점이나 둥지의 고정 중심이 아닙니다. 배 애니메이션과 렌더링 yaw가 시각적 중심을 이동시킬 수 있으므로 착지가 안정된 후 가장 높은 배 위치를 기준으로 한 번 정렬하고 움직이는 텍스처를 계속 따라가지 않습니다.",
    "기준 중심에서 텍스처 1픽셀의 약 ¼만큼 플레이어를 이동시킵니다(평면 모델에서 1텍셀=월드 블록 1/16). 월드 Z축에 가까우면 머리 방향 ¼픽셀, 대각선이면 선택한 날개 방향 0.22픽셀+꼬리 방향 0.08픽셀(반경 약 0.234), 월드 X축에 가까우면 날개 방향 ¼픽셀(꼬리 오프셋 없음)입니다. 실제 드래곤 방향에 맞게 머리·날개·꼬리 방향을 회전하거나 대칭 적용합니다. 모니터 픽셀이 아니며 대각선의 두 성분은 드래곤 상대 좌표입니다.",
    "중간 각도에 대해 연구에서는 Z축으로부터 0°·15°·30°·45°·60°·75°·90°의 대표 계산값을 제시했으나 정확한 전환각을 확정하지는 않았습니다. 실전에서는 세 가지 유형을 시각적으로 판별하고 아래 대표값 표를 세밀한 정렬에 참고합니다. 양쪽 날개 대칭 후보를 표시했지만 모든 방향에 대해 특정 물리적 날개를 고르는 규칙은 확정하지 않았습니다. 실제 장애물을 확인해 실행 가능한 대칭 방향을 고릅니다. 양쪽 충돌 위험이 동일하다고 가정하지 않습니다.",
    "카메라 yaw를 고정하고 이동키로 조금씩 정렬합니다. 활 차징과 웅크리기로 이동 속도를 줄일 수 있습니다. 화살이 한 개뿐이라면 보조 손에 활을 들기 전 핫바 슬롯 변경으로 정렬용 차징을 취소합니다. 드래곤이 회전하거나 움직인 경우 최신 배 중심 기준을 다시 확인합니다. 넉백 수식의 분모가 0이 되는 정확한 중심 자체는 피합니다. ¼픽셀 방식은 프로젝트에서 확정한 코드 및 모델 기반 전략이며 모든 방향의 인게임 성공률을 측정한 보장법은 아닙니다."
  ]],
  ["The final jump-hit-and-release","마무리 점프 타격과 발사",[
    "After alignment keep the mouse still (lift it off the mousepad if useful). Use a melee weapon in the main hand and bow in the offhand. Release crouch for the final jump. Start jump, melee attack and offhand bow draw together (Space + LMB + RMB with default bindings); release RMB near the jump apex for a weak arrow. Tutorials demonstrate repeated jump shots if the first has not yet finished the dragon; do not keep firing after the dragon has left the hitbox or the setup has broken.",
    "BowItem requires draw power ≥ 0.1. With t = held ticks/20, power = min(1, (t²+2t)/3): 2 ticks = 0.07 (nothing fires); 3 ticks = 0.1075 (the first valid draw). At 20 TPS that is about 150 ms of server-side use time; a human click interval is not exactly the same as server ticks. Aim for a weak valid shot, not a fixed millisecond macro or a full draw. A jump-apex release is the practical cue showcased by the modern tutorial.",
    "If no arrow was consumed, charge slightly longer; if the shot fires but the dragon lives, review the hitbox alignment, whether TAKEOFF occurred, and whether the shot was too late or mouse movement disrupted the inherited velocity. Keep your mouse stationary after the shot too. The mouse advice and exact timing are community-observed execution cues; the code establishes velocity inheritance, not a universal real-world input interval.",
    "Keep the post-shot landing safe: the tutorial warns that fall damage in the next few seconds can launch the player. If launched before the kill, do not rely on a pearl while retaining extreme velocity; it may inherit that velocity too. Use a practiced water or boat clutch if available, then reassess health, arrows, remaining explosives and current dragon phase."
  ],[
    "정렬 후 마우스를 움직이지 않습니다(필요하면 마우스패드에서 들어 올립니다). 주 손에 근접 무기, 보조 손에 활을 들고 마무리 점프를 위해 웅크리기를 해제합니다. 기본 키 설정 기준 Space + 좌클릭 + 우클릭을 동시에 입력하여 점프·근접 타격·활 차징을 시작하고, 점프 정점 부근에서 우클릭을 놓아 약한 화살을 발사합니다. 처음에 처치하지 못했을 때 점프샷을 반복하는 모습도 튜토리얼에 나오지만 드래곤이 히트박스를 벗어나거나 셋업이 무너졌다면 계속 발사하지 않습니다.",
    "BowItem은 차징 파워가 0.1 이상일 때만 발사합니다. t = 차징 틱/20일 때 파워 = min(1, (t²+2t)/3)입니다. 2틱은 0.07로 발사되지 않고, 3틱은 0.1075로 최소 발사가 가능합니다. 20 TPS 기준 서버의 사용 시간 약 150ms지만 실제 마우스 입력 간격과 서버 틱은 정확히 일치하지 않습니다. 고정 밀리초 매크로나 풀차징이 아니라 실제로 발사되는 약한 화살을 목표로 합니다. 최신 튜토리얼에서 사용하는 실전 신호는 점프 정점 부근의 발사입니다.",
    "화살이 소비되지 않았다면 차징을 약간 더 길게 합니다. 발사됐지만 드래곤이 살아 있다면 히트박스 정렬, TAKEOFF 전환 여부, 발사가 늦었는지, 마우스 움직임이 속도 전달을 방해했는지를 확인합니다. 발사 직후에도 마우스를 고정합니다. 마우스 고정 및 세부 타이밍은 커뮤니티 실전에서 관찰된 입력 신호이며 코드는 속도 전달을 확인해 주지만 모든 환경에서 동일한 실제 입력 간격을 보장하지는 않습니다.",
    "발사 후 낙하를 안전하게 처리합니다. 튜토리얼은 이후 수 초 내 낙하 대미지를 받을 경우 플레이어가 날아갈 수 있다고 경고합니다. 처치 전 날아갔다면 높은 속도가 남아 있는 상태에서 진주에 의존하지 않습니다(진주도 해당 속도를 물려받을 수 있습니다). 연습한 물 양동이·보트 착지로 리커버리한 뒤 체력, 화살, 폭발물, 드래곤 페이즈를 다시 판단합니다."
  ]],
  ["Practice progression and limitations","연습 순서와 검증 범위",[
    "First practice only the minimum weak-arrow jump release on Mescht's updated Zero Practice map. Next rehearse priming and X-facing alignment; then practice the diagonal/Z variants. In MiniPracticeKit, repeat with random terrain, different fountain heights, low health and limited arrows. Do not count a practice-map reset or force-perch as a real-run strategy.",
    "Ranked: use the setup and settings appropriate to the current Ranked rules. For isolated practice, OneShotLagFix and other practice-only tools may help reproduce the tutorial environment. Without the fix, separately practice vanilla timing; do not assume the exact same release interval or success rate, and do not use practice-only tools in a submitted run unless allowed.",
    "The numerical formulas and phase checks above were inspected in decompiled Java 1.16.1 source. The modern jump timing comes from the cited 2026 tutorial demonstrations, not an independent in-game benchmark. The cited videos supply the baseline priming, climb and jump timing, not the revised quarter-pixel recipe. The new offsets and friction analysis come from this project's December 28 research. Practice all approaches, including the delayed-block variant separately, before treating them as interchangeable."
  ],[
    "먼저 Mescht의 업데이트된 Zero Practice 맵에서 약한 화살을 점프와 함께 발사하는 부분만 연습합니다. 다음으로 사전 타격 및 X축 정렬, 이후 45°·Z축 변형을 연습합니다. MiniPracticeKit에서는 랜덤 지형, 다양한 둥지 높이, 부족한 체력과 제한된 화살로 반복합니다. 연습 맵의 리셋이나 강제 착지는 실전 전략으로 취급하지 않습니다.",
    "랭크드에서는 현재 Ranked 규칙에 맞는 셋업과 설정을 따릅니다. 개별 연습에서는 OneShotLagFix 및 연습 도구가 튜토리얼 환경을 재현하는 데 도움이 될 수 있습니다. 해당 수정이 없는 바닐라는 별도로 타이밍을 익히고 같은 발사 간격이나 성공률을 가정하지 않습니다. 허용되지 않은 연습 도구로 기록을 제출하지 않습니다.",
    "위 수식과 페이즈 판정은 Java 1.16.1 디컴파일 코드를 확인한 결과입니다. 일반 점프샷 입력 타이밍은 인용된 2026년 튜토리얼의 시연을 참고했으며 독립적인 인게임 성공률 실험 결과가 아닙니다. 인용 영상은 사전 타격, 빌드업과 일반 점프샷의 참고 자료이며 새 ¼픽셀 조준법의 출처는 아닙니다. 새 조준점과 마찰 분석은 프로젝트의 12월 28일 연구에 기반합니다. 착지 후 블록 방식은 별도로 연습한 뒤 비교합니다."
  ]]
],["dragonCode","dragonSittingCode","dragonTakeoffCode","projectileCode","arrowCode","bowCode","weaponsCode","damageless","jumpshot","shotCorrections","lagFix","zeroMap","mpk","rules"]);
ARTICLES.splice(ARTICLES.findIndex(a=>a.id==="pearl-clip")+1,0,halfBowArticle,oneShotArticle);
