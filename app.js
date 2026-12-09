(()=>{
const W=window.WINE,$=s=>document.querySelector(s),main=$('#main');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ё/g,'е').replace(/[’'`´\-–—/&.,()]/g,' ').replace(/\s+/g,' ').trim();
const adot=c=>`<span class="dot a${c}" aria-hidden="true"></span>`;
const arKeys=g=>[...new Set((g.ar||'').split(', ').filter(Boolean).map(AROMA.canon).filter(Boolean))];
const aroLink=k=>`<a class="pill" href="#/aroma/${encodeURIComponent(k)}">${adot(AROMA.by[k].c)}${esc(k)}</a>`;
const LOGO=`<svg class="logo" viewBox="0 0 512 512" aria-hidden="true"><defs><clipPath id="bw"><path d="M176 96C168 190 188 272 256 300C324 272 344 190 336 96Z"/></clipPath></defs><g clip-path="url(#bw)"><path d="M150 182C190 168 222 196 256 182C290 168 322 196 362 182V330H150Z" fill="var(--accent)"/></g><path d="M176 96C168 190 188 272 256 300C324 272 344 190 336 96Z" fill="none" stroke="var(--ink)" stroke-width="18" stroke-linejoin="round"/><path d="M256 300V404M190 424C226 400 286 400 322 424" fill="none" stroke="var(--ink)" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path d="M208 134C206 182 216 214 238 238" fill="none" stroke="var(--bg)" stroke-width="10" stroke-linecap="round" opacity=".8"/></svg>`;
const TYPENAME={r:'красное',w:'белое',p:'розовое',s:'игристое',d:'сладкое',f:'креплёное',o:'оранжевое'};
const dot=t=>`<span class="dot t-${t}" aria-hidden="true"></span>`;
const dots=ts=>{ts=[...new Set(ts)];return ts.length?`<span class="dots" role="img" aria-label="Стили: ${ts.map(t=>TYPENAME[t]).join(', ')}">${ts.map(dot).join('')}</span>`:''};
const typesOfR=r=>r.st.map(s=>s.t);
const TYPES={r:'Красное',w:'Белое',p:'Розовое',s:'Игристое',d:'Сладкое',f:'Креплёное',o:'Оранжевое'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C=id=>W.countries.find(c=>c.id===id);
const plural=(n,a)=>{const m=n%100,d=n%10;return n+' '+(m>10&&m<20?a[2]:d==1?a[0]:d>1&&d<5?a[1]:a[2])};
const star=`<svg class="star" viewBox="0 0 200 200" aria-hidden="true"><path fill="currentColor" d="M100 4c3 38 6 62 14 78 14-6 40-22 76-38-26 28-42 50-50 64 14 8 28 24 36 50-26-12-44-22-60-24-6 14-8 36-16 64-8-28-10-50-16-64-16 2-34 12-60 24 8-26 22-42 36-50-8-14-24-36-50-64 36 16 62 32 76 38 8-16 11-40 14-78z"/></svg>`;
const regionIds=()=>{const a=[];W.countries.forEach(c=>c.r.forEach((r,i)=>a.push({c,r,i})));return a};
const grapeLink=k=>`<a class="pill" href="#/grape/${k}">${dot(W.grapes[k].c)}${esc(W.grapes[k].n)}</a>`;
const originOf=g=>(g.or||'Прочее').split(/[\/(]/)[0].trim()||'Прочее';
const bars=(lbl,v)=>`<div class="meter"><span>${lbl}</span><span class="seg" role="img" aria-label="${lbl}: ${v} из 5">${[1,2,3,4,5].map(i=>`<i class="${i<=v?'on':''}"></i>`).join('')}</span></div>`;
const byColor=keys=>{const r=keys.filter(k=>W.grapes[k].c==='r'),w=keys.filter(k=>W.grapes[k].c==='w');return(r.length?`<p class="lbl">Красные</p><div class="chips">${r.map(grapeLink).join('')}</div>`:'')+(w.length?`<p class="lbl">Белые</p><div class="chips">${w.map(grapeLink).join('')}</div>`:'')};
const set=h=>{main.innerHTML=`<div class="fade">${h}</div>`;main.focus({preventScroll:true});scrollTo(0,0)};
const back=(href,t)=>`<a class="back" href="${href}"><span aria-hidden="true">←</span> ${esc(t)}</a>`;

function home(){
 const f=sessionStorage.getItem('f')||'all';
 const list=W.countries.filter(c=>f==='all'||c.w===f);
 set(`<div class="brand">${LOGO}<span>Атлас вина</span></div><div class="hero">${star}<h1>Винные<br>регионы</h1></div>
 <p class="mute">${W.countries.length} стран, ${regionIds().length} регионов, ${Object.keys(W.grapes).length} сортов. Выберите страну и идите вглубь: регион, сорта, стили.</p>
 <div class="row" role="group" aria-label="Фильтр">${[['all','Все'],['old','Старый свет'],['new','Новый свет']].map(([k,t])=>`<button class="chip" data-f="${k}" aria-pressed="${f===k}">${t}</button>`).join('')}</div>
 <div class="grid">${list.map(c=>`<a class="card" href="#/c/${c.id}"><span class="code">${c.id.toUpperCase()}</span><h3>${esc(c.n)}</h3><span class="pill">${plural(c.r.length,['регион','региона','регионов'])}</span><ul>${c.r.slice(0,3).map(r=>`<li>${esc(r.n)}</li>`).join('')}</ul>${dots(c.r.flatMap(typesOfR))}</a>`).join('')}</div>
 <div class="legend" aria-label="Условные обозначения">${Object.keys(TYPENAME).map(t=>`<span>${dot(t)}${TYPENAME[t]}</span>`).join('')}</div>
 <a class="btn" href="#/learn">Тренировка</a>
 <a class="btn line" href="#/school">Школа вина</a>
 <a class="card" href="#/world" style="min-height:0;margin-top:8px"><span class="code" aria-hidden="true">▲</span><h3>Мир вина сегодня</h3><div class="big" style="font-size:64px">${WORLD.stats[0][0]}</div><span class="pill">млн гл, 2026, оценка</span><p class="mute" style="margin:6px 0 0">Урожай, пошлины, правила ЕС, климат</p></a>`);
 main.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{sessionStorage.setItem('f',b.dataset.f);home()});
}

function country(id){
 const c=C(id);if(!c)return nf();
 const gk={};c.r.forEach(r=>r.g.forEach(k=>gk[k]=(gk[k]||0)+1));
 const keys=Object.keys(gk).sort((x,y)=>gk[y]-gk[x]||W.grapes[x].n.localeCompare(W.grapes[y].n,'ru'));
 set(`${back('#/','Страны')}<h1 class="sm">${esc(c.n)}</h1>
 <div class="chips"><span class="pill">${c.w==='old'?'Старый свет':'Новый свет'}</span><span class="pill">${esc(c.o)}</span><span class="pill">${plural(c.r.length,['регион','региона','регионов'])}</span><span class="pill">${plural(keys.length,['сорт','сорта','сортов'])} в справочнике</span>${(c.stats||[]).map(s=>`<span class="pill">${esc(s[0])}: ${esc(s[1])}</span>`).join('')}</div>
 <p style="font-size:19px;margin-top:8px">${esc(c.sum)}</p>${c.note?`<p class="mute">${esc(c.note)}</p>`:''}
 <nav class="jump" aria-label="Разделы страницы"><a href="#s-regions" data-j>Регионы</a><a href="#s-grapes" data-j>Сорта</a><a href="#s-label" data-j>Этикетка</a>${c.news?'<a href="#s-news" data-j>Новости</a>':''}</nav>
 <h2 id="s-regions">Регионы</h2><div class="grid">${c.r.map((r,i)=>`<a class="card" href="#/c/${c.id}/${i}"><h3>${esc(r.n)}</h3><span class="mute">${esc(r.o)}</span><ul>${r.g.slice(0,3).map(g=>`<li>${esc(W.grapes[g].n)}</li>`).join('')}</ul>${dots(typesOfR(r))}</a>`).join('')}</div>
 <h2 id="s-grapes">Сорта страны</h2><p class="mute">Чем больше регионов, где растёт сорт, тем выше он в списке.</p>${byColor(keys)}
 <h2 id="s-label">Как читать этикетку</h2><div class="box"><p>${esc(c.label)}</p>${c.cls.map(x=>`<details><summary>${esc(x[0])}</summary><p style="margin-top:8px">${esc(x[1])}</p></details>`).join('')}</div>
 ${c.news?`<h2 id="s-news">Новости</h2>${c.news.map(n=>`<div class="box"><span class="pill">${esc(n[0])}</span><p style="margin:6px 0">${esc(n[1])}</p><a class="src" href="${esc(n[2])}" target="_blank" rel="noopener">Источник ↗</a></div>`).join('')}`:''}`);
 main.querySelectorAll('[data-j]').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById(a.getAttribute('href').slice(1)).scrollIntoView({behavior:'smooth'})});
}

function region(id,i){
 const c=C(id),r=c&&c.r[i];if(!r)return nf();
 const prev=i>0?`<a class="btn line" href="#/c/${id}/${i-1}">← ${esc(c.r[i-1].n)}</a>`:'',next=i<c.r.length-1?`<a class="btn line" href="#/c/${id}/${i+1}">${esc(c.r[i+1].n)} →</a>`:'';
 set(`${back('#/c/'+id,c.n)}<h1 class="sm">${esc(r.n)}</h1>
 <div class="chips"><span class="pill">${esc(r.o)}</span><span class="pill">${esc(c.n)}</span></div>
 <div class="box"><h3>Климат</h3><p>${esc(r.cl)}</p><h3>Почвы</h3><p style="margin:0">${esc(r.so)}</p></div>
 <div class="box"><h3>Сорта</h3>${byColor(r.g)}</div>
 <div class="box"><h3>Стили вин</h3>${r.st.map(s=>`<div class="st"><span class="type">${dot(s.t)}${TYPES[s.t]||''}</span><b>${esc(s.nm)}</b><div class="mute">${esc(s.d)}</div></div>`).join('')}</div>
 <div class="box"><h3>Аппелласьоны</h3><p style="margin:0">${esc(r.ap)}</p></div>
 <div class="box"><h3>К столу</h3><p style="margin:0">${esc(r.pa)}</p></div>
 <div class="box"><h3>Запомнить</h3><p style="margin:0">${esc(r.f)}</p></div>
 <div class="pn">${prev}${next}</div>`);
}

function grapes(){
 const col=sessionStorage.getItem('gc')||'all',q0=sessionStorage.getItem('gq')||'';
 set(`<h1 class="sm">Сорта</h1><p class="mute">${plural(Object.keys(W.grapes).length,['сорт','сорта','сортов'])}, сгруппированы по стране происхождения.</p>
 <a class="btn line" href="#/aromas" style="min-height:52px;font-size:17px;margin:0 0 12px">Словарь ароматов</a><input id="gq" type="search" placeholder="Название сорта" aria-label="Поиск сорта" value="${esc(q0)}" autocomplete="off">
 <div class="row" style="margin-top:12px" role="group" aria-label="Цвет">${[['all','Все'],['r','Красные'],['w','Белые']].map(([k,t])=>`<button class="chip" data-c="${k}" aria-pressed="${col===k}">${t}</button>`).join('')}</div><div id="gl"></div>`);
 const draw=()=>{const q=$('#gq').value.trim().toLowerCase();sessionStorage.setItem('gq',q);
  const ks=Object.keys(W.grapes).filter(k=>{const g=W.grapes[k];return(col==='all'||g.c===col)&&(!q||norm(g.n+' '+g.o).includes(norm(q)))}).sort((a,b)=>W.grapes[a].n.localeCompare(W.grapes[b].n,'ru'));
  const gr={};ks.forEach(k=>(gr[originOf(W.grapes[k])]=gr[originOf(W.grapes[k])]||[]).push(k));
  const names=Object.keys(gr).sort((a,b)=>gr[b].length-gr[a].length||a.localeCompare(b,'ru'));
  $('#gl').innerHTML=ks.length?names.map(n=>`<details ${q||names.length===1||n==='Франция'?'open':''}><summary>${esc(n)} <span class="mute">· ${gr[n].length}</span></summary><div class="chips" style="margin-top:8px">${gr[n].map(grapeLink).join('')}</div></details>`).join(''):'<p class="mute">Ничего не найдено.</p>'};
 $('#gq').oninput=draw;draw();
 main.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{sessionStorage.setItem('gc',b.dataset.c);grapes()});
}

function grape(k){
 const g=W.grapes[k];if(!g)return nf();
 const by={};regionIds().forEach(x=>{if(x.r.g.includes(k))(by[x.c.id]=by[x.c.id]||[]).push(x)});
 const [b,a,t]=(g.bat||'').split(',').map(Number);
 set(`${back('#/grapes','Сорта')}<h1 class="sm">${esc(g.n)}</h1>
 <div class="chips"><span class="pill">${dot(g.c)}${g.c==='r'?'Красный':'Белый'}</span><span class="pill">${esc(g.o)}</span>${g.or?`<span class="pill">Родина: ${esc(g.or)}</span>`:''}</div>
 <p style="font-size:19px;margin-top:8px">${esc(g.d)}</p>
 ${b?`<div class="box"><h3>Профиль</h3>${bars('Тело',b)}${bars('Кислотность',a)}${g.c==='r'?bars('Танины',t):''}</div>`:''}
 ${g.ar&&arKeys(g).length?`<div class="box"><h3>Ароматы и как их узнать</h3>${arKeys(g).map(k=>{const a=AROMA.by[k];return `<div class="desc"><div>${adot(a.c)}<b>${esc(k)}</b> <span class="mute">${esc(a.en)}</span></div><p>${esc(a.t)}</p><a class="src" href="#/aroma/${encodeURIComponent(k)}">В каких сортах ещё →</a></div>`}).join('')}</div>`:''}
 ${g.pa?`<div class="box"><h3>К столу</h3><p style="margin:0">${esc(g.pa)}</p></div>`:''}
 <h2>Где растёт в справочнике</h2>
 ${Object.keys(by).length?Object.entries(by).map(([id,a])=>`<div class="box"><h3>${esc(C(id).n)}</h3><div class="chips">${a.map(x=>`<a class="pill" href="#/c/${id}/${x.i}">${esc(x.r.n)}</a>`).join('')}</div></div>`).join(''):'<p class="mute">Сорт редкий, с регионами в справочнике пока не связан.</p>'}`);
}

let IDX=null;
function buildIdx(){
 const T=norm;
 IDX={c:W.countries.map(c=>({c,h:T(c.n+' '+c.o+' '+EN.countries[c.id]),nm:T(c.n+' '+c.o+' '+EN.countries[c.id])})),
 r:regionIds().map(x=>{const en=EN.regions[x.c.id+':'+x.r.n]||'';return{...x,nm:T(x.r.n+' '+x.r.o+' '+en),h:T(x.r.n+' '+x.r.o+' '+en+' '+x.r.ap+' '+x.c.n+' '+x.c.o+' '+EN.countries[x.c.id]+' '+x.r.g.map(k=>W.grapes[k].n+' '+W.grapes[k].o).join(' '))}}),
 g:Object.keys(W.grapes).map(k=>{const g=W.grapes[k];return{k,nm:T(g.n+' '+g.o),h:T(g.n+' '+g.o+' '+(g.or||''))}}),
 a:AROMA.items.map(a=>({a,h:T(a.k+' '+a.en)}))};
}
function search(){
 if(!IDX)buildIdx();
 set(`<h1 class="sm">Поиск</h1><input id="q" type="search" placeholder="Страна, регион, сорт, аромат: по-русски или English" aria-label="Поиск" autocomplete="off" enterkeyhint="search"><p class="mute" style="margin:8px 4px 0;font-size:14px">Например: Burgundy, Shiraz Australia, blackcurrant, sparkling</p><div id="res" style="margin-top:16px" aria-live="polite"></div>`);
 const q=$('#q'),res=$('#res');
 const go=()=>{
  const raw=q.value.trim(),toks=norm(raw).split(' ').filter(Boolean);
  if(norm(raw).length<2){res.innerHTML='<p class="mute">Введите хотя бы 2 буквы.</p>';return}
  const has=(h,t)=>(' '+h).includes(' '+t);
  const all=h=>toks.every(t=>has(h,t));
  const score=(nm,h)=>toks.reduce((s,t)=>s+(has(nm,t)?3:1),0);
  const cs=IDX.c.filter(x=>all(x.h)).map(x=>x.c);
  let rs=IDX.r.filter(x=>all(x.h)).map(x=>({x,s:score(x.nm,x.h)})).sort((a,b)=>b.s-a.s||a.x.r.n.localeCompare(b.x.r.n,'ru'));
  if(rs.length&&rs[0].s>toks.length)rs=rs.filter(o=>o.s===rs[0].s);
  const rsAll=rs.length;rs=rs.slice(0,30).map(o=>o.x);
  const gs=IDX.g.filter(x=>all(x.h)).sort((a,b)=>(toks.every(t=>has(b.nm,t))?1:0)-(toks.every(t=>has(a.nm,t))?1:0)).slice(0,40).map(x=>x.k);
  const as=IDX.a.filter(x=>all(x.h)).map(x=>x.a);
  const tw=toks.map(t=>EN.types[t]).filter(Boolean);
  const ty=toks.length&&toks.every(t=>EN.types[t]||t==='wine'||t==='wines'||t==='вино'||t==='вина')&&tw.length?[...new Set(tw)]:[];
  const tr=ty.length?IDX.r.filter(x=>ty.every(t=>x.r.st.some(s=>s.t===t))).slice(0,40):[];
  const sec=(t,b)=>b?`<h3 style="margin-top:16px">${t}</h3>${b}`:'';
  const out=[
   sec('Страны',cs.length?`<div class="chips">${cs.map(c=>`<a class="pill" href="#/c/${c.id}">${esc(c.n)} <span class="mute">${esc(EN.countries[c.id].split(' ')[0])}</span></a>`).join('')}</div>`:''),
   sec('Регионы',rs.length?`<div class="chips">${rs.map(x=>`<a class="pill" href="#/c/${x.c.id}/${x.i}">${esc(x.r.n)} · ${esc(x.c.n)}</a>`).join('')}</div>${rsAll>rs.length?`<p class="mute">Показаны первые ${rs.length} из ${rsAll}. Уточните запрос.</p>`:''}`:''),
   sec('Сорта',gs.length?`<div class="chips">${gs.map(grapeLink).join('')}</div>`:''),
   sec('Ароматы',as.length?`<div class="chips">${as.map(a=>aroLink(a.k)).join('')}</div>`:''),
   sec('Регионы с таким стилем',tr.length?`<div class="chips">${tr.map(x=>`<a class="pill" href="#/c/${x.c.id}/${x.i}">${esc(x.r.n)} · ${esc(x.c.n)}</a>`).join('')}</div>`:'')
  ].join('');
  res.innerHTML=out||'<p class="mute">Ничего не найдено. Попробуйте название региона или сорта по-английски или по-русски.</p>'};
 q.oninput=go;go();q.focus();
}

function aromas(){
 set(`${back('#/grapes','Сорта')}<h1 class="sm">Ароматы</h1><p class="mute">Дескрипторы, которые используют сомелье. Нажмите, чтобы увидеть подсказку и сорта.</p>${AROMA.cats.map((c,i)=>`<div class="box"><h3>${adot(i)}${esc(c[0])}</h3><p class="mute">${esc(c[1])}</p><div class="chips">${AROMA.items.filter(a=>a.c===i).map(a=>aroLink(a.k)).join('')}</div></div>`).join('')}`);
}
function aroma(raw){
 const k=AROMA.canon(decodeURIComponent(raw)),a=AROMA.by[k];if(!a)return nf();
 const gs=Object.keys(W.grapes).filter(x=>arKeys(W.grapes[x]).includes(k)).sort((x,y)=>W.grapes[x].n.localeCompare(W.grapes[y].n,'ru'));
 set(`${back('#/aromas','Ароматы')}<h1 class="sm">${esc(k)}</h1><div class="chips"><span class="pill">${adot(a.c)}${esc(AROMA.cats[a.c][0])}</span><span class="pill">${esc(a.en)}</span></div>
 <div class="box" style="margin-top:12px"><h3>Как узнать</h3><p style="margin:0">${esc(a.t)}</p></div>
 <h2>Сорта с этим ароматом</h2>${gs.length?`<div class="chips">${gs.map(grapeLink).join('')}</div>`:'<p class="mute">В справочнике нет сортов с этим дескриптором.</p>'}`);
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


function school(){
 set(`${back('#/','Страны')}<h1 class="sm">Школа вина</h1><p class="mute">Короткие уроки: от основ до этикетки.</p><div class="list">${SCHOOL.map((l,i)=>`<a class="lesson" href="#/school/${i}"><span class="num">${String(i+1).padStart(2,'0')}</span><span><b>${esc(l.t)}</b><br><span class="mute">${esc(l.s)}</span></span></a>`).join('')}</div>`);
}
function lesson(i){
 const l=SCHOOL[i];if(!l)return nf();
 const blk=b=>`<div class="box">${b.h?`<h3>${esc(b.h)}</h3>`:''}${b.p?`<p style="margin:0">${esc(b.p)}</p>`:''}${b.l?`<ul>${b.l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${b.t?`<dl class="dl">${b.t.map(r=>`<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>`:''}</div>`;
 const prev=i>0?`<a class="btn line" href="#/school/${i-1}">← ${esc(SCHOOL[i-1].t)}</a>`:'',next=i<SCHOOL.length-1?`<a class="btn line" href="#/school/${i+1}">${esc(SCHOOL[i+1].t)} →</a>`:'';
 set(`${back('#/school','Школа')}<h1 class="sm">${esc(l.t)}</h1><p class="mute">${esc(l.s)}</p>${l.b.map(blk).join('')}<div class="pn">${prev}${next}</div>`);
}

function nf(){set(`<h1 class="sm">Не найдено</h1><a class="btn" href="#/">На главную</a>`)}
function route(){
 const p=location.hash.replace(/^#\/?/,'').split('/');
 const nav={'':'home',c:'home',search:'search',grapes:'grapes',grape:'grapes',aromas:'grapes',aroma:'grapes',world:'home',learn:'learn',school:'school'}[p[0]];
 document.querySelectorAll('[data-nav]').forEach(a=>a.dataset.nav===nav?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 ({'':home,c:()=>p[2]!==undefined?region(p[1],+p[2]):country(p[1]),search,grapes,grape:()=>grape(p[1]),aromas,aroma:()=>aroma(p[1]),world,learn,school:()=>p[1]!==undefined?lesson(+p[1]):school()}[p[0]]||nf)();
}
addEventListener('hashchange',route);route();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
