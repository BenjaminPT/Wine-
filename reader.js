// Уроки и личная библиотека. Файлы книг хранятся только в IndexedDB этого устройства.
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('loza',1);r.onupgradeneeded=()=>r.result.createObjectStore('books',{autoIncrement:true});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function tx(mode,fn){const db=await idb();return new Promise((ok,no)=>{const t=db.transaction('books',mode),r=fn(t.objectStore('books'));t.oncomplete=()=>ok(r.result);t.onabort=t.onerror=()=>no(t.error)})}
let book=null,url=null;

DECKS.push(['mine','Мои']);
const mine=c=>({id:c.id,deck:'mine',art:'cap',color:'#8fa04a',q:esc(c.q),a:esc(c.a),src:null});
CARDS.push(...store.get('mine',[]).map(mine));

async function read(){
 book=null;if(url){URL.revokeObjectURL(url);url=null}
 view.innerHTML=`<h2>Учебник</h2><div class="stack">${BOOK.map(([t],n)=>`<button data-ch="${n}">${t}${store.get('read',[]).includes(n)?' · прочитано':''}</button>`).join('')}</div>
 <h2>Классика целиком, бесплатно</h2><p>Старые книги на английском, на сайте Project Gutenberg. Это история: нормы и технологии с тех пор изменились.</p><ul>${CLASSICS.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul>
 <h2>Мои книги</h2><p>PDF, FB2 или TXT. Книга остаётся только на этом устройстве и никуда не отправляется.</p>
 <label>Добавить книгу<input id="file" type="file" accept=".pdf,.fb2,.txt"></label><p id="msg" aria-live="polite"></p><div id="lib"></div>
 <h2>Своя карточка из книги</h2><form id="mine"><label>Вопрос<input name="q" required></label><label>Ответ своими словами<textarea name="a" required></textarea></label><button class="primary">Добавить в колоду «Мои»</button></form>
 <h2>Что почитать</h2>${BOOKS.map(([t,d,u])=>`<article><b>${t}</b><br>${d}<br><a href="${u}" target="_blank" rel="noopener">Страница издателя</a></article>`).join('')}`;
 try{
  const keys=await tx('readonly',s=>s.getAllKeys()),all=await tx('readonly',s=>s.getAll()),lib=document.getElementById('lib');
  if(lib)lib.innerHTML=all.map((b,n)=>`<article><b>${esc(b.name)}</b><div class="row"><button class="primary" data-open="${keys[n]}">Читать</button><button data-drop="${keys[n]}">Удалить</button></div></article>`).join('');
 }catch{const m=document.getElementById('msg');if(m)m.textContent='Браузер не даёт сохранить книги (например, в приватном режиме).'}
}
function chapter(n){
 const [title,parts]=BOOK[n];
 view.innerHTML=`<button data-back>← К оглавлению</button><h2>${title}</h2><div class="text">${parts.map(([h,...p])=>`<h3>${h}</h3>${p.map(x=>`<p>${x}</p>`).join('')}`).join('')}</div><div class="row">${n?`<button data-ch="${n-1}">Назад</button>`:'<span></span>'}${n<BOOK.length-1?`<button class="primary" data-ch="${n+1}">Следующая глава</button>`:''}</div>`;
 store.set('read',[...new Set([...store.get('read',[]),n])]);scrollTo(0,0);
}
async function decode(blob,name){
 const buf=await blob.arrayBuffer();
 const head=new TextDecoder('latin1').decode(buf.slice(0,200));
 let enc=head.match(/encoding=["']([\w-]+)/i)?.[1]||'utf-8',text;
 try{text=new TextDecoder(enc,{fatal:true}).decode(buf)}catch{text=new TextDecoder('windows-1251').decode(buf)}
 if(/\.fb2$/i.test(name)){
  const doc=new DOMParser().parseFromString(text,'application/xml');
  return [...doc.querySelectorAll('body p, body v, body subtitle')].map(p=>p.textContent.trim()).filter(Boolean);
 }
 return text.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
}
async function openBook(key){
 const b=await tx('readonly',s=>s.get(key));
 if(/\.pdf$/i.test(b.name)){
  url=URL.createObjectURL(new Blob([b.file],{type:'application/pdf'}));
  view.innerHTML=`<button data-back>← К списку</button><h2>${esc(b.name)}</h2><div class="stack"><a class="btn" href="${url}" target="_blank">Открыть PDF</a><a class="btn" href="${url}" download="${esc(b.name)}">Сохранить копию</a></div>`;
  return;
 }
 book={key,name:b.name,lines:await decode(b.file,b.name),page:store.get('page'+key,0),find:''};page();
}
const SIZE=40;
function page(){
 const total=Math.max(1,Math.ceil(book.lines.length/SIZE));book.page=Math.min(Math.max(book.page,0),total-1);store.set('page'+book.key,book.page);
 view.innerHTML=`<button data-back>← К списку</button><h2>${esc(book.name)}</h2><form id="find"><label>Поиск по книге<input name="w" type="search" value="${esc(book.find)}"></label></form><p id="msg" aria-live="polite"></p>
 <div class="text">${book.lines.slice(book.page*SIZE,(book.page+1)*SIZE).map(l=>`<p>${esc(l)}</p>`).join('')||'<p>Не удалось извлечь текст.</p>'}</div>
 <p>Страница ${book.page+1} из ${total}</p><div class="row"><button data-turn="-1">Назад</button><button data-turn="1">Дальше</button></div>`;
 scrollTo(0,0);
}
view.addEventListener('change',async e=>{
 if(e.target.id!=='file')return;const f=e.target.files[0];if(!f)return;
 if(!/\.(pdf|fb2|txt)$/i.test(f.name)){document.getElementById('msg').textContent='Поддерживаются только PDF, FB2 и TXT.';return}
 try{await tx('readwrite',s=>s.add({name:f.name,file:f}));read()}catch{document.getElementById('msg').textContent='Не удалось сохранить: проверьте свободное место.'}
});
view.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.ch)chapter(+d.ch);
 else if(d.open)openBook(+d.open);
 else if(d.drop){if(confirm('Удалить книгу с устройства?')){await tx('readwrite',s=>s.delete(+d.drop));read()}}
 else if('back' in d)read();
 else if(d.turn){book.page+=+d.turn;page()}
});
view.addEventListener('submit',e=>{
 e.preventDefault();
 if(e.target.id==='mine'){
  const c={id:'u'+Date.now(),...Object.fromEntries(new FormData(e.target))};
  store.set('mine',[...store.get('mine',[]),c]);CARDS.push(mine(c));quiz=null;e.target.reset();e.target.querySelector('button').textContent='Добавлено. Можно ещё';
 }
 if(e.target.id==='find'){
  const w=new FormData(e.target).get('w').trim().toLowerCase();if(!w)return;
  const n=book.lines.length,from=w===book.find.toLowerCase()?(book.hit??-1)+1:0;
  let hit=-1;for(let k=0;k<n;k++){const x=(from+k)%n;if(book.lines[x].toLowerCase().includes(w)){hit=x;break}}
  book.find=w;
  if(hit<0){document.getElementById('msg').textContent='Не найдено.';return}
  book.hit=hit;book.page=Math.floor(hit/SIZE);page();
  const p=view.querySelectorAll('.text p')[hit%SIZE];p.classList.add('found');p.scrollIntoView({block:'center'});
 }
});
screens.read=read;
if(location.hash==='#read')show('read');else if(tab==='learn')learn();
