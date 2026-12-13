'use strict'

// Данные вымышлены. Все операции выполняются в памяти этой страницы и в sessionStorage.
const $=id=>document.getElementById(id)
const catalog=[
 ['Афиша школьного театра',4800,3,'Дизайн','Figma','Сцена',1,1,'Сверстать афишу в A3 и версию для соцсетей. Текст и размеры уже готовы.'],
 ['Telegram-бот с расписанием',3450,5,'Боты','Python','Студия Линия',1,0,'Бот показывает расписание клуба. На сдаче — тестовый бот и короткая инструкция запуска.'],
 ['Субтитры для трёх роликов',2600,1,'Монтаж','','Кадр',0,1,'Добавить русские субтитры к трём коротким роликам.'],
 ['Пять текстов для выставки',1600,4,'Тексты','','Контур',0,0,'Написать пять коротких описаний работ для выставки.'],
 ['Свести вокал и бит',4200,6,'Музыка','','Пауза',1,1,'Свести две дорожки, отдать WAV и MP3.'],
 ['Эмблема для команды',3500,7,'Дизайн','Figma','Север',0,0,'Нарисовать одну эмблему и отдать SVG и PNG.'],
 ['Обновить меню сайта',6200,5,'Боты','JS','Студия Линия',1,0,'Обновить меню, сохранив текущее содержание.'],
 ['Обложка для сингла',3000,6,'Дизайн','Figma','Север',0,1,'Сделать одну квадратную обложку в PNG.'],
 ['Монтаж короткого интервью',5400,7,'Монтаж','','Кадр',0,0,'Собрать один ролик из предоставленных материалов.'],
 ['Отредактировать описания',1900,2,'Тексты','','Контур',1,0,'Вычитать четыре карточки, сохранив смысл.'],
 ['Простой бот-напоминалка',3100,4,'Боты','Python','Пауза',0,1,'Отправлять напоминание по установленному расписанию.']
].map(([title,price,due,cat,stack,name,verified,online,result],i)=>({id:i,title,price,due,cat,stack,name,verified,online,result}))
const categories=['Все','Дизайн','Монтаж','Боты','Тексты','Музыка']
const money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽'
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const visual=(x,detail=false)=>x.id===0?`<span class="visual design"><img src="${detail||mode==='grid'?'stage.svg':'stage-banner.svg'}" alt="Пример афиши"></span>`:''
const portfolio=['Афиша для школьного фестиваля','Обложка для музыкального релиза','Telegram-бот с расписанием']
const deadline=x=>x.due===1?'Сегодня':'До '+x.due+' дн.'

