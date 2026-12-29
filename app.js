const $=s=>document.querySelector(s), search=$('input'), tip=$('#tip'),board=$('#board')
let en=localStorage.lang==='en',pinned=null
const t=(a,b)=>en?b:a, nameOf=i=>resources[i][en?0:1],type=i=>i<15?1:i<24?2:i<30?3:4
const paths={
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
star:'M12 2l3 6.5 7 1-5 5 .9 7L12 18l-6 3.5 1-7-5-5 7-1Z',
box:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
orbit:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M4 12C-6 25 9 17 14 14S26 3 18 6',
lab:'M9 3h6M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
leaf:'M20 3C18 6 2 2 5 16c14 7 16-6 15-13ZM3 21l11-11',
fire:'M12 2c0 6-9 9-7 15 2 7 14 6 14-3 0-3-2-6-3-7 0 3-1 4-2 4 1-4 0-7-2-9Z',
wind:'M3 8h9a3 3 0 1 0-3-3M2 12h17a3 3 0 1 0-3-3M4 16h10a3 3 0 1 1-3 3',
down:'M6 9l6 6 6-6',rows:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20'}
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
function img(i){return '<img class="symbol" alt="" src="icons/'+resources[i][0].replaceAll(' ','_')+'.png">'}
const ore=[0,1,6,7,8,12,2,3,4,5,9,10,11,13,14],gas=[24,25,26,27,28,29],recipes=[30,31,32,33,36,34,35,37,38,39,40,41]
const ref=i=>resources.findIndex((r,k)=>type(k)===2&&r[2][0]===i)
const planetIds=i=>worlds.flatMap((w,j)=>i<9||w[1]===i||w[2]===i||type(i)===3&&resources[i][2][j]?[j]:[])
const all=()=>t('Todos los planetas','All planets')
const furnace=()=>t('Horno de fundición','Smelting furnace'),lab=()=>t('Laboratorio de química','Chemistry lab'),condenser=()=>t('Condensador atmosférico','Atmospheric condenser'),tool=()=>t('Herramienta de terreno','Terrain tool')
const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const item=(i,cls='',n=1)=>'<span class="item '+cls+'" data-id="'+i+'">'+img(i)+'<span>'+(n>1?'2 × ':'')+nameOf(i)+'</span></span>'
function places(i){
if(i<9)return '<span class="all">'+icon('orbit')+all()+'</span>'
return planetIds(i).map(j=>'<span class="place"><img alt="" src="icons/'+worlds[j][0]+'.png">'+worlds[j][0]+(type(i)===3?' <em>'+resources[i][2][j]+'</em>':'')+'</span>').join('')
}
const parts=i=>[...new Set(resources[i][2])].map(k=>item(k,'part',resources[i][2].filter(x=>x===k).length)).join('<i>+</i>')
function line(i){
let k=ref(i)
return '<div class="line" data-row="'+i+'"><button data-key="'+i+'">'+item(i)+'<span class="places">'+places(i)+'</span></button>'+(k<0?'<span class="dash">—</span>':'<button class="result" data-key="'+k+'"><span aria-hidden="true">→</span>'+item(k)+'</button>')+'</div>'
}
function recipe(i){
return '<button class="recipe" data-row="'+i+'" data-key="'+i+'">'+item(i,'output')+'<span class="parts">'+parts(i)+'</span></button>'
}
function heading(k,title,method){return '<h2>'+icon(k)+title+'<small>'+method+'</small></h2>'}
function render(){
clear()
document.documentElement.lang=en?'en':'es'
document.title=($('h1').textContent=t('Guía de recursos','Resource guide'))+' | Astroneer'
document.querySelectorAll('#lang button').forEach(b=>b.setAttribute('aria-pressed',b.lang===document.documentElement.lang))
search.placeholder=t('Buscar recurso o planeta','Search resources or planets')
search.setAttribute('aria-label',search.placeholder)
let a=t('Naturales','Natural'),b=t('Gases','Gases'),c=t('Compuestos','Composites')
$('nav').innerHTML='<a href="#resources">'+a+'</a><a href="#gases">'+b+'</a><a href="#crafting">'+c+'</a>'
board.innerHTML='<div><section id="resources">'+heading('leaf',t('Recursos naturales','Natural resources'),tool())+'<div class="columns"><span>'+t('Recurso','Resource')+'</span><span>'+t('Planeta','Planet')+'</span><span>'+icon('fire')+furnace()+'</span></div>'+ore.map(line).join('')+'</section><section id="gases">'+heading('wind',b,condenser())+'<div class="columns"><span>Gas</span><span>'+t('Planeta y concentración','Planet and concentration')+' (PPU)</span></div>'+gas.map(i=>'<button class="gas" data-row="'+i+'" data-key="'+i+'">'+item(i)+'<span class="places">'+places(i)+'</span></button>').join('')+'</section></div><section id="crafting">'+heading('lab',c,lab())+recipes.map(recipe).join('')+'</section>'
$('footer').innerHTML=t('Guía no oficial · Sistema base','Unofficial guide · Base system')+'<span><a href="https://astroneer.wiki.gg/wiki/Resources">Astroneer Wiki</a> · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA</a> · © System Era Softworks</span>'
filter()
}
function detail(i){
let r=resources[i],k=ref(i),desc=''
if(i<15)desc=tool()+' · '+(i<9?r[en?3:2]:planetIds(i).map(j=>worlds[j][0]+(worlds[j][1]===i?t(' (cuevas)',' (caves)'):t(' (montañas y capas profundas)',' (mountains and deep layers)'))).join(' · '))+(i<9?'<br>'+all():'')+(k>=0?'<br>'+furnace()+' → '+nameOf(k):'')
else if(i<24){let raw=r[2][0];desc=furnace()+' · '+nameOf(raw)+'<br>'+places(raw)}
else if(i<30)desc=condenser()+' · PPU<br>'+places(i)
else desc=lab()+'<br>'+parts(i)
let used=recipes.filter(x=>resources[x][2].includes(i))
return '<strong>'+nameOf(i)+'</strong>'+desc+(used.length?'<div>'+t('Se usa en','Used in')+' · '+used.map(nameOf).join(', ')+'</div>':'')
}
function clear(){
tip.hidden=true
board.querySelectorAll('.lit,.selected,.related').forEach(x=>x.classList.remove('lit','selected','related'))
pinned=null
}
function show(btn,target){
clear()
let key=+btn.dataset.key,i=+(target?.closest('.item')?.dataset.id??key)
let ids=key>=30?resources[key][2]:[key]
btn.classList.add('selected')
board.querySelectorAll('[data-id]').forEach(x=>{
let id=+x.dataset.id
if(ids.includes(id)&&(!x.closest('.parts')||key<30||btn.contains(x)))x.classList.add('lit')
if(key<30&&id===key&&x.closest('.recipe'))x.closest('.recipe').classList.add('related')
})
tip.innerHTML=detail(i);tip.hidden=false
let r=btn.getBoundingClientRect(),h=tip.offsetHeight
tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-12,r.left+8))+'px'
tip.style.top=Math.max(6,r.bottom+9+h<innerHeight?r.bottom+7:r.top-h-7)+'px'
}
function filter(){
clear()
let q=normal(search.value.trim()),matches=i=>normal(resources[i].slice(0,2).join(' ')).includes(q)
board.querySelectorAll('[data-row]').forEach(x=>{
let i=+x.dataset.row,k=ref(i)
x.hidden=!!q&&!(matches(i)||k>=0&&matches(k)||i>=30&&resources[i][2].some(matches)||i<30&&planetIds(i).some(j=>normal(worlds[j][0]).includes(q)))
})
board.querySelectorAll('section').forEach(x=>x.hidden=!x.querySelector('[data-row]:not([hidden])'))
board.classList.toggle('single',$('#crafting').hidden||$('#resources').hidden&&$('#gases').hidden)
$('#empty')?.remove()
if(!board.querySelector('section:not([hidden])'))board.insertAdjacentHTML('afterend','<p id="empty">'+t('Sin resultados.','No results.')+' <button>'+t('Borrar búsqueda','Clear search')+'</button></p>')
}
board.onpointerover=e=>{let b=e.target.closest('[data-key]');if(b&&e.pointerType==='mouse'&&!pinned)show(b,e.target)}
board.onpointerout=e=>{let b=e.target.closest('[data-key]');if(b&&!b.contains(e.relatedTarget)&&!pinned)clear()}
board.onfocusin=e=>{if(e.target.matches('[data-key]:focus-visible'))show(e.target)}
board.onfocusout=()=>{if(!pinned)clear()}
document.onclick=e=>{
let b=e.target.closest('[data-key]')
if(b){if(e.pointerType==='mouse'){show(b,e.target);return}if(pinned===e.target)clear();else{show(b,e.target);pinned=e.target}return}
clear()
if(e.target.matches('#lang button')){en=e.target.lang==='en';localStorage.lang=e.target.lang;render()}
if(e.target.closest('nav a,.brand,#empty button')){search.value='';filter()}
}
document.onkeydown=e=>{if(e.key==='Escape')clear();if(e.key==='/'&&document.activeElement!==search){e.preventDefault();search.focus()}}
window.addEventListener('scroll',clear,{passive:true})
search.oninput=filter
$('#search').insertAdjacentHTML('afterbegin',icon('search'))
render()
