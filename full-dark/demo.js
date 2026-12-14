const pages={"create": "<div class=\"frame content narrow\"><a data-catalog-back class=\"backlink\" href=\"#catalog\">К задачам</a><header class=\"heading\"><h1>Разместить заказ</h1><p>Первая строка станет названием. Только вымышленные данные. Задача останется в этом браузере.</p></header><form class=\"new-job\" autocomplete=\"off\"><label>Что нужно сделать?<textarea name=\"brief\" minlength=\"12\" maxlength=\"900\" required rows=\"4\" placeholder=\"Например, нарисовать обложку для сингла\"></textarea></label><div class=\"field-pair\"><label>Бюджет, ₽<input name=\"budget\" type=\"number\" inputmode=\"decimal\" required min=\"100\" max=\"1000000\" step=\"0.01\" placeholder=\"3 000\"></label><label>Срок<input name=\"due\" type=\"date\" required min=\"2026-12-14\"></label></div><label>Направление<select name=\"category\"><option value=\"design\">Дизайн и рисунки</option><option value=\"study\">Учёба и домашка</option><option value=\"video\">Монтаж и контент</option><option value=\"bots\">Боты и автоматизации</option><option value=\"text\">Тексты</option><option value=\"music\">Музыка и звук</option><option value=\"other\">Разное</option></select></label><p class=\"note\">Формат · Онлайн</p><fieldset><legend>Стек для ботов и автоматизаций</legend><div class=\"stack\"><label class=\"check\"><input type=\"checkbox\" name=\"stack\" value=\"Python\">Python</label><label class=\"check\"><input type=\"checkbox\" name=\"stack\" value=\"JS\">JS</label><label class=\"check\"><input type=\"checkbox\" name=\"stack\" value=\"Cursor\">Cursor</label><label class=\"check\"><input type=\"checkbox\" name=\"stack\" value=\"Lovable\">Lovable</label><label class=\"check\"><input type=\"checkbox\" name=\"stack\" value=\"Bolt\">Bolt</label></div></fieldset><label class=\"check\"><input type=\"checkbox\" name=\"lawful\" value=\"1\" required><span>Без ночных смен, тяжёлого труда и запрещённых тем</span></label><button class=\"btn \">Добавить в демо</button></form></div>", "works": "<div class=\"frame content narrow\"><header class=\"heading\"><h1>Работы исполнителей</h1><p>Здесь только те примеры, которые исполнитель решил показать.</p></header><section class=\"panel\"><h2>Портфолио</h2><p class=\"note\">Публичных работ пока нет.</p></section><a class=\"backlink\" href=\"#catalog\">Смотреть задачи</a></div>", "chats": "<div class=\"frame content narrow\"><header class=\"heading\"><h1>Чаты</h1><p>Переписка в демо недоступна.</p></header><p class=\"note\">Пока нет диалогов.</p><a class=\"backlink\" href=\"#catalog\">Смотреть задачи</a></div>", "task0": "<article class=\"task-sheet\"><div class=\"sheet-nav\"><a class=\"backlink\" data-catalog-back href=\"#catalog\">К задачам</a><button class=\"plain js-close\" type=\"button\" aria-label=\"Закрыть задачу\" data-dismiss>Закрыть</button></div><div class=\"sheet-meta\">Дизайн и рисунки · Онлайн</div><div class=\"visual\"><img src=\"./stage.svg\" alt=\"Афиша школьной сцены\"></div><h1>Оформить афишу школьного театра</h1><div class=\"sheet-terms\"><strong>1 800 ₽</strong><span>До 28 декабря 2026 г.</span></div><details class=\"apply\" id=\"apply\"><summary class=\"btn\">Откликнуться</summary><h2>Быстрый отклик</h2><p class=\"note\">Тестовый отклик · Его никто не получит. Не указывайте личные данные.</p><form class=\"reply-form\" autocomplete=\"off\"><label class=\"check\"><input type=\"checkbox\" name=\"deadline\" value=\"1\" required><span>Успею к этому сроку</span></label><label>Комментарий <span>По желанию</span><textarea name=\"pitch\" maxlength=\"350\" rows=\"2\" placeholder=\"Коротко о результате\"></textarea></label><button class=\"btn \">Откликнуться в демо</button></form></details></article>", "task1": "<article class=\"task-sheet\"><div class=\"sheet-nav\"><a class=\"backlink\" data-catalog-back href=\"#catalog\">К задачам</a><button class=\"plain js-close\" type=\"button\" aria-label=\"Закрыть задачу\" data-dismiss>Закрыть</button></div><div class=\"sheet-meta\">Дизайн и рисунки · Онлайн</div><h1>Сделать обложку для плейлиста о путешествиях</h1><div class=\"sheet-terms\"><strong>1 100 ₽</strong><span>До 24 декабря 2026 г.</span></div><details class=\"apply\" id=\"apply\"><summary class=\"btn\">Откликнуться</summary><h2>Быстрый отклик</h2><p class=\"note\">Тестовый отклик · Его никто не получит. Не указывайте личные данные.</p><form class=\"reply-form\" autocomplete=\"off\"><label class=\"check\"><input type=\"checkbox\" name=\"deadline\" value=\"1\" required><span>Успею к этому сроку</span></label><label>Комментарий <span>По желанию</span><textarea name=\"pitch\" maxlength=\"350\" rows=\"2\" placeholder=\"Коротко о результате\"></textarea></label><button class=\"btn \">Откликнуться в демо</button></form></details></article>", "task2": "<article class=\"task-sheet\"><div class=\"sheet-nav\"><a class=\"backlink\" data-catalog-back href=\"#catalog\">К задачам</a><button class=\"plain js-close\" type=\"button\" aria-label=\"Закрыть задачу\" data-dismiss>Закрыть</button></div><div class=\"sheet-meta\">Учёба и домашка · Онлайн</div><h1>Разобрать с учеником задачи по геометрии, 8 класс</h1><div class=\"sheet-terms\"><strong>800 ₽</strong><span>До 21 декабря 2026 г.</span></div><details class=\"apply\" id=\"apply\"><summary class=\"btn\">Откликнуться</summary><h2>Быстрый отклик</h2><p class=\"note\">Тестовый отклик · Его никто не получит. Не указывайте личные данные.</p><form class=\"reply-form\" autocomplete=\"off\"><label class=\"check\"><input type=\"checkbox\" name=\"deadline\" value=\"1\" required><span>Успею к этому сроку</span></label><label>Комментарий <span>По желанию</span><textarea name=\"pitch\" maxlength=\"350\" rows=\"2\" placeholder=\"Коротко о результате\"></textarea></label><button class=\"btn \">Откликнуться в демо</button></form></details></article>", "task3": "<article class=\"task-sheet\"><div class=\"sheet-nav\"><a class=\"backlink\" data-catalog-back href=\"#catalog\">К задачам</a><button class=\"plain js-close\" type=\"button\" aria-label=\"Закрыть задачу\" data-dismiss>Закрыть</button></div><div class=\"sheet-meta\">Учёба и домашка · Онлайн</div><h1>Провести разговорную тренировку по английскому</h1><div class=\"sheet-terms\"><strong>900 ₽</strong><span>До 27 декабря 2026 г.</span></div><details class=\"apply\" id=\"apply\"><summary class=\"btn\">Откликнуться</summary><h2>Быстрый отклик</h2><p class=\"note\">Тестовый отклик · Его никто не получит. Не указывайте личные данные.</p><form class=\"reply-form\" autocomplete=\"off\"><label class=\"check\"><input type=\"checkbox\" name=\"deadline\" value=\"1\" required><span>Успею к этому сроку</span></label><label>Комментарий <span>По желанию</span><textarea name=\"pitch\" maxlength=\"350\" rows=\"2\" placeholder=\"Коротко о результате\"></textarea></label><button class=\"btn \">Откликнуться в демо</button></form></details></article>", "task4": "<article class=\"task-sheet\"><div class=\"sheet-nav\"><a class=\"backlink\" data-catalog-back href=\"#catalog\">К задачам</a><button class=\"plain js-close\" type=\"button\" aria-label=\"Закрыть задачу\" data-dismiss>Закрыть</button></div><div class=\"sheet-meta\">Монтаж и контент · Онлайн</div><h1>Смонтировать короткий ролик о музее из готовых кадров</h1><div class=\"sheet-terms\"><strong>2 200 ₽</strong><span>До 26 декабря 2026 г.</span></div><details class=\"apply\" id=\"apply\"><summary class=\"btn\">Откликнуться</summary><h2>Быстрый отклик</h2><p class=\"note\">Тестовый отклик · Его никто не получит. Не указывайте личные данные.</p><form class=\"reply-form\" autocomplete=\"off\"><label class=\"check\"><input type=\"checkbox\" name=\"deadline\" value=\"1\" required><span>Успею к этому сроку</span></label><label>Комментарий <span>По желанию</span><textarea name=\"pitch\" maxlength=\"350\" rows=\"2\" placeholder=\"Коротко о результате\"></textarea></label><button class=\"btn \">Откликнуться в демо</button></form></details></article>", "task5": "<article class=\"task-sheet\"><div class=\"sheet-nav\"><a class=\"backlink\" data-catalog-back href=\"#catalog\">К задачам</a><button class=\"plain js-close\" type=\"button\" aria-label=\"Закрыть задачу\" data-dismiss>Закрыть</button></div><div class=\"sheet-meta\">Монтаж и контент · Онлайн</div><h1>Добавить субтитры к трём минутным видео</h1><div class=\"sheet-terms\"><strong>1 300 ₽</strong><span>До 30 декабря 2026 г.</span></div><details class=\"apply\" id=\"apply\"><summary class=\"btn\">Откликнуться</summary><h2>Быстрый отклик</h2><p class=\"note\">Тестовый отклик · Его никто не получит. Не указывайте личные данные.</p><form class=\"reply-form\" autocomplete=\"off\"><label class=\"check\"><input type=\"checkbox\" name=\"deadline\" value=\"1\" required><span>Успею к этому сроку</span></label><label>Комментарий <span>По желанию</span><textarea name=\"pitch\" maxlength=\"350\" rows=\"2\" placeholder=\"Коротко о результате\"></textarea></label><button class=\"btn \">Откликнуться в демо</button></form></details></article>", "task6": "<article class=\"task-sheet\"><div class=\"sheet-nav\"><a class=\"backlink\" data-catalog-back href=\"#catalog\">К задачам</a><button class=\"plain js-close\" type=\"button\" aria-label=\"Закрыть задачу\" data-dismiss>Закрыть</button></div><div class=\"sheet-meta\">Боты и автоматизации · Онлайн</div><h1>Собрать Telegram-бота с расписанием книжного клуба</h1><div class=\"sheet-terms\"><strong>3 500 ₽</strong><span>До 6 января 2027 г.</span></div><p><span class=\"tag\">Python</span> <span class=\"tag\">Cursor</span></p><details class=\"apply\" id=\"apply\"><summary class=\"btn\">Откликнуться</summary><h2>Быстрый отклик</h2><p class=\"note\">Тестовый отклик · Его никто не получит. Не указывайте личные данные.</p><form class=\"reply-form\" autocomplete=\"off\"><label class=\"check\"><input type=\"checkbox\" name=\"deadline\" value=\"1\" required><span>Успею к этому сроку</span></label><label>Комментарий <span>По желанию</span><textarea name=\"pitch\" maxlength=\"350\" rows=\"2\" placeholder=\"Коротко о результате\"></textarea></label><button class=\"btn \">Откликнуться в демо</button></form></details></article>", "task7": "<article class=\"task-sheet\"><div class=\"sheet-nav\"><a class=\"backlink\" data-catalog-back href=\"#catalog\">К задачам</a><button class=\"plain js-close\" type=\"button\" aria-label=\"Закрыть задачу\" data-dismiss>Закрыть</button></div><div class=\"sheet-meta\">Боты и автоматизации · Онлайн</div><h1>Сделать прототип формы записи на мастер-класс</h1><div class=\"sheet-terms\"><strong>2 600 ₽</strong><span>До 7 января 2027 г.</span></div><p><span class=\"tag\">JS</span> <span class=\"tag\">Lovable</span> <span class=\"tag\">Bolt</span></p><details class=\"apply\" id=\"apply\"><summary class=\"btn\">Откликнуться</summary><h2>Быстрый отклик</h2><p class=\"note\">Тестовый отклик · Его никто не получит. Не указывайте личные данные.</p><form class=\"reply-form\" autocomplete=\"off\"><label class=\"check\"><input type=\"checkbox\" name=\"deadline\" value=\"1\" required><span>Успею к этому сроку</span></label><label>Комментарий <span>По желанию</span><textarea name=\"pitch\" maxlength=\"350\" rows=\"2\" placeholder=\"Коротко о результате\"></textarea></label><button class=\"btn \">Откликнуться в демо</button></form></details></article>", "task8": "<article class=\"task-sheet\"><div class=\"sheet-nav\"><a class=\"backlink\" data-catalog-back href=\"#catalog\">К задачам</a><button class=\"plain js-close\" type=\"button\" aria-label=\"Закрыть задачу\" data-dismiss>Закрыть</button></div><div class=\"sheet-meta\">Дизайн и рисунки · Онлайн</div><h1>Нарисовать три аватарки для книжного клуба</h1><div class=\"sheet-terms\"><strong>1 500 ₽</strong><span>До 22 декабря 2026 г.</span></div><details class=\"apply\" id=\"apply\"><summary class=\"btn\">Откликнуться</summary><h2>Быстрый отклик</h2><p class=\"note\">Тестовый отклик · Его никто не получит. Не указывайте личные данные.</p><form class=\"reply-form\" autocomplete=\"off\"><label class=\"check\"><input type=\"checkbox\" name=\"deadline\" value=\"1\" required><span>Успею к этому сроку</span></label><label>Комментарий <span>По желанию</span><textarea name=\"pitch\" maxlength=\"350\" rows=\"2\" placeholder=\"Коротко о результате\"></textarea></label><button class=\"btn \">Откликнуться в демо</button></form></details></article>", "task9": "<article class=\"task-sheet\"><div class=\"sheet-nav\"><a class=\"backlink\" data-catalog-back href=\"#catalog\">К задачам</a><button class=\"plain js-close\" type=\"button\" aria-label=\"Закрыть задачу\" data-dismiss>Закрыть</button></div><div class=\"sheet-meta\">Разное · Онлайн</div><h1>Написать пять коротких описаний для выставки</h1><div class=\"sheet-terms\"><strong>1 600 ₽</strong><span>До 31 декабря 2026 г.</span></div><details class=\"apply\" id=\"apply\"><summary class=\"btn\">Откликнуться</summary><h2>Быстрый отклик</h2><p class=\"note\">Тестовый отклик · Его никто не получит. Не указывайте личные данные.</p><form class=\"reply-form\" autocomplete=\"off\"><label class=\"check\"><input type=\"checkbox\" name=\"deadline\" value=\"1\" required><span>Успею к этому сроку</span></label><label>Комментарий <span>По желанию</span><textarea name=\"pitch\" maxlength=\"350\" rows=\"2\" placeholder=\"Коротко о результате\"></textarea></label><button class=\"btn \">Откликнуться в демо</button></form></details></article>", "sent": "<section class=\"reply-sent\"><h2>Отклик отправлен · Демо</h2><p class=\"note\">Отклик сохранён только в этой вкладке. В примере заказчик предложил условия.</p><button class=\"btn\" data-go=\"offer\">Открыть условия</button></section>", "offer": "<div class=\"frame content narrow\"><div class=\"offer-view\"><a class=\"backlink\" href=\"#catalog\">К задачам</a><header class=\"heading\"><h1>Условия заказа</h1><p>Оформить афишу школьного театра</p></header><div class=\"recipient\">Заказчик <b>Студия Линия</b></div><section class=\"offer-paper\"><header><h2>Версия 1</h2><span class=\"tag deal-status\">Ждёт ответа исполнителя</span></header><div class=\"terms\"><p class=\"deliverable\">Афиша в PDF и обложка для соцсетей</p><dl class=\"facts\"><dt>К получению</dt><dd>1 800 ₽</dd><dt>Срок</dt><dd>28 декабря 2026 г.</dd><dt>Раундов правок</dt><dd>1</dd></dl></div><button class=\"btn\" data-go=\"deal\">Принять условия в демо</button></section></div></div>", "deal": "<div class=\"frame content narrow\"><div class=\"deal-view\"><a class=\"backlink\" href=\"#catalog\">К задачам</a><header class=\"heading\"><h1>Сдай работу</h1><p>Оформить афишу школьного театра</p></header><ol class=\"deal-progress\" aria-label=\"Этапы сделки\"><li class=\"done\">Условия</li><li aria-current=\"step\">Работа</li><li>Проверка</li><li>Расчёт</li></ol><section class=\"contract\"><h2>Принятые условия · Версия 1</h2><p>Афиша в PDF и обложка для соцсетей</p><strong>1 800 ₽</strong> · До 28 декабря<p class=\"note\">Правок осталось: 1 из 1</p></section><p class=\"note\">В демо уже подготовлен пример результата. Загружать файлы не нужно.</p><button class=\"btn\" data-go=\"review\">Сдать пример работы</button></div></div>", "review": "<div class=\"frame content narrow\"><div class=\"deal-view\"><a class=\"backlink\" href=\"#catalog\">К задачам</a><header class=\"heading\"><span class=\"eyebrow\">Демо · Заказчик</span><h1>Проверь работу</h1><p>Оформить афишу школьного театра</p></header><ol class=\"deal-progress\" aria-label=\"Этапы сделки\"><li class=\"done\">Условия</li><li class=\"done\">Работа</li><li aria-current=\"step\">Проверка</li><li>Расчёт</li></ol><section class=\"review-result\"><h2>Результат · Версия 1</h2><div class=\"delivery\"><p class=\"result-text\">Тестовый результат</p><img class=\"poster\" src=\"./stage.svg\" alt=\"Пример афиши\"></div></section><section class=\"contract\"><h2>Принятые условия · Версия 1</h2><p>Афиша в PDF и обложка для соцсетей</p><strong>1 800 ₽</strong> · До 28 декабря<p class=\"note\">Правок осталось: 1 из 1</p></section><button class=\"btn\" data-go=\"done\">Принять работу в демо</button></div></div>", "done": "<div class=\"frame content narrow\"><div class=\"deal-view\"><a class=\"backlink\" href=\"#catalog\">К задачам</a><header class=\"heading\"><h1>Работа принята</h1><p>Оформить афишу школьного театра</p></header><ol class=\"deal-progress\" aria-label=\"Этапы сделки\"><li class=\"done\">Условия</li><li class=\"done\">Работа</li><li aria-current=\"step\">Проверка</li><li>Расчёт</li></ol><section class=\"review-result\"><h2>Результат · Версия 1</h2><div class=\"delivery\"><p class=\"result-text\">Тестовый результат</p><img class=\"poster\" src=\"./stage.svg\" alt=\"Пример афиши\"></div></section><section class=\"contract\"><h2>Принятые условия · Версия 1</h2><p>Афиша в PDF и обложка для соцсетей</p><strong>1 800 ₽</strong> · До 28 декабря<p class=\"note\">Правок осталось: 1 из 1</p></section><p class=\"note\">Пример завершён. Выплаты не проводились.</p><button class=\"btn\" data-go=\"profile\">Перейти в профиль</button></div></div>", "profile": "<div class=\"frame content narrow\"><section class=\"panel profile-card\"><div class=\"profile-heading\"><span class=\"avatar avatar-initials\" aria-hidden=\"true\">АМ</span><div><p class=\"eyebrow\">Профиль</p><h1>Автор Мира</h1><p class=\"profile-role\">Исполнитель и заказчик</p></div></div></section><div class=\"dashboard\"></div><button class=\"btn\" data-go=\"catalog\">Вернуться к задачам</button><button class=\"plain restart\" data-go=\"reset\">Начать демо заново</button></div>"};
'use strict';
const $=(s,e=document)=>e.querySelector(s), all=(s,e=document)=>[...e.querySelectorAll(s)]
const feed=$('.feed'), cards=all('.task-link'), catalog=$('#catalog'), box=$('#screen'), drawer=$('#drawer'), query=$('#query'), filters=$('.filters'), filterMenu=$('.filter-drawer')
const stateKey='xorus.full-dark.1', states=['offer','deal','review','done'], labels=['Открыть условия','Сдать работу','Проверить работу','Работа принята']
let state={},cat='',active='',lastY=0,origin=null
try{const old=JSON.parse(sessionStorage.getItem(stateKey));for(const c of cards)if(states.includes(old?.[c.dataset.idx]))state[c.dataset.idx]=old[c.dataset.idx]}catch{}
function save(){try{sessionStorage.setItem(stateKey,JSON.stringify(state))}catch{}}
function card(i){return cards.find(c=>c.dataset.idx===i)}
function title(i){return $('h3',card(i)).textContent}
const ownKey='xorus.full-dark.created.v1'
let own=[],draft=null
function today(){const d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
function remember(){try{localStorage.setItem(ownKey,JSON.stringify(own))}catch{}}
function addLocal(job){
 const i='local'+job.key
 const link=card('0').cloneNode(true)
 $('.visual',link)?.remove()
 for(const e of [link,...all('[id]',link)])for(const a of ['id','aria-labelledby','aria-describedby'])e.removeAttribute(a)
 const item=document.createElement('article');item.className='card task-card';item.append(link)
 link.href='#task'+i
 const price=Number(job.budget).toLocaleString('ru-RU')+' ₽'
 const date=new Date(job.due+'T00:00:00Z').toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})
 Object.assign(link.dataset,{idx:i,price:job.budget,cat:job.category,days:Math.round((Date.parse(job.due)-Date.parse(today()))/86400000),stack:job.stack})
 $('h3',link).textContent=job.brief.trim().split('\n')[0]
 $('.price',link).textContent=price
 $('.sub',link).textContent='До '+date+' · Ваша задача'
 const t=document.createElement('div');t.innerHTML=pages.task0
 $('.visual',t)?.remove();$('#apply',t).remove()
 $('.sheet-meta',t).textContent=job.label+' · Онлайн'
 $('h1',t).textContent=$('h3',link).textContent
 $('.sheet-terms strong',t).textContent=price
 $('.sheet-terms span',t).textContent='До '+date
 const p=document.createElement('p');p.className='mine-text';p.textContent=job.brief.trim().split('\n').slice(1).join('\n')
 $('article',t).append(p)
 $('article',t).insertAdjacentHTML('beforeend','<p class="note">Ваша тестовая задача. Видна только в этом браузере.</p>')
 pages['task'+i]=t.innerHTML
 cards.unshift(link)
}
try{for(const j of JSON.parse(localStorage.getItem(ownKey)||'[]'))if(/^\d+$/.test(j.key)&&typeof j.brief==='string'&&Number.isFinite(+j.budget)){addLocal(j);own.push(j)}}catch{}
function readDraft(f){
 const data=new FormData(f)
 return {...Object.fromEntries(data),stack:data.getAll('stack').join(' '),label:f.elements.category.selectedOptions[0].textContent}
}
function updateJob(f){
 const bots=f.elements.category.value==='bots'
 $('fieldset',f).hidden=!bots;$('fieldset',f).disabled=!bots
 const field=f.elements.brief
 field.setCustomValidity(field.value.trim().length<12?'Опишите задачу минимум в 12 символах.':'')
}
box.addEventListener('input',e=>{
 const f=e.target.form
 if(f?.matches('.new-job')){updateJob(f);draft=readDraft(f)}
})
function tab(name){
 if(!catalog.hidden)lastY=scrollY
 filterMenu.open=false;catalog.hidden=true;box.hidden=false;box.innerHTML=pages[name]
 for(const a of all('[data-tab]')){if(a.dataset.tab===name)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 if(name==='create'){
  const f=$('.new-job');f.elements.due.min=today()
  if(draft){
   for(const key of ['brief','budget','due','category'])f.elements[key].value=draft[key]
   f.elements.lawful.checked=!!draft.lawful
   for(const el of all('[name=stack]',f))el.checked=draft.stack.split(' ').includes(el.value)
  }
  updateJob(f)
 }
 scrollTo(0,0)
}

function draw(){
 const values=Object.fromEntries(new FormData(filters)), q=query.value.trim().toLowerCase()
 let count=0
 const items=cards.slice()
 if(values.sort==='price')items.sort((a,b)=>b.dataset.price-a.dataset.price)
 if(values.sort==='soon')items.sort((a,b)=>a.dataset.days-b.dataset.days)
 for(const c of items){
  const x=c.dataset, item=c.closest('article')
  const match=(!cat||x.cat===cat)&&(!values.stack||x.stack.split(' ').includes(values.stack))&&(!values.due||+x.days<=+values.due)&&(!values.min||+x.price>=+values.min)&&(!values.max||+x.price<=+values.max)&&title(x.idx).toLowerCase().includes(q)
  if(match)count++
  item.hidden=!match
  $('.reply-marker',c)?.remove()
  if(state[x.idx]){
   const t=document.createElement('span');t.className='reply-marker';t.textContent=state[x.idx]==='offer'?'Отклик отправлен':labels[states.indexOf(state[x.idx])];$('.sub',c).append(t)
  }
  feed.append(item)
 }
 feed.className='feed '+(values.view||'list')
 $('.results').textContent=count?'Задач · '+count:'Нет совпадений'
 for(const a of all('[data-filter]')){if(cat===a.dataset.filter)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')}
 if(cat||q||values.min||values.max||values.due||values.stack||values.sort)$('.results').insertAdjacentHTML('beforeend',' <button class="plain" data-reset>Сбросить фильтры</button>')
}
function home(){
 if(drawer.open)drawer.close()
 catalog.hidden=false;box.hidden=true;box.replaceChildren()
 filterMenu.open=false
 for(const a of all('[data-tab]'))a.removeAttribute('aria-current')
 for(const a of all('[data-tab="catalog"]'))a.setAttribute('aria-current','page')
 window.scrollTo(0,lastY)
 origin?.focus({preventScroll:true})
}
function showTask(i){
 active=i;drawer.innerHTML=pages['task'+i]
 if(state[i]){
  $('#apply',drawer).outerHTML=pages.sent
  const stage=state[i]
  const b=$('[data-go]',drawer);b.dataset.go=stage;b.textContent=labels[states.indexOf(stage)]
  if(stage!=='offer')$('.reply-sent .note',drawer).textContent='Пример сохранён в этой вкладке.'
 }
 if(!drawer.open)drawer.showModal()
 drawer.scrollTop=0
}
function show(stage,i){
 if(!catalog.hidden&&!drawer.open)lastY=scrollY
 if(drawer.open)drawer.close()
 filterMenu.open=false
 active=i;catalog.hidden=true;box.hidden=false;box.innerHTML=pages[stage]
 for(const a of all('[data-tab]'))a.removeAttribute('aria-current')
 if(stage==='profile'){
  for(const a of all('[data-tab="account"]'))a.setAttribute('aria-current','page')
  const dashboard=$('.dashboard')
  dashboard.innerHTML='<section class="dashboard-section"><h2>Мои заказы и отклики</h2></section>'
  const list=dashboard.firstElementChild
  if(!Object.keys(state).length)list.insertAdjacentHTML('beforeend','<p class="note">Вы ещё не откликались на задачи.</p>')
  for(const [id,value] of Object.entries(state)){
   const p=document.createElement('p');p.textContent=title(id);list.append(p)
   const b=document.createElement('button');b.className='btn quiet';b.dataset.resume=id;b.textContent=labels[states.indexOf(value)];list.append(b)
  }
 }else{
  const temp=document.createElement('div');temp.innerHTML=pages['task'+i]
  const terms=$('.sheet-terms',temp)
  const date=$('span',terms).textContent.replace(/^До /,'')
  const price=$('strong',terms).textContent
  $('.heading p',box).textContent=title(i)
  const work=i==='0'?'Афиша в PDF и обложка для соцсетей':title(i)
  if(stage==='offer'){
   $('.deliverable',box).textContent=work
   const facts=all('dd',box);facts[0].textContent=price;facts[1].textContent=date
  }else{
   const section=$('.contract',box)
   $('p',section).textContent=work
   $('strong',section).textContent=price
   $('strong',section).nextSibling.textContent=' · До '+date
   if(i!=='0')$('.poster',box)?.remove()
   if($('.result-text',box))$('.result-text',box).textContent='Демо · '+title(i)
   if(stage==='done')$('.deal-progress',box).remove()
  }
 }
 window.scrollTo(0,0)
}
history.scrollRestoration='manual'
function route(){
 const part=location.hash.slice(1)
 const [stage,id]=part.split('-')
 if(['create','works','chats'].includes(part))return tab(part)
 if(part==='profile')return show('profile','')
 if(card(id)&&state[id]&&states.includes(stage))return show(state[id],id)
 if(/^task(?:local)?[0-9]+$/.test(part)&&card(part.slice(4))){home();return showTask(part.slice(4))}
 home()
 if(part==='query'){scrollTo(0,0);query.focus()}
}
function go(part,replace=false){
 history[replace?'replaceState':'pushState'](null,'','#'+part)
 route()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a,button');if(!a)return
 const x=a.dataset
 if(a.matches('[data-reset]')){e.preventDefault();filters.reset();query.value='';cat='';draw();filterMenu.open=false;return}
 if(x.filter!==undefined){e.preventDefault();cat=x.filter;filterMenu.open=false;draw();return}
 if(a.matches('[data-dismiss]')){if(drawer.open)go('catalog',true);else filterMenu.open=false;return}
 if(x.idx!==undefined){e.preventDefault();origin=a;lastY=scrollY;go('task'+x.idx);return}
 if(x.resume!==undefined)return go(state[x.resume]+'-'+x.resume)
 if(x.go){
  if(x.go==='reset'){state={};save();own=[];remember();draft=null;for(const a of cards.filter(a=>a.dataset.idx.startsWith("local"))){a.closest("article").remove();cards.splice(cards.indexOf(a),1)}draw();lastY=0;return go('catalog',true)}
  if(states.includes(x.go)){
   const n=states.indexOf(state[active])
   if(n<0||![n,n+1].includes(states.indexOf(x.go)))return
   state[active]=x.go;save();draw();go(x.go+'-'+active,true)
  }else go(x.go)
  return
 }
 if(a.tagName==='A'){
  e.preventDefault()
  if(['create','chats','works'].includes(a.dataset.tab))return go(a.dataset.tab)
  if(a.hash==='#query'){lastY=0;go('query');return}
  if(a.hash==='#catalog'&&!catalog.hidden&&!drawer.open)lastY=0
  go(a.hash==='#profile'?'profile':'catalog',drawer.open)
 }
})
document.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.matches('.new-job')){
  const f=e.target
  if(!f.isConnected||!f.reportValidity())return
  const j={...readDraft(f),key:String(Date.now())}
  own.push(j);remember();addLocal(j);draft=null
  query.value='';filters.reset();cat='';lastY=0;origin=null;draw();go('catalog',true)
  return
 }
 if(e.target.matches('.reply-form')){
  if(!e.target.elements.deadline.checked||state[active])return
  state[active]='offer';save();draw();showTask(active);$('.reply-sent button').scrollIntoView({block:'nearest'})
 }else{filterMenu.open=false;query.blur();draw()}
})
query.addEventListener('input',draw)
drawer.addEventListener('cancel',e=>{e.preventDefault();go('catalog',true)})
drawer.addEventListener('click',e=>{if(e.target===drawer&&e.clientY<drawer.getBoundingClientRect().top)go('catalog',true)})
drawer.addEventListener('toggle',e=>{if(e.target.matches('.apply')&&e.target.open)requestAnimationFrame(()=>e.target.scrollIntoView({block:'nearest'}))},true)
let y=null
drawer.addEventListener('pointerdown',e=>{if(e.target.closest('.sheet-nav'))y=e.clientY})
drawer.addEventListener('pointerup',e=>{if(y!==null&&e.clientY-y>55)go('catalog',true);y=null})
drawer.addEventListener('pointercancel',()=>y=null)
window.addEventListener('popstate',route)
draw();route()


