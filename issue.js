'use strict';
const jobs={
 print:{title:'Сверстать программу спектакля',who:'Театр на Четвёртой',category:'Вёрстка',price:'2 400 ₽',days:'3 дня',work:'Нужен небольшой буклет на один вечер: обложка, состав и порядок сцен. Готовая афиша задаёт стиль. Тексты и логотип уже есть.',deliver:'PDF для печати и редактируемый исходник',sample:'Собрать сетку на основе афиши и прислать обложку на согласование.'},
 bot:{title:'Бот для книжного клуба',who:'Книжный клуб «После восьми»',category:'Автоматизация',price:'3 500 ₽',days:'5 дней',work:'Бот показывает дату ближайшей встречи и напоминает о ней за час. Организатор меняет расписание одной командой.',deliver:'Работающий демо-бот и инструкция по запуску',sample:'Сначала покажу бота с расписанием одной встречи, потом добавлю напоминание.'},
 edit:{title:'Смонтировать тизер выставки',who:'Студия «Поля»',category:'Монтаж',price:'2 200 ₽',days:'4 дня',work:'Из готовых кадров собрать вертикальный тизер до 30 секунд. Финальный кадр: название выставки, дата и место.',deliver:'Вертикальное видео MP4 с титром',sample:'Выберу 6–8 кадров, соберу черновой монтаж, затем поставлю титр и звук.'},
 cover:{title:'Нарисовать две обложки для подкаста',who:'Подкаст «Между делом»',category:'Иллюстрация',price:'1 600 ₽',days:'3 дня',work:'Нужны две квадратные обложки для выпусков о городе. Сделай их в одной серии: один шрифт, общий ритм, два разных рисунка.',deliver:'Два PNG 1400 × 1400 и исходники',sample:'Покажу два эскиза в одной сетке и проверю, как они выглядят в маленьком размере.'}
};
const view=document.querySelector('#view'),home=view.innerHTML,poster=document.getElementById('poster');
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
let entries={};
try{entries=JSON.parse(localStorage.getItem('xorus-issue-01-responses')||'{}')||{};}catch{}
let previous='home',origin=null,taskScroll=0,clicked=null;
const parsed=()=>{
 const hash=location.hash.slice(1);
 if(hash==='tasks')return {screen:'home',key:'tasks'};
 const item=/^(task|reply)\/(print|bot|edit|cover)$/.exec(hash);
 return item?{screen:item[1],id:item[2],key:hash}:{screen:'home',key:'home'};
};
const facts=j=>`<dl class="detail-facts"><div><dt>Что сдаём</dt><dd>${j.deliver}</dd></div><div><dt>Формат</dt><dd>Онлайн</dd></div></dl>`;
function show(state,{restore=false,animating=false,focus=false}={}){
 const {screen,id,key}=state;
 previous=key;
 if(screen==='home'){
  view.innerHTML=home;
  const target=clicked?.id?view.querySelector('[data-task="'+clicked.id+'"]'+(clicked.source==='row'?'.row':'.button')):null;
  if(restore){
   window.scrollTo(0,taskScroll);
   if(target){if(animating)target.style.viewTransitionName='issue-task';target.focus({preventScroll:true});}
  }else if(key==='tasks'){
   view.querySelector('#tasks')?.scrollIntoView();
  }else window.scrollTo(0,0);
  return;
 }
 const j=jobs[id],entry=entries[id],back=origin==='tasks'?'tasks':'home';
 if(screen==='task'){
  view.innerHTML=`<article class="detail"><a class="back-link" href="#${back}" data-return>К витрине</a>
   <div class="detail-head"${animating?' style="view-transition-name:issue-task"':''}><p>${j.who} / ${j.category}</p><h1 tabindex="-1">${origin?`<a href="#${back}" data-return title="Свернуть задачу">${j.title}</a>`:j.title}</h1>
   <div class="feature-terms"><strong>${j.price}</strong><span>Онлайн · ${j.days}</span></div></div>
   <div class="details-body"><section><h2>Что нужно сделать</h2><p>${j.work}</p></section>${facts(j)}</div>
   <a class="button" href="#reply/${id}">${entry?'Посмотреть отклик':'Откликнуться'}</a></article>`;
 }else{
  view.innerHTML=`<section class="reply"><a class="back-link" href="#task/${id}">К задаче</a><h1 tabindex="-1">Отклик на задачу</h1><p class="reply-summary">${j.title} · ${j.price}</p>${entry?`<div class="sent" role="status"><strong>Тестовый отклик сохранён</strong><p>Его никто не получит. Он виден только в этом браузере.</p></div><a class="button" href="#${back}" data-return>К витрине</a>`:`<form data-reply="${id}"><label for="pitch">Что сделаешь первым?</label><textarea id="pitch" name="pitch" required minlength="10" maxlength="400" placeholder="${esc(j.sample)}" aria-describedby="hint"></textarea><p id="hint">Только тестовый текст, без имён, телефонов и других личных данных.</p><button class="button" type="submit">Отправить тестовый отклик</button></form>`}</section>`;
 }
 window.scrollTo(0,0);
 if(focus)view.querySelector('h1')?.focus({preventScroll:true});
}
function route(){
 const state=parsed();
 if(state.key===previous)return;
 const fromHome=['home','tasks'].includes(previous)&&state.screen==='task'&&clicked?.id===state.id;
 const toHome=state.screen==='home'&&previous.startsWith('task/')&&clicked?.id===previous.split('/')[1]&&state.key===origin;
 const doMove=(fromHome||toHome)&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(doMove&&fromHome){
  const source=view.querySelector('[data-task="'+clicked.id+'"]'+(clicked.source==='row'?'.row':'.button'));
  if(source)source.style.viewTransitionName='issue-task';
 }
 const update=()=>show(state,{restore:toHome,animating:doMove,focus:true});
 if(doMove)document.startViewTransition(update);else update();
}
document.addEventListener('click',event=>{
 if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 if(event.target.closest('.skip')){event.preventDefault();document.getElementById('main').focus();return;}
 const trigger=event.target.closest('[data-task],[data-poster]');
 if(trigger?.hasAttribute('data-poster')){
  if(typeof poster.showModal==='function')poster.showModal();
  else window.location.href='./assets/issue-stage.svg';
 }
 if(trigger?.dataset.task&&parsed().screen==='home'){
  origin=parsed().key;taskScroll=window.scrollY;
  clicked={id:trigger.dataset.task,source:trigger.classList.contains('row')?'row':'feature'};
 }
});
view.addEventListener('submit',event=>{
 const id=event.target.dataset.reply;if(!Object.hasOwn(jobs,id))return;
 event.preventDefault();
 const pitch=String(new FormData(event.target).get('pitch')||'').trim();
 if(pitch.length<10){const field=event.target.elements.namedItem('pitch');field.setCustomValidity('Добавь хотя бы 10 символов.');field.reportValidity();return;}
 entries[id]=true;
 try{localStorage.setItem('xorus-issue-01-responses',JSON.stringify(entries));}catch{}
 show(parsed());view.querySelector('[role=status]')?.setAttribute('tabindex','-1');view.querySelector('[role=status]')?.focus();
});
view.addEventListener('input',event=>{if(event.target.id==='pitch')event.target.setCustomValidity('');});
window.addEventListener('hashchange',route);
if('scrollRestoration' in history)history.scrollRestoration='manual';
show(parsed());