const replies=[2,4,0,1,3,2,5,0,0,0,0]
const minutes=[12,24,8,36,45,20,47,2,4,5,6]
const filters=['price','due','sort','stack','verified']
const storageKey='xorus-demo-dark-v1'
const demoText='Демо. Заказчик не получит отклик. Между устройствами отклики не синхронизируются.'
const drafts=new Map()
const applications=new Set()
const examples=[
  {title:'Оформить обложку плейлиста',cat:'Дизайн',result:'Собрать квадратную обложку для плейлиста о путешествиях. Сдать один PNG.'},
  {title:'Смонтировать ролик о музее',cat:'Монтаж',result:'Собрать из готовых кадров ролик на одну минуту. Сдать MP4.'},
  {title:'Написать подписи к фотографиям',cat:'Тексты',result:'Подготовить пять коротких подписей к снимкам для школьной выставки.'}
]
let cat='Все',mode='list',onlyOnline=false,own=null
let orderDraft={template:0,price:2200,due:5}
function restoreOwn(data){
  if(!data||!Number.isInteger(data.template)||!examples[data.template]||
     !Number.isInteger(data.price)||data.price<1||data.price>1000000||
     ![1,3,5,7].includes(data.due))return null
  return {...examples[data.template],id:catalog.length,price:data.price,due:data.due,
    template:data.template,name:'Автор Мира',mine:true,online:false,stack:''}
}
try{
  const saved=JSON.parse(sessionStorage.getItem(storageKey)||'{}')
  own=restoreOwn(saved.own)
  if(own)orderDraft={template:own.template,price:own.price,due:own.due}
  if(Array.isArray(saved.sent))for(const id of saved.sent)if(Number.isInteger(id)&&catalog[id])applications.add(id)
}catch{}
function save(){
  // Комментарии и черновики не записываются в хранилище.
  try{sessionStorage.setItem(storageKey,JSON.stringify({sent:[...applications],
    own:own&&{template:own.template,price:own.price,due:own.due}}))}catch{}
}
function tasks(){return own?[own,...catalog]:catalog}
function findTask(id){return tasks().find(x=>x.id===Number(id))}
function countLabel(n,words){return n+' '+words[n%100>=11&&n%100<=14?2:n%10===1?0:n%10>=2&&n%10<=4?1:2]}
function countTasks(n){return countLabel(n,['задача','задачи','задач'])}
const norm=s=>s.trim().toLocaleLowerCase('ru-RU').replaceAll('ё','е').replace(/[\s‐‑–—-]+/g,' ')
$('chips').innerHTML=categories.map(x=>`<button data-cat="${x}" aria-pressed="${x===cat}">${x}</button>`).join('')
function chosen(){
  return [
    ['price',$('price').value?'От '+money(+$('price').value):''],
    ['due',$('due').value?deadline({due:+$('due').value}):''],
    ['stack',$('stack').value],
    ['verified',$('verified').checked?'Проверено':''],
    ['online',onlyOnline?'В сети':''],
    ['sort',$('sort').value?$('sort').selectedOptions[0].textContent:'']
  ].filter(([,label])=>label)
}
function card(x){
  const sent=applications.has(x.id)
  const activity=x.mine?'Ваша задача':replies[x.id]?countLabel(replies[x.id],['отклик','отклика','откликов']):'Новый · '+minutes[x.id]+' мин'
  return `<button class="card" data-task="${x.id}" aria-haspopup="dialog">
    ${visual(x)}
    <span class="info">
      <span class="job">${esc(x.title)}</span>
      <span class="price">${money(x.price)}</span>
      <span class="sub">
        <span>${deadline(x)}</span><span>Онлайн</span>
        ${sent?'<span class="reply-marker">Отклик отправлен</span>':'<span>'+activity+'</span>'}
        ${x.online?'<span class="presence" aria-label="Заказчик в сети">В сети</span>':''}
      </span>
    </span>
  </button>`
}
function draw(){
  const q=norm($('query').value)
  const list=tasks().filter(x=>(cat==='Все'||x.cat===cat)
    &&(!$('stack').value||x.stack===$('stack').value)
    &&(!onlyOnline||x.online)&&(!$('verified').checked||x.verified)
    &&x.price>=Number($('price').value)
    &&(!$('due').value||x.due<=Number($('due').value))
    &&(!q||norm([x.title,x.cat,x.stack,x.result].join(' ')).includes(q)))
  if($('sort').value==='high')list.sort((a,b)=>b.price-a.price)
  if($('sort').value==='soon')list.sort((a,b)=>a.due-b.due)
  const active=chosen()
  $('count').textContent=active.length?' · '+active.length:''
  $('results').textContent=countTasks(list.length)
  $('show').textContent=list.length?'Показать '+countLabel(list.length,['задачу','задачи','задач']):'Нет совпадений'
  $('selected').innerHTML=active.map(([key,label])=>`<button data-remove="${key}" aria-label="Убрать фильтр ${esc(label)}">${esc(label)} ×</button>`).join('')
  $('online').setAttribute('aria-checked',String(onlyOnline))
  for(const b of $('chips').children)b.setAttribute('aria-pressed',String(b.dataset.cat===cat))
  document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)))
  $('feed').className='grid '+mode
  $('feed').innerHTML=list.map(card).join('')||emptyFeed(q,active.length)
}
function emptyFeed(q,count){
 const filtered=Boolean(count||cat!=='Все')
 if(!q&&!filtered)return '<div class="empty"><p>Пока нет задач</p></div>'
 const action=q?'<button type="button" data-clear-search>Очистить поиск</button>':''
 const reset=filtered?'<button type="button" data-clear-filters>Сбросить фильтры</button>':''
 return '<div class="empty"><p>Нет совпадений</p>'+action+reset+'</div>'
}


