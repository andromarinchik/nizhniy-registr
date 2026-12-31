const $=q=>document.querySelector(q), a=$('audio'), tracks=[['mori','Когда дама поёт','3:20'],['blues','Декабрьский блюз','4:30'],['sleep','Спите, мой милый','6:40'],['newyear','Мандаринов хватит на всех','5:08']], icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>', triangle='M6 3L21 12L6 21Z',pause='M5 4H10V20H5ZM14 4H19V20H14Z'
let n=0
$('#prev').innerHTML=icon('M4 5H7V19H4ZM20 5L8 12L20 19Z')
$('#next').innerHTML=icon('M17 5H20V19H17ZM4 5L16 12L4 19Z')
function sound(){ $('#mute').innerHTML=icon('M2 9H6L12 4V20L6 15H2Z'+(a.muted?'M15 10L16 9L22 15L21 16ZM21 9L22 10L16 16L15 15Z':'M15 7Q21 12 15 17V14Q17 12 15 10ZM18 4Q29 12 18 20V18Q26 12 18 6Z'));$('#mute').ariaLabel=a.muted?'Включить звук':'Выключить звук'}
sound();$('#mute').onclick=()=>{a.muted=!a.muted;sound()}
tracks.slice(0,3).forEach(([file,name,d],i)=>{let b=document.createElement('button');b.className='song';b.innerHTML='<span class="num"></span><span>'+name+(i===3?'<small>Вокал — Марина Андронова</small>':'')+'</span><span>'+d+'</span>';b.onclick=()=>n===i?toggle():load(i);$('#list').append(b)})
function draw(){
let playing=!a.paused
$('#listen').innerHTML=icon(playing?pause:triangle)+(playing?'Пауза':'Слушать концерт')
$('#play').innerHTML=icon(playing?pause:triangle);$('#play').ariaLabel=playing?'Пауза':'Воспроизвести'
document.querySelectorAll('.song').forEach((el,i)=>{el.classList.toggle('active',n===i);el.firstChild.textContent=n===i?(playing?'Ⅱ':'▶'):'0'+(i+1)})
}
function go(){a.play().catch(e=>{if(e.name!=='AbortError')$('.notice').textContent='Запись не загрузилась. Попробуйте ещё раз.'})}
function load(i,start=true){n=i;a.src=tracks[n][0]+'.mp3';$('#title').textContent=tracks[n][1];$('#total').textContent=tracks[n][2];$('#credit').textContent=n===3?'Марина Андронова и ВИА «Вытесненные»':'ВИА «Вытесненные»';draw();if(start)go()}
function toggle(){a.paused?go():a.pause()}
a.onplaying=()=>{$('.notice').textContent='';draw()};a.onpause=draw;a.onended=()=>{if(n<2)load(n+1);else{draw();a.currentTime=0}}
$('#prev').onclick=()=>load(n===3?2:(n+2)%3);$('#next').onclick=()=>load(n===3?0:(n+1)%3);$('#play').onclick=$('#listen').onclick=toggle
a.ontimeupdate=()=>{let t=Math.floor(a.currentTime);$('#time').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');$('input').value=a.duration?1000*a.currentTime/a.duration:0}
$('input').oninput=e=>{if(a.duration)a.currentTime=a.duration*e.target.value/1000}
load(0,false)
function show(html){restore();$('#inside').innerHTML=html;$('dialog').showModal();$('dialog').scrollTop=0}
$('#close').onclick=()=>$('dialog').close()
$('#menu').onclick=()=>$('#menu').ariaExpanded=$('nav').classList.toggle('open')+''
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').ariaExpanded='false'}
const band=[
['Агата О’Ши','Вокал','d730','Драконица. По отцу ирландка, по матери из семьи японских драконов, из поколения в поколение заведующих осадками в префектуре Канагава. В Иокогаме Агата научилась петь так, что даже якудза боялись её перебить.',[0,2,1]],
['Мори Рэй','Фортепиано','a281','Для своих — Мори-сан. Танцующий скелет из Японии. О некоторых обстоятельствах прежней службы предпочитает вежливо умалчивать. Обожает бенгальские огни. Дата рождения неизвестна. Дата смерти — некорректный вопрос.',[2,1]],
['Мистер Вульф','Саксофон','de2d','Пожилой оборотень. Имени его никто не знает. В нагрудном кармане носит часы, а в нотной папке — свежую газету. Если после полнолуния задремлет в кресле, будьте добры, укройте ему ноги пледом.',[1]],
['Людмила Аркадьевна Кальмарова','Ударные','1034','Восемь щупалец, три сердца и абсолютная власть над ритмом. Чай пьёт из тончайшего фарфора. По звону ложечки о край чашки весь ансамбль знает, когда вступать.',[1]],
['Эдик','Гитара','bc99','Инкуб. На вопрос, со сколькими поклонницами он познакомился после концерта, обычно отвечает, что концерт ещё не окончен. Для этого ответа у него припасена особая улыбка. Фотографу удалось её запечатлеть.',[]],
['Август','Контрабас','1f7c','Гусенька для Людмилы Аркадьевны, Гусик для Агаты и неизменно господин Август для Мори-сана. Очень большой, очень пушистый и очень застенчивый. В новогоднюю ночь ему удалось спрятаться за ёлкой почти на одну пятую.',[1]]]
const tales=[...document.querySelectorAll('details')]
function profile(i){
const [name,role,img,bio,ids]=band[i]
show('<div class="profile"><img src="'+img+'.webp" alt="'+name+'"><article><small>'+role+'</small><h2>'+name+'</h2><p>'+bio+'</p><div id="related"></div></article></div>')
ids.forEach(id=>{const el=tales[id],b=document.createElement('button');b.textContent='↗ '+el.querySelector('summary').textContent;b.onclick=()=>{$('dialog').close();story(id)};$('#related').append(b)})
}
band.forEach(([name,role,img],i)=>{let b=document.createElement('button');b.innerHTML='<img class="portrait" loading="lazy" src="'+img+'.webp" alt="">'+name+'<i>'+role+'</i>';b.onclick=()=>profile(i);$('.cast').append(b)})
$('#office').onclick=()=>show('<small>Художественный руководитель</small><h2>Марина Андронова</h2><p>31 декабря 2026 года мы основали вокально-инструментальный ансамбль «Вытесненные». К концу дня у нас уже была собственная осьминожиха.</p><button class="cta" id="duet">▶　Мандаринов хватит на всех</button>')
$('#board').onclick=()=>show('<small>Сегодня на сцене</small><h2>ВИА «Вытесненные»</h2><p>С программой «Живые люди»</p><img width="175" src="cover.png" alt=""><p>Начало в 23:00.<br>Окончание непредсказуемо.</p><button id="begin" class="cta">▶　Слушать с начала</button>')
$('#book').onclick=()=>show('<small>Нижний регистр</small><h2>Книга жалоб и предложений</h2><p>Напишите записку. Мы откроем черновик в вашей почтовой программе. Отправить письмо нужно будет там.</p><textarea maxlength="3000" placeholder="Дорогая редакция…" aria-label="Записка" style="width:100%;height:130px;padding:12px;font:18px Georgia;background:#ffedc9;margin-bottom:15px"></textarea><button class="cta" id="write">Открыть письмо</button><button class="noteLink" id="note">Сохранить записку на устройстве</button>')
$('#inside').onclick=e=>{let id=e.target.id;if(id==='begin'||id==='duet'){$('dialog').close();load(id==='begin'?0:3);if(id==='begin')visit(1)}if(id==='write'){let t=$('textarea');if(!t.value.trim())return t.focus();location.href='mailto:andromarinchik@gmail.com?subject='+encodeURIComponent('Нижний регистр · Записка администрации')+'&body='+encodeURIComponent(t.value)}if(id==='note'){let t=$('textarea');if(!t.value.trim())return t.focus();let link=document.createElement('a');link.download='Записка в Нижний регистр.txt';link.href=URL.createObjectURL(new Blob(['Клуб «Нижний регистр»\n\n'+t.value],{type:'text/plain'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000)}}
$('#lyrics').onclick=()=>show(`<h2>Когда дама поёт</h2><p class="verse">Я как-то пела в Иокогаме,
В клубе одном ночном,
Там часто — бывали — скандалы — с деньгами…
И иногда — с ножом.

Там дамы бывали весьма откровенны,
И публика — на миллион,
Но только один господин с хризантемой
Всегда уважал закон.

Однажды за столиком возле эстрады
Сидел господин в голубом.
Он мне был знаком по гулянкам в «Микадо»,
Но нынче дело было в другом.

Я пела как раз о разлуке и страсти
И, мельком взглянув в тёмный зал,
Увидела, как по веленью запястья
Направился в цель кинжал.

И вспыхнула роза на лацкане светлом,
А в горле остался крик,
И, словно поклон мне отвесив при этом,
Он к скатерти лбом приник.

— А как же ваш браунинг? — после концерта
Спросила я, пудря нос.
Он вспыхнул, как мальчик, и вместо ответа
Задал мне встречный вопрос…

— Стрелять?! Когда дама поёт?!</p>`)
