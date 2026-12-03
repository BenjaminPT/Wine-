const view=document.getElementById('view');
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let known=new Set(store.get('known',[])),deck='all',i=0,onlyNew=false,quiz=null,tab='learn';
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

// Собственные иллюстрации: рисуются кодом, работают офлайн
function art(kind,c){
 const s='fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
 const body={
 grape:[[52,58],[74,56],[96,58],[63,77],[85,77],[107,76],[52,94],[74,97],[96,96],[64,115],[86,116],[75,135]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="${c}"/><circle cx="${x-4}" cy="${y-4}" r="3" fill="#fff" opacity=".45"/>`).join('')+`<path d="M78 45Q76 25 92 18M80 32Q54 14 40 36Q62 48 80 32" ${s}/>`,
 glass:`<path d="M50 62Q56 104 80 104T110 62Z" fill="${c}"/><path d="M52 22H108Q124 104 80 106Q36 104 52 22ZM80 106V140M56 142H104" ${s}/>`,
 bottle:`<path d="M68 16H92V52Q108 64 108 82V144H52V82Q52 64 68 52Z" fill="${c}"/><rect x="60" y="90" width="40" height="32" rx="3" fill="#f7f4f0"/><path d="M68 28H92" ${s}/>`,
 hills:`<circle cx="116" cy="40" r="16" fill="#d9a441"/><path d="M8 100Q50 50 96 96T152 84V146H8Z" fill="${c}"/><path d="M20 146Q56 104 76 100M56 146Q74 112 86 104M96 146Q100 120 98 106M134 146Q124 118 110 108" ${s}/>`,
 thermo:`<path d="M68 24a12 12 0 0 1 24 0V98a26 26 0 1 1-24 0Z" ${s}/><circle cx="80" cy="119" r="17" fill="${c}"/><path d="M80 110V58" stroke="${c}" stroke-width="10"/>`,
 plate:`<circle cx="80" cy="82" r="52" ${s}/><circle cx="80" cy="82" r="30" fill="${c}"/><path d="M14 40V132M146 40V132" ${s}/>`,
 eye:`<path d="M14 80Q80 20 146 80Q80 140 14 80Z" ${s}/><circle cx="80" cy="80" r="26" fill="${c}"/>`,
 nose:`<path d="M44 66Q50 128 80 128T116 66M50 28H110Q124 66 116 66H44Q36 66 50 28Z" ${s}/><path d="M64 56q-10-12 0-22t0-22M96 56q-10-12 0-22t0-22" stroke="${c}" stroke-width="5" fill="none"/>`,
 cap:`<path d="M10 62L80 32L150 62L80 92Z" fill="${c}"/><path d="M44 78V112Q80 136 116 112V78M138 68V110" ${s}/>`
 }[kind];
 return `<svg class="art" viewBox="0 0 160 160" aria-hidden="true">${body}</svg>`;
}
function enter(){
 if(!window.gsap||calm())return;
 gsap.timeline({defaults:{duration:.35,ease:'power2.out'}})
  .from('#view .chips button',{autoAlpha:0,y:8,stagger:.03})
  .from('#view .flip, #view .stack > *, #view article',{autoAlpha:0,y:16,stagger:.04},'<0.1');
}
const pool=()=>CARDS.filter(c=>(deck==='all'||c.deck===deck)&&(!onlyNew||!known.has(c.id)));
const link=k=>`<a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][0]}</a>`;
const source=c=>c.src?`${link(c.src)}${c.src==='nolow'?', '+link('nolowdate'):''} · проверено ${CHECKED}`:'Справочный материал, по первоисточнику не сверялся';

function learn(){
 const list=pool(),all=CARDS.filter(c=>deck==='all'||c.deck===deck),done=all.filter(c=>known.has(c.id)).length;
 i=list.length?(i+list.length)%list.length:0;const c=list[i];
 view.innerHTML=`<div class="chips">${[['all','Все'],...DECKS].map(([k,n])=>`<button data-deck="${k}" aria-pressed="${k===deck}">${n}</button>`).join('')}<button data-act="new" aria-pressed="${onlyNew}">Только невыученные</button></div>
 <p aria-live="polite">Выучено ${done} из ${all.length}</p><div class="bar"><i style="width:${all.length?done/all.length*100:0}%"></i></div>`+(c?`
 <button class="flip" data-act="flip" aria-expanded="false"><div class="inner">
  <div class="face">${art(c.art,c.color)}<span class="q">${c.q}</span><small>${i+1} / ${list.length} · нажмите, чтобы перевернуть</small></div>
  <div class="face back" inert><span class="q">${c.q}</span><span class="a">${c.a}</span></div></div></button>
 <p id="src" hidden><small>${source(c)}</small></p>
 <div class="row"><button data-act="again">Повторить позже</button><button class="primary" data-act="know">Знаю</button></div>
 <div class="row"><button data-act="prev">Назад</button><button data-act="next">Дальше</button></div>`:'<article>Здесь нет карточек для повторения. Отключите фильтр или добавьте свои во вкладке «Читать».</article>');
}
const shuffle=a=>{a=[...a];for(let n=a.length-1;n>0;n--){const m=Math.random()*(n+1)|0;[a[n],a[m]]=[a[m],a[n]]}return a};
function newQuiz(){quiz={list:shuffle(CARDS).slice(0,10),n:0,score:0,picked:null,opts:null}}
function drawQuiz(){
 if(!quiz)newQuiz();const c=quiz.list[quiz.n];
 if(!c){view.innerHTML=`<article><h2>Результат: ${quiz.score} из ${quiz.list.length}</h2></article><button class="primary" data-act="restart">Пройти ещё раз</button>`;return}
 quiz.opts??=shuffle([c,...shuffle(CARDS.filter(x=>x.deck===c.deck&&x.id!==c.id)).slice(0,3)]);
 const p=quiz.picked;
 view.innerHTML=`<h2>Вопрос ${quiz.n+1} из ${quiz.list.length}: ${c.q}</h2><div class="stack">${quiz.opts.map(o=>`<button data-pick="${o.id}" ${p?'disabled':''} class="${p&&o.id===c.id?'ok':p===o.id?'no':''}">${p&&o.id===c.id?'Верно: ':p===o.id?'Неверно: ':''}${o.a}</button>`).join('')}</div>${p?'<div class="row"><button class="primary" data-act="qnext">Дальше</button></div>':''}`;
}
function notes(){
 const list=store.get('notes',[]);
 view.innerHTML=`<h2>Новая дегустация</h2><form id="f">
 <label>Вино и год<input name="name" required></label><label>Цвет и вид<input name="look"></label>
 <label>Аромат<textarea name="nose"></textarea></label><label>Вкус и вывод<textarea name="taste"></textarea></label>
 <label>Оценка<select name="score"><option>5</option><option selected>4</option><option>3</option><option>2</option><option>1</option></select></label>
 <button class="primary">Сохранить</button></form><h2>Мои записи</h2>${list.length?list.map((n,k)=>`<article><b>${esc(n.name)}</b> · ${esc(n.score)}/5 · ${esc(n.date)}<br>${[n.look,n.nose,n.taste].filter(Boolean).map(esc).join('<br>')}<br><button data-del="${k}">Удалить</button></article>`).join(''):'<p>Пока пусто. Записи хранятся только на этом устройстве.</p>'}`;
}
function about(){
 view.innerHTML=`<h2>Источники</h2><p>Проверено ${CHECKED}. Карточки без ссылки — справочные: сверяйте их с учебником вашего курса.</p><ul>${Object.values(SRC).map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul><article>Только для совершеннолетних. Приложение учебное и не призывает к употреблению алкоголя.</article>`;
}
const screens={learn,quiz:drawQuiz,notes,about};
function show(t,animate=true){
 tab=t;screens[t]();
 document.querySelectorAll('nav button').forEach(b=>b.toggleAttribute('aria-current',false)||b.dataset.tab===t&&b.setAttribute('aria-current','page'));
 if(animate)enter();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab){location.hash=d.tab;return show(d.tab)}
 if(d.deck){deck=d.deck;i=0;return show('learn')}
 if(d.pick){quiz.picked=d.pick;if(d.pick===quiz.list[quiz.n].id)quiz.score++;return drawQuiz()}
 if(d.del){if(confirm('Удалить запись?')){const l=store.get('notes',[]);l.splice(+d.del,1);store.set('notes',l);notes()}return}
 if(d.act==='flip'){const on=b.classList.toggle('on');b.setAttribute('aria-expanded',on);const[f,k]=b.querySelectorAll('.face');f.inert=on;k.inert=!on;document.getElementById('src').hidden=!on;return}
 if(d.act==='new'){onlyNew=!onlyNew;i=0}
 else if(d.act==='next')i++;
 else if(d.act==='prev')i--;
 else if(d.act==='know'||d.act==='again'){const c=pool()[i];d.act==='know'?known.add(c.id):known.delete(c.id);store.set('known',[...known]);if(!(onlyNew&&d.act==='know'))i++}
 else if(d.act==='qnext'){quiz.n++;quiz.picked=quiz.opts=null;return show('quiz')}
 else if(d.act==='restart'){newQuiz();return show('quiz')}
 else return;
 learn();enter();
});
document.addEventListener('submit',e=>{if(e.target.id!=='f')return;e.preventDefault();const n=Object.fromEntries(new FormData(e.target));n.date=new Date().toLocaleDateString('ru-RU');store.set('notes',[n,...store.get('notes',[])]);notes()});
addEventListener('hashchange',()=>{const t=location.hash.slice(1);if(screens[t]&&t!==tab)show(t)});
show(screens[location.hash.slice(1)]?location.hash.slice(1):'learn');
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
