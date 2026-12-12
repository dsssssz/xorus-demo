import {brand,cats,stack,seed} from './data.js';
import {avatarOptions,initials,makePhoto,nickValue,profileFor} from './profile.js';
document.title=brand+' · Демо';
document.querySelectorAll('[data-brand]').forEach(node=>{node.textContent=brand;});
const root=document.querySelector('#view'),hero=root.innerHTML, key='brand-interface-v1';
const initial=()=>({role:'',verified:false,paused:false,jobs:seed.map(([title,budget,days,category,format,city,relation,stack],i)=>({id:''+(i+1),title,budget,days,category,format,city,relation,stack,status:'open'})),applications:{},offers:{},messages:{},reports:[],works:[],reviews:{},profiles:{}});
let state=initial();try{state=JSON.parse(localStorage.getItem(key))||state;}catch{}
const filterStorage='xorus-catalog-filters-v1';
let filter={},flash='';
try{const cached=JSON.parse(sessionStorage.getItem(filterStorage)||'{}');
 if(cached&&typeof cached==='object')for(const k of ['cat','format','city','min','max','stack'])if(typeof cached[k]==='string')filter[k]=cached[k].slice(0,100);
}catch{}
const route=()=>location.hash.slice(1)||'home';
let shown=route(),catalogTop=null,homeTop=0,frameId=0,resetCatalog=false;
if('scrollRestoration' in history)history.scrollRestoration='manual';
const y=()=>window.scrollY||0;
function rememberPosition(){
 if(route()!==shown)return;
 if(shown==='catalog')catalogTop=y();
 if(shown==='home'){
  homeTop=y();
  const catalog=document.getElementById('catalog');
  if(catalog&&!Object.values(filter).some(Boolean)&&catalog.getBoundingClientRect().top<=24)catalogTop=y();
 }
}
window.addEventListener('scroll',rememberPosition,{passive:true});

