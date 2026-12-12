export const avatarOptions=Object.freeze({
 initials:{label:'Инициалы',glyph:''},orbit:{label:'Орбита',glyph:'◎'},flash:{label:'Искра',glyph:'✳'},wave:{label:'Волна',glyph:'≋'},form:{label:'Форма',glyph:'◒'}
});
const defaults={teen:'Мира',teen2:'Алекс',client:'Студия Линия',parent:'Родитель Миры',mod:'Модератор'};
const defaultAvatars={teen:'orbit',teen2:'flash',client:'form',parent:'wave',mod:'flash'};
export const photoPattern=/^data:image\/(?:webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/;
export function nickValue(value){
 const clean=String(value??'').normalize('NFC').trim().replace(/ +/g,' ');
 return clean.length>=2&&clean.length<=32&&/^[\p{L}\p{M}\p{N}_. -]+$/u.test(clean)&&/[\p{L}\p{N}]/u.test(clean)?clean:'';
}
export const initials=(nickname)=>Array.from(nickname.match(/[\p{L}\p{N}]+/gu)?.slice(0,2).map(x=>Array.from(x)[0]).join('')||'•').slice(0,2).join('').toLocaleUpperCase('ru-RU');
export function profileFor(state,role){
 const p=state.profiles?.[role];
 const avatar=Object.hasOwn(avatarOptions,p?.avatar)?p.avatar:(p?.avatar==='custom'&&photoPattern.test(p?.photo??''))?'custom':defaultAvatars[role]||'initials';
 return {nick:nickValue(p?.nick)||defaults[role]||'Профиль',avatar,photo:avatar==='custom'?p.photo:'',shared:avatar==='custom'&&p?.shared===true};
}
export async function makePhoto(file){
 if(!file?.size||file.size>8*1024*1024||!['image/jpeg','image/png','image/webp'].includes(file.type)){
  throw new Error('Выбери JPG, PNG или WebP до 8 МБ.');
 }
 const url=URL.createObjectURL(file);
 try{
  const img=new Image();
  await new Promise((ok,fail)=>{img.onload=ok;img.onerror=()=>fail(new Error('Не удалось открыть изображение.'));img.src=url;});
  const w=img.naturalWidth,h=img.naturalHeight,side=Math.min(w,h);
  if(!side)throw new Error('Не удалось открыть изображение.');
  const canvas=document.createElement('canvas');
  canvas.width=192;canvas.height=192;
  const ctx=canvas.getContext('2d');
  if(!ctx)throw new Error('Браузер не смог обработать изображение.');
  ctx.drawImage(img,(w-side)/2,(h-side)/2,side,side,0,0,192,192);
  const photo=canvas.toDataURL('image/webp',.81);
  if(!photoPattern.test(photo))throw new Error('Не удалось сохранить изображение.');
  return photo;
 }finally{URL.revokeObjectURL(url);}
}
