(()=>{
const W=window.WINE,$=s=>document.querySelector(s),main=$('#main');
const TYPES={r:'Красное',w:'Белое',p:'Розовое',s:'Игристое',d:'Сладкое',f:'Креплёное',o:'Оранжевое'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C=id=>W.countries.find(c=>c.id===id);
const plural=(n,a)=>{const m=n%100,d=n%10;return n+' '+(m>10&&m<20?a[2]:d==1?a[0]:d>1&&d<5?a[1]:a[2])};
const star=`<svg class="star" viewBox="0 0 200 200" aria-hidden="true"><path fill="currentColor" d="M100 4c3 38 6 62 14 78 14-6 40-22 76-38-26 28-42 50-50 64 14 8 28 24 36 50-26-12-44-22-60-24-6 14-8 36-16 64-8-28-10-50-16-64-16 2-34 12-60 24 8-26 22-42 36-50-8-14-24-36-50-64 36 16 62 32 76 38 8-16 11-40 14-78z"/></svg>`;
const regionIds=()=>{const a=[];W.countries.forEach(c=>c.r.forEach((r,i)=>a.push({c,r,i})));return a};
const grapeLink=k=>`<a class="pill" href="#/grape/${k}">${esc(W.grapes[k].n)}</a>`;
const set=h=>{main.innerHTML=`<div class="fade">${h}</div>`;main.focus({preventScroll:true});scrollTo(0,0)};
const back=(href,t)=>`<a class="back" href="${href}"><span aria-hidden="true">←</span> ${esc(t)}</a>`;

function home(){
 const f=sessionStorage.getItem('f')||'all';
 const list=W.countries.filter(c=>f==='all'||c.w===f);
 set(`<div class="hero">${star}<h1>Винные<br>регионы</h1></div>
 <p class="mute">${W.countries.length} стран, ${regionIds().length} регионов. Выберите страну и идите вглубь: регион, сорта, стили.</p>
 <div class="row" role="group" aria-label="Фильтр">${[['all','Все'],['old','Старый свет'],['new','Новый свет']].map(([k,t])=>`<button class="chip" data-f="${k}" aria-pressed="${f===k}">${t}</button>`).join('')}</div>
 <div class="grid">${list.map(c=>`<a class="card" href="#/c/${c.id}"><span class="code">${c.id.toUpperCase()}</span><h3>${esc(c.n)}</h3><span class="pill">${plural(c.r.length,['регион','региона','регионов'])}</span><ul>${c.r.slice(0,3).map(r=>`<li>${esc(r.n)}</li>`).join('')}</ul></a>`).join('')}</div>
 <a class="btn" href="#/learn">Тренировка</a>
 <a class="card" href="#/world" style="min-height:0;margin-top:8px"><span class="code" aria-hidden="true">▲</span><h3>Мир вина сегодня</h3><div class="big" style="font-size:64px">${WORLD.stats[0][0]}</div><span class="pill">млн гл, 2026, оценка</span><p class="mute" style="margin:6px 0 0">Урожай, пошлины, правила ЕС, климат</p></a>`);
 main.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{sessionStorage.setItem('f',b.dataset.f);home()});
}

function country(id){
 const c=C(id);if(!c)return nf();
 set(`${back('#/','Страны')}<h1 class="sm">${esc(c.n)}</h1>
 <div class="chips"><span class="pill">${c.w==='old'?'Старый свет':'Новый свет'}</span><span class="pill">${esc(c.o)}</span>${(c.stats||[]).map(s=>`<span class="pill">${esc(s[0])}: ${esc(s[1])}</span>`).join('')}</div>
 <p style="font-size:19px;margin-top:8px">${esc(c.sum)}</p>
 <h2>Регионы</h2><div class="grid">${c.r.map((r,i)=>`<a class="card" href="#/c/${c.id}/${i}"><h3>${esc(r.n)}</h3><span class="mute">${esc(r.o)}</span><ul>${r.g.slice(0,3).map(g=>`<li>${esc(W.grapes[g].n)}</li>`).join('')}</ul></a>`).join('')}</div>
 <h2>Как читать этикетку</h2><div class="box"><p>${esc(c.label)}</p>${c.cls.map(x=>`<details><summary>${esc(x[0])}</summary><p style="margin-top:8px">${esc(x[1])}</p></details>`).join('')}</div>
 ${c.news?`<h2>Новости</h2>${c.news.map(n=>`<div class="box"><span class="pill">${esc(n[0])}</span><p style="margin:6px 0">${esc(n[1])}</p><a class="src" href="${esc(n[2])}" target="_blank" rel="noopener">Источник ↗</a></div>`).join('')}`:''}`);
}

function region(id,i){
 const c=C(id),r=c&&c.r[i];if(!r)return nf();
 const prev=i>0?`<a class="btn line" href="#/c/${id}/${i-1}">← ${esc(c.r[i-1].n)}</a>`:'',next=i<c.r.length-1?`<a class="btn line" href="#/c/${id}/${i+1}">${esc(c.r[i+1].n)} →</a>`:'';
 set(`${back('#/c/'+id,c.n)}<h1 class="sm">${esc(r.n)}</h1>
 <div class="chips"><span class="pill">${esc(r.o)}</span><span class="pill">${esc(c.n)}</span></div>
 <div class="box"><h3>Климат</h3><p>${esc(r.cl)}</p><h3>Почвы</h3><p style="margin:0">${esc(r.so)}</p></div>
 <div class="box"><h3>Сорта</h3><div class="chips">${r.g.map(grapeLink).join('')}</div></div>
 <div class="box"><h3>Стили вин</h3>${r.st.map(s=>`<div class="st"><span class="type">${TYPES[s.t]||''}</span><b>${esc(s.nm)}</b><div class="mute">${esc(s.d)}</div></div>`).join('')}</div>
 <div class="box"><h3>Аппелласьоны</h3><p style="margin:0">${esc(r.ap)}</p></div>
 <div class="box"><h3>К столу</h3><p style="margin:0">${esc(r.pa)}</p></div>
 <div class="box"><h3>Запомнить</h3><p style="margin:0">${esc(r.f)}</p></div>
 <div class="pn">${prev}${next}</div>`);
}

function grapes(){
 const col=sessionStorage.getItem('gc')||'r';
 const ks=Object.keys(W.grapes).filter(k=>W.grapes[k].c===col).sort((a,b)=>W.grapes[a].n.localeCompare(W.grapes[b].n,'ru'));
 set(`<h1 class="sm">Сорта</h1><div class="row"><button class="chip" data-c="r" aria-pressed="${col==='r'}">Красные</button><button class="chip" data-c="w" aria-pressed="${col==='w'}">Белые</button></div>
 <p class="mute">${plural(ks.length,['сорт','сорта','сортов'])}</p><div class="chips">${ks.map(grapeLink).join('')}</div>`);
 main.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{sessionStorage.setItem('gc',b.dataset.c);grapes()});
}

function grape(k){
 const g=W.grapes[k];if(!g)return nf();
 const by={};regionIds().forEach(x=>{if(x.r.g.includes(k))(by[x.c.id]=by[x.c.id]||[]).push(x)});
 set(`${back('#/grapes','Сорта')}<h1 class="sm">${esc(g.n)}</h1>
 <div class="chips"><span class="pill">${g.c==='r'?'Красный':'Белый'}</span><span class="pill">${esc(g.o)}</span></div>
 <p style="font-size:19px">${esc(g.d)}</p><h2>Где растёт в этом справочнике</h2>
 ${Object.entries(by).map(([id,a])=>`<div class="box"><h3>${esc(C(id).n)}</h3><div class="chips">${a.map(x=>`<a class="pill" href="#/c/${id}/${x.i}">${esc(x.r.n)}</a>`).join('')}</div></div>`).join('')}`);
}

function search(){
 set(`<h1 class="sm">Поиск</h1><input id="q" type="search" placeholder="Страна, регион, сорт, аппелласьон" aria-label="Поиск" autocomplete="off"><div id="res" style="margin-top:16px"></div>`);
 const q=$('#q'),res=$('#res');
 const go=()=>{const t=q.value.trim().toLowerCase();if(t.length<2){res.innerHTML='<p class="mute">Введите хотя бы 2 буквы.</p>';return}
  const has=(...a)=>a.some(s=>String(s).toLowerCase().includes(t));
  const cs=W.countries.filter(c=>has(c.n,c.o)),rs=regionIds().filter(x=>has(x.r.n,x.r.o,x.r.ap)).slice(0,40),gs=Object.keys(W.grapes).filter(k=>has(W.grapes[k].n,W.grapes[k].o));
  res.innerHTML=(cs.length?`<h3>Страны</h3><div class="chips">${cs.map(c=>`<a class="pill" href="#/c/${c.id}">${esc(c.n)}</a>`).join('')}</div>`:'')+
  (rs.length?`<h3 style="margin-top:16px">Регионы</h3><div class="chips">${rs.map(x=>`<a class="pill" href="#/c/${x.c.id}/${x.i}">${esc(x.r.n)} · ${esc(x.c.n)}</a>`).join('')}</div>`:'')+
  (gs.length?`<h3 style="margin-top:16px">Сорта</h3><div class="chips">${gs.map(grapeLink).join('')}</div>`:'')||'<p class="mute">Ничего не найдено.</p>'};
 q.oninput=go;go();q.focus();
}

function world(){
 set(`${back('#/','Страны')}<h1 class="sm">Мир вина сегодня</h1><p class="mute">Данные проверены ${WORLD.checked}. Всё помечено годом и источником.</p>
 <div class="grid">${WORLD.stats.map(s=>`<div class="box" style="margin:0"><div class="big" style="font-size:48px">${s[0]}</div><div><b>${s[1]}</b></div><p class="mute" style="margin:6px 0 0;font-size:14px">${esc(s[2])}</p></div>`).join('')}</div>
 ${WORLD.topics.map(t=>`<div class="box" style="margin-top:8px"><h3>${esc(t[0])}</h3><p>${esc(t[1])}</p><a class="src" href="${esc(t[2])}" target="_blank" rel="noopener">Источник ↗</a></div>`).join('')}
 <h2>Свежее по странам</h2>${W.countries.flatMap(c=>(c.news||[]).map(n=>({c,n}))).sort((a,b)=>b.n[0].localeCompare(a.n[0])).map(({c,n})=>`<div class="box"><span class="pill">${esc(n[0])}</span><a class="pill" href="#/c/${c.id}">${esc(c.n)}</a><p style="margin:6px 0">${esc(n[1])}</p><a class="src" href="${esc(n[2])}" target="_blank" rel="noopener">Источник ↗</a></div>`).join('')}`);
}

// ---- Тренировка
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function makeQ(){
 const all=regionIds(),x=all[Math.random()*all.length|0];
 if(Math.random()<.5){
  const wrong=shuffle(W.countries.filter(c=>c!==x.c)).slice(0,3);
  return{q:`В какой стране находится регион «${x.r.n}» (${x.r.o})?`,a:x.c.n,o:shuffle([x.c,...wrong]).map(c=>c.n),link:`#/c/${x.c.id}/${x.i}`};
 }
 const right=x.r.g[0],wr=shuffle(Object.keys(W.grapes).filter(k=>!x.r.g.includes(k))).slice(0,3);
 return{q:`Какой сорт характерен для региона «${x.r.n}» (${x.c.n})?`,a:W.grapes[right].n,o:shuffle([right,...wr]).map(k=>W.grapes[k].n),link:`#/c/${x.c.id}/${x.i}`};
}
function learn(){
 let best=0;try{best=+localStorage.getItem('best')||0}catch{}
 set(`<h1 class="sm">Тренировка</h1><p>Десять вопросов: регион → страна и регион → сорт.</p><p class="mute">Лучший результат: ${best}/10</p><button class="btn" id="go">Начать</button>`);
 $('#go').onclick=()=>round(0,0);
}
function round(n,score){
 if(n===10){let b=0;try{b=+localStorage.getItem('best')||0;if(score>b)localStorage.setItem('best',score)}catch{}
  return set(`<h1 class="sm">${score}/10</h1><p>${score>=8?'Отлично.':score>=5?'Неплохо, повторите слабые места.':'Откройте страны и вернитесь.'}</p><button class="btn" id="again">Ещё раз</button><a class="btn line" href="#/">К странам</a>`),$('#again').onclick=()=>round(0,0)}
 const q=makeQ();
 set(`<p class="mute">Вопрос ${n+1} из 10</p><div class="bar"><i style="width:${n*10}%"></i></div><h2 style="margin-top:0">${esc(q.q)}</h2><div class="opts" role="group">${q.o.map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="fb"></div>`);
 main.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
  const ok=b.dataset.o===q.a;
  main.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(x.dataset.o===q.a)x.classList.add('ok');else if(x===b)x.classList.add('bad')});
  $('#fb').innerHTML=`<p style="margin-top:16px"><b>${ok?'Верно.':'Правильный ответ: '+esc(q.a)}</b> <a href="${q.link}">Открыть регион</a></p><button class="btn" id="nx">${n===9?'Результат':'Дальше'}</button>`;
  $('#nx').onclick=()=>round(n+1,score+(ok?1:0));$('#nx').focus();
 });
}

function nf(){set(`<h1 class="sm">Не найдено</h1><a class="btn" href="#/">На главную</a>`)}
function route(){
 const p=location.hash.replace(/^#\/?/,'').split('/');
 const nav={'':'home',c:'home',search:'search',grapes:'grapes',grape:'grapes',world:'world',learn:'learn'}[p[0]];
 document.querySelectorAll('[data-nav]').forEach(a=>a.dataset.nav===nav?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 ({'':home,c:()=>p[2]!==undefined?region(p[1],+p[2]):country(p[1]),search,grapes,grape:()=>grape(p[1]),world,learn}[p[0]]||nf)();
}
addEventListener('hashchange',route);route();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
