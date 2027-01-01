const roomNames=['У входа','Зрительный зал','Бар','Гримёрная','За кулисами','Кабинет']
const keys=['street','stage','bar','cast','backstage','office']
let current=0,moved=null
const dlg=$('dialog'),inside=$('#inside'),world=$('#world'),scene=$('#scene')
function restore(){if(moved){moved.place.replaceWith(moved.node);moved=null}}
dlg.addEventListener('close',()=>{if(!dlg.open)restore()})
function panel(node,label){
 show('<div class="wide"><h2>'+label+'</h2><div class="slot"></div></div>')
 let place=document.createComment('place');node.before(place);moved={place,node};$('.slot').append(node)
}
function programme(){panel($('#list'),'Живые люди');const b=document.createElement('button');b.className='noteLink';b.textContent='Текст песни «Когда дама поёт»';b.onclick=()=>$('#lyrics').click();$('.wide').append(b)}
function story(id=0){panel($('#stories'),'');tales.forEach((t,i)=>t.open=i===id)}
function card(h,p){show('<small>Нижний регистр</small><h2>'+h+'</h2><p>'+p+'</p>')}
const memory=new Set()
function seen(k){try{return localStorage.getItem('nr.'+k)==='1'||memory.has(k)}catch{return memory.has(k)}}
function mark(k){memory.add(k);try{localStorage.setItem('nr.'+k,'1')}catch{}}
function umbrella(){
 mark('tag')
 card('Зелёный зонт','К ручке привязана багажная бирка. На лицевой стороне — «Иокогама». На обороте аккуратным почерком выведено «На случай, если я однажды не успею».<br><br>Кто-то сунул под бечёвку чек из нашего бара. На чеке обведена чашка чая.')
}
function order(){
 show('<small>За стойкой</small><h2>Что налить?</h2><button class="choice" id="tea">Чай с жасмином</button><button class="choice" id="juice">Мандариновый фреш</button><button class="choice" id="coffee">Кофе по-венски</button>')
 $('#tea').onclick=()=>{if(seen('tag')){mark('key');card('Чай на двоих','Из-под блюдца выпал крошечный латунный ключ. Барменша ничуть не удивилась.<br><br>— Вот и прекрасно. А то за кулисами опять капает, а дверь заперта.')}else card('Чай с жасмином','— Вам в чашку или в термос? В термосе обычно берут те, кто забыл зонт. Кстати, за кулисами чей-то стоит.')}
 $('#juice').onclick=()=>card('Мандариновый фреш','Август долго смотрел, как барменша выжимает сок. Потом молча положил рядом с вашим стаканом ещё одну мандаринку. Целую.')
 $('#coffee').onclick=()=>card('Кофе по-венски','Сливки подрагивают в такт контрабасу. Август заметил это и играет чуть тише.')
}
function lock(){
 if(!seen('key'))return card('Заперто','За дверью идёт дождь. Совершенно отчётливо слышно, как вода стучит по жестяному козырьку.<br><br>У соседней двери стоит сухой зелёный зонт.')
 mark('rain');card('Служебный выход','Ключ повернулся. За дверью — мокрый переулок Иокогамы. Под козырьком ночного клуба стоит пожилая драконица и сосредоточенно смотрит на часы.<br><br>— Вы к Агате? Она сейчас выйдет. Одну секундочку…<br><br>Дождь прекращается.')
 inside.insertAdjacentHTML('beforeend','<button class="choice" id="readrain">Прочесть байку о дожде</button>');$('#readrain').onclick=()=>story(0)
}
function cat(){card('Дежурный по входу',seen('rain')?'Кот смотрит на ваши мокрые ботинки. В Петербурге уже час как сухо.':'Рыжий приоткрывает один глаз. Из-за двери доносятся звуки саксофона. Кот пропускает вас без билета.')}
const places=[
[[27,57,'Афиша',()=>$('#board').click()],[56,64,'Войти в клуб',1],[88,73,'Кот',cat]],
[[13,47,'В бар',2],[91,47,'За кулисы',4],[56,86,'Программка',programme],[51,68,'Слушать',()=>{if(n===3)load(0);else toggle()}]],
[[11,48,'В зал',1],[89,48,'Кабинет',5],[24,75,'Байки',()=>story()],[53,67,'Меню',order],[78,72,'Книга жалоб',()=>$('#book').click()]],
band.map((b,i)=>[10+i*16,60,['Агата','Мори-сан','Мистер Вульф','Людмила','Эдик','Август'][i],()=>profile(i)]),
[[15,56,'В зал',1],[57,54,'Гримёрная',3],[90,55,'Дверь',lock],[71,79,'Зонт',umbrella]],
[[11,43,'В бар',2],[53,63,'Дневник',()=>$('#office').click()],[84,59,'Граммофон',()=>{dlg.close();load(3)}],[53,30,'Фотография',()=>show('<img src="first.webp" style="width:100%;margin-top:20px" alt="ВИА Вытесненные"><p>Наш первый общий портрет</p>')]]
]
const parentRooms=[null,0,1,4,1,2],returns=['','На улицу','В зал','За кулисы','В зал','В бар']
function visit(i){dlg.close();if(location.hash==='#'+keys[i])render();else location.hash=keys[i]}
function fit(){
 let h=scene.clientHeight,w=scene.clientWidth
 const ratio=1672/941
 const limit=current===0&&w<h?w*2.35:Infinity
 const width=Math.min(h*ratio,limit)
 world.style.width=width+'px'
 world.style.setProperty("--label-scale",Math.min(1,width/(current===3?840:640)))
 scene.scrollLeft=Math.max(0,width-w)*(current===0?.605:.5)
}
// Keep each decoded scene ready for the next visit. Failed loads can be retried.
const scenes=new Map()
function prepareRoom(id,priority='low'){
 const cached=scenes.get(id)
 if(cached){
  if(priority==='high')cached.image.fetchPriority='high'
  return cached.ready
 }
 const image=new Image()
 image.fetchPriority=priority
 image.decoding='async'
 image.alt=roomNames[id]+' · Нижний регистр'
 image.src='room'+id+'.webp'
 const ready=image.decode().then(()=>image).catch(error=>{
  scenes.delete(id)
  throw error
 })
 scenes.set(id,{image,ready})
 return ready
}
function warmNeighbours(id){
 const adjacent=new Set([parentRooms[id],...places[id].map(place=>place[3])])
 for(const next of adjacent){
  if(typeof next==='number')prepareRoom(next).catch(()=>{})
 }
}
let transition=0
async function render(){
 const ticket=++transition
 const route=location.hash
 const target=Math.max(0,keys.indexOf(route.slice(1)))
 const stale=()=>ticket!==transition||route!==location.hash
 dlg.close()
 scene.setAttribute('aria-busy','true')
 const timer=setTimeout(()=>{if(!stale())$('#where').textContent='Загружаем…'},400)
 let art
 try{
  art=await prepareRoom(target,'high')
  await art.decode()
 }catch{
  if(stale())return
  scenes.delete(target)
  $('#where').textContent=roomNames[current]
  show('<h2>Не удалось загрузить комнату</h2><button class="choice" id="retry">Повторить</button>')
  $('#retry').onclick=render
  return
 }finally{
  clearTimeout(timer)
  if(ticket===transition)scene.removeAttribute('aria-busy')
 }
 if(stale())return
 // Build the controls offscreen and commit the image and controls in one paint.
 const spots=document.createDocumentFragment(),actions=document.createDocumentFragment()
 current=target
 dlg.close()
 const back=$('#back');back.hidden=![1,3].includes(current);back.textContent=returns[current];back.onclick=()=>visit(parentRooms[current])
 places[current].forEach(([x,y,name,target])=>{
 let b=document.createElement('button');b.className='spot'+(current===0&&target===1?' enter':'')
 b.style.left=x+'%';b.style.top=y+'%';b.innerHTML='<span>'+name+'</span>'
 let m=document.createElement('button');m.textContent=name
 b.onclick=m.onclick=()=>typeof target==='number'?visit(target):target()
 spots.append(b);actions.append(m)
 })
 if(current===1||current===3){
  let b=document.createElement('button');b.textContent=returns[current];b.onclick=back.onclick;actions.append(b)
 }
 const prev=$('#art')
 if(prev!==art){prev.removeAttribute('id');art.id='art';prev.replaceWith(art)}
 $('#spots').replaceChildren(spots)
 $('#actions').replaceChildren(actions)
 $('#where').textContent=roomNames[current];document.title=art.alt
 if(current===1){const sync=()=>{let t=a.paused||n===3?'Слушать':'Пауза';$('#spots').lastChild.firstChild.textContent=t;$('#actions').children[3].textContent=t};a.onplay=sync;a.onpause=()=>{draw();sync()};sync()}else{a.onplay=null;a.onpause=draw}
 warmNeighbours(current)
 world.dataset.room=current;fit();world.classList.remove('arrive');void world.offsetWidth;world.classList.add('arrive')
 if(location.hash==='#songs')programme()
}
$('#light').onclick=()=>$('#light').ariaPressed=String(!world.classList.toggle('dark'))
$('#home').onclick=()=>visit(0)
$('#map').onclick=()=>{
 show('<small>Нижний регистр</small><h2>Карта клуба</h2><div id="directions"></div>')
 ;[0,1,2,5,4,3].forEach(i=>{let b=document.createElement('button');b.innerHTML='<img src="room'+i+'.webp" alt="">'+roomNames[i];b.disabled=i===current;b.onclick=()=>visit(i);$('#directions').append(b)})
}
$('#shrink').onclick=()=>{let mini=$('.player').classList.toggle('mini');$('#shrink').textContent=mini?'+':'−';$('#shrink').ariaLabel=mini?'Развернуть плеер':'Свернуть плеер'}
window.addEventListener('hashchange',render)
new ResizeObserver(fit).observe(scene)
render()
