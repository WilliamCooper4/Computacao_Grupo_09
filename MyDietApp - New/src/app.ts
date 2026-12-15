const main=document.querySelector('main')!
const modal=document.querySelector('dialog')!
const titles=['Progresso','Perfil','Principal','Registo de Alimentos','Opções','Login','Registo','Comparar Alimentos','Lista de alimentos','Entrada']
const tabs=[0,7,2,3,4], icons=[17,6,3,5,4]
const meals=['Pequeno-Almoço','Lanche','Almoço','Lanche','Jantar']
const settings=['Objetivos','Preferências','Alergias','Plano','Notificações','Unidades','Aparência','Privacidade']
const labels=['Peso (g)','Energia (Kcal)','Lípidos (g)','Hidratos de Carbono (g)','Fibra (g)','Proteína (g)','Sal (g)']
const names=['Iogurte','Barra de cereais','Maçã','Banana','Aveia','Leite']
const values=[[125,90,3,11,0,5,.15],[25,98,2,18,1,2,.1],[100,52,.2,14,2.4,.3,0],[100,89,.3,23,2.6,1.1,0],[100,380,7,66,10,13,.01],[100,47,1.6,5,0,3.3,.1]]
type Entry={day:string,meal:number,name:string,g:number,kcal:number}
type State={fields:Record<string,string>,entries:Entry[],pair:number[],selected:boolean}
let state:State={fields:{},entries:[],pair:[0,1],selected:false}
try{state=JSON.parse(localStorage.foodDemo)||state}catch{}
function save(){try{localStorage.foodDemo=JSON.stringify(state)}catch{}}
let day=0,side=0,page=5
function date(){const d=new Date();d.setDate(d.getDate()+day);return d.toLocaleDateString('pt-PT')}
const esc=(x:string)=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const btn=(label:string,action:string,cls='')=>`<button class="${cls}" data-action="${action}">${label}</button>`
const img=(file:string)=>`<img alt="" src="${file}">`
function auth(){
const reg=page===6
return img('logo.png').replace('<img','<img class="logo"')+(page===9?btn('Iniciar','go0','start'):`<form>
${reg?'<label>Nome<input name="nome" required></label>':''}
<label>${reg?'Email':'Nome ou Email'}<input name="email" type="${reg?'email':'text'}" required></label>
<label>Palavra-Passe<input type="password" required autocomplete="off"></label>
<small>${btn(reg?'Já tens uma conta? <u>Login!</u>':'Ainda não tens conta? <u>Registar!</u>',reg?'go5':'go6','raw')}</small>
<button class="confirm teal">Confirmar</button></form>`)
}
function progressPage(){
return `<div class="row streak">${['Streak atual','Streak mais longa'].map((s,i)=>`<div class="box">${s}<div class="row"><span>${i?12:4}</span> dias</div></div>`).join('')}</div>
<div class="calendar">Progresso Atual<div class="days box">${['Do','Mo','Tu','We','Th','Fr','Sa'].map(d=>'<small>'+d+'</small>').join('')}<div></div>${Array.from({length:34},(_,i)=>`<span style="${i===8?'background:#3b2f15;color:white':i>8&&i<13?'background:#ffff88':''}">${i%30+1}</span>`).join('')}</div></div>`
}
function profile(){return `<article class="profile"><div class="avatar">${img('Vector.svg')}</div><center style="font-size:8cqw;margin-bottom:12cqw">${esc(state.fields.Nome||'Utilizador')}</center>Dados Pessoais${['Email','Data de Nascimento','Outras Informações'].map(k=>btn(k,'edit'+k)).join('')}</article>`}
function home(){
const total=state.entries.filter(e=>e.day===dateToday()).reduce((a,e)=>a+e.kcal,0)
return `<article class="home"><div class="title box">Resumo Semanal</div><div class="week box">${['Seg','Ter','Qua','Qui','Sex'].map((d,i)=>`<div class="${i===1?'yellow':''}">${d}<br>${16+i}</div>`).join('')}</div>
<div class="box">${total?'Energia registada hoje':'Média de calorias mensais consumidas'}<output>${total?total+' kcal':'XX/XXkj'}</output><progress value="${total||840}" max="2000"></progress></div>
<div class="row goals">${['Proteína','Magnésio','Fibras'].map((n,i)=>`<div class="box">Meta de ${n}<progress value="${[77,26,52][i]}" max="100"></progress></div>`).join('')}</div>
<div class="title box" style="width:53%;text-align:center">Refeições</div>
${meals.map((m,i)=>`<div class="meal box"><span>${m}</span><span>Horário ${[9,11,13,16,19][i]}:00</span>${btn('Registar','add'+i,'teal')}</div>`).join('')}</article>`
}
function dateToday(){return new Date().toLocaleDateString('pt-PT')}
function logPage(){
return `<article class="log"><div class="row">Registo de Alimentos${btn('+','add0','plus')}</div>
<div class="row">${btn('←','prev')}<div class="box" style="width:49%;font-size:4.5cqw">${day?date():'Dia'}</div>${btn('→','next')}</div>
${[0,2,1,4,3].map(i=>{
const rows=state.entries.map((e,j)=>e.day===date()&&e.meal===i?`<div class="food">${btn(esc(e.name),'change'+j)}${e.g} gramas · ${e.kcal} kcal</div>`:'').join('')
if(i===3&&!rows)return ''
return `<details ${rows||i===0||i===2?'open':''}><summary>${i===4?'☾':'☼'}　${meals[i]}${i===3?' (16:00)':''}</summary>${rows||(`<div class="food">${btn('+','add'+i)}Alimento<br>x gramas · x kcal</div>`).repeat(2)}${rows?btn('+','add'+i,'raw'):''}</details>`
}).join('')}</article>`
}
function picture(i:number){return i<2?img(i?'b.png':'y.png'):'<span class="tile">'+names[i][0]+'</span>'}
function compare(){
return `<article class="compare"><div class="row">${state.pair.map((p,i)=>`<div class="product"><div class="box">${names[p]}</div>${btn(picture(p)+'<b>+</b>','pick'+i)}</div>`).join('')}</div>
${labels.map((l,i)=>[0,1].map(j=>`<div class="box">${state.selected?values[state.pair[j]][i].toLocaleString('pt-PT'):''}</div>`).join('<span>'+l+'</span>')).map(s=>'<div class="metric">'+s+'</div>').join('')}${state.selected?'<small style="margin-top:2cqw">Valores de exemplo</small>':''}</article>`
}
function list(){return '<div class="list">'+names.map((n,i)=>btn(picture(i)+'<span>'+n+'<br>'+values[i][0]+' g · '+values[i][1]+' kcal (exemplo)</span>','choose'+i)).join('')+btn('←','go7','teal')+'</div>'}
function render(){
page=Number(location.hash.slice(1)||5)
if(!titles[page])page=5
document.title=titles[page]
const login=[5,6,9].includes(page)
const views=[progressPage,profile,home,logPage,()=>'<article class="options">'+settings.map(k=>btn(k,'edit'+k)).join('')+'</article>',auth,auth,compare,list,auth]
main.innerHTML=`<section class="${login?'auth':''}">${page===8?'':`<header>${titles[page]}${tabs.includes(page)?btn(img('Vector.svg'),'go1','raw').replace('<button','<button aria-label="Perfil"'):''}</header>`}${views[page]()}${login||page===8?'':'<nav>'+tabs.map((t,i)=>btn(img('Group'+icons[i]+'.svg')+(i===4?img('Group21.svg'):''),'go'+t,t===page?'active':'').replace('<button','<button aria-label="'+titles[t]+'"')).join('')+'</nav>'}</section>`
window.scrollTo(0,0)
}
function go(n:number){location.hash=String(n);render()}
function popup(body:string,submit:(data:FormData)=>void){
modal.innerHTML='<form>'+body+'<div class="row">'+btn('Cancelar','close')+'<button class="teal">Guardar</button></div></form>'
const form=modal.querySelector('form')!
form.onsubmit=e=>{e.preventDefault();submit(new FormData(form));save();modal.close();render()}
modal.showModal()
}
function entry(meal:number,index=-1){
const old=state.entries[index]
popup(`<label>Refeição<select name="meal">${meals.map((m,i)=>`<option value="${i}" ${i===meal?'selected':''}>${m} · ${[9,11,13,16,19][i]}:00</option>`).join('')}</select></label>
<label>Alimento<input required maxlength="45" name="food" value="${esc(old?.name||'')}"></label>
<label>Peso (g)<input required type="number" step="any" min=".1" name="g" value="${old?.g??''}"></label>
<label>Energia (kcal)<input required type="number" min="0" name="kcal" value="${old?.kcal??''}"></label>${old?btn('Eliminar','delete'+index,'raw'):''}`,d=>{
state.entries[old?index:state.entries.length]={day:date(),meal:Number(d.get('meal')),name:String(d.get('food')),g:Number(d.get('g')),kcal:Number(d.get('kcal'))}
go(3)
})
}
document.addEventListener('click',e=>{
const a=(e.target as Element).closest('button')?.dataset.action
if(!a)return
e.preventDefault()
const n=Number(a.match(/\d+$/)?.[0])
if(a.startsWith('go'))go(n)
else if(a==='close')modal.close()
else if(a==='prev'||a==='next'){day+=a==='prev'?-1:1;render()}
else if(a.startsWith('pick')){side=n;go(8)}
else if(a.startsWith('choose')){state.pair[side]=n;state.selected=true;save();go(7)}
else if(a.startsWith('add')){if(page===2)day=0;entry(n)}
else if(a.startsWith('change'))entry(state.entries[n].meal,n)
else if(a.startsWith('delete')){state.entries.splice(n,1);save();modal.close();render()}
else if(a.startsWith('edit')){
const k=a.slice(4)
popup(`<label>${k}<input name="value" type="${k==='Email'?'email':k==='Data de Nascimento'?'date':'text'}" value="${esc(state.fields[k]||'')}"></label>`,d=>state.fields[k]=String(d.get('value')))
}
})
main.onsubmit=e=>{
e.preventDefault()
const data=new FormData(e.target as HTMLFormElement)
if(page===6){state.fields.Nome=String(data.get('nome'));state.fields.Email=String(data.get('email'));save()}
go(9)
}
let x=0,y=0
main.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
main.ontouchend=e=>{
const dx=e.changedTouches[0].clientX-x
const dest=tabs[tabs.indexOf(page)+(dx<0?1:-1)]
if(tabs.includes(page)&&dest!==undefined&&Math.abs(dx)>Math.max(60,Math.abs(e.changedTouches[0].clientY-y)*2))go(dest)
}
window.onhashchange=render
render()
