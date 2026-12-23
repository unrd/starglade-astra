import { draftField as m, bindChoice, roleFilter, resetRoles } from './choices.js';
const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./portrait-BIrRc5Aw.js","./rolldown-runtime-P3Pd_6ND.js","./three-BwUlB-bb.js","./math-BeznQeaw.js","./formation-BJ2HbTJH.js","./models-Dr93gRH9.js","./index-BUc-f9XV.js","./index-m5UqC7Ds.css"])))=>i.map(i=>d[i]);
import{a as e,n as t,o as n,s as r,u as i}from"./formation-BJ2HbTJH.js";import{_ as a,d as o,g as s,h as c,m as l,p as u,t as d}from"./index-BUc-f9XV.js";var h={pose:`Стойка`,walk:`Шаг`,run:`Бег`,attack:`Атака`},g={top:`Верхняя линия`,mid:`Перекрёсток`,jungle:`Сады`,carry:`Нижний стрелок`,support:`Нижняя поддержка`},_={easy:`Лёгкие`,normal:`Обычные`,hard:`Сложные`},v={sola:`Копейщица рассвета`,vesk:`Кузнец искр`,kiri:`Разведчица бури`,orro:`Хранитель колокола`,vela:`Ткачиха затмения`,pip:`Осадный инженер`,rook:`Звёздный штурман`,ossa:`Храмовый страж`,luma:`Шиноби-целительница`,nix:`Охотница шпилей`},y={sola:`Скользите над низкими стенами и вкладывайте накопленный свет в следующий удар.`,vesk:`Врывайтесь в гущу боя, оглушайте передовую и держите строй под щитом из искр.`,kiri:`Пошлите порыв ветра за угол, а затем перемахните стену, чтобы завершить погоню.`,orro:`Обрушьте небесный колокол на линию, расправьте крылья и пронеситесь над стеной.`,vela:`Затягивайте врагов на орбиту и ловите их обратным ходом кольца.`,pip:`Заминируйте узкий проход и перекройте пути отхода шквалом сигнальных огней.`,rook:`Раскрывайте скрытых врагов, а затем пробивайте их ряды с безопасной дистанции.`,ossa:`Ведите наступление с парными барабанами. Накладывайте щит на отряд, пока союзники догоняют.`,luma:`Связывайте противников шёлком и посылайте бумажных ласточек лечить команду.`,nix:`Скользите по крышам, скрывайтесь под завесой и вырезайте одиночную цель.`},b=e=>`./art/start/${e}.webp`;
function x(e){let n=e.id&&r.includes(e.id)?e.id:`sola`,i=e.lane;return{id:n,slot:i===`bottom`?e.role===`support`?`support`:`carry`:i===`jungle`||i===`mid`||i===`top`?i:t[n],rank:e.difficulty===`easy`||e.difficulty===`hard`?e.difficulty:`normal`}}var S=class{root;options;motion=`pose`;displaySlot;displayMotion;current;preview;closed=!1;paused=!1;ticket=0;active;handlers=new AbortController;find=e=>this.root.querySelector(e);constructor(e,t,i,f=!0){this.root=e,this.options=i,this.current=x(t);this.pool=themeIndex(t?.theme);let{slot:p,rank:v}=this.current;e.innerHTML=`<div class="sky-draft">
       <div class="sky-distant" aria-hidden="true"></div>${l(20)}
       <header class="pick-head">${a(`home`,`На главный экран`,`back`)}<h2><span>Выберите </span>Пилота</h2>
         <div class="pick-arena" role="group" aria-label="Выбор арены">
           <button type="button" data-arena="aster"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 19 8 8l4 7 4-6 6 10H2ZM11 6l2-4 2 4-2 3Z"/></svg>Aster Reach</button>
           <button type="button" data-arena="palma"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 14V6a3 3 0 0 1 6 0m3 8V6a3 3 0 0 1 6 0M5 8h9m-9 4h9M2 16q2 2 5 0t5 0 5 0 5 0M2 20q2 2 5 0t5 0 5 0 5 0"/></svg>Hotel Palma</button>
           <button type="button" data-arena="jackpot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9l5-6h10l5 6-10 12zM2 9h20M12 3L8 9l4 12 4-12z"/></svg>Jackpot City</button>
           <button type="button" id="theme" class="theme-choice" aria-label="Выбор арены"></button>
         </div>
         <div class="pick-mini"></div>
         ${u(i.muted)}</header>
       <div class="pick-body">
         <div class="pick-view">
            <div class="pick-astrolabe" aria-hidden="true"><i></i><i></i><i></i></div>
            <div class="pick-wash"></div>
            <div class="pick-photo"><img alt="" draggable="false"></div>
            <canvas id="fitting" tabindex="0" aria-label="Поворачивайте выбранного Пилота перетаскиванием или стрелками"></canvas>
            <div class="pick-trial" role="group" aria-label="Просмотр анимации">
               ${Object.entries(h).map(([e,t])=>`<button type="button" data-motion="${e}" aria-pressed="${e===`pose`}">${t}</button>`).join(``)}
            </div>
            <span class="pick-motion">${s(`turn`)}<span>Потяните для вращения</span></span>
         </div>
         <section class="pick-browser" aria-label="Список Пилотов">
          <div class="roster-filter">
           <label><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg><input type="search" enterkeyhint="search" aria-label="Поиск пилота или образа" placeholder="Поиск среди 200" spellcheck="false" autocomplete="off" maxlength="48"></label>
           <button type="button" class="role-choice" id="draft-role" aria-label="Фильтр по позиции"></button>
          </div>
          <nav class="pick-list" aria-label="Пилоты"></nav>
          <div class="roster-pages"><button type="button" class="roster-prev" aria-label="Предыдущие пилоты">‹</button><span class="roster-count"></span><output aria-live="polite"></output><button type="button" class="roster-next" aria-label="Следующие пилоты">›</button></div>
         </section>
         <section class="pick-about">
           <div class="pick-name" aria-live="polite"><h3></h3><p></p></div>
           <div class="pick-tools" role="group" aria-label="Просмотр умений"></div>
           <div class="pick-copy" aria-live="polite"><b></b><p></p></div>
         </section>
       </div>
       <footer class="pick-tail">
         <div class="pick-field pick-slot"></div>
         <div class="pick-field pick-rank"></div>
         ${c(`Начать матч`,`launch`)}
       </footer>
    </div>`;let y={signal:this.handlers.signal};this.displaySlot=m(this.find(`.pick-slot`),`slot`,`Позиция`,g,p,e=>{this.current.slot=e},y.signal),m(this.find(`.pick-rank`),`rank`,`Сложность ботов`,_,v,e=>{this.current.rank=e},y.signal),this.displayMotion=m(this.find(`.pick-mini`),`motion`,`Анимация`,h,this.motion,e=>this.setMotion(e),y.signal),this.find(`.pick-list`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.pilot;t&&t!==this.current.id?this.show(t):t&&this.find(`.pick-view`).classList.contains(`still`)&&this.fit(t)},y),this.find(`.pick-trial`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-motion]`)?.dataset.motion;t&&Object.hasOwn(h,t)&&this.setMotion(t)},y),this.find(`.pick-tools`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.move;t&&this.move(t)},y),window.addEventListener(`resize`,()=>this.reveal(),y),pilotBrowser(this,y),setupArena(this,y),f&&!i.saving&&!o()&&setTimeout(()=>this.prime(),1120);let S=this.find(`#fitting`),C=!1,w=()=>d(async()=>{let{Fitting:e}=await import(`./portrait-BIrRc5Aw.js`).then(e=>e.n);return{Fitting:e}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url).then(({Fitting:e})=>{this.closed||C||this.preview||(this.preview=new e(S,this.options.reduced),this.preview.sleep(this.paused),this.fit(this.current.id))}).catch(e=>this.fallback(e));S.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),C=!0,this.ticket++,this.find(`.pick-view`).classList.add(`context-lost`),this.preview?.dispose(),this.preview=void 0},y),S.addEventListener(`webglcontextrestored`,()=>{C=!1,w()},y),w()}prime(){let t=()=>!this.closed&&!this.options.saving&&!document.hidden&&!o();t()&&e(t)}fallback(e){this.closed||(this.find(`.pick-view`).classList.add(`still`),this.find(`.pick-motion span`).textContent=`Портрет Пилота`,console.warn(`Preview unavailable`,e))}fit(e){if(!this.preview)return;let t=++this.ticket;this.find(`.pick-view`).classList.remove(`still`),this.find(`.pick-motion span`).textContent=`Потяните для вращения`,this.preview.choose(e,this.pool).then(()=>{this.closed||t!==this.ticket||(this.find(`.pick-view`).classList.remove(`context-lost`),this.preview?.motion(this.motion),this.active&&this.preview?.perform(this.active))}).catch(e=>{t===this.ticket&&this.fallback(e)})}reveal(){this.browse?.refresh()}show(e,a=!1){this.current.id=e,this.active=void 0,a||(this.current.slot=t[e]);let o=n[e];this.displaySlot(this.current.slot);for(let t of this.root.querySelectorAll(`[data-pilot]`))t.setAttribute(`aria-pressed`,String(t.dataset.pilot===e));this.find(`.sky-draft`).style.setProperty(`--pilot-light`,[`#ffc76d`,`#ff9867`,`#85f5d6`,`#96d8ff`,`#debdff`,`#ffcd71`,`#82ebff`,`#88ead6`,`#ffafc4`,`#d6b6ff`][r.indexOf(e)]??o.light),this.find(`.pick-name h3`).textContent=o.name,this.find(`.pick-name p`).textContent=this.pool===2?cityNames[e]:this.pool?palmaNames[e]:v[e]??o.title,this.find(`.pick-copy b`).textContent=``,this.find(`.pick-copy p`).textContent=y[e]??o.desc,this.find(`.pick-copy`).scrollTop=0,this.find(`.pick-photo img`).src=this.pool?"./art/"+themeKey(this.pool)+"/"+e+".webp":b(e),this.find(`.pick-tools`).innerHTML=i.map((t,n)=>`<button data-move="${t}" aria-label="Показать ${o.skills[t].name}" aria-pressed="false" type="button">
      <i style="background-position:${n*100/3}% ${r.indexOf(e)%10*100/9}%;${r.indexOf(e)>=30?"background-image:url(./art/start/deck"+Math.floor(r.indexOf(e)/10)+".webp)":r.indexOf(e)>=20?"background-image:url(./art/start/encore.webp)":o.family?"background-image:url(./art/start/flight.webp)":""}"></i><b>${t}</b></button>`).join(``),this.reveal(),this.fit(e)}setMotion(e){this.motion=e,this.active=void 0,this.displayMotion(e);for(let t of this.root.querySelectorAll(`[data-motion]`))t.setAttribute(`aria-pressed`,String(t.dataset.motion===e));for(let e of this.root.querySelectorAll(`[data-move]`))e.setAttribute(`aria-pressed`,`false`);this.find(`.pick-copy b`).textContent=``,this.find(`.pick-copy p`).textContent=y[this.current.id]??n[this.current.id].desc,this.find(`.pick-copy`).scrollTop=0,this.preview?.motion(e)}move(e){let t=n[this.current.id].skills[e];this.active=e;for(let t of this.root.querySelectorAll(`[data-move]`))t.setAttribute(`aria-pressed`,String(t.dataset.move===e));this.find(`.pick-copy b`).textContent=t.name,this.find(`.pick-copy p`).textContent=t.desc,this.find(`.pick-copy`).scrollTop=0,this.find(`.pick-view`).classList.contains(`still`)?this.fit(this.current.id):this.preview?.perform(e)}key(e){
 if(e.target.closest?.('.pick-arena')){
   if(e.target.matches('button')&&['ArrowLeft','ArrowRight'].includes(e.key)){
     e.preventDefault();
     const all=[...this.root.querySelectorAll('[data-arena]')];
     const option=all[(all.indexOf(e.target)+(e.key==='ArrowLeft'?2:1))%3];
     option.focus();option.click();
   }
   return;
 }
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.key.toUpperCase();i.includes(t)&&(e.preventDefault(),this.move(t)),(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(e.preventDefault(),this.browse.advance(e.key==="ArrowLeft"?-1:1),e.target.closest(`[data-pilot]`)&&this.root.querySelector(`[data-pilot][aria-pressed=true]`)?.focus({preventScroll:!0}))}selection(){let{id:e,slot:t,rank:n}=this.current;return{id:e,theme:themeKey(this.pool),difficulty:n,...t===`support`||t===`carry`?{lane:`bottom`,role:t}:{lane:t}}}pause(e){this.paused=e,this.preview?.sleep(e)}update(e){this.options=e,this.preview?.setMotion(e.reduced)}destroy(){this.closed=!0,this.handlers.abort(),this.ticket++,this.preview?.dispose(),this.preview=void 0}};export{S as Select};
// The draft choice stays local until Start match. A suspended match keeps
// its original arena even if the player previews a different collection.
const cityNames = {
  "sola": "Алый туз",
  "vesk": "Золотой лев",
  "kiri": "Бархатный занавес",
  "orro": "Полуночный регент",
  "vela": "Розовое ревю",
  "pip": "Карманные тузы",
  "rook": "Иллюзионист",
  "ossa": "Позолоченный страж",
  "luma": "Звёздный люкс",
  "nix": "Преимущество казино",
  "tor": "Красный бархат",
  "brin": "Глубокая удача",
  "senn": "Танец вееров",
  "eira": "Алмазный клуб",
  "tarn": "Служебный вход",
  "ibis": "Высокие ставки",
  "fen": "Вишнёвая содовая",
  "quin": "Лаунж «Аврора»",
  "muir": "Пит-босс",
  "rue": "Мараскино",
  "arlo": "Духовой оркестр",
  "nera": "Полярное сияние",
  "lyra": "Фиолетовый час",
  "elio": "Король-Солнце",
  "kest": "Фокус со шляпой",
  "zuri": "Ночи орхидей",
  "coda": "Синкопа",
  "wynn": "Синяя нота",
  "paz": "Нефритовый зал",
  "tess": "Кабаре светлячков"
};
const themeKey = pool => pool === 2 ? 'jackpot' : pool ? 'palma' : 'aster';
const themeIndex = key => key === 'jackpot' ? 2 : key === 'palma';
const palmaNames = {
  "arlo": "Команда кабаны",
  "nera": "Морской бриз",
  "lyra": "Океанская терраса",
  "elio": "Рассвет",
  "kest": "Профи тенниса",
  "zuri": "Лунный заплыв",
  "coda": "Диджей у бассейна",
  "wynn": "Яхт-клуб",
  "paz": "Мятный коктейль",
  "tess": "Дынный сорбет",
  sola: 'Патруль бассейна',
  vesk: 'Садовый клуб',
  kiri: 'Клуб падела',
  orro: 'Капитан марины',
  vela: 'Цитрусовая терраса',
  pip: 'Клуб снорклинга',
  rook: 'Консьерж',
  ossa: 'Лонгборд',
  luma: 'Гибискус',
  nix: 'Ночное плавание',
  tor: 'Старший портье',
  brin: 'Погружение к рифу',
  senn: 'Закатный лаунж',
  eira: 'Дневной спа',
  tarn: 'Ракетный клуб',
  ibis: 'Обслуживание номеров',
  fen: 'Тележка с эскимо',
  quin: 'Летающий диск',
  muir: 'Пляжный патруль',
  rue: 'Арбуз',
};
function showArena(draft) {
  const pool = draft.pool;
  draft.find('.sky-draft').classList.toggle('palma', pool === true);
  draft.find('.sky-draft').classList.toggle('jackpot', pool === 2);
  for (const option of draft.root.querySelectorAll('[data-arena]'))
    option.setAttribute('aria-pressed', String(option.dataset.arena === themeKey(pool)));
  draft.displayTheme(themeKey(pool));
  draft.show(draft.current.id, true);
}
function setupArena(draft, events) {
  const options = draft.find('.pick-arena');
  function change(key) {
    if (!key || draft.pool === themeIndex(key)) return;
    draft.pool = themeIndex(key);
    showArena(draft);
  }
  options.addEventListener('click', (event) => change(event.target.closest('button')?.dataset.arena), events);
  const themes = Object.fromEntries([...options.querySelectorAll('[data-arena]')].map(tab => [tab.dataset.arena, tab.textContent]));
  draft.displayTheme = bindChoice(options.querySelector('#theme'), themes, themeKey(draft.pool), change, events.signal);
  showArena(draft);
}

for(const id of r)if(n[id].atlas){palmaNames[id]=n[id].atlas.pool;cityNames[id]=n[id].atlas.city}

// Prioritize the displayed Pilot name, then an exact wardrobe match.
// Some original Pilots have internal IDs that differ from their name.
function pilotLookup(phrase){
  const fold=value=>(value||"").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const needle=fold(phrase);
  return (name,...terms)=>{
    if(!needle)return 0;
    const display=fold(name);
    if(display===needle)return 0;
    const tags=terms.map(fold);
    if(tags.includes(needle))return 1;
    if(display.startsWith(needle))return 2;
    if(display.includes(needle))return 3;
    return tags.some(term=>term.includes(needle))?4:-1;
  };
}

// A page is sized to the available space. Only visible cards own an image.
function pilotBrowser(draft,events){
  const browser=draft.find(".pick-browser"),list=draft.find(".pick-list");
  const field=browser.querySelector("input"),role=browser.querySelector(".role-choice");
  const count=browser.querySelector("output"),back=browser.querySelector(".roster-prev"),next=browser.querySelector(".roster-next");
  let page=0,all=r,limit=20,cols=5,rows=4,signature="",start;
  function paint(){
    const pages=Math.max(1,Math.ceil(all.length/limit));
    page=(page+pages)%pages;
    const batch=all.slice(page*limit,(page+1)*limit);
    const token=[draft.pool,rows,cols,batch.join(",")].join("/");
    list.style.setProperty("--cols",cols);
    list.style.setProperty("--rows",rows);
    if(token!==signature){
      signature=token;
      if(batch.length){
        list.replaceChildren(...batch.map(id=>{
          const def=n[id],btn=document.createElement("button"),img=new Image(),medal=document.createElement("i"),label=document.createElement("span");
          btn.type="button";btn.dataset.pilot=id;
          label.textContent=def.name;
          const skin=draft.pool===2?cityNames[id]:draft.pool?palmaNames[id]:def.title;
          btn.title=def.name+" · "+g[t[id]]+" · "+skin;
          btn.setAttribute("aria-label","Выбрать "+def.name);
          img.draggable=false;img.alt="";img.decoding="async";
          img.src=draft.pool?"./art/"+themeKey(draft.pool)+"/"+id+".webp":b(id);
          medal.append(img);btn.append(medal,label);
          return btn;
        }));
      }else{
        const empty=document.createElement("button");empty.type="button";empty.className="empty-pilots";
        empty.textContent="Ничего не найдено · Сбросить фильтры";empty.onclick=()=>{field.value="";resetRoles(role);filter();field.focus()};
        list.replaceChildren(empty);
      }
    }
    for(const btn of list.querySelectorAll("[data-pilot]"))btn.setAttribute("aria-pressed",String(btn.dataset.pilot===draft.current.id));
    const ruPilots=n=>n%10===1&&n%100!==11?"пилот":n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?"пилота":"пилотов";
    count.textContent=all.length?((page+1)+" / "+pages):"0";
    count.title=all.length+" "+ruPilots(all.length);
    count.setAttribute("aria-label",all.length+" "+ruPilots(all.length)+", стр. "+(page+1)+" из "+pages);
    browser.querySelector(".roster-count").textContent=all.length+" "+ruPilots(all.length);
    back.disabled=next.disabled=pages===1;
  }
  function filter(){
    const score=pilotLookup(field.value),rank=new Map();
    all=r.filter(id=>{
      if(role.value&&role.value!==t[id])return false;
      const pilot=n[id],weight=score(pilot.name,pilot.title,palmaNames[id],cityNames[id],pilot.atlas?.district);
      rank.set(id,weight);
      return weight>=0;
    });
    all.sort((a,b)=>rank.get(a)-rank.get(b));
    page=0;paint();
  }
  function resize(){
    const portrait=matchMedia("(max-aspect-ratio:10/11),(max-width:580px) and (min-height:591px)").matches;
    const small=innerHeight<=590;
    const current=all.indexOf(draft.current.id),first=page*limit;
    cols=portrait?Math.min(10,Math.max(5,Math.floor(browser.clientWidth/56))):small?Math.max(3,Math.min(6,Math.floor(browser.clientWidth/44))):innerWidth<1000?4:5;
    rows=portrait?(innerHeight<=670?1:2):small?Math.max(2,Math.min(4,Math.floor((browser.clientHeight-73)/48))):4;
    const newSize=cols*rows;
    if(newSize!==limit)page=Math.floor((current>=first&&current<first+limit?current:first)/newSize);
    limit=newSize;paint();
  }
  draft.browse={
    refresh:paint,
    advance(direction){
      if(!all.length)return;
      const current=all.indexOf(draft.current.id);
      const i=current<0||Math.floor(current/limit)!==page?page*limit:(current+direction+all.length)%all.length;
      page=Math.floor(i/limit);paint();draft.show(all[i]);
    }
  };
  field.addEventListener("input",filter,events);roleFilter(role,filter,events.signal);
  field.addEventListener("keydown",ev=>{
    ev.stopPropagation();
    if(ev.key==="Escape"){ev.preventDefault();field.value="";filter();field.blur()}
    if(ev.key==="Enter"&&all.length){ev.preventDefault();field.blur();draft.show(all[page*limit]);list.querySelector("[aria-pressed=true]")?.focus({preventScroll:true})}
  },events);

  back.addEventListener("click",()=>{page--;paint()},events);
  next.addEventListener("click",()=>{page++;paint()},events);
  list.addEventListener("touchstart",e=>{start=e.touches.length===1?e.touches[0]:null},events);
  list.addEventListener("touchend",e=>{
    if(!start)return;
    const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;start=null;
    if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.7){page+=dx<0?1:-1;paint()}
  },events);
  window.addEventListener("resize",resize,events);
  resize();page=Math.floor(Math.max(0,all.indexOf(draft.current.id))/limit);paint();
}
