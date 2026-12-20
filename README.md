# MCSR Wiki

Bilingual Minecraft Java Edition 1.16.1 speedrunning knowledge base (Any% RSG-oriented).

- Live site (once Pages has deployed): https://undecember.github.io/mcsr-wiki/
- No build step or server dependencies. Run `python3 -m http.server 8080` in this directory for local preview.
- `content.js`: article records, English/Korean titles, summaries, sections, and source links.
- `strategy-details.js`: bilingual strategy expansions and version-tagged source references, loaded after `content.js`.
- `app.js`: routing, search, language switching, sidebar, article outline, and theme.
- `styles.css`: responsive wiki layout.
- [TERMINOLOGY.ko.md](TERMINOLOGY.ko.md): approved Korean MCSR terminology; use it for all future translations.

## Editorial conventions

Every article should specify Minecraft Java Edition 1.16.1 and be placed in its relevant run stage. Use difficulty badges (beginner, intermediate, advanced); set `underResearch` for unverified hypotheses independently of difficulty. Write original explanations; cite the relevant community guide, rules, source, or reproducible experiment. Distinguish source-inspected mechanics, community-reported execution, and proposed or locally observed techniques. The 1.16.1 decompiled-source links are for reference; no code from Minecraft is included. Where a technique depends on geometry or timing, document the test conditions and failure cases before claiming consistency.

새 문서는 영어/한국어 문단을 함께 작성하고, 재현 조건 및 출처를 기재합니다. 검증되지 않은 기법은 연구 상태로 표시합니다.

## Publishing

In GitHub repository Settings → Pages, choose Deploy from a branch → main → /(root). No build action or custom domain is required.

