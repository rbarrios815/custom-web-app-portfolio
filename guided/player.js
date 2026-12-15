const samples=[
 ['Christmas party','RSVP, bring guests and coordinate a holiday menu.'],
 ['Thanksgiving potluck','Track headcounts, replies and unclaimed dishes.'],
 ['Family meal train','Organize a meal train around family preferences.'],
 ['New baby calendar','Coordinate meals and gifts without double-booking deliveries.'],
 ['Daylist','Plan a neighborhood book fair. Turn a backlog into a daily plan, time tasks and organize tomorrow.']
];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current,frame,saved,origin,index=0,epoch=0,idle,locked=false,playing=false,held=false;
const delay=n=>new Promise(resolve=>setTimeout(resolve,n));
function gallery(model={}){
 $('live').replaceChildren();$('live').hidden=true;
 const cards=$('cards');cards.replaceChildren();$('message').hidden=true;
      const links=$('contact-links');links.replaceChildren();
      if(model.email&&/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(model.email)){const a=el('a','','✉ Email Me');a.href='mailto:'+encodeURIComponent(model.email);links.append(a);}
      if(model.phone&&/^\+?\d{7,15}$/.test(model.phone)){const a=el('a','','Text Me');a.href='sms:'+model.phone;links.append(a);}
      $('contact-intro').textContent=model.contactIntro;$('contact').hidden=!links.children.length;
 
 
 $('intro').textContent='Watch a guided tour or take over at any time. All five demos use fictional data. Changes stay in this tab.';
 samples.forEach(([title,description],i)=>{
 const configured=model.cards?.[i];
 if(configured?.ready){
 const link=el('a','verified','Open verified web app ↗');
 link.href=configured.url;link.target='_blank';link.rel='noopener noreferrer';
 link.onclick=e=>e.stopPropagation();
 // Verified live destinations stay separate from the local tour.
 const live=$('live');live.hidden=false;link.textContent=(title)+' ↗';live.append(link);
 }
 const card=el('button','card'),shot=el('div','shot'),preview=el('iframe'),body=el('div','card-body'),head=el('div','card-head');
 preview.inert=true;preview.tabIndex=-1;preview.setAttribute('aria-hidden','true');preview.srcdoc=pages[i];shot.append(preview);
 head.append(el('h3','',title),el('span','index','0'+(i+1)));
 body.append(head,el('p','description',description),el('div','cta','Explore demo  →'));card.append(shot,body);
 card.onclick=()=>openPlayer(i,card);cards.append(card);
 new ResizeObserver(()=>preview.style.transform='scale('+shot.clientWidth/1060+')').observe(shot)
 })
}
function previewChoices(n){
 const menu=el('div');menu.id='choices';menu.setAttribute('aria-hidden','true');
 const box=n.getBoundingClientRect(),stage=$('stage');
 const width=Math.min(stage.clientWidth-16,Math.max(box.width,174));
 Object.assign(menu.style,{position:'absolute',zIndex:3,background:'white',color:'#143b34',border:'1px solid #7b9989',borderRadius:'10px',padding:'4px',boxShadow:'0 6px 20px #102e3626',pointerEvents:'none',width:width+'px',left:Math.max(8,Math.min(stage.clientWidth-width-8,box.left))+'px'});
 for(const o of n.options){const item=el('div','',o.text);item.style.padding='4px 10px';menu.append(item)}
 stage.append(menu);
 menu.style.top=Math.max(0,box.bottom+menu.offsetHeight<stage.clientHeight?box.bottom:box.top-menu.offsetHeight)+'px';
 return index=>Array.from(menu.children).forEach((item,i)=>item.style.background=i===index?'#daf2ba':'white')
}
function halt(){
 $('choices')?.remove();
 if(frame)frame.style.opacity=1;
 ++epoch;playing=false;clearTimeout(idle);$('pointer').hidden=$('key').hidden=true;
 $('toggle').textContent='Play tour';
 $('caption').textContent=locked?'Tour paused · Try it yourself':'Your turn · Tour resumes after 8 seconds idle';
}
// Ignore a quick pass across the frame and tiny trackpad jitter.
let motion=null;
function deliberateMove(e){
 const now=performance.now();
 if(!motion||now-motion.last>160){
  motion={start:now,last:now,x:e.clientX,y:e.clientY,distance:0,count:1};
  return false
 }
 const delta=Math.hypot(e.clientX-motion.x,e.clientY-motion.y);
 if(!delta)return false;
 motion.distance+=delta;motion.count++;
 motion.last=now;motion.x=e.clientX;motion.y=e.clientY;
 return motion.count>=3&&now-motion.start>=250&&motion.distance>=12
}
function interact(e){
 if(!e.isTrusted||e.currentTarget!==frame?.contentWindow)return;
 if(playing&&e.type==='pointermove'&&e.pointerType==='mouse'&&!e.buttons&&!deliberateMove(e))return;
 if(e.type==='pointerdown'||e.type==='touchstart')held=true;
 if(['pointerup','pointercancel','touchend','touchcancel'].includes(e.type))held=false;
 halt();
 if(!locked&&!held)idle=setTimeout(play,8000)
}
function makeFrame(){
 const f=el('iframe');f.title=samples[current][0];f.srcdoc=pages[current];
 f.onload=()=>{for(const name of ['pointerdown','pointermove','pointerup','pointercancel','wheel','touchstart','touchmove','touchend','touchcancel','keydown','keyup','click','paste','cut','compositionstart']){
 f.contentWindow.addEventListener(name,interact,{capture:true,passive:true})}};
 $('stage').prepend(f);return f
}
function openPlayer(i,card){
 current=i;origin=card;index=0;held=false;locked=reduced.matches;
 $('player').hidden=false;document.body.style.overflow='hidden';document.querySelector('.wrap').inert=true;
 $('back').focus();frame=makeFrame();if(locked)halt();else play(true)
}
$('back').onclick=()=>{
 halt();frame.remove();saved?.remove();frame=saved=null;$('mine').hidden=true;$('player').hidden=true;
 document.body.style.overflow='';document.querySelector('.wrap').inert=false;origin.focus()
};
$('mine').onclick=()=>{locked=true;halt();frame.remove();frame=saved;saved=null;frame.hidden=false;$('mine').hidden=true};
$('toggle').onclick=()=>{locked=playing;if(locked)halt();else play()};
function play(initial=false){
 if(!frame||locked||document.hidden||held)return;
 motion=null;clearTimeout(idle);const token=++epoch;playing=true;
 if(index>=tours[current].length)index=0;
 if(!initial){
 saved?.remove();saved=frame;saved.hidden=true;$('mine').hidden=false;
 frame=makeFrame()
 }
 $('toggle').textContent='Pause';$('caption').textContent='Guided tour · '+samples[current][0];
 run(token).catch(err=>{if(epoch===token){console.error(err);locked=true;halt();index=0;$('caption').textContent='Tour stopped · Press play to restart'}})
}
async function run(token){
 const steps=tours[current],live=()=>epoch===token;
 while(live()){
 const f=frame;if(index>0)f.style.opacity=0;await delay(500);if(!live())return;
 const doc=f.contentDocument;
 for(let i=0;i<steps.length;i++){
 const fast=i<index,[selector,label,action]=steps[i];
 const find=()=>Array.from(doc.querySelectorAll(selector)).find(n=>n.getClientRects().length&&!n.disabled);
 let n=find();
 for(let j=0;!n&&j<30;j++){await delay(75);if(!live())return;n=find()}
 if(!n)throw Error('Missing '+selector);
 const select=n.tagName==='SELECT';
 if(!fast){
 f.style.opacity=1;
 $('caption').textContent=(i+1)+' / '+steps.length+' · '+label;
 $('key').hidden=true;n.scrollIntoView({block:current===0?'nearest':'center',behavior:current===0&&!reduced.matches?'smooth':'instant'});
 await delay(250);if(!live())return;
 const box=n.getBoundingClientRect();
 $('pointer').hidden=false;$('pointer').style.transform='translate('+Math.round(box.x+box.width*.57)+'px,'+Math.round(box.y+box.height*.55)+'px)';
 await delay(750);if(!live())return;
 $('pointer').animate([{scale:1},{scale:.75},{scale:1}],{duration:300});
 }
 if(n.type==='date'){
 const d=new Date(n.min+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+3);
 n.value=d.toISOString().slice(0,10);
 if(!fast){$('key').hidden=false;$('key').textContent=n.value+' ↵';await delay(600);if(!live())return}
 n.dispatchEvent(new Event('change',{bubbles:true}))
 }else if(select){
 const target=typeof action==='number'?action:[...n.options].findIndex(o=>o.value===action);
 if(!n.options[target]||n.options[target].disabled)throw Error('Option unavailable '+selector);
 if(!fast){
 $('key').hidden=false;
 const highlight=current===4?previewChoices(n):null;
 if(highlight){highlight(n.selectedIndex);await delay(900);if(!live())return}
 const dir=target<n.selectedIndex?-1:1;
 while(n.selectedIndex!==target){
 const next=n.selectedIndex+dir;
 if(highlight){highlight(next);await delay(280);if(!live())return}
 n.selectedIndex=next;
 $('key').textContent=dir>0?'↓':'↑';
 await delay(135);if(!live())return
 }
 $('key').textContent=n.options[target].text+' ↵';await delay(440);if(!live())return
 }
 $('choices')?.remove();
 n.selectedIndex=target;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))
 }else if(typeof action==='string'){
 n.value='';for(const c of action){if(!fast){$('key').hidden=false;$('key').textContent=c===' '?'Space':c;await delay(85);if(!live())return}n.value+=c;n.dispatchEvent(new Event('input',{bubbles:true}))}
 }else if(action!==null)n.click();
 if(!fast)index=i+1;
 await delay(fast?25:action===null?1950:1420);if(!live())return
 }
 index=0;$('pointer').hidden=$('key').hidden=true;$('caption').textContent='Tour complete · Try it yourself or watch again';
 await delay(3500);if(!live())return;frame.remove();frame=makeFrame()
 }
}
window.addEventListener('pointerup',()=>{if(held){held=false;if(!locked&&!playing)idle=setTimeout(play,8000)}});
document.addEventListener('visibilitychange',()=>{if(!frame||locked)return;if(document.hidden)halt();else idle=setTimeout(play,8000)});
if(window.google?.script?.run)google.script.run.withSuccessHandler(gallery).withFailureHandler(()=>gallery()).getPortfolio();else gallery();
