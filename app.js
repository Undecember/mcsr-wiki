(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const store = {get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
  const I18N = {
    en:{home:"Home",guides:"Guides",search:"Search wiki",searchPlaceholder:"Search articles…",browse:"Explore guides",start:"Start your first run",headline:"Master the 1.16.1 run.",lead:"A practical, bilingual reference for Minecraft Java Edition speedrunning. Learn the full route, refine execution, and explore advanced mechanics.",route:"The complete route",routeDesc:"Five stages, one goal. Choose a stage to explore.",featured:"Start here",all:"All guides",catalog:"Guide library",catalogDesc:"Browse articles by difficulty, from a first finish to mechanics research.",beginner:"Beginner",intermediate:"Intermediate",advancedLevel:"Advanced",allLevels:"All",onPage:"On this page",source:"Sources & further reading",review:"Technique validation",reviewDesc:"Version-specific mechanics have been checked against 1.16.1 code. Community setups and experimental variants are distinguished; exact success rates and untested variants are not established.",prev:"Previous",next:"Next",results:"Matching articles",noResults:"No matching articles. Try another keyword.",quick:"Search by name, topic, technique or article text.",footer:"Unofficial community knowledge base. Not affiliated with Mojang or Microsoft.",github:"View on GitHub",menu:"Toggle navigation",theme:"Switch color theme",close:"Close search",language:"Language",nav:"Guide navigation",global:"Global navigation",skip:"Skip to content",articleCount:n=>n+" articles",searchName:"Search articles",unknown:"Article not found",unknownDesc:"This article may have moved. Return to the guide library."},
    ko:{home:"홈",guides:"가이드",search:"위키 검색",searchPlaceholder:"문서 검색…",browse:"전체 가이드",start:"첫 스피드런 시작하기",headline:"1.16.1 스피드런을 마스터하세요.",lead:"Minecraft Java Edition 스피드런을 위한 영문·한글 지식 베이스. 전체 루트부터 세부 기술, 고급 메커니즘까지 알아보세요.",route:"전체 루트",routeDesc:"다섯 개의 구간을 선택해 필요한 기술을 익히세요.",featured:"여기서 시작",all:"모든 가이드",catalog:"가이드 모음",catalogDesc:"첫 완주부터 메커니즘 연구까지 난이도별 문서를 탐색하세요.",beginner:"입문",intermediate:"중급",advancedLevel:"고급",allLevels:"전체",onPage:"이 문서의 목차",source:"출처 및 참고 자료",review:"기법 검증 상태",reviewDesc:"1.16.1 코드로 버전별 메커니즘을 확인했습니다. 커뮤니티 셋업과 실험적 변형을 구분하며 실제 성공률과 미검증 변형은 아직 확립되지 않았습니다.",prev:"이전 문서",next:"다음 문서",results:"검색 결과",noResults:"검색 결과가 없습니다. 다른 키워드로 검색해 보세요.",quick:"제목, 주제, 기술 또는 문서 본문으로 검색합니다.",footer:"비공식 커뮤니티 지식 베이스입니다. Mojang 및 Microsoft와 관련이 없습니다.",github:"GitHub에서 보기",menu:"탐색 메뉴 열기",theme:"색상 테마 변경",close:"검색 닫기",language:"언어",nav:"가이드 탐색",global:"전체 탐색",skip:"본문 바로가기",articleCount:n=>"문서 "+n+"개",searchName:"문서 검색",unknown:"문서를 찾을 수 없습니다",unknownDesc:"문서가 이동했을 수 있습니다. 가이드 목록으로 돌아가세요."}
  };
  let language=store.get("mcsr-lang")==="ko"?"ko":"en", level=["#guides/advanced","#research"].includes(location.hash)?"advanced":"all";
  const t = key=>I18N[language][key];
  const txt = (record,key)=>record[language==="ko"?(key==="desc"?"descKo":"ko"):(key==="desc"?"descEn":"en")];
  const esc = value=>String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const levelText=a=>t(({beginner:"beginner",intermediate:"intermediate",advanced:"advancedLevel"})[a.level]);
  const group=a=>GROUPS.find(g=>g.id===a.group);
  const tag=a=>'<span class="tag '+a.level+'">'+esc(levelText(a))+'</span>';
  const href=a=>"#article/"+a.id;
  const articleLink=(a,extra="")=>'<a href="'+href(a)+'" '+extra+'>'+esc(txt(a))+(a.level==="advanced"?tag(a):"")+'</a>';
  const cards=articles=>'<div class="cards">'+articles.map(a=>'<a class="card" href="'+href(a)+'"><div class="card-top">'+tag(a)+'<span class="arrow" aria-hidden="true">↗</span></div><h3>'+esc(txt(a))+'</h3><p>'+esc(txt(a,"desc"))+'</p></a>').join("")+'</div>';
  const getRoute=()=>location.hash.replace(/^#/,"") || "home";
  function globalLabels(){
    document.documentElement.lang=language;
    document.title="MCSR Wiki — 1.16.1";
    document.querySelectorAll("[data-label]").forEach(el=>el.textContent=t(el.dataset.label));
    $("#langEn").setAttribute("aria-pressed",language==="en");
    $("#langKo").setAttribute("aria-pressed",language==="ko");
    $("#searchLabel").textContent=t("search");
    $("#searchInput").placeholder=t("searchPlaceholder");
    $("#searchDialogLabel").textContent=t("searchName");
    $("#searchOpen").setAttribute("aria-label",t("search"));
    $("#searchClose").setAttribute("aria-label",t("close"));
    $("#menuToggle").setAttribute("aria-label",t("menu"));
    $("#themeToggle").setAttribute("aria-label",t("theme"));
    $("#themeToggle").title=t("theme");
    $(".locale").setAttribute("aria-label",t("language"));
    $(".gnb").setAttribute("aria-label",t("global"));
    $("#sidebar").setAttribute("aria-label",t("nav"));
    $(".skip").textContent=t("skip");
  }
  function sidebar(route){
    $("#sidebar").innerHTML='<a href="#home" class="nav-root '+(route==="home"?"active":"")+'">'+esc(t("home"))+'</a>'+GROUPS.map(g=>'<section class="nav-group"><div class="nav-title">'+esc(txt(g))+'</div>'+ARTICLES.filter(a=>a.group===g.id).map(a=>articleLink(a,'class="'+(route==="article/"+a.id?"selected":"")+'" '+(route==="article/"+a.id?'aria-current="page"':""))).join("")+'</section>').join("")+'<div class="side-foot">'+esc(t("footer"))+'<br><a href="https://github.com/Undecember/mcsr-wiki" target="_blank" rel="noreferrer">'+esc(t("github"))+' ↗</a></div>';
  }
  function home(){
    const stages=[["spawn","Overworld","오버월드"],["bastions","Bastion","바스티온"],["fortress","Fortress","네더요새"],["stronghold-nav","Stronghold","스트롱홀드"],["end-fight-flow","The End","엔드"]];
    return '<section class="hero"><div class="eyebrow">Minecraft Java Edition · 1.16.1</div><h1>'+esc(t("headline"))+'</h1><p>'+esc(t("lead"))+'</p><div class="hero-actions"><a href="#article/first-run" class="btn primary">'+esc(t("start"))+' →</a><a href="#guides" class="btn">'+esc(t("browse"))+'</a></div></section><section id="route"><h2>'+esc(t("route"))+'</h2><p class="subhead">'+esc(t("routeDesc"))+'</p><div class="route">'+stages.map((s,i)=>'<a href="#article/'+s[0]+'"><span>0'+(i+1)+'</span>'+esc(s[language==="ko"?2:1])+'</a>').join("")+'</div></section><section id="featured"><div class="section-head"><h2>'+esc(t("featured"))+'</h2><a href="#guides">'+esc(t("all"))+' →</a></div>'+cards(["first-run","portal","bastions","end-fight-flow"].map(id=>ARTICLES.find(a=>a.id===id)))+'</section>';
  }
  function catalog(){
    const levels=["all","beginner","intermediate","advanced"];
    let filtered=level!=="all"?ARTICLES.filter(a=>a.level===level):ARTICLES;
    return '<div class="eyebrow">Java Edition 1.16.1</div><h1 class="article-title">'+esc(t("catalog"))+'</h1><p class="intro">'+esc(t("catalogDesc"))+'</p>'+'<div class="catalog-tools">'+levels.map(l=>'<button class="filter '+(level===l?"active":"")+'" data-level="'+l+'" aria-pressed="'+(level===l)+'">'+esc(l==="all"?t("allLevels"):levelText({level:l}))+'</button>').join("")+'</div><p class="subhead" style="margin-top:18px">'+esc(t("articleCount")(filtered.length))+'</p>'+GROUPS.map(g=>{let list=filtered.filter(a=>a.group===g.id);return list.length?'<section><h2 id="group-'+g.id+'">'+esc(txt(g))+'</h2>'+cards(list)+'</section>':""}).join("");
  }
  function decisionFlow(a,ko){
    if(!a.flow)return "";
    const finishText=ko?"드래곤 처치 후 엔드 스플릿 종료":"Defeat the dragon and finish the End split";
    const continueText=ko?"실패·포기 시 다음 단계":"If missed or skipped, continue";
    return '<ol class="fight-flow" aria-label="'+esc(ko?"엔드파이트 판단 순서":"End fight decision order")+'">'+a.flow.map((step,i)=>{
      const label=ko?step.ko:step.en,desc=ko?step.descKo:step.descEn;
      const guides=(step.links||(step.link?[step.link]:[])).map(id=>ARTICLES.find(x=>x.id===id)).filter(Boolean);
      return '<li class="fight-flow-item'+(step.decision?' has-branch':'')+(step.finish?' finish':'')+'"><div class="fight-flow-row"><div class="fight-flow-step"><div class="fight-step-title"><span class="fight-step-index">'+(i+1)+'</span><strong>'+esc(label)+'</strong></div><p>'+esc(desc)+'</p>'+(guides.length?'<div class="fight-guide-links">'+guides.map(guide=>'<a class="fight-guide-link" href="'+href(guide)+'">'+esc(txt(guide))+' ↗</a>').join("")+'</div>':'')+(step.decision?'<div class="fight-continue">'+esc(continueText)+' ↓</div>':'')+'</div>'+(step.decision?'<div class="fight-success"><strong>'+esc(ko?"성공 →":"Success →")+'</strong><span>'+esc(finishText)+'</span></div>':'')+'</div></li>';
    }).join("")+'</ol><div class="fight-flow-complete">'+esc(finishText)+'</div>';
  }
  function practicalLabels(ko){
    return {tutorial:ko?"실전 튜토리얼":"Practical tutorial",prep:ko?"준비 및 시도 조건":"Before you start",details:ko?"실전 상세 설명":"Execution notes",theory:ko?"이론 및 심화 연구":"Mechanics & research",links:ko?"관련 가이드 및 참고 자료":"Related guides & references"};
  }
  function practicalTutorial(a,ko){
    const guide=PRACTICAL_GUIDES[a.id],v=ko?1:0,l=practicalLabels(ko);
    if(!guide)return "";
    return '<section class="pg-tutorial"><h2 id="tutorial">'+l.tutorial+'</h2><div class="pg-prep"><strong>'+l.prep+'</strong><p>'+esc(guide.prep[v])+'</p></div>'+(a.flow?decisionFlow(a,ko):'<ol class="pg-steps">'+guide.steps.map((step,i)=>{
      const links=step.links.map(key=>{
        if(key.startsWith("article:")){const sa=ARTICLES.find(a=>a.id===key.slice(8));return sa?'<a href="'+href(sa)+'">'+esc(txt(sa))+' →</a>':""}
        const src=SOURCES[key];return src?'<a href="'+esc(src[1])+'" target="_blank" rel="noreferrer">'+esc(src[0])+' ↗</a>':"";
      }).filter(Boolean);
      return '<li class="pg-step"><div class="pg-step-head"><span class="pg-step-number" aria-hidden="true">'+(i+1)+'</span><h3 id="tutorial-step-'+(i+1)+'">'+esc(step.title[v])+'</h3></div><p>'+esc(step.body[v])+'</p>'+step.visuals.map(key=>renderPracticeVisual(key,a,ko,esc)).join("")+(links.length?'<div class="pg-links" aria-label="'+l.links+'">'+links.join("")+'</div>':"")+'</li>';
    }).join("")+'</ol>')+'</section>';
  }
  function detailGroup(a,ko,ids,kind){
    if(!ids.length)return "";
    return '<section class="pg-more"><h2 id="'+kind+'">'+practicalLabels(ko)[kind]+'</h2><div class="pg-detail-list">'+ids.map(j=>{
      const s=a.sections[j];
      return '<details class="pg-original" id="section-'+j+'"><summary><strong>'+esc(s[ko?1:0])+'</strong></summary><div class="pg-original-body">'+s[ko?3:2].map(p=>'<p>'+esc(p)+'</p>').join("")+(a.id==="one-shot"&&j===4?renderOneShotResearch(ko,esc,"theory"):"")+'</div></details>';
    }).join("")+'</div></section>';
  }
  function article(a){
    let i=ARTICLES.indexOf(a),prev=ARTICLES[i-1],next=ARTICLES[i+1],ko=language==="ko";
    const guide=PRACTICAL_GUIDES[a.id],l=practicalLabels(ko);
    const tocItems=guide?[["tutorial",l.tutorial],...guide.steps.map((s,i)=>["tutorial-step-"+(i+1),s.title[ko?1:0]]),...(guide.detail.length?[["details",l.details]]:[]),...(guide.theory.length?[["theory",l.theory]]:[])]:a.sections.map((s,j)=>["section-"+j,s[ko?1:0]]);
    const toc='<details class="inline-toc"><summary>'+esc(t("onPage"))+'</summary>'+[...tocItems,["sources",t("source")]].map(([id,label])=>'<a '+(id.startsWith("tutorial-step-")?'class="toc-sub" ':'')+'href="#'+id+'" data-scroll="'+id+'">'+esc(label)+'</a>').join("")+'</details>';
    let body=guide?practicalTutorial(a,ko)+(a.underResearch?'<div class="callout research"><strong>'+esc(t("review"))+'</strong><br>'+esc(t("reviewDesc"))+'</div>':"")+detailGroup(a,ko,guide.detail,"details")+detailGroup(a,ko,guide.theory,"theory"):a.sections.map((s,j)=>'<section><h2 id="section-'+j+'">'+esc(s[ko?1:0])+'</h2>'+s[ko?3:2].map(p=>'<p>'+esc(p)+'</p>').join("")+(j===0?decisionFlow(a,ko):"")+renderEndDiagrams(a,j,ko,esc)+'</section>').join("");
    return '<div class="breadcrumb"><a href="#home">'+esc(t("home"))+'</a> / <a href="#guides">'+esc(t("guides"))+'</a> / '+esc(txt(group(a)))+'</div><div class="meta">'+tag(a)+'<span class="tag">Java 1.16.1</span></div><h1 class="article-title">'+esc(txt(a))+'</h1><p class="intro">'+esc(txt(a,"desc"))+'</p><div class="article-body">'+toc+body+'<section class="sources"><h2 id="sources">'+esc(t("source"))+'</h2>'+a.sources.map(key=>{let s=SOURCES[key];return '<a href="'+esc(s[1])+'" target="_blank" rel="noreferrer">'+esc(s[0])+' ↗</a>'}).join("")+'</section></div><nav class="article-nav" aria-label="'+esc(t("guides"))+'">'+(prev?'<a href="'+href(prev)+'"><span>← '+esc(t("prev"))+'</span>'+esc(txt(prev))+'</a>':"<div></div>")+(next?'<a href="'+href(next)+'"><span>'+esc(t("next"))+' →</span>'+esc(txt(next))+'</a>':"")+'</nav>';
  }
  function outline(){
    let sections=[...$("#main").querySelectorAll("h2[id], .pg-step h3[id]")];
    if(!sections.length) sections=[...$("#main").querySelectorAll("section[id]")].map(x=>({id:x.id,textContent:x.querySelector("h2")?.textContent||""}));
    $("#outline").innerHTML=sections.length?'<div class="small-label">'+esc(t("onPage"))+'</div>'+sections.map(s=>'<a '+(s.tagName==="H3"?'class="toc-sub" ':'')+'href="#'+s.id+'" data-scroll="'+s.id+'">'+esc(s.textContent)+'</a>').join(""):"";
    document.querySelectorAll("#outline [data-scroll], #main [data-scroll]").forEach(el=>el.addEventListener("click",e=>{e.preventDefault();document.getElementById(el.dataset.scroll)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}));
  }
  function closeMenu(){ $("#sidebar").classList.remove("open");$("#backdrop").hidden=true;$("#menuToggle").setAttribute("aria-expanded","false") }
  function render(scroll=true){
    globalLabels();let route=getRoute();sidebar(route);
    const a=route.startsWith("article/")?ARTICLES.find(a=>a.id===route.slice(8)):null;
    const page=route==="home"?"home":"guides";
    document.querySelectorAll(".gnb a").forEach(el=>{let active=el.hash==="#"+page;el.classList.toggle("active",active);if(active)el.setAttribute("aria-current","page");else el.removeAttribute("aria-current")});
    $("#main").innerHTML=route==="home"?home():(route==="guides"||route==="guides/advanced"||route==="research")?catalog():a?article(a):'<h1>'+esc(t("unknown"))+'</h1><p>'+esc(t("unknownDesc"))+'</p><a class="btn" href="#guides">'+esc(t("all"))+'</a>';
    if(a)document.title=txt(a)+" — MCSR Wiki";
    $("#main").querySelectorAll("[data-level]").forEach(b=>b.addEventListener("click",()=>{level=b.dataset.level;render(false);$("#main").querySelector('[data-level="'+level+'"]')?.focus()}));
    outline();closeMenu();if(scroll)window.scrollTo(0,0);
  }
  function search(){
    let q=$("#searchInput").value.trim().toLowerCase();
    const normalize=s=>s.toLowerCase().normalize("NFKC");
    const terms=normalize(q).split(/\s+/).filter(Boolean);
    const matches=ARTICLES.filter(a=>{let hay=normalize([a.id,a.en,a.ko,a.descEn,a.descKo,...a.sections.flat(Infinity),JSON.stringify(PRACTICAL_GUIDES[a.id]||{})].join(" "));return terms.every(term=>hay.includes(term))});
    $("#searchResults").innerHTML=(q?'<p class="subhead" style="margin:10px 8px">'+esc(t("articleCount")(matches.length))+'</p>':'<p class="subhead" style="margin:10px 8px">'+esc(t("quick"))+'</p>')+(matches.length?matches.map(a=>'<a class="search-result" href="'+href(a)+'"><strong>'+esc(txt(a))+'</strong><small>'+esc(txt(group(a)))+' · '+esc(txt(a,"desc"))+'</small></a>').join(""):'<p class="empty">'+esc(t("noResults"))+'</p>');
    $("#searchResults").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("#searchDialog").close()));
  }
  function openSearch(){let d=$("#searchDialog");if(!d.open){d.showModal();$("#searchInput").value="";search();$("#searchInput").focus()}}
  function switchLang(lang){language=lang;store.set("mcsr-lang",lang);render(false);if($("#searchDialog").open)search()}
  function setTheme(theme){document.documentElement.dataset.theme=theme;store.set("mcsr-theme",theme);$("#themeToggle").setAttribute("aria-pressed",theme==="light")}
  $("#langEn").addEventListener("click",()=>switchLang("en"));$("#langKo").addEventListener("click",()=>switchLang("ko"));
  $("#searchOpen").addEventListener("click",openSearch);$("#searchClose").addEventListener("click",()=>$("#searchDialog").close());$("#searchInput").addEventListener("input",search);
  $("#searchInput").addEventListener("keydown",e=>{if(e.key==="Enter"){let first=$("#searchResults a");if(first){e.preventDefault();first.click()}}});
  $("#searchDialog").addEventListener("click",e=>{if(e.target===$("#searchDialog"))$("#searchDialog").close()});
  document.addEventListener("keydown",e=>{const editing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)||document.activeElement?.isContentEditable;if(!editing&&!$("#searchDialog").open&&(e.key==="/"||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"))){e.preventDefault();openSearch()}if(e.key==="Escape")closeMenu()});
  $("#themeToggle").addEventListener("click",()=>setTheme(document.documentElement.dataset.theme==="light"?"dark":"light"));
  $("#menuToggle").addEventListener("click",()=>{let open=$("#sidebar").classList.toggle("open");$("#backdrop").hidden=!open;$("#menuToggle").setAttribute("aria-expanded",open)});$("#backdrop").addEventListener("click",closeMenu);
  $(".skip").addEventListener("click",e=>{e.preventDefault();$("#main").focus()});
  window.addEventListener("hashchange",()=>{level=["#guides/advanced","#research"].includes(location.hash)?"advanced":"all";render();$("#main").focus({preventScroll:true})});
  setTheme(store.get("mcsr-theme")==="light"?"light":"dark");
  render();
})();