const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{}};
const roleNames={teen:'Исполнитель',client:'Заказчик',parent:'Родитель',mod:'Модератор'};
const h=(s)=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const money=(n)=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(n)+' ₽';
const link=(to,s,cls='')=>`<a href="#${to}" class="${cls}">${h(s)}</a>`;
const note=(s)=>`<p class="note">${h(s)}</p>`;
const btn=(s,cls='')=>`<button class="btn ${cls}">${h(s)}</button>`;
const form=(action,body,id='')=>`<form data-action="${action}" data-id="${id}">${body}</form>`;
const toggle=(action,s,id='')=>form(action,btn(s,['logout','changes','report','clear','reset','dispute'].includes(action)?'quiet':''),id);
const field=(label,n,a='')=>`<label>${label}<input name="${n}" ${a}></label>`;
const area=(label,n,max=350)=>`<label>${label}<textarea name="${n}" maxlength="${max}" required></textarea></label>`;
const select=(label,n,opts,val='')=>`<label>${label}<select name="${n}">${Object.entries(opts).map(([v,s])=>`<option value="${h(v)}"${v===val?' selected':''}>${h(s)}</option>`).join('')}</select></label>`;
const panel=(title,body)=>`<section class="panel"><h2>${h(title)}</h2>${body}</section>`;
const box=(title,body)=>`<div class="frame content narrow"><header class="heading"><p class="eyebrow">— ${brand}</p><h1>${h(title)}</h1></header>${flash?`<p class="flag" role="status">${h(flash)}</p>`:''}${body}</div>`;
const statuses={sent:'Условия предложены',changes:'Запрошены изменения',accepted:'Условия приняты',active:'В работе',delivered:'Результат отправлен',hold:'Окно спора · 24 часа',disputed:'Спор · выплата на паузе',paid:'Выплачено (демо)',refunded:'Возврат (демо)'};
const testTask=(u)=>u.status==='open'&&!state.reports.some(r=>r.id===u.id&&r.by===state.role);
const due=(d)=>new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'short'}).format(new Date(Date.now()+d*864e5));
const quick=(j)=>form('apply',area('Как выполните задачу?','pitch')+(j.category==='bots'?field('Превью, если уже есть','preview','type="url" maxlength="250"'):'')+btn('Отправить отклик'),j.id);
const card=(j)=>`<article class="card task-card"><div class="task-main"><p class="task-category">${h(cats[j.category])}</p><h3>${link('job/'+j.id,j.title)}</h3><div class="task-meta">${h(j.city||'Онлайн')} · До ${due(j.days)}</div></div><div class="task-side"><strong>${money(j.budget)}</strong>${link('job/'+j.id,'Подробнее','more')}</div>${state.role==='teen'&&!state.applications[j.id]?.sent?`<details class="quick"><summary>Откликнуться</summary>${quick(j)}</details>`:''}</article>`;
function catalog(){
 const criteria=route()==='home'?{}:filter;
 const jobs=state.jobs.filter(testTask).filter(j=>(!criteria.cat||j.category===criteria.cat)&&(!criteria.format||j.format===criteria.format)&&(!criteria.city||j.city?.toLowerCase().includes(criteria.city.toLowerCase()))&&(!criteria.min||j.budget>=+criteria.min)&&(!criteria.max||j.budget<=+criteria.max)&&(!criteria.stack||j.stack.includes(criteria.stack)));
 const featured=jobs.find(j=>j.id==='3');const showHero=!Object.values(criteria).some(Boolean);
 const rail=Object.entries({'':'Все задачи',...cats}).map(([id,name])=>form('category',btn(name,(criteria.cat||'')===id?'current':'quiet'),id)).join('');
 return (showHero?hero:'')+`<section class="frame content catalog" id="catalog"><div class="catalog-top"><div><p class="eyebrow">01 / КАТАЛОГ</p><h2>Задачи</h2></div><span class="tag">Найдено: ${jobs.length}</span></div><div class="category-rail" aria-label="Категории">${rail}</div><details class="filter-drawer"${!showHero?' open':''}><summary>Фильтры</summary>${form('filter',`<div class="filters">${select('Категория','cat',{'':'Все направления',...cats},criteria.cat)}${select('Формат','format',{'':'Любой',online:'Онлайн',offline:'Офлайн'},criteria.format)}${field('Город','city','value="'+h(criteria.city)+'"')}${field('От, ₽','min','type="number" min="0" value="'+h(criteria.min)+'"')}${field('До, ₽','max','type="number" min="0" value="'+h(criteria.max)+'"')}${select('Стек для ботов','stack',{'':'Любой',...Object.fromEntries(stack.map(x=>[x,x]))},criteria.stack)}${btn('Показать задачи')}</div>`)}${toggle('clear','Сбросить фильтры')}</details>${featured&&showHero?`<article class="editorial-card"><div class="editorial-art editorial-stage"><p>В фокусе / Дизайн и рисунки</p><div class="editorial-display">Школьная<br>сцена</div></div><div class="editorial-body"><div class="editorial-head"><h3>${link('job/3',featured.title)}</h3><strong>${money(featured.budget)}</strong></div><div class="editorial-bottom"><span class="editorial-meta">Онлайн · До ${due(featured.days)}</span>${link('job/3','Открыть')}</div></div></article>`:''}<div class="grid">${jobs.filter(j=>!(featured&&showHero&&j.id===featured.id)).map(card).join('')||(jobs.length?'':note('Таких задач пока нет.'))}</div></section>`;
}
function login(){return box('Войти',panel('Выбери тестовую роль',note('Без номера телефона, регистрации и SMS. Роль можно менять в любой момент.')+form('role',select('Роль','value',roleNames,state.role)+btn('Продолжить'))));}
function detail(j){
 if(!j)return box('Задача не найдена',link('catalog','К задачам'));
 if(state.reports.some(r=>r.id===j.id&&r.by===state.role))return box('Объявление скрыто для вас',link('catalog','К задачам'));
 const ap=state.applications[j.id],o=state.offers[j.id],role=state.role;
 let body=panel(cats[j.category],note([money(j.budget),j.city||'Онлайн','До '+due(j.days),...j.stack].join(' · ')));
 if(!role)body+=link('login','Войти, чтобы откликнуться','btn');
 if(role==='teen'&&!ap?.sent)body+=panel(ap?'Черновик отклика':'Быстрый отклик',ap&&!state.verified?note('Черновик сохранён. Перед отправкой нужно тестовое согласие.')+toggle('verify','Подтвердить тестовое согласие',j.id):ap?note(ap.pitch)+toggle('sendDraft','Отправить сохранённый отклик',j.id):quick(j));
 if(ap?.sent)body+=panel('Отклик',note(ap.pitch)+(!o&&role==='client'?toggle('offer','Предложить условия',j.id):''));
 if(o)body=deal(j,o)+body;
 if(ap?.sent&&['teen','client'].includes(role))body+=panel('Чат', viewerIdentity(role==='teen'?'client':'teen')+(state.messages[j.id]||[]).map(m=>`<p class="bubble">${h(roleNames[m.role])}: ${h(m.text)}</p>${m.flag&&role==='teen'?'<p class="flag">Не передавай личные фото, адрес и контакты.</p>':''}`).join('')+form('message',area('Сообщение','text')+btn('Отправить'),j.id));
 if(['teen','client'].includes(role))body+=panel('Безопасность',toggle('report','Пожаловаться и скрыть для себя',j.id));
 return box(j.title,body+link('catalog','К задачам','backlink'));
}
function deal(j,o){
 const r=state.role,s=o.status;let buttons='';
 if(r==='teen'&&s==='sent')buttons=toggle('accept','Принять условия',j.id)+toggle('changes','Попросить изменить',j.id);
 if(r==='client'&&s==='changes')buttons=toggle('offer','Отправить обновлённые условия',j.id);
 if(r==='client'&&s==='accepted')buttons=toggle('fund','Зарезервировать (демо)',j.id);
 if(r==='teen'&&s==='active')buttons=form('deliver',area('Что готово?','text')+btn('Сдать работу'),j.id);
 if(r==='client'&&s==='delivered')buttons=toggle('approve','Принять работу',j.id);
 if(['client','teen'].includes(r)&&['delivered','hold'].includes(s))buttons+=toggle('dispute','Открыть спор',j.id);
 if(r==='client'&&s==='hold')buttons+=toggle('payout','Пропустить 24 часа (демо)',j.id);
 if(r==='mod'&&s==='disputed')buttons=toggle('payout','Решение: выплата исполнителю',j.id)+toggle('refund','Решение: вернуть заказчику',j.id);
 if(r==='client'&&s==='paid'&&!state.reviews[j.id])buttons=form('review',area('Отзыв','text')+btn('Оставить отзыв'),j.id);
 const step=['sent','changes','accepted'].includes(s)?0:s==='active'?1:['delivered','hold','disputed'].includes(s)?2:3;
 const phase=['Согласование','Выполнение','Приёмка','Завершение'][step];
 const progress=`<ol class="deal-steps" aria-label="Этапы сделки">${['Условия','Работа','Проверка','Расчёт'].map((x,i)=>`<li${i===step?' aria-current="step"':i<step?' class="done"':''}><span aria-hidden="true">${i<step?'✓':i+1}</span>${x}</li>`).join('')}</ol>`;
 const summary=`<dl class="offer-summary"><div><dt>Что нужно сделать</dt><dd>${h(j.title)}</dd></div><div><dt>Срок из объявления</dt><dd>${h(due(j.days))}</dd></div></dl>`;
 const cost=`<details class="offer-cost"><summary>Из чего складывается оплата</summary><dl><dt>Исполнителю</dt><dd>${money(j.budget)}</dd><dt>Тестовый сбор</dt><dd>${money(j.budget*.05)}</dd><dt>Всего с заказчика</dt><dd>${money(j.budget*1.05)}</dd></dl></details>`;
 const actual=o.delivery?`<div class="offer-delivery"><span>Что сдал исполнитель</span><p>${h(o.delivery)}</p></div>`:'';
 return `<section class="offer-sheet" aria-labelledby="offer-title">
 <header class="offer-mast"><div class="offer-top"><p class="eyebrow">Заказ / ${phase}</p><p class="offer-state"><span aria-hidden="true"></span>${statuses[s]}</p></div>
 <div class="offer-head"><h2 id="offer-title">Условия заказа</h2><div class="offer-amount"><strong>${money(r==='client'?j.budget*1.05:j.budget)}</strong><span>${r==='client'?'Итого с заказчика':'За работу'}</span></div></div></header>
 <div class="offer-body">${progress}${summary}${actual}${cost}${buttons?`<div class="offer-actions" aria-label="Действия по заказу">${buttons}</div>`:''}</div>
 </section>${state.reviews[j.id]?panel('Отзыв о работе',reviewCard(j.id,state.reviews[j.id])):''}`;
}
function reviewCard(id,text){
 const j=state.jobs.find(row=>row.id===id);
 return `<article class="review-card"><header>${viewerIdentity('client')}<span class="review-tag">Заказ завершён</span></header><blockquote>${h(text)}</blockquote>${j?`<footer>${link('job/'+id,j.title)}</footer>`:''}</article>`;
}
const avatarView=(kind,nick,photo='')=>kind==='custom'?`<span class="avatar avatar-custom" aria-hidden="true"><img src="${h(photo)}" alt="" width="96" height="96"></span>`:`<span class="avatar avatar-${kind}" aria-hidden="true">${h(avatarOptions[kind]?.glyph||initials(nick))}</span>`;
const viewerIdentity=(role)=>{
 const p=profileFor(state,role),kind=p.avatar==='custom'&&!p.shared?'initials':p.avatar;
 return `<div class="avatar-line">${avatarView(kind,p.nick,p.photo)}<strong>${h(p.nick)}</strong></div>`;
};
function profileEdit(){
 if(!state.role)return login();
 const p=profileFor(state,state.role),opts={...avatarOptions,...(p.avatar==='custom'?{custom:{label:'Текущая фотография'}}:{})};
 const views=Object.entries(opts).map(([v,{label}])=>`<label class="avatar-option"><input type="radio" name="avatar" value="${v}"${v===p.avatar?' checked':''} aria-label="${h(label)}">${avatarView(v,p.nick,p.photo)}<span class="avatar-label">${h(label)}</span></label>`).join('');
 return box('Редактировать профиль',panel('Никнейм и аватар',`<p id="profile-error" class="flag" role="alert" hidden></p>${form('saveProfile',field('Никнейм','nick','value="'+h(p.nick)+'" minlength="2" maxlength="32" required autocomplete="nickname"')+`<fieldset class="avatar-field"><legend>Готовые аватары</legend><div class="avatar-options">${views}</div></fieldset>`+field('Свой аватар','photo','type="file" accept="image/jpeg,image/png,image/webp"')+`<label class="check"><input type="checkbox" name="share" value="1"${p.avatar!=='custom'||p.shared?' checked':''}><span>Показывать загруженный аватар другим</span></label>`+note('Используй иллюстрацию или картинку, которой можешь делиться. В демо изменения остаются в этом браузере.')+btn('Сохранить профиль'),'')}${link('me','Вернуться в кабинет','backlink')}`));
}
const profileCard=()=>{const p=profileFor(state,state.role);return `<section class="panel profile-card"><div class="profile-heading">${avatarView(p.avatar,p.nick,p.photo)}<div><p class="eyebrow">Демо-профиль</p><h2>${h(p.nick)}</h2><p class="profile-role">${h(roleNames[state.role])}</p></div></div><div class="profile-actions">${link('profile','Изменить профиль','btn')}${link('login','Сменить роль','btn quiet')}${state.role==='client'?link('new','Разместить заказ','btn quiet'):''}${toggle('logout','Выйти')}</div></section>`;};
function profile(){
 if(!state.role)return login();
 const jobs=state.jobs.filter(j=>state.applications[j.id]||state.offers[j.id]);
 const paid=jobs.filter(j=>state.offers[j.id]?.status==='paid').reduce((n,j)=>n+j.budget,0);
 const waiting=jobs.filter(j=>state.applications[j.id]?.sent&&!state.offers[j.id]).length,active=jobs.filter(j=>['active','delivered','hold','disputed'].includes(state.offers[j.id]?.status)).length;
 const kpis=state.role==='teen'?panel('За месяц',`<div class="dashboard-kpis"><div><strong>${waiting}</strong><p>Отклики без ответа</p></div><div><strong>${active}</strong><p>Заказы в работе</p></div><div><strong>${money(paid)}</strong><p>Получено за месяц</p></div></div>`):'';
 const parent=state.role==='parent'?panel('Кабинет родителя',note('У демо-исполнителя 15 лет. Видны заказы, суммы, их статусы и число жалоб. Личные чаты не показываются.')+note('Жалобы: '+state.reports.length)+toggle('pause',state.paused?'Снять паузу':'Поставить аккаунт на паузу')):'';
 const list=jobs.map(j=>state.role==='parent'?note(j.title+' · '+money(j.budget)+' · '+(statuses[state.offers[j.id]?.status]||'Отклик')):card(j)).join('');
 return box('Кабинет',profileCard()+kpis+parent+panel('Заказы и отклики',list||note('Пока нет заказов и откликов.'))+(state.role==='mod'?panel('Ручная проверка',state.reports.map(r=>note('Жалоба на задачу №'+r.id+' · '+r.status)+(r.status==='На проверке'?toggle('resolveReport','Проверено: нет нарушения',r.id):'')).join('')||note('Очередь пуста.')):'')+panel('Данные на этом устройстве',form('reset',btn('Сбросить тестовые данные'))));
}
function newJob(){
 if(state.role!=='client')return box('Разместить заказ',note('Выбери роль «Заказчик».')+link('login','Выбрать роль','btn'));
 return box('Разместить заказ',panel('Что нужно сделать?',form('create',area('Что сделать','title',200)+field('Бюджет, ₽','budget','type="number" min="100" max="1000000" required')+field('Срок, дней','days','type="number" min="1" max="90" value="7" required')+select('Категория','category',cats)+select('Формат','format',{online:'Онлайн',offline:'Офлайн'})+field('Город для офлайн-заказа','city','maxlength="35"')+btn('Разместить заказ'))));
}
function works(){
 return box('Работы',panel('До трёх примеров',(state.works.length?viewerIdentity('teen'):'')+state.works.map(x=>note(x)).join('')+(state.role==='teen'&&state.works.length<3?form('work',field('Название тестовой работы','name','maxlength="75" required')+btn('Добавить пример')):note('Примеры видны в этом браузере.')))+panel('Отзывы после сделки',Object.entries(state.reviews).map(([id,text])=>reviewCard(id,text)).join('')||'<div class="review-empty"><strong>Пока отзывов нет</strong><p>После закрытия заказа здесь появится отзыв заказчика.</p></div>'));
}
function render(){
 const p=route();
 document.querySelector('.navlinks a:last-child').textContent=state.role?'Кабинет':'Войти';document.querySelector('.navlinks a:last-child').href=state.role?'#me':'#login';
 document.querySelectorAll('.navlinks a').forEach((a,i)=>{const on=i===0?(p==='catalog'||p.startsWith('job/')):i===1?p==='works':['login','me','profile'].includes(p);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 const t=document.querySelector('[data-tab=account]');if(t){t.href=state.role?'#me':'#login';t.querySelector('span').textContent=state.role?'Кабинет':'Войти';}
 const active=p==='home'?'home':p==='works'?'works':p==='catalog'||p.startsWith('job/')||p==='new'?'catalog':['login','me','profile'].includes(p)?'account':'';
 document.querySelectorAll('[data-tab]').forEach(a=>{if(a.dataset.tab===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 root.innerHTML=p==='login'?login():p==='me'?profile():p==='profile'?profileEdit():p==='new'?newJob():p==='works'?works():p==='privacy'?box('Конфиденциальность',note('Тестовые действия остаются в браузере. Не вводи реальные данные.')):p==='rules'?box('Правила и безопасность',note('Демо не отправляет SMS и не переводит деньги. Жалоба скрывает задачу только для подавшего жалобу.')):p.startsWith('job/')?detail(state.jobs.find(j=>j.id===p.split('/')[1])):catalog();

}
function showRoute({animate=false,same=false}={}){
 const current=route(),targetCatalog=resetCatalog,savedCatalogTop=catalogTop,savedHomeTop=homeTop;
 resetCatalog=false;shown=current;render();
 cancelAnimationFrame(frameId);
 const screen=current==='catalog'?root.querySelector('#catalog'):root.firstElementChild;
 if(animate&&screen)screen.classList.add('route-enter');
 frameId=requestAnimationFrame(()=>{
  if(route()!==current)return;
  if(current==='catalog'){
   const catalog=document.getElementById('catalog');
   const start=catalog?Math.max(0,catalog.getBoundingClientRect().top+y()-12):0;
   window.scrollTo(0,!targetCatalog&&savedCatalogTop!==null?Math.max(start,savedCatalogTop):start);
  }else if(current==='home')window.scrollTo(0,savedHomeTop);
  else window.scrollTo(0,0);
  if(!same&&animate&&current!=='catalog'&&current!=='home'){
   const heading=root.querySelector('h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
  }
 });
}
function go(next,message=''){
 rememberPosition();flash=message;save();
 if(route()===next){showRoute({same:true});flash='';}
 else location.hash=next;
}
window.addEventListener('hashchange',()=>{const changed=route()!==shown;showRoute({animate:changed});flash='';});
document.addEventListener('click',event=>{
 const a=event.target.closest?.('a');
 if(!a||event.defaultPrevented||event.button!==0||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
 const href=a.getAttribute('href');
 if(href==='#main'){event.preventDefault();document.getElementById('main')?.focus();return;}
 if(href?.startsWith('#')||href==='/')rememberPosition();
 if(href==='#catalog'&&route()==='catalog'){event.preventDefault();rememberPosition();return;}
 if(href==='/'||href==='#home'){event.preventDefault();if(route()==='home'){window.scrollTo(0,0);}else{homeTop=0;location.hash='home';}}
});
root.addEventListener('submit',async e=>{
 const f=e.target;if(!f.matches('form[data-action]'))return;e.preventDefault();
 const {action:a,id}=f.dataset,d=Object.fromEntries(new FormData(f)),j=state.jobs.find(j=>j.id===id),back=j?'job/'+id:'me',r=state.role;
 if(a==='reset'){if(confirm('Сбросить отклики и заказы на этом устройстве?')){state=initial();filter={};resetCatalog=true;try{sessionStorage.removeItem(filterStorage);}catch{}go('catalog');}return;}
 if(a==='filter'||a==='clear'||a==='category'){filter=a==='filter'?d:a==='category'?{cat:id}:{};resetCatalog=true;try{sessionStorage.setItem(filterStorage,JSON.stringify(filter));}catch{}go('catalog');return;}
 if(a==='role'){state.role=d.value;go('me');return;}
 if(a==='saveProfile'&&Object.hasOwn(roleNames,r)){
  const err=(message)=>{const el=f.parentElement?.querySelector('#profile-error');if(el){el.textContent=message;el.hidden=false;}};
  const nick=nickValue(d.nick);
  if(!nick){err('Никнейм: от 2 до 32 символов. Подойдут буквы, цифры, пробелы, точка, дефис и подчёркивание.');return;}
  const previous=profileFor(state,r),button=f.querySelector('button');
  if(button?.disabled)return;
  if(button)button.disabled=true;
  try{
   let avatar=Object.hasOwn(avatarOptions,d.avatar)?d.avatar:d.avatar==='custom'&&previous.photo?'custom':'initials';
   let photo=avatar==='custom'?previous.photo:'';
   if(d.photo?.size){photo=await makePhoto(d.photo);avatar='custom';}
   if(state.role!==r||location.hash!=='#profile')return;
   const next={...(state.profiles||{}),[r]:{nick,avatar,photo,shared:avatar==='custom'&&d.share==='1'}};
   try{localStorage.setItem(key,JSON.stringify({...state,profiles:next}));}catch{err('Браузер не сохранил профиль. Проверь настройки хранилища или выбери готовый аватар.');return;}
   state.profiles=next;go('me','Профиль сохранён.');
  }catch(error){err(error instanceof Error?error.message:'Не удалось сохранить аватар.');}
  finally{if(button)button.disabled=false;}
  return;
 }
 if(a==='logout'){state.role='';go('catalog');return;}
 if(a==='pause'&&r==='parent'){state.paused=!state.paused;go('me');return;}
 if(a==='create'&&r==='client'){
  if(/ночн.{0,8}смен|18\+|наркот|тяж[её]л.{0,10}груз|закладк/iu.test(d.title)){go('new','Публикация заблокирована: задача не подходит несовершеннолетним.');return;}
  if(d.format==='offline'&&!d.city.trim()){go('new','Укажи город для офлайн-заказа.');return;}
  const id=String(Date.now()),status=d.format==='offline'?'review':'open';
  state.jobs.push({id,title:d.title.trim(),budget:+d.budget,days:+d.days,category:d.category,format:d.format,city:d.city.trim(),stack:[],status});
  go('job/'+id,status==='review'?'Офлайн-заказ отправлен на проверку.':'Заказ опубликован в этом демо.');return;
 }
 if(a==='work'&&r==='teen'&&state.works.length<3){state.works.push(d.name.trim());go('works');return;}
 if(!j)return;
 if(a==='apply'&&r==='teen'){if(state.paused){go(back,'Аккаунт на паузе.');return;}state.applications[id]={pitch:d.pitch,preview:d.preview||'',sent:state.verified};go(back,state.verified?'Отклик отправлен.':'Отклик сохранён как черновик.');return;}
 if(a==='verify'&&r==='teen'){state.verified=true;go(back,'Тестовое согласие подтверждено. Теперь можно отдельно отправить отклик.');return;}
 if(a==='sendDraft'&&r==='teen'&&state.verified&&state.applications[id]&&!state.paused){state.applications[id].sent=true;go(back,'Отклик отправлен.');return;}
 if(a==='message'&&['teen','client'].includes(r)&&state.applications[id]?.sent){
  (state.messages[id]||=[]).push({role:r,text:d.text,flag:/адрес|где жив[её]шь|скинь фото|номер телефона/iu.test(d.text)});go(back);return;
 }
 if(a==='report'&&['teen','client'].includes(r)){state.reports.push({id,by:r,status:'На проверке'});go('catalog');return;}
 if(a==='resolveReport'&&r==='mod'){for(const q of state.reports)if(q.id===id)q.status='Проверена';go('me');return;}
 const o=state.offers[id],s=o?.status;if(a==='offer'&&r==='client'&&state.applications[id]?.sent&&(!s||s==='changes'))state.offers[id]={status:'sent'};
 const steps={accept:['teen','sent','accepted'],changes:['teen','sent','changes'],fund:['client','accepted','active'],deliver:['teen','active','delivered'],approve:['client','delivered','hold'],refund:['mod','disputed','refunded']};
 if(steps[a]?.[0]===r&&steps[a]?.[1]===s){o.status=steps[a][2];if(a==='deliver')o.delivery=d.text;}
 if(a==='dispute'&&['client','teen'].includes(r)&&['delivered','hold'].includes(s))o.status='disputed';
 if(a==='payout'&&((r==='client'&&s==='hold')||(r==='mod'&&s==='disputed')))o.status='paid';
 if(a==='review'&&r==='client'&&s==='paid'&&!state.reviews[id])state.reviews[id]=d.text;
 go(back);
});
showRoute({same:true});