document.addEventListener('pointerdown',e=>document.documentElement.classList.toggle('touch-input',e.pointerType==='touch'),true)
document.addEventListener('keydown',()=>document.documentElement.classList.remove('touch-input'),true)
const drawer=$('drawer')
const advanced=$('advanced')
let origin=null, activeTask=null
const grip='<div class="grip" aria-hidden="true"></div>'
const closeButton='<button type="button" data-close>Закрыть</button>'
function openSheet(dialog,trigger){
  if(dialog.open)return
  $('presets').hidden=true
  origin={scroll:window.scrollY,trigger,id:trigger?.dataset.task}
  document.documentElement.classList.add('showing')
  dialog.showModal()
}
function sheet(heading,content,trigger){
  drawer.innerHTML=grip+`<div class="drawer-head">${heading}${closeButton}</div>
    <section class="drawer-main task-sheet">${content}</section>`
  openSheet(drawer,trigger)
  $('sheet-title').focus({preventScroll:true})
  drawer.scrollTop=0
}
function terms(x){
  return `<div class="sheet-terms"><strong>${money(x.price)}</strong><span>${deadline(x)}</span></div>`
}
function taskSheet(x,trigger){
  if(!x)return
  activeTask=x
  const sent=applications.has(x.id)
  const draft=drafts.get(x.id)
  let action=`<button type="button" class="primary reply-cta" data-begin-apply>Откликнуться</button>`
  if(x.mine)action='<p class="hint">Это ваша тестовая задача. Откликнуться на неё может только другой исполнитель.</p><button data-edit>Изменить пример</button>'
  if(sent){
    action=`<div class="reply-sent" role="status"><strong>Отклик отправлен</strong>
      <span>${demoText}</span>
      ${draft?.example?'<span>Пример · '+esc(portfolio[draft.example-1])+'</span>':''}
      ${draft?.note?'<span class="note">'+esc(draft.note)+'</span>':''}</div>
      <button type="button" class="primary reply-cta" data-close>К задачам</button>`
  }
  sheet(`<span class="hint">${esc(x.cat)} · Онлайн</span>`,
    `${visual(x,true)}<h2 id="sheet-title" tabindex="-1">${esc(x.title)}</h2>
    ${terms(x)}<p class="sheet-result">${esc(x.result)}</p>
    <p class="hint contact">${esc(x.name)}${x.verified?' · Проверено':''}${x.online?'<span class="presence">В сети</span>':''}</p>
    ${action}`,trigger)
}
function applyStep(x){
  if(!x||x.mine||applications.has(x.id))return
  const draft=drafts.get(x.id)??{confirm:false,example:'',note:''}
  sheet('<button type="button" data-back-task>Назад</button>',`
    <h2 id="sheet-title" tabindex="-1">Быстрый отклик</h2>
    <p class="apply-task-title">${esc(x.title)}</p>
    ${terms(x)}
    <form id="quick-reply" autocomplete="off">
      <label class="deadline-confirm"><input type="checkbox" name="confirm" required ${draft.confirm?'checked':''}> Успею к этому сроку</label>
      <label class="reply-field">Пример из портфолио <span>необязательно</span>
        <select name="portfolio"><option value="">Не прикладывать</option>
        ${portfolio.map((t,i)=>`<option value="${i+1}" ${+draft.example===i+1?'selected':''}>${esc(t)}</option>`).join('')}</select>
      </label>
      <label class="reply-field">Комментарий <span>необязательно</span>
        <textarea name="note" rows="2" maxlength="240" placeholder="Без личных данных">${esc(draft.note)}</textarea>
      </label>
      <p class="hint" id="demo-note">${demoText}</p>
      <button class="primary reply-cta" type="submit" aria-describedby="demo-note">Отправить отклик</button>
    </form>`)
}
function readReply(f){
  return {confirm:f.elements.confirm.checked,example:f.elements.portfolio.value,note:f.elements.note.value}
}
drawer.addEventListener('input',e=>{
  const f=e.target.form
  if(f?.id==='quick-reply'&&activeTask)drafts.set(activeTask.id,readReply(f))
  if(f?.id==='local-task')orderDraft=readOrder(f)
})
drawer.addEventListener('submit',e=>{
  e.preventDefault()
  const f=e.target
  if(!f.reportValidity())return
  if(f.id==='local-task'){
    const mine=restoreOwn(readOrder(f))
    if(!mine)return
    own=mine
    save()
    resetFilters(true)
    origin={scroll:0,id:String(mine.id)}
    taskSheet(mine)
    return
  }
  const x=activeTask
  if(f.id!=='quick-reply'||!x||x.mine||applications.has(x.id)||!f.elements.confirm.checked)return
  drafts.set(x.id,readReply(f))
  applications.add(x.id)
  save()
  draw()
  taskSheet(x)
})


