(function(){
'use strict';
const $=s=>document.getElementById(s), a=$('audio'),bar=$('progress');
const items=[
 {name:'重点词汇闪卡',page:2,tip:'42 个词汇',id:'words',sec:212.16,icon:'cards',bg:'#d9f0df'},
 {name:'高频词句跟读',page:3,tip:'双语字幕',id:'sentences',sec:68.85,icon:'letters',bg:'#fff0c8'},
 {name:'故事复述 · 提问',page:5,tip:'每题留 5 秒回答',id:'retell',sec:67.21,icon:'story',bg:'#e1ebff'},
 {name:'故事复述 · 问答',page:6,tip:'9 组示范问答',id:'answers',sec:89.995,icon:'chat',bg:'#ffe4d9'},
];
const key='mb-listen-spring-01-1';
let current=0, resume=0, stamp=0, rate=1, dragging=false, pending=false, epoch=0, fail=false, mode='one';
/* PAGE2-CUES */
const cues = [
 [0, "Hi, I’m Baby Bear Grace!", "嗨，我是小熊 Grace！", "", 0],
 [2.76, "Let’s read the words together!", "我们一起来读单词吧！", "", 0],
 [5.41, "your", "你的", "your", 1],
 [7.16, "your", "你的", "your", 2],
 [9.34, "off", "和 tear 连起来，表示“撕下”", "off", 1],
 [11.02, "off", "和 tear 连起来，表示“撕下”", "off", 2],
 [13.12, "were", "是（are 的过去式）", "were", 1],
 [14.9, "were", "是（are 的过去式）", "were", 2],
 [17.08, "was", "是（am、is 的过去式）", "was", 1],
 [18.86, "was", "是（am、is 的过去式）", "was", 2],
 [21.09, "going", "去，前往", "going", 1],
 [22.84, "going", "去，前往", "going", 2],
 [25.43, "Now, listen and repeat.", "现在，请听一听，跟着读。", "", 0],
 [28.36, "There was no answer.", "没有人回答。", "was", 1],
 [32.13, "There was no answer.", "没有人回答。", "was", 2],
 [36.36, "The shutters were closed.", "百叶窗关着。", "were", 1],
 [40.15, "The shutters were closed.", "百叶窗关着。", "were", 2],
 [44.48, "I am going back to bed.", "我要回去睡觉了。", "going", 1],
 [48.28, "I am going back to bed.", "我要回去睡觉了。", "going", 2],
 [52.58, "Frog tore off a page.", "青蛙撕下了一页日历。", "off", 1],
 [56.67, "Frog tore off a page.", "青蛙撕下了一页日历。", "off", 2],
 [61.28, "Look at your calendar.", "看看你的日历。", "your", 1],
 [64.79, "Look at your calendar.", "看看你的日历。", "your", 2]
];
/* END-CUES */
const textBand=$('caption'), en=$('english'), zh=$('chinese'), take=$('take');
let lastCue=-1, clockId=0;
function fitLine(){
 if(textBand.hidden||!en.clientWidth)return;
 en.style.fontSize='';
 const w=en.clientWidth,needed=en.scrollWidth;
 if(needed>w){
  const scaled=Math.floor(10*parseFloat(getComputedStyle(en).fontSize)*(w-3)/needed)/10;
  en.style.fontSize=scaled+'px';
 }
}
function showText(t){
 if(items[current].id!=='sentences'){
  if(!textBand.hidden){
   textBand.hidden=take.hidden=true;
   $('trackname').hidden=false;
   $('trackname').closest('section').classList.remove('bilingual');
   lastCue=-1;
  }
  return;
 }
 let i=cues.length-1;
 while(i>0&&t<cues[i][0])i--;
 if(i===lastCue)return;
 lastCue=i;
 const [,english,chinese,focus,n]=cues[i];
 $('trackname').hidden=true;
 $('trackname').closest('section').classList.add('bilingual');
 textBand.hidden=false;
 take.hidden=!n;take.textContent=n?'第 '+n+' 遍':'';
 en.textContent='';
 const index=focus?english.indexOf(focus):-1;
 if(index>=0){
  const mark=document.createElement('mark');
  mark.textContent=focus;
  en.append(english.slice(0,index),mark,english.slice(index+focus.length));
 }else en.textContent=english;
 zh.textContent=chinese;
 textBand.classList.toggle('vocab',english===focus);
 fitLine();
}
function sync(){
 if(!dragging)showText(resume||a.currentTime||0);
}
function syncFrame(){
 clockId=0;
 if((items[current].id!=='sentences')||a.paused||a.ended||document.hidden)return;
 sync();clockId=requestAnimationFrame(syncFrame);
}
function refresh(){
 cancelAnimationFrame(clockId);sync();syncFrame();
}
['playing','pause','seeking','seeked','ratechange','ended'].forEach(ev=>a.addEventListener(ev,refresh));
window.addEventListener('resize',fitLine);
document.addEventListener('visibilitychange',refresh);

const src=()=> 'audio/'+items[current].id+'.mp3';
// A single user-initiated media element preserves mobile play permission.
// Only race a second request during a stall, never during the initial page load.
const online=location.protocol==='https:'||location.protocol==='http:';
const prepared=new Map(),loading=new Map(),expected=[1698092,551564,538316,720620];
const pathAt=i=>'audio/'+items[i].id+'.mp3';
const alternate=i=>(location.pathname.includes('/frog/spring/')?'../../s1/':'../frog/spring/')+pathAt(i);
function prepare(i,backup){
 if(!online||!window.fetch||!window.URL||!URL.createObjectURL)return Promise.resolve('');
 if(prepared.has(i))return Promise.resolve(prepared.get(i));
 if(loading.has(i))return loading.get(i);
 const req=fetch(backup?alternate(i):pathAt(i),{cache:'default'}).then(r=>{
  if(!r.ok)throw Error('network');
  return r.blob()
 }).then(b=>{
  if(b.size!==expected[i])throw Error('incomplete');
  const u=URL.createObjectURL(b);prepared.set(i,u);return u
 }).catch(()=> '').then(u=>{loading.delete(i);return u});
 loading.set(i,req);return req;
}
let raceTimer=0,retried=false,recovering=false,warmIndex=-1;
function prefetchNext(){
 if(mode!=='steps'||a.paused||a.ended||!online||current>=items.length-1||warmIndex===current||a.currentTime<.8)return;
 if(navigator.connection&&navigator.connection.saveData)return;
 for(let j=0;j<a.buffered.length;j++){
  const end=a.buffered.end(j);
  if(a.buffered.start(j)<=a.currentTime&&(end-a.currentTime>22||end>=length()-.4)){
   warmIndex=current;prepare(current+1,false);return
  }
 }
}
function rescue(hard){
 if(!online||retried||a.getAttribute('src')!==pathAt(current)){if(hard)error(false);return}
 if(recovering)return;
 const ticket=epoch,i=current,position=resume||a.currentTime||0;
 recovering=true;
 prepare(i,true).then(url=>{
  if(ticket!==epoch||i!==current)return;
  recovering=false;
  if(!a.error&&(!pending||a.paused||a.currentTime>position+.3))return;
  if(!url){if(a.error)error(false);return}
  retried=true;resume=resume||a.currentTime||position;
  a.src=url;play()
 });
}
function onLoadIssue(){
 if(a.error&&a.hasAttribute('src'))rescue(true)
}
function armRetry(){
 clearTimeout(raceTimer);
 if(!online||retried||recovering)return;
 raceTimer=setTimeout(()=>{if(pending&&!a.paused&&!a.ended)rescue(false)},1700)
}
a.addEventListener('timeupdate',prefetchNext);
a.addEventListener('waiting',armRetry);

const length=()=>Number.isFinite(a.duration)&&a.duration>0?a.duration:items[current].sec;
function time(n){n=Math.max(0,Math.floor(n));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function use(el,id){el.setAttribute('href','#'+id)}
function save(){
 try{
 const pos=resume||a.currentTime||0;
 localStorage.setItem(key,JSON.stringify({id:items[current].id,pos:a.ended||pos>length()-.35?0:pos,rate,mode}));
 }catch(e){}
}
const rows=items.map((it,i)=>{
 const b=document.createElement('button');b.type='button';b.className='row';
 b.innerHTML='<span class="pic" style="background:'+it.bg+'"><svg aria-hidden="true"><use href="#'+it.icon+'"/></svg></span><span class="info"><strong>'+it.name+'</strong><small>第 '+it.page+' 页 · '+it.tip+'</small></span><span class="duration">'+time(Math.round(it.sec))+'</span><span class="playmark"><svg class="ic" aria-hidden="true"><use href="#play"/></svg></span>';
 b.addEventListener('click',()=>i===current?toggle():choose(i,true));
 $('tracks').appendChild(b);return b;
});
function progress(pos){
 if(dragging)return;
 const total=length();
 const v=Number.isFinite(pos)?pos:(resume||a.currentTime||0);
 showText(v);bar.max=total;bar.value=v;
 bar.style.setProperty('--pos',Math.min(100,v/total*100)+'%');
 $('current').textContent=time(v);
 $('duration').textContent=time(Math.round(total));
 bar.setAttribute('aria-valuetext',time(v)+' / '+time(Math.round(total)));
}
function paint(){
 const active=!a.paused&&!a.ended;
 $('trackname').textContent=items[current].title||items[current].name;
 $('status').textContent=fail?'播放遇到问题':pending?'正在加载':active?'正在播放':a.ended?'播放完毕':resume>0?'继续收听':a.currentTime>.1?'已暂停':'准备播放';
 $('page').textContent='第 '+items[current].page+' 页';
 $('toggle').setAttribute('aria-label',active?'暂停':'播放');
 use($('toggle').querySelector('use'),active?'pause':'play');
 rows.forEach((row,i)=>{
 row.setAttribute('aria-current',String(i===current));
 row.setAttribute('aria-label',(i===current&&active?'暂停':'播放')+'第'+items[i].page+'页 '+items[i].name+' '+items[i].tip);
 use(row.querySelector('.playmark use'),i===current&&active?'pause':'play');
 });
}
function settings(){
 const r=$('rate'),m=$('mode');
 rate=+r.value; mode=m.value;
 a.defaultPlaybackRate=rate; a.playbackRate=rate;
 $('rateLabel').textContent=(rate===1?'1.0':String(rate))+'× 倍速';
 $('modeLabel').textContent=m.options[m.selectedIndex].text;
 use($('modeIcon'),mode);
}
let slowTimer;
function stopSlow(){clearTimeout(slowTimer);if(!fail)$('message').hidden=true}
function slow(){
 clearTimeout(slowTimer);
 slowTimer=setTimeout(()=>{
  if(!pending||a.paused||fail)return;
  const msg=$('message');
  msg.textContent='网络较慢，正在缓冲。';
  const direct=document.createElement('a');direct.href=src();direct.textContent='直接打开音频';msg.appendChild(direct);msg.hidden=false;
 },4500)
}
function clearNotice(){stopSlow();fail=false;$('message').hidden=true}
function error(block){
 fail=true;pending=false;paint();
 const msg=$('message');msg.textContent=block?'请轻点播放键继续收听。':'音频暂时没加载出来，请重试或';
 if(!block){const link=document.createElement('a');link.href=src();link.textContent='直接打开音频';msg.appendChild(link)}
 msg.hidden=false;
}
function play(){
 const ticket=++epoch;
 clearNotice();
 recovering=false;if(a.error||!a.hasAttribute('src')){resume=resume||a.currentTime||0;a.src=prepared.get(current)||src()}
 if(a.ended){resume=0;a.currentTime=0}
 if(a.readyState>=1&&resume>0){a.currentTime=resume;resume=0}
 settings();
 const p=a.play();
 if(p&&p.catch)p.catch(e=>{if(ticket===epoch&&e.name!=='AbortError'){if(a.error)onLoadIssue();else error(e.name==='NotAllowedError')}});
}
function toggle(){
 if(a.paused||a.ended) play();
 else{++epoch;a.pause();pending=false;paint();save()}
}
function choose(i,start,offset){
 clearTimeout(raceTimer);retried=recovering=false;warmIndex=-1;++epoch;current=(i+items.length)%items.length;
 resume=offset||0;pending=false;dragging=false;
 clearNotice();a.pause();if(a.hasAttribute('src')){a.removeAttribute('src');a.load()}a.preload='none';a.playbackRate=rate;
 paint();progress(resume);
 if(start){save();play()}
}
a.addEventListener('loadedmetadata',()=>{
 if(resume>0 && resume<length()-.25){a.currentTime=resume;resume=0}
 a.playbackRate=rate;progress();
});
a.addEventListener('timeupdate',()=>{progress();if(Date.now()-stamp>1600&&!dragging){save();stamp=Date.now()}});
['play','pause','playing','waiting','canplay'].forEach(ev=>a.addEventListener(ev,()=>{
 pending=ev==='waiting'&&!a.paused;
 if(pending)slow();else stopSlow();if(ev==='playing')clearNotice();
 paint();if(ev==='pause'&&!a.ended)save();
}));
a.addEventListener('ended',()=>{
 pending=false;resume=0;
 if(mode==='repeat'){a.currentTime=0;play()}
 else if(mode==='steps'&&current<items.length-1)choose(current+1,true);
 else{progress(length());paint();save()}
});
a.addEventListener('error',onLoadIssue);
bar.addEventListener('input',()=>{
 dragging=true;const pos=+bar.value;showText(pos);
 $('current').textContent=time(pos);bar.style.setProperty('--pos',pos/length()*100+'%');
});
function seek(){
 const pos=+bar.value;dragging=false;
 if(a.readyState>=1){resume=0;a.currentTime=pos}
 else {resume=pos;a.preload='metadata';if(!a.hasAttribute('src'))a.src=prepared.get(current)||src();a.load()}
 progress(pos);paint();save();
}
bar.addEventListener('change',seek);
bar.addEventListener('pointercancel',()=>{dragging=false;progress()});
$('toggle').onclick=toggle;$('prevBtn').onclick=()=>choose(current-1,true);$('nextBtn').onclick=()=>choose(current+1,true);
$('mode').onchange=$('rate').onchange=()=>{settings();save()};
window.addEventListener('pagehide',save);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
const modal=$('guidebox');
function close(){modal.hidden=true;$('help').focus()}
$('help').onclick=()=>{modal.hidden=false;$('close').focus()};
$('ok').onclick=$('close').onclick=close;
modal.onclick=e=>{if(e.target===modal)close()};
document.addEventListener('keydown',e=>{
 if(!modal.hidden){if(e.key==='Escape')close();if(e.key==='Tab'){e.preventDefault();(document.activeElement===$('close')?$('ok'):$('close')).focus()}}
 else if(e.code==='Space'&&e.target===document.body){e.preventDefault();toggle()}
});
try{
 const stored=JSON.parse(localStorage.getItem(key)||'{}');
 let n=items.findIndex(i=>i.id===stored.id);
 if(n>=0){current=n;if(stored.pos>0&&stored.pos<items[n].sec-.35)resume=stored.pos}
 if([.75,.9,1,1.25,1.5].includes(stored.rate))$('rate').value=String(stored.rate).replace(/^0\./,'.');
 if(['one','steps','repeat'].includes(stored.mode))$('mode').value=stored.mode;
}catch(e){}
function linkedTrack(){
 return items.findIndex(it=>it.id===location.hash.slice(1));
}
if(location.hash==='#all'){$('mode').value='steps';current=0;resume=0}
const requested=linkedTrack();
if(requested>=0){
 if(current!==requested)resume=0;
 current=requested;
}
settings();choose(current,false,resume);
window.addEventListener('hashchange',()=>{
 const i=linkedTrack();
 if(location.hash==='#all'){$('mode').value='steps';settings();choose(0,false,0)}else if(i>=0&&i!==current)choose(i,false,0);
});
})();
