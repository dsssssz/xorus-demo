import {brand,cats,stack,seed} from './data.js';
import {avatarOptions,initials,makePhoto,nickValue,profileFor} from './profile.js?v=workflow1';
document.title=brand+' · Демо';
document.querySelectorAll('[data-brand]').forEach(node=>{node.textContent=brand;});
const root=document.querySelector('#view'),hero=root.innerHTML, key='xorus-local-online-demo-v1';
const pilotCity='Казань';
const districts=['Вахитовский','Приволжский','Советский','Московский','Кировский','Авиастроительный','Ново-Савиновский'];
const pilotShifts={
 '8':{organization:'Библиотека «Полка»',district:'Советский',start:'12:00',end:'15:00',payUnit:'shift',demoVerified:true},
 'city-1':{organization:'Музей «Берег»',district:'Вахитовский',start:'11:00',end:'14:00',payUnit:'shift',demoVerified:true},
 'city-2':{organization:'Центр «Контур»',district:'Приволжский',start:'13:00',end:'15:00',payUnit:'task',demoVerified:true}
};
const seedCityJobs=[
 ['city-1','Разложить программы выставки перед открытием',1250,9],
 ['city-2','Разложить карточки и материалы к мастер-классу',950,11]
];
const inPilot=j=>j.format==='offline'&&j.city===pilotCity;
const validShift=(j)=>inPilot(j)&&j.organization?.length>=3&&j.organization.length<=70&&districts.includes(j.district)&&['shift','task'].includes(j.payUnit)&&/^\d{2}:\d{2}$/.test(j.start)&&/^\d{2}:\d{2}$/.test(j.end)&&j.start>='09:00'&&j.end<='18:00'&&j.start<j.end&&[j.start,j.end].every(v=>Number(v.slice(3))<60);
const initial=()=>({role:'',verified:false,paused:false,jobs:seed.map(([title,budget,days,category,format,city,relation,stack],i)=>({id:''+(i+1),title,budget,days,category,format,city,relation,stack,status:'open'})),applications:{},offers:{},messages:{},reports:[],works:[],reviews:{},profiles:{},extraApplications:{},notifications:[]});
let state=initial();try{state=JSON.parse(localStorage.getItem(key))||state;}catch{}
state={...initial(),...state};
function migratePilot(){
 state.jobs=state.jobs.map(j=>j.id==='8'&&inPilot(j)?{...j,...pilotShifts[j.id]}:j);
 seedCityJobs.forEach(([id,title,budget,days])=>{
  if(!state.jobs.some(job=>job.id===id))state.jobs.push({id,title,budget,days,category:'offline',format:'offline',city:pilotCity,relation:'employment',stack:[],status:'open',...pilotShifts[id]});
 });
}
migratePilot();
const filterStorage='xorus-local-online-filters-v1';
let filter={},flash='',cityMode=false;
try{const cached=JSON.parse(sessionStorage.getItem(filterStorage)||'{}');
 if(cached&&typeof cached==='object')for(const k of ['cat','format','city','min','max','stack'])if(typeof cached[k]==='string')filter[k]=cached[k].slice(0,100);
}catch{}
try{cityMode=sessionStorage.getItem('xorus-city-mode')==='1';}catch{}
const route=()=>location.hash.slice(1)||'home';
let shown=route(),catalogTop=null,homeTop=0,frameId=0,resetCatalog=false,taskOrigin=null;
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
const consent=(r)=>r==='teen2'?state.extraVerified:state.verified;
const roleNames={teen:'Исполнитель · Мира',teen2:'Исполнитель · Алекс',client:'Заказчик',parent:'Родитель',mod:'Модератор'};
const isTeen=(r=state.role)=>r==='teen'||r==='teen2';
const person=(o)=>o?.candidate||'teen';
const applications=(r=state.role)=>r==='teen2'?state.extraApplications:state.applications;
const attendees=(id)=>['teen','teen2'].filter(r=>applications(r)[id]?.sent);
const notices=()=>state.notifications.filter(n=>n.role===state.role);
const notify=(role,id,text)=>state.notifications.unshift({role,id,text,read:false});
const hour=3600000, now=()=>Date.now();
const offerState=(o)=>o?.status==='sent'&&o.deadline&&o.deadline<=now()?'expired':o?.status;
const validURL=(raw)=>{try{const u=new URL(String(raw).trim());return u.protocol==='https:'&&!u.username&&!u.password?u.href:'';}catch{return '';}};
const deliveryView=(o)=>{const entry=o.deliveries?.at(-1),url=validURL(entry?.url);return entry||o.delivery?`<div class="offer-delivery"><span>Что сдал исполнитель</span><p>${h(entry?.text||o.delivery)}</p>${url?`<a href="${h(url)}" target="_blank" rel="noopener noreferrer">Открыть файл или результат ↗</a>`:''}</div>`:'';};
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
const box=(title,body)=>`<div class="frame content narrow"><header class="heading"><h1>${h(title)}</h1></header>${flash?`<p class="flag" role="status">${h(flash)}</p>`:''}${body}</div>`;
const statuses={expired:'Срок принятия истёк',revision:'На доработке',sent:'Условия предложены',changes:'Запрошены изменения',accepted:'Условия приняты',active:'В работе',delivered:'Результат отправлен',hold:'Окно спора · 24 часа',disputed:'Спор · выплата на паузе',paid:'Выплачено (демо)',refunded:'Возврат (демо)'};
const testTask=(u)=>u.status==='open'&&(u.format==='online'||validShift(u)&&u.demoVerified===true)&&!state.reports.some(r=>r.id===u.id&&r.by===state.role);
const shiftHours=j=>j.start+'–'+j.end;
const shiftPay=j=>j.payUnit==='shift'?'за смену':'за задачу';
const cardMeta=j=>j.format==='offline'?j.district+' · '+shiftHours(j):'Онлайн · До '+due(j.days);
const due=(d)=>new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'short'}).format(new Date(Date.now()+d*864e5));
const quick=(j)=>form('apply',area('Как выполните задачу?','pitch')+(j.category==='bots'?field('Превью, если уже есть','preview','type="url" maxlength="250"'):'')+btn('Отправить отклик'),j.id);
const card=(j)=>`<article class="card task-card"><a class="task-open" data-motion="${h(j.id)}" href="#job/${h(j.id)}"><span class="task-main"><span class="task-category">${h(cats[j.category])}</span><strong class="task-title">${h(j.title)}</strong><span class="task-meta">${h(cardMeta(j))}</span></span><strong class="task-budget">${money(j.budget)}${j.format==='offline'?`<small class="local-unit">${shiftPay(j)}</small>`:''}</strong></a>${isTeen()&&j.status==='open'&&!applications()[j.id]?.sent&&!state.offers[j.id]?`<details class="quick"><summary>Быстрый отклик <span aria-hidden="true">+</span></summary>${quick(j)}</details>`:''}</article>`;
const samples=[
 ['stage','Афиша «Школьная сцена»','Афиша для печати A3 и соцсетей'],
 ['schedule','Бот книжного клуба','Расписание встреч и напоминания']
];
function showcase(more=false){
 return `<section class="work-shelf" aria-labelledby="sample-title"><div class="work-shelf-head"><div><p>Демо-портфолио</p><h2 id="sample-title">Примеры работ</h2></div>${more?link('works','Смотреть работы'):''}</div><div class="work-grid">${samples.map(([image,title,caption])=>`<figure><img src="./assets/sample-${image}.svg" width="640" height="360" loading="lazy" decoding="async" alt=""><figcaption><strong>${h(title)}</strong><span>${h(caption)}</span></figcaption></figure>`).join('')}</div></section>`;
}
const filterNames={cat:v=>cats[v],format:v=>v==='online'?'Онлайн':'Офлайн',city:v=>v,min:v=>'От '+money(Number(v)),max:v=>'До '+money(Number(v)),stack:v=>v};
function filterBar(criteria,local){
 const applied=Object.entries(criteria).filter(([k,v])=>v&&Object.hasOwn(filterNames,k));
 return `<div class="filter-toolbar"><button type="button" class="btn quiet filter-open" data-open-filters aria-haspopup="dialog"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h14M7 3v4m6 1v4m-5 1v4"/></svg>Фильтры${applied.length?` <span aria-label="выбрано">${applied.length}</span>`:''}</button>${applied.length?`<div class="applied-filters" aria-label="Активные фильтры">${applied.map(([k,v])=>`<button type="button" class="filter-chip" data-remove-filter="${h(k)}"><span>${h(filterNames[k](v))}</span><span aria-hidden="true">×</span><span class="sr-only"> убрать</span></button>`).join('')}</div>`:''}</div><dialog class="filter-sheet" aria-labelledby="filter-title"><header><h2 id="filter-title">Фильтры</h2><button class="btn quiet" type="button" data-close-filters>Закрыть</button></header>${form('filter',`<div class="filters">${local?'':select('Категория','cat',{'':'Все направления',...Object.fromEntries(Object.entries(cats).filter(([id])=>id!=='offline'))},criteria.cat||'')}${local?select('Район','city',{'':'Все районы',...Object.fromEntries(districts.map(x=>[x,x]))},criteria.city||''):select('Стек для ботов','stack',{'':'Любой',...Object.fromEntries(stack.map(x=>[x,x]))},criteria.stack||'')}${field('От, ₽','min','type="number" min="0" value="'+h(criteria.min)+'"')}${field('До, ₽','max','type="number" min="0" value="'+h(criteria.max)+'"')}</div><div class="filter-actions">${btn('Показать задачи')}<button class="btn quiet" type="button" data-clear-filters>Сбросить</button></div>`)}</dialog>`;
}
function catalog(){
 const showHero=route()==='home',criteria=showHero?{}:filter;
 const local=!showHero&&cityMode;
 const jobs=state.jobs.filter(testTask).filter(j=>local?inPilot(j):j.format==='online').filter(j=>(local||!criteria.cat||j.category===criteria.cat)&&(!local||!criteria.city||j.district===criteria.city)&&(!criteria.min||j.budget>=+criteria.min)&&(!criteria.max||j.budget<=+criteria.max)&&(local||!criteria.stack||j.stack.includes(criteria.stack)));
 const rail=local?'':Object.entries({'':'Все задачи',...cats}).filter(([id])=>id!=='offline').map(([id,name])=>form('category',btn(name,(criteria.cat||'')===id?'current':'quiet'),id)).join('');
 const modes=`<div class="city-modes" role="group" aria-label="Где работать">${[['online','Онлайн'],['offline','В городе']].map(([id,name])=>form('mode',`<button type="submit" class="btn quiet" aria-pressed="${local===(id==='offline')}">${name}</button>`,id)).join('')}</div>`;
 const rows=(cards)=>`<div class="grid">${cards.map(card).join('')}</div>`;
 return (showHero?hero:'')+`<section class="frame content catalog" id="catalog"><div class="catalog-top"><div><h2>Задачи</h2></div><span class="tag">${jobs.length} в каталоге</span></div>${modes}${local?`<p class="city-pilot">${pilotCity} · Тестовые объявления организаций</p>`:`<div class="category-rail" aria-label="Категории">${rail}</div>`}${filterBar(criteria,local)}${jobs.length?(showHero?rows(jobs.slice(0,4))+showcase(true)+rows(jobs.slice(4)):rows(jobs)):note('Таких задач пока нет.')}</section>`;
}
const demoRoles={
 teen:['Мира','Исполнитель'],teen2:['Алекс','Исполнитель'],client:['Студия Линия','Заказчик'],parent:['Родитель Миры','Заказы без доступа к чатам'],mod:['Модератор','Проверка задач и жалоб']
};
function login(){
 const slot=(r)=>form('role',`<input type="hidden" name="value" value="${r}"><button type="submit" class="role-pick"><span><strong>${h(demoRoles[r][0])}</strong><small>${h(demoRoles[r][1])}</small></span><span class="role-pick-action">${state.role===r?'Текущая':'Выбрать'}</span></button>`);
 return accountPage(state.role?'Сменить роль':'Кабинет',`<p class="account-intro">Выбери, за кого зайти в демо. Регистрация и SMS не нужны.</p><div class="role-picker">${Object.keys(demoRoles).map(slot).join('')}</div>${state.role?link('me','Вернуться в кабинет','account-return'):''}`);
}
function taskDetailBox(j,body){
 const hasOrigin=taskOrigin?.job===j.id;
 return `<div class="frame content narrow task-detail"><a href="#catalog" class="backlink task-back" data-return-task>К задачам</a><header class="heading" data-motion="${h(j.id)}"><h1>${hasOrigin?`<button type="button" data-return-task class="task-collapse" title="Свернуть задачу">${h(j.title)}</button>`:h(j.title)}</h1></header>${flash?`<p class="flag" role="status">${h(flash)}</p>`:''}${body}</div>`;
}
function detail(j){
 if(!j)return box('Задача не найдена',link('catalog','К задачам'));
 if(state.reports.some(r=>r.id===j.id&&r.by===state.role))return box('Объявление скрыто для вас',link('catalog','К задачам'));
 const ap=applications()[j.id],o=state.offers[j.id],role=state.role, chosen=person(o);
 const hidden=j.status!=='open';
 if(!hidden&&j.format==='offline'&&(!validShift(j)||j.demoVerified!==true)&&!['client','mod'].includes(role)&&!ap&&!o)return box('Задача недоступна',link('catalog','К задачам'));
 if(hidden&&!['client','mod'].includes(role))return box('Задача недоступна',link('catalog','К задачам'));
 let body=`<dl class="job-facts"><div><dt>Бюджет</dt><dd>${money(j.budget)}</dd></div><div><dt>Формат</dt><dd>${h(j.city||'Онлайн')}</dd></div><div><dt>Срок</dt><dd>До ${due(j.days)}</dd></div><div><dt>Направление</dt><dd>${h(cats[j.category])}${j.stack.length?' · '+h(j.stack.join(', ')):''}</dd></div></dl>`;
 if(j.format==='offline'&&validShift(j))body+=panel('Где и когда',note(j.organization+' · '+j.city+', '+j.district+' район')+note(shiftHours(j)+' · '+money(j.budget)+' '+shiftPay(j))+(j.demoVerified?note('Организация проверена в тестовом сценарии.'):''));
 if(hidden)body+=note(j.status==='review'?'Офлайн-заказ ждёт ручной проверки.':'Объявление отклонено: '+(j.moderationReason||'не подходит для публикации'));
 if(!hidden&&!role)body+=link('login','Войти, чтобы откликнуться','btn');
 if(!hidden&&isTeen(role)&&!ap?.sent&&!o)body+=panel(ap?'Черновик отклика':'Быстрый отклик',ap&&!consent(role)?note('Черновик сохранён. Перед отправкой нужно тестовое согласие.')+toggle('verify','Подтвердить тестовое согласие',j.id):ap?note(ap.pitch)+toggle('sendDraft','Отправить сохранённый отклик',j.id):quick(j));
 if(isTeen(role)&&ap?.sent)body+=panel('Мой отклик',note(ap.pitch)+(o&&chosen!==role?note('Заказчик предложил условия другому исполнителю.'):''));
 if(role==='client'&&attendees(j.id).length)body+=panel('Отклики · '+attendees(j.id).length,attendees(j.id).map(r=>{const candidate=applications(r)[j.id],url=validURL(candidate.preview),s=offerState(o);return `<article class="card">${viewerIdentity(r)}${note(candidate.pitch)}${url?`<p><a href="${h(url)}" target="_blank" rel="noopener noreferrer">Превью ↗</a></p>`:''}${!o||s==='expired'?form('offer',`<input type="hidden" name="candidate" value="${r}">`+btn('Предложить условия'),j.id):r===chosen?note('Выбран для заказа'):''}</article>`;}).join(''));
 if(o&&(role==='client'||role==='mod'||role===chosen))body=deal(j,o)+body;
 const chatCandidates=role==='client'?(o?[chosen]:attendees(j.id)):isTeen(role)?(!o||role===chosen?[role]:[]):[];
 if(!hidden)body+=chatCandidates.filter(thread=>applications(thread)[j.id]?.sent).map(thread=>panel('Чат',viewerIdentity(role==='client'?thread:'client')+(state.messages[thread==='teen'?j.id:j.id+':teen2']||[]).map(m=>`<p class="bubble">${h(roleNames[m.role])}: ${h(m.text)}</p>${m.flag&&isTeen(role)?'<p class="flag">Не передавай личные фото, адрес и контакты.</p>':''}`).join('')+form('message',`<input type="hidden" name="candidate" value="${thread}">`+area('Сообщение','text')+btn('Отправить'),j.id))).join('');
 if(!hidden&&(role==='client'||isTeen(role)))body+=panel('Безопасность',toggle('report','Пожаловаться и скрыть для себя',j.id));
 return taskDetailBox(j,body);
}
function deal(j,o){
 const r=state.role,s=offerState(o),selected=r===person(o);let buttons='';
 if(selected&&s==='sent')buttons=toggle('accept','Принять условия',j.id)+toggle('changes','Попросить изменить',j.id);
 if(r==='client'&&s==='sent')buttons=toggle('expireOffer','Пропустить 24 часа (демо)',j.id);
 if(r==='client'&&s==='changes')buttons=toggle('offer','Отправить обновлённые условия',j.id);
 if(r==='client'&&s==='accepted')buttons=toggle('fund','Зарезервировать (демо)',j.id);
 if(selected&&['active','revision'].includes(s))buttons=form('deliver',area('Что готово?','text')+field('Ссылка на результат','url','type="url" maxlength="500" placeholder="https://…"')+note('Только HTTPS. Для проверки используй тестовую ссылку, не личные данные.')+btn(s==='revision'?'Сдать повторно':'Сдать работу'),j.id);
 if(r==='client'&&s==='delivered')buttons=toggle('approve','Принять работу',j.id)+((o.revisionCount||0)<1?(`<details class="revision-drawer"><summary>Запросить доработку</summary>${form('revision',area('Что нужно исправить?','text')+btn('Вернуть на доработку'),j.id)}</details>`):'');
 if((r==='client'||selected)&&['delivered','revision','hold'].includes(s))buttons+=toggle('dispute','Открыть спор',j.id);
 if(r==='client'&&s==='hold')buttons+=toggle('payout','Пропустить 24 часа (демо)',j.id);
 if(r==='mod'&&s==='disputed')buttons=toggle('payout','Решение: выплата исполнителю',j.id)+toggle('refund','Решение: вернуть заказчику',j.id);
 if(r==='client'&&s==='paid'&&!state.reviews[j.id])buttons=form('review',area('Отзыв','text')+btn('Оставить отзыв'),j.id);
 const step=['sent','changes','accepted','expired'].includes(s)?0:['active','revision'].includes(s)?1:['delivered','hold','disputed'].includes(s)?2:3;
 const phase=['Согласование','Выполнение','Приёмка','Завершение'][step];
 const progress=`<ol class="deal-steps" aria-label="Этапы сделки">${['Условия','Работа','Проверка','Расчёт'].map((x,i)=>`<li${i===step?' aria-current="step"':i<step?' class="done"':''}><span aria-hidden="true">${i<step?'✓':i+1}</span>${x}</li>`).join('')}</ol>`;
 const summary=`<dl class="offer-summary"><div><dt>Исполнитель</dt><dd>${h(profileFor(state,person(o)).nick)}</dd></div><div><dt>Срок задачи</dt><dd>${h(due(j.days))}</dd></div>${s==='sent'&&o.deadline?`<div><dt>Принять до</dt><dd>${h(new Date(o.deadline).toLocaleString('ru-RU',{dateStyle:'short',timeStyle:'short'}))}</dd></div>`:''}</dl>`;
 const cost=`<details class="offer-cost"><summary>Из чего складывается оплата</summary><dl><dt>Исполнителю</dt><dd>${money(j.budget)}</dd><dt>Тестовый сбор</dt><dd>${money(j.budget*.05)}</dd><dt>Всего с заказчика</dt><dd>${money(j.budget*1.05)}</dd></dl></details>`;
 const actual=deliveryView(o)+(s==='revision'?note('Запрос доработки: '+o.revisionText):'')+(s==='expired'?note('Работа не началась. Заказчик может отправить новое предложение.'):'');
 return `<section class="offer-sheet" aria-labelledby="offer-title">
 <header class="offer-mast"><div class="offer-top"><p class="eyebrow">Заказ / ${phase}</p><p class="offer-state"><span aria-hidden="true"></span>${statuses[s]}</p></div>
 <div class="offer-head"><h2 id="offer-title">Условия заказа</h2><div class="offer-amount"><strong>${money(r==='client'?j.budget*1.05:j.budget)}</strong><span>${r==='client'?'Итого с заказчика':'За работу'}</span></div></div></header>
 <div class="offer-body">${progress}${summary}${actual}${cost}${buttons?`<div class="offer-actions" aria-label="Действия по заказу">${buttons}</div>`:''}</div>
 </section>${state.reviews[j.id]?panel('Отзыв о работе',reviewCard(j.id,state.reviews[j.id])):''}`;
}
function reviewCard(id,text){
 const j=state.jobs.find(row=>row.id===id);
 return `<article class="review-card"><header>${viewerIdentity('client')}<span class="review-tag">По завершённому заказу</span></header><blockquote>${h(text)}</blockquote>${j?`<footer>${link('job/'+id,j.title)}</footer>`:''}</article>`;
}
const avatarView=(kind,nick,photo='')=>kind==='custom'?`<span class="avatar avatar-custom" aria-hidden="true"><img src="${h(photo)}" alt="" width="96" height="96"></span>`:`<span class="avatar avatar-${kind}" aria-hidden="true">${h(avatarOptions[kind]?.glyph||initials(nick))}</span>`;
const viewerIdentity=(role)=>{
 const p=profileFor(state,role),kind=p.avatar==='custom'&&!p.shared?'initials':p.avatar;
 return `<div class="avatar-line">${avatarView(kind,p.nick,p.photo)}<strong>${h(p.nick)}</strong></div>`;
};
function accountPage(title,body){
 return `<div class="frame content narrow account-view"><header class="account-title"><h1>${h(title)}</h1></header>${flash?`<p class="flag" role="status">${h(flash)}</p>`:''}${body}</div>`;
}
function profileEdit(){
 if(!Object.hasOwn(roleNames,state.role))return login();
 const p=profileFor(state,state.role),opts={...avatarOptions,...(p.avatar==='custom'?{custom:{label:'Текущая фотография'}}:{})};
 const views=Object.entries(opts).map(([v,{label}])=>`<label class="avatar-option"><input type="radio" name="avatar" value="${v}"${v===p.avatar?' checked':''} aria-label="${h(label)}">${avatarView(v,p.nick,p.photo)}<span class="avatar-label">${h(label)}</span></label>`).join('');
 const avatarCaption=p.avatar==='custom'&&p.shared?'Аватар видят другие участники демо':'Так ты видишь свой аватар';
 return accountPage('Редактировать профиль',`<div class="editor-preview">${avatarView(p.avatar,p.nick,p.photo)}<div><strong>${h(p.nick)}</strong><small>${h(avatarCaption)}</small></div></div><p id="profile-error" class="flag" role="alert" hidden></p>${form('saveProfile',field('Никнейм','nick','value="'+h(p.nick)+'" minlength="2" maxlength="32" required autocomplete="nickname"')+`<fieldset class="avatar-field"><legend>Готовые аватары</legend><div class="avatar-options">${views}</div></fieldset>`+field('Свой аватар','photo','type="file" accept="image/jpeg,image/png,image/webp"')+`<label class="check"><input type="checkbox" name="share" value="1"${p.avatar!=='custom'||p.shared?' checked':''}><span>Показывать загруженный аватар другим</span></label>`+note('Файл JPG, PNG или WebP до 8 МБ. Для демо используй иллюстрацию без личных данных.')+`<div class="editor-actions">${btn('Сохранить профиль')}${link('me','Отмена','account-return')}</div>`)}`);
}
function accountOrder(j,r){
 const o=state.offers[j.id],owner=r==='parent'?'teen':r;
 const ap=applications(owner)[j.id];
 const ownOffer=(!isTeen(owner)||person(o)===owner)?o:null;
 const stage=offerState(ownOffer);
 const bidCount=attendees(j.id).length;
 const client=r==='client',teen=isTeen(r);
 const next=teen?{sent:'Ответить на предложение',active:'Сдать работу',revision:'Ответить на доработку'}[stage]:client?{accepted:'Зарезервировать оплату (демо)',delivered:'Проверить результат',changes:'Уточнить условия'}[stage]:(r==='mod'&&stage==='disputed'?'Открыт спор':'');
 const hint=next||(stage?statuses[stage]:isTeen(owner)?(ap?.sent?'Отклик отправлен':'Черновик отклика'):(j.status==='review'?'На модерации':j.status==='rejected'?'Не опубликован':bidCount?'Отклики: '+bidCount:'Откликов пока нет'));
 const markup=`<span><strong>${h(j.title)}</strong><small${next?' class="action-needed"':''}>${h(hint)}</small></span><span class="order-price">${money(j.budget)}</span>`;
 return {next:Boolean(next),row:r==='parent'?`<div class="account-order">${markup}</div>`:`<a class="account-order" href="#job/${h(j.id)}">${markup}</a>`};
}
function profile(){
 const r=state.role;
 if(!Object.hasOwn(roleNames,r))return login();
 const personCard=profileFor(state,r),unread=notices().filter(n=>!n.read).length;
 const identity=`<header class="account-identity">${avatarView(personCard.avatar,personCard.nick,personCard.photo)}<div><div class="account-role">${h(demoRoles[r][1])}</div><h2>${h(personCard.nick)}</h2></div>${link('profile','Изменить профиль','account-edit')}</header>`;
 const commands=`<nav class="account-links" aria-label="Действия аккаунта"><a class="account-inbox" href="#notifications">Уведомления${unread?`<span aria-label="новых: ${unread}">${unread}</span>`:''}</a>${link('login','Сменить роль')}${r==='client'?link('new','Разместить заказ'):''}</nav>`;
 const jobs=state.jobs.filter(j=>isTeen(r)?applications()[j.id]||state.offers[j.id]&&person(state.offers[j.id])===r:r==='parent'?state.applications[j.id]||state.offers[j.id]&&person(state.offers[j.id])==='teen':attendees(j.id).length||state.offers[j.id]||j.id.length>5);
 const month=(stamp)=>new Date(stamp).toISOString().slice(0,7);
 const paid=jobs.filter(j=>state.offers[j.id]?.status==='paid'&&month(state.offers[j.id]?.paidAt||now())===month(now())&&person(state.offers[j.id])===r).reduce((n,j)=>n+j.budget,0);
 const waiting=jobs.filter(j=>applications()[j.id]?.sent&&!state.offers[j.id]).length,active=jobs.filter(j=>['active','revision','delivered','hold','disputed'].includes(state.offers[j.id]?.status)&&person(state.offers[j.id])===r).length;
 const totals=isTeen(r)?`<dl class="account-totals" aria-label="Сводка"><div><dt>Тестовые выплаты за месяц</dt><dd>${money(paid)}</dd></div><div><dt>Заказы в работе</dt><dd>${active}</dd></div><div><dt>Отклики без ответа</dt><dd>${waiting}</dd></div></dl>`:'';
 const parent=r==='parent'?panel('Настройки доступа',note('Личные чаты не видны. Миру можно поставить на паузу в этом демо.')+note('Жалобы: '+state.reports.length)+toggle('pause',state.paused?'Снять паузу':'Поставить аккаунт на паузу')):'';
 const list=jobs.map(j=>accountOrder(j,r)).sort((a,b)=>Number(b.next)-Number(a.next)).map(x=>x.row).join('');
 const empty=isTeen(r)?`<div class="account-empty"><strong>Пока нет откликов</strong><p>Когда откликнешься, здесь будет видно, ответил ли заказчик.</p>${link('catalog','Смотреть задачи','btn')}</div>`:r==='client'?`<div class="account-empty"><strong>Пока нет заказов</strong><p>Размести задачу, чтобы получить первые отклики.</p>${link('new','Разместить заказ','btn')}</div>`:`<p class="account-empty">Пока нет заказов.</p>`;
 const moderation=r==='mod'?panel('Офлайн-заказы на проверке',state.jobs.filter(j=>j.status==='review').map(j=>`<article class="card">${link('job/'+j.id,j.title)}${note(j.city+' · '+money(j.budget))}${validShift(j)?form('publishOffline',`<label class="pilot-check"><input type="checkbox" name="verified" value="1" required> Организация и условия проверены (демо)</label>`+btn('Одобрить и опубликовать'),j.id):note('Для публикации не хватает данных или город вне пилота.')}${form('rejectOffline',area('Причина отклонения','text',160)+btn('Отклонить','quiet'),j.id)}</article>`).join('')||note('Очередь пуста.'))+panel('Ручная проверка жалоб',state.reports.map(r=>note('Жалоба на задачу №'+r.id+' · '+r.status)+(r.status==='На проверке'?toggle('resolveReport','Проверено: нет нарушения',r.id):'')).join('')||note('Очередь пуста.')):'';
 const bottom=`<aside class="account-tools">${toggle('logout','Выйти из роли')}<details><summary>Данные демо</summary>${note('Это удалит отклики, заказы и настройки на этом устройстве.')}${form('reset',btn('Сбросить тестовые данные','quiet'))}</details></aside>`;
 return accountPage('Кабинет',identity+commands+totals+moderation+`<section class="account-orders"><h2>${r==='parent'?'Заказы Миры':'Заказы и отклики'}</h2>${list||empty}</section>`+parent+bottom);
}
function accountNotifications(){
 if(!Object.hasOwn(roleNames,state.role))return login();
 const items=notices();
 return accountPage('Уведомления',`<section class="account-orders">${items.map(n=>`<a class="account-event${n.read?'':' is-unread'}" href="#job/${h(n.id)}"><span>${h(n.text)}</span>${n.read?'':'<span class="sr-only">Новое</span>'}</a>`).join('')||'<p class="account-empty">Пока нет уведомлений.</p>'}</section><div class="editor-actions">${items.some(n=>!n.read)?toggle('readNotifications','Отметить прочитанными'):''}${link('me','В кабинет','account-return')}</div>`);
}
function newJob(){
 if(state.role!=='client')return box('Разместить заказ',note('Выбери роль «Заказчик».')+link('login','Выбрать роль','btn'));
 const opts={online:'Онлайн',offline:'В городе'};
 return box('Разместить заказ',panel('Что нужно сделать?',form('create',area('Что сделать','title',200)+select('Формат','format',opts,cityMode?'offline':'online')+field('Бюджет, ₽','budget','type="number" min="100" max="1000000" required')+field('Срок, дней','days','type="number" min="1" max="90" value="7" required')+select('Категория для онлайн-заказа','category',Object.fromEntries(Object.entries(cats).filter(([id])=>id!=='offline')))+`<fieldset class="pilot-fields"><legend>Работа в городе · ${pilotCity}</legend>${note('В тесте публикуем только объявления организаций, после ручной проверки.')}${field('Название организации','organization','maxlength="70"')}${select('Район','district',{'':'Выбери район',...Object.fromEntries(districts.map(x=>[x,x]))})}${field('Начало','start','type="time" min="09:00" max="18:00"')}${field('Конец','end','type="time" min="09:00" max="18:00"')}${select('Единица оплаты','payUnit',{shift:'За смену',task:'За задачу'})}</fieldset>`+btn('Разместить заказ'))));

}
function works(){
 return box('Работы',showcase()+panel('До трёх примеров',(state.works.length?viewerIdentity('teen'):'')+state.works.map(x=>note(x)).join('')+(state.role==='teen'&&state.works.length<3?form('work',field('Название тестовой работы','name','maxlength="75" required')+btn('Добавить пример')):note('Примеры видны в этом браузере.')))+panel('Отзывы после сделки',Object.entries(state.reviews).map(([id,text])=>reviewCard(id,text)).join('')||'<div class="review-empty"><strong>Пока отзывов нет</strong><p>После закрытия заказа здесь появится отзыв заказчика.</p></div>'));
}
function render(){
 const p=route();
 document.querySelector('.navlinks a:last-child').textContent='Кабинет';document.querySelector('.navlinks a:last-child').href=state.role?'#me':'#login';
 document.querySelectorAll('.navlinks a').forEach((a,i)=>{const on=i===0?(p==='catalog'||p.startsWith('job/')):i===1?p==='works':['login','me','profile','notifications'].includes(p);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 const t=document.querySelector('[data-tab=account]');if(t){t.href=state.role?'#me':'#login';t.querySelector('span').textContent='Кабинет';}
 const active=p==='home'?'home':p==='works'?'works':p==='catalog'||p.startsWith('job/')||p==='new'?'catalog':['login','me','profile','notifications'].includes(p)?'account':'';
 const tabs=document.querySelector('.phone-tabs-inner');
 const idx=['home','catalog','works','account'].indexOf(active);
 if(tabs){tabs.dataset.active=String(idx);tabs.style.setProperty('--tab',Math.max(idx,0));}
 document.querySelectorAll('[data-tab]').forEach(a=>{if(a.dataset.tab===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 root.innerHTML=p==='login'?login():p==='me'?profile():p==='notifications'?accountNotifications():p==='profile'?profileEdit():p==='new'?newJob():p==='works'?works():p==='privacy'?box('Конфиденциальность',note('Тестовые действия остаются в браузере. Не вводи реальные данные.')):p==='rules'?box('Правила и безопасность',note('Демо не отправляет SMS и не переводит деньги. Жалоба скрывает задачу только для подавшего жалобу.')):p.startsWith('job/')?detail(state.jobs.find(j=>j.id===p.split('/')[1])):catalog();
 syncPostFields();
}
function syncPostFields(){
 const f=root.querySelector('form[data-action=create]');
 if(!f)return;
 const local=f.elements.format.value==='offline',fields=f.querySelector('.pilot-fields');
 fields.hidden=!local;fields.disabled=!local;
 for(const n of ['organization','district','start','end'])f.elements[n].required=local;
 f.elements.category.closest('label').hidden=local;
}
root.addEventListener('change',e=>{if(e.target.matches('form[data-action=create] select[name=format]'))syncPostFields();});
function showRoute({animate=false,same=false,taskId=null,restoreFocus=false}={}){
 const current=route(),targetCatalog=resetCatalog,savedCatalogTop=catalogTop,savedHomeTop=homeTop;
 resetCatalog=false;shown=current;render();
 const target=taskId?root.querySelector('[data-motion="'+taskId+'"]'):null;
 if(target)target.style.viewTransitionName='xor-task';
 if(taskId){
  window.scrollTo(0,current==='catalog'?(savedCatalogTop||0):current==='home'?savedHomeTop:0);
  if(restoreFocus)target?.focus({preventScroll:true});
  else if(current.startsWith('job/'))root.querySelector('h1 button')?.focus({preventScroll:true});
 }
 cancelAnimationFrame(frameId);
 const screen=current==='catalog'?root.querySelector('#catalog'):root.firstElementChild;
 if(animate&&screen)screen.classList.add('route-enter');
 frameId=requestAnimationFrame(()=>{
  if(route()!==current)return;
  if(current==='catalog'){
   const start=0;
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
function routeTransition(){
 const next=route(),previous=shown,changed=next!==previous;
 if(!changed)return;
 const fromList=taskOrigin?.view===previous&&next==='job/'+taskOrigin?.job;
 const toList=taskOrigin?.view===next&&previous==='job/'+taskOrigin?.job;
 const id=fromList||toList?taskOrigin.job:null;
 if(!id){if(!next.startsWith('job/'))taskOrigin=null;showRoute({animate:changed});flash='';return;}
 root.querySelectorAll('[data-motion]').forEach(el=>{el.style.viewTransitionName=el.dataset.motion===id?'xor-task':'';});
 const apply=()=>{
  if(route()!==next){routeTransition();return;}
  showRoute({same:true,taskId:id,restoreFocus:toList});
  flash='';
 };
 if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.startViewTransition(apply);else apply();
}
window.addEventListener('hashchange',routeTransition);
document.addEventListener('click',event=>{
 if(event.defaultPrevented||event.button!==0||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
 const trigger=event.target.closest?.('button,[data-return-task]');
 if(trigger?.hasAttribute('data-open-filters')){
  const dialog=root.querySelector('.filter-sheet');
  if(typeof dialog?.showModal==='function')dialog.showModal();else dialog?.setAttribute('open','');
  return;
 }
 if(trigger?.hasAttribute('data-close-filters')){const dialog=trigger.closest('dialog');if(typeof dialog?.close==='function')dialog.close();else dialog?.removeAttribute('open');return;}
 if(trigger?.hasAttribute('data-clear-filters')||trigger?.hasAttribute('data-remove-filter')){
  const key=trigger.dataset.removeFilter;
  if(key&&Object.hasOwn(filterNames,key))delete filter[key];else filter={};
  try{sessionStorage.setItem(filterStorage,JSON.stringify(filter));}catch{}
  resetCatalog=true;go('catalog');return;
 }
 if(trigger?.hasAttribute('data-return-task')&&'job/'+taskOrigin?.job===route()){
  event.preventDefault();history.back();return;
 }
 const a=event.target.closest?.('a');
 if(!a)return;
 const href=a.getAttribute('href');
 if(a.matches('.task-open')&&['home','catalog'].includes(route())&&/^(?:\d+|city-[12])$/.test(a.dataset.motion)){
  taskOrigin={job:a.dataset.motion,view:route()};
 }
 if(href==='#main'){event.preventDefault();document.getElementById('main')?.focus();return;}
 if(href?.startsWith('#')||href==='/')rememberPosition();
 if(href==='#catalog'&&route()==='catalog'){event.preventDefault();rememberPosition();return;}
 if(href==='/'||href==='#home'){event.preventDefault();if(route()==='home'){window.scrollTo(0,0);}else{homeTop=0;location.hash='home';}}
});
root.addEventListener('submit',async e=>{
 const f=e.target;if(!f.matches('form[data-action]'))return;e.preventDefault();
 const {action:a,id}=f.dataset,d=Object.fromEntries(new FormData(f)),j=state.jobs.find(j=>j.id===id),back=j?'job/'+id:'me',r=state.role;
 if(a==='mode'&&['online','offline'].includes(id)){
  cityMode=id==='offline';filter={};resetCatalog=true;
  try{sessionStorage.setItem('xorus-city-mode',Number(cityMode));sessionStorage.removeItem(filterStorage);}catch{}
  go('catalog');root.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});return;
 }
 if(a==='reset'){if(confirm('Сбросить отклики и заказы на этом устройстве?')){state=initial();migratePilot();filter={};resetCatalog=true;try{sessionStorage.removeItem(filterStorage);}catch{}go('catalog');}return;}
 if(a==='filter'||a==='clear'||a==='category'){if(route()==='home'){cityMode=false;try{sessionStorage.removeItem('xorus-city-mode');}catch{}}filter=a==='filter'?d:a==='category'?{...(route()==='home'?{}:filter),cat:id}:{};resetCatalog=true;try{sessionStorage.setItem(filterStorage,JSON.stringify(filter));}catch{}go('catalog');return;}
 if(a==='role'&&Object.hasOwn(roleNames,d.value)){state.role=d.value;go('me');return;}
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
  const local=d.format==='offline';
  if(!d.title?.trim()||!Object.hasOwn(cats,d.category)||!['online','offline'].includes(d.format)||!Number.isInteger(+d.days)||+d.days<1||+d.days>90||!Number.isFinite(+d.budget)||+d.budget<100||+d.budget>1e6){go('new','Проверь описание, категорию, формат, бюджет и срок.');return;}
  if(/ночн.{0,8}смен|18\+|наркот|тяж[её]л.{0,10}груз|закладк/iu.test(d.title)){go('new','Публикация заблокирована: задача не подходит несовершеннолетним.');return;}
  const shift=local?{city:pilotCity,organization:d.organization?.trim(),district:d.district,start:d.start,end:d.end,payUnit:d.payUnit}:{city:null};
  if(local&&!validShift({...shift,format:'offline'})){
   go('new','Проверь название организации, район и время в пределах 09:00–18:00.');return;
  }
  const id=String(Math.max(Date.now(),...state.jobs.map(j=>Number(j.id)||0))+1),status=d.format==='offline'?'review':'open';
  state.jobs.push({id,title:d.title.trim(),budget:+d.budget,days:+d.days,category:local?'offline':d.category,format:d.format,relation:local?'employment':'service',...shift,stack:[],status});
  if(status==='review')notify('mod',id,'Офлайн-заказ на проверке: '+d.title.trim());
  go('job/'+id,status==='review'?'Офлайн-заказ отправлен на проверку.':'Заказ опубликован в этом демо.');return;
 }
 if(a==='work'&&r==='teen'&&state.works.length<3){state.works.push(d.name.trim());go('works');return;}
 if(a==='readNotifications'&&r){notices().forEach(n=>n.read=true);go('notifications');return;}
 if(!j)return;
 const o=state.offers[id],s=offerState(o),selected=r===person(o),ap=applications()[id],paused=r==='teen'&&state.paused;
 if(a==='publishOffline'&&r==='mod'&&j.status==='review'&&validShift(j)&&d.verified==='1'){j.demoVerified=true;j.status='open';notify('client',id,'Офлайн-заказ опубликован: '+j.title);go('me');return;}
 if(a==='rejectOffline'&&r==='mod'&&j.status==='review'&&d.text.trim()){j.status='rejected';j.moderationReason=d.text.trim();notify('client',id,'Офлайн-заказ отклонён: '+j.title);go('me');return;}
 if(j.status!=='open')return;
 if(a==='apply'&&isTeen(r)&&!ap?.sent&&!o){
  if(paused){go(back,'Аккаунт на паузе.');return;}
  if(!d.pitch?.trim()||d.preview&&!validURL(d.preview)){go(back,'Добавь описание и используй только HTTPS для превью.');return;}
  applications()[id]={pitch:d.pitch.trim(),preview:d.preview||'',sent:!!consent(r)};
  if(consent(r))notify('client',id,'Новый отклик: '+j.title);
  go(back,consent(r)?'Отклик отправлен.':'Отклик сохранён как черновик.');return;
 }
 if(a==='verify'&&isTeen(r)&&!paused&&ap&&!o){if(r==='teen2')state.extraVerified=true;else state.verified=true;go(back,'Тестовое согласие подтверждено. Теперь можно отдельно отправить отклик.');return;}
 if(a==='sendDraft'&&isTeen(r)&&consent(r)&&ap&&!ap.sent&&!paused&&!o){ap.sent=true;notify('client',id,'Новый отклик: '+j.title);go(back,'Отклик отправлен.');return;}
 const thread=isTeen(r)?r:d.candidate;
 if(a==='message'&&['teen','teen2'].includes(thread)&&(isTeen(r)||r==='client')&&(!o||person(o)===thread)&&applications(thread)[id]?.sent&&!paused&&d.text.trim()){
  (state.messages[thread==='teen'?id:id+':teen2']||=[]).push({role:r,text:d.text.trim(),flag:/адрес|где жив[её]шь|скинь фото|номер телефона/iu.test(d.text)});
  notify(r==='client'?thread:'client',id,'Новое сообщение: '+j.title);go(back);return;
 }
 if(a==='report'&&(r==='client'||isTeen(r))&&!state.reports.some(q=>q.id===id&&q.by===r)){state.reports.push({id,by:r,status:'На проверке'});notify('mod',id,'Жалоба требует проверки: '+j.title);go('catalog');return;}
 if(a==='resolveReport'&&r==='mod'){for(const q of state.reports)if(q.id===id)q.status='Проверена';go('me');return;}
 if(a==='offer'&&r==='client'&&(!s||['changes','expired'].includes(s))){
  const candidate=s==='changes'?person(o):d.candidate;
  if(attendees(id).includes(candidate)){
   state.offers[id]={status:'sent',candidate,deadline:now()+24*hour};
   notify(candidate,id,'Новые условия по заказу: '+j.title);
  }
 }
 if(a==='expireOffer'&&r==='client'&&s==='sent'){o.deadline=now();notify(person(o),id,'Истёк срок принятия условий: '+j.title);}
 if(a==='accept'&&selected&&s==='sent'&&!paused){o.status='accepted';notify('client',id,'Исполнитель принял условия: '+j.title);}
 if(a==='changes'&&selected&&s==='sent'&&!paused){o.status='changes';notify('client',id,'Исполнитель попросил изменить условия: '+j.title);}
 if(a==='fund'&&r==='client'&&s==='accepted'){o.status='active';notify(person(o),id,'Заказ начался: '+j.title);}
 if(a==='deliver'&&selected&&['active','revision'].includes(s)&&!paused){
  if(!d.text?.trim()||d.url&&!validURL(d.url)){go(back,'Опиши результат и укажи действующую ссылку HTTPS, если она нужна.');return;}
  o.status='delivered';(o.deliveries||=[]).push({text:d.text.trim(),url:d.url?validURL(d.url):''});
  notify('client',id,'Результат на проверке: '+j.title);
 }
 if(a==='revision'&&r==='client'&&s==='delivered'&&(o.revisionCount||0)<1&&d.text.trim()){
  o.status='revision';o.revisionCount=(o.revisionCount||0)+1;o.revisionText=d.text.trim();
  notify(person(o),id,'Запрошена доработка: '+j.title);
 }
 if(a==='approve'&&r==='client'&&s==='delivered'){o.status='hold';notify(person(o),id,'Работа принята, открыто окно спора: '+j.title);}
 if(a==='dispute'&&(r==='client'||selected)&&['delivered','revision','hold'].includes(s)){o.status='disputed';notify('mod',id,'Открыт спор: '+j.title);notify(r==='client'?person(o):'client',id,'Выплата на паузе: '+j.title);}
 if(a==='payout'&&((r==='client'&&s==='hold')||(r==='mod'&&s==='disputed'))){o.status='paid';o.paidAt=now();notify(person(o),id,'Тестовая выплата завершена: '+j.title);}
 if(a==='refund'&&r==='mod'&&s==='disputed'){o.status='refunded';notify('client',id,'Тестовый возврат завершён: '+j.title);}
 if(a==='review'&&r==='client'&&s==='paid'&&!state.reviews[id]&&d.text.trim()){state.reviews[id]=d.text.trim();notify(person(o),id,'Новый отзыв: '+j.title);}
 go(back);
});
showRoute({same:true});