function createSheet(trigger){
  activeTask=null
  const d=orderDraft
  sheet('<span class="hint">Демо · Онлайн</span>',`
    <h2 id="sheet-title" tabindex="-1">${own?'Изменить пример':'Создать задачу'}</h2>
    <p class="hint">Пример появится только в вашей вкладке. Другие люди его не увидят.</p>
    <form id="local-task" autocomplete="off">
      <label class="reply-field">Что нужно сделать?
        <select name="template">${examples.map((item,i)=>`<option value="${i}" ${i===d.template?'selected':''}>${esc(item.title)}</option>`).join('')}</select></label>
      <label class="reply-field">Бюджет, ₽
        <input name="budget" type="number" inputmode="numeric" min="1" max="1000000" step="1" required value="${d.price||''}"></label>
      <label class="reply-field">Когда нужен результат?
        <select name="days">${[1,3,5,7].map(i=>`<option value="${i}" ${i===d.due?'selected':''}>${deadline({due:i})}</option>`).join('')}</select></label>
      <button class="primary reply-cta" type="submit">${own?'Сохранить пример':'Добавить в демо'}</button>
    </form>`,trigger)
}
function readOrder(f){
  const s=f.elements
  return {template:+s.template.value,price:+s.budget.value,due:+s.days.value}
}
function activitySheet(profile,trigger){
  activeTask=null
  const sent=catalog.filter(t=>applications.has(t.id))
  const links=sent.map(t=>`<button class="saved" data-task="${t.id}">${esc(t.title)}</button>`).join('')
  const profileText=`<h2 id="sheet-title" tabindex="-1">Автор Мира</h2>
    <p class="hint">Вымышленный профиль · Только в этой вкладке</p>
    ${own?`<h3>Моя задача</h3><button class="saved" data-task="${own.id}">${esc(own.title)}</button>`:''}`
  const chats=`<h2 id="sheet-title" tabindex="-1">Чаты</h2>
    <p>В демо нет переписки с заказчиками. Здесь можно посмотреть свои тестовые отклики.</p>`
  sheet('<span class="hint">XORUS · Демо</span>',`${profile?profileText:chats}
    <h3>Мои отклики · ${sent.length}</h3>
    ${links||'<p class="hint">Вы ещё не откликались.</p>'}
    ${profile?`<h3>Примеры работ</h3><ul class="works">${portfolio.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}
    <button data-close class="primary reply-cta">К задачам</button>
    ${profile&&(own||sent.length)?'<button class="clear-demo" data-start-over>Сбросить демо</button>':''}`,trigger)
}
function resetFilters(clearQuery=false){
  for(const id of filters){
    if(id==='verified')$(id).checked=false
    else $(id).value=''
  }
  if(clearQuery)$('query').value=''
  cat='Все'
  onlyOnline=false
  $('chips').scrollLeft=0
  draw()
}
const presets=$('presets')
const query=$('query')
function search(){
  window.scrollTo(0,0)
  query.focus({preventScroll:true})
  if(!query.value)presets.hidden=false
}
query.addEventListener('focus',()=>{presets.hidden=!!query.value})
query.addEventListener('input',()=>{presets.hidden=true;draw();window.scrollTo(0,0)})
query.addEventListener('keydown',e=>{
  if(e.key==='Enter'){e.preventDefault();presets.hidden=true;query.blur()}
  if(e.key==='Escape')presets.hidden=true
})
document.addEventListener('click',e=>{if(!e.target.closest('.finder,#search'))presets.hidden=true})
document.addEventListener('focusin',e=>{if(!e.target.closest('.finder'))presets.hidden=true})
presets.onclick=e=>{
  const choice=e.target.closest('[data-preset]')?.dataset.preset
  if(!choice)return
  resetFilters(true)
  if(choice==='today')$('due').value='1'
  if(choice==='python')$('stack').value='Python'
  if(choice==='money')$('price').value='3000'
  presets.hidden=true
  draw()
  query.blur()
  window.scrollTo(0,0)
}
for(const key of filters)$(key).addEventListener('change',draw)
$('online').onclick=()=>{onlyOnline=!onlyOnline;draw()}
$('selected').onclick=e=>{
  const k=e.target.closest('[data-remove]')?.dataset.remove
  if(!k)return
  if(k==='verified')$('verified').checked=false
  else if(k==='online')onlyOnline=false
  else $(k).value=''
  draw()
}
$('chips').onclick=e=>{
  const b=e.target.closest('[data-cat]')
  if(!b)return
  cat=b.dataset.cat
  draw()
  const box=$('chips').getBoundingClientRect(), pos=b.getBoundingClientRect()
  if(pos.right>box.right)$('chips').scrollLeft+=pos.right-box.right
  if(pos.left<box.left)$('chips').scrollLeft-=box.left-pos.left
}
document.querySelector('.view').onclick=e=>{
  const b=e.target.closest('[data-mode]')
  if(b){mode=b.dataset.mode;draw()}
}
$('feed').onclick=e=>{
  const b=e.target.closest('[data-task]')
  if(b){taskSheet(findTask(b.dataset.task),b);return}
  if(e.target.closest('[data-clear-search]')){
    query.value=''
    draw()
    query.focus({preventScroll:true})
    presets.hidden=true
  }
  if(e.target.closest('[data-clear-filters]')){
    resetFilters(true)
    $('openfilters').focus({preventScroll:true})
  }
}
$('openfilters').onclick=e=>openSheet(advanced,e.currentTarget)
$('reset').onclick=()=>resetFilters(true)
$('catalog').onclick=()=>{resetFilters(true);window.scrollTo(0,0)}
$('search').onclick=search
for(const key of ['create','mobile-create'])$(key).onclick=e=>createSheet(e.currentTarget)
for(const key of ['chats','profile'])$(key).onclick=e=>activitySheet(key==='profile',e.currentTarget)


drawer.addEventListener('click',e=>{
  const hit=e.target.closest('button')
  if(!hit)return
  if(hit.hasAttribute('data-begin-apply'))return applyStep(activeTask)
  if(hit.hasAttribute('data-back-task'))return taskSheet(activeTask)
  if(hit.hasAttribute('data-task'))return taskSheet(findTask(hit.dataset.task))
  if(hit.hasAttribute('data-edit'))return createSheet()
  if(hit.hasAttribute('data-start-over')){
    applications.clear()
    drafts.clear()
    own=null
    orderDraft={template:0,price:2200,due:5}
    save()
    resetFilters(true)
    origin={scroll:0,trigger:$('profile')}
    drawer.close()
  }
})
for(const d of [advanced,drawer]){
  let down=null
  d.addEventListener('click',e=>{
    if(e.target.closest('[data-close]')){d.close();return}
    if(e.target!==d)return
    const r=d.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
  })
  d.addEventListener('pointerdown',e=>{
    down=null
    if(!e.target.closest('.grip,.drawer-head')||e.target.closest('button'))return
    down=e.clientY
    e.target.setPointerCapture?.(e.pointerId)
  })
  d.addEventListener('pointerup',e=>{
    if(down!==null&&e.clientY-down>45)d.close()
    down=null
  })
  d.addEventListener('pointercancel',()=>{down=null})
  d.addEventListener('close',()=>{
    if(drawer.open||advanced.open)return
    const previous=origin
    document.documentElement.classList.remove('showing')
    origin=null
    activeTask=null
    if(!previous)return
    const restore=()=>{
      if(drawer.open||advanced.open)return
      const target=previous.trigger?.isConnected?previous.trigger:$('feed').querySelector(`[data-task="${previous.id}"]`)
      target?.focus({preventScroll:true})
      window.scrollTo(0,d===advanced?0:previous.scroll)
    }
    restore()
    requestAnimationFrame(restore)
  })
}
const media=matchMedia('(max-width:620px)')
const view=document.querySelector('.view')
function placeControls(){
  const drop=document.querySelector('.drop')
  $('price').options[0].textContent=media.matches?'Любая':'Любая цена'
  $('due').options[0].textContent=media.matches?'Любой':'Любой срок'
  if(media.matches){
    document.querySelector('.finder').after($('openfilters'))
    $('mobile-filters').append($('selectors'),view)
  }else{
    drop.append($('selectors'),$('openfilters'))
    document.querySelector('.title').append(view)
  }
}
if(media.addEventListener)media.addEventListener('change',placeControls)
else media.addListener(placeControls)
placeControls()
draw()
