(function(){
'use strict';
const $=s=>document.getElementById(s), a=$('audio'),bar=$('progress');
const items=[
 {name:'重点词汇闪卡',page:2,tip:'42 个词汇',id:'words',sec:212.16,icon:'cards',bg:'#d9f0df'},
 {name:'高频词句跟读',page:3,tip:'双语字幕',id:'sentences',sec:68.85,icon:'letters',bg:'#fff0c8'},
 {name:'故事复述 · 提问',page:5,tip:'每题留 5 秒回答',id:'retell',sec:67.21,icon:'story',bg:'#e1ebff'},
 {name:'故事复述 · 问答',page:6,tip:'9 组示范问答',id:'answers',sec:89.995,icon:'chat',bg:'#ffe4d9'},
 {name:'四季歌',title:'四季歌 · Seasons',page:2,tip:'Pinkfong',id:'seasons',sec:64.9,icon:'seasonNotes',bg:'#fff2ce'},
 {name:'月份歌',title:'月份歌 · The Months Chant',page:2,tip:'Super Simple Songs',id:'months',sec:134.53,icon:'monthNotes',bg:'#f1e9ff'}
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
/* SONG-CUES */
const songCues = {"seasons":[[7.34,10.92,"Winter, spring, summer and fall","冬天、春天、夏天和秋天",[7.34,8.18,8.98,9.78,10.12]],[11.0,14.56,"Winter, spring, summer and fall","冬天、春天、夏天和秋天",[11.0,11.82,12.55,13.45,13.74]],[14.65,18.15,"Winter, spring, summer and fall","冬天、春天、夏天和秋天",[14.65,15.45,16.21,17.04,17.37]],[18.27,21.42,"Winter, spring, summer and fall","冬天、春天、夏天和秋天",[18.27,19.06,19.78,20.68,21.0]],[21.43,21.89,"Winter!","冬天！",[21.43]],[21.9,24.48,"White snowflakes, falling down.","洁白的雪花飘下来。",[21.9,22.3,23.27,23.98]],[24.53,25.42,"Spring!","春天！",[24.53]],[25.48,28.18,"There’re flowers all around.","四周开满了花。",[25.48,26.02,27.12,27.49]],[28.25,29.02,"Summer!","夏天！",[28.25]],[29.09,32.34,"Let’s go to the sea, sea, sea!","我们去海边，去海边，去海边！",[29.09,29.68,30.16,30.49,30.99,31.45,31.9]],[32.39,32.84,"Fall!","秋天！",[32.39]],[32.89,35.5,"Leaves are tumbling down.","树叶打着旋儿飘下来。",[32.89,33.41,33.74,34.61]],[35.6,36.69,"Go go go!","跑呀，跑呀，跑呀！",[35.6,36.04,36.45]],[36.7,40.01,"Winter, spring, summer and fall","冬天、春天、夏天和秋天",[36.7,37.27,38.07,38.87,39.21]],[40.09,43.65,"Winter, spring, summer and fall","冬天、春天、夏天和秋天",[40.09,40.91,41.64,42.54,42.83]],[43.74,47.24,"Winter, spring, summer and fall","冬天、春天、夏天和秋天",[43.74,44.54,45.3,46.13,46.46]],[47.36,50.67,"Winter, spring, summer and fall","冬天、春天、夏天和秋天",[47.36,48.15,48.87,49.77,50.09]],[50.72,58.31,"One year, four seasons in all.","一年一共有四个季节。",[50.72,51.48,52.38,52.77,53.54,54.6]]],"months":[[10.218,14.859,"January, January.","一月，一月",[10.218,12.532]],[14.859,19.509,"February, February.","二月，二月",[14.859,17.235]],[19.509,24.245,"March, March.","三月，三月",[19.509,21.896]],[24.245,28.807,"April, April.","四月，四月",[24.245,26.551]],[28.807,33.543,"May, May.","五月，五月",[28.807,31.245]],[33.543,37.851,"June, June.","六月，六月",[33.543,35.94]],[37.851,42.932,"July, July.","七月，七月",[37.851,40.19]],[42.932,47.287,"August, August.","八月，八月",[42.932,45.26]],[47.287,52.006,"September, September.","九月，九月",[47.287,49.547]],[52.006,56.611,"October, October.","十月，十月",[52.006,54.325]],[56.611,61.357,"November, November.","十一月，十一月",[56.611,58.998]],[61.357,65.25,"December, December.","十二月，十二月",[61.357,63.581]],[67.618,69.42,"Now you try!","现在你来试试！",[67.618,67.938,68.148]],[71.009,85.029,"January, February, March.","一月、二月、三月",[71.009,75.676,80.326]],[85.029,98.668,"April, May, June.","四月、五月、六月",[85.029,89.624,94.36]],[98.668,112.803,"July, August, September.","七月、八月、九月",[98.668,103.737,108.024]],[112.803,125.85,"October, November, December.","十月、十一月、十二月",[112.803,117.454,122.173]]]};
const responseWindows = [[73.348,75.676],[78.015,80.326],[82.665,85.029],[87.368,89.624],[91.963,94.36],[96.699,98.668],[101.007,103.737],[106.076,108.024],[110.363,112.803],[115.142,117.454],[119.793,122.173],[124.512,125.85]];
/* END-SONG-CUES */
const player=$('trackname').closest('section');
const seasonsAndMonths={spring:'春天',summer:'夏天',fall:'秋天',winter:'冬天',january:'一月',february:'二月',march:'三月',april:'四月',may:'五月',june:'六月',july:'七月',august:'八月',september:'九月',october:'十月',november:'十一月',december:'十二月'};
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let lineKey='',sung=-1,terms=[],meanings=[],lineMotion;
function resetLyrics(){
 if(!lineKey)return;
 lineMotion?.cancel();
 lineKey='';sung=-1;terms=[];meanings=[];
 textBand.classList.remove('lyrics','instrumental');
 textBand.removeAttribute('data-song');
 player.classList.remove('singing');
 en.style.fontSize='';
 en.textContent='';zh.textContent='';
 lastCue=-1;
}
function lyricLine(english,translation){
 en.replaceChildren();zh.replaceChildren();
 terms=english.trim().split(/\s+/).map((word,j)=>{
  const span=document.createElement('span');
  if(j)en.append(' ');
  span.textContent=word;
  en.append(span);
  return span;
 });
 // Match each translated name in order, keeping the original punctuation.
 meanings=Array(terms.length).fill(null);
 let cursor=0;
 terms.forEach((term,j)=>{
  const key=term.textContent.toLowerCase().replace(/[^a-z]/g,'');
  const label=seasonsAndMonths[key];
  if(!label)return;
  const offset=translation.indexOf(label,cursor);
  if(offset<0)return;
  if(offset>cursor)zh.append(translation.slice(cursor,offset));
  const span=document.createElement('span');span.textContent=label;
  zh.append(span);meanings[j]=span;
  cursor=offset+label.length;
 });
 zh.append(translation.slice(cursor));
}
function renderSong(id,t){
 const lines=songCues[id];
 let lo=0,hi=lines.length;
 while(lo<hi){
  const mid=(lo+hi)>>1;
  if(lines[mid][0]<=t)lo=mid+1;else hi=mid;
 }
 const prev=lines[lo-1],next=lines[lo];
 // In a long instrumental break, let children see the next line before its first syllable.
 const gap=!prev||(t>=prev[1]&&(!next||next[0]-prev[1]>3.8));
 const preview=gap&&next&&next[0]-t<=1.55;
 const index=preview?lo:lo-1;
 const line=lines[index],rest=gap&&!preview;
 const end=line&&line[1];
 const key=id+':'+(rest?'music':index);
 if(lineKey!==key){
  const rolling=lineKey.startsWith(id+':')&&!dragging&&!a.seeking&&!a.paused;
  lineMotion?.cancel();
  lineKey=key;sung=-1;lastCue=-1;
  $('trackname').hidden=true;take.hidden=true;take.textContent='';
  player.classList.add('bilingual','singing');
  textBand.hidden=false;
  textBand.classList.remove('vocab');
  textBand.classList.add('lyrics');
  textBand.classList.toggle('instrumental',rest);
  textBand.dataset.song=id;
  $('page').textContent=rest?'第 '+items[current].page+' 页':items[current].name;
  if(rest)lyricLine(id==='months'?'The Months Chant':'Seasons',items[current].name);
  else lyricLine(line[2],line[3]);
  fitLine();
  if(rolling&&!reducedMotion.matches&&textBand.animate){
   lineMotion=textBand.animate([{transform:'translateY(4px)',opacity:.7},{transform:'translateY(0)',opacity:1}],{duration:135,easing:'ease-out'});
  }
 }
 const yourTurn=!rest&&id==='months'&&responseWindows.some(([start,stop])=>start-.28<=t&&t<stop);
 const showingPrompt=!take.hidden;
 if(showingPrompt!==yourTurn){
  take.hidden=!yourTurn;
  take.textContent=yourTurn?'轮到你唱':'';
 }
 if(rest)return;
 const starts=line[4];
 let word=-1;
 if(t<end||(next&&next[0]-end<.16)){
  word=starts.length-1;
  while(word>=0&&starts[word]>t)word--;
 }
 if(sung===word)return;
 if(sung>=0){
  terms[sung]?.classList.remove('sung');
  meanings[sung]?.classList.remove('sung');
 }
 sung=word;
 if(sung>=0){
  terms[sung]?.classList.add('sung');
  meanings[sung]?.classList.add('sung');
 }
}
function showText(t){
 const id=items[current].id;
 if(songCues[id]){renderSong(id,t);return}
 resetLyrics();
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
 if((items[current].id!=='sentences'&&!songCues[items[current].id])||a.paused||a.ended||document.hidden)return;
 sync();clockId=requestAnimationFrame(syncFrame);
}
function refresh(){
 cancelAnimationFrame(clockId);sync();syncFrame();
}
['playing','pause','seeking','seeked','ratechange','ended'].forEach(ev=>a.addEventListener(ev,refresh));
window.addEventListener('resize',fitLine);
document.addEventListener('visibilitychange',refresh);

const src=()=> 'audio/'+items[current].id+'.mp3';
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
 $('trackname').classList.toggle('song',!!items[current].title);
 $('status').textContent=fail?'播放遇到问题':pending?'正在加载':active?'正在播放':a.ended?'播放完毕':resume>0?'继续收听':a.currentTime>.1?'已暂停':'准备播放';
 $('page').textContent=songCues[items[current].id]&&!textBand.classList.contains('instrumental')?items[current].name:'第 '+items[current].page+' 页';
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
function clearNotice(){fail=false;$('message').hidden=true}
function error(block){
 fail=true;pending=false;paint();
 const msg=$('message');msg.textContent=block?'请轻点播放键继续收听。':'音频暂时没加载出来，请重试或';
 if(!block){const link=document.createElement('a');link.href=src();link.textContent='直接打开音频';msg.appendChild(link)}
 msg.hidden=false;
}
function play(){
 const ticket=++epoch;
 clearNotice();
 if(a.error){a.src=src();a.load()}
 if(a.ended){resume=0;a.currentTime=0}
 if(a.readyState>=1&&resume>0){a.currentTime=resume;resume=0}
 settings();
 const p=a.play();
 if(p&&p.catch)p.catch(e=>{if(ticket===epoch&&e.name!=='AbortError')error(e.name==='NotAllowedError')});
}
function toggle(){
 if(a.paused||a.ended) play();
 else{++epoch;a.pause();pending=false;paint();save()}
}
function choose(i,start,offset){
 ++epoch;current=(i+items.length)%items.length;
 resume=offset||0;pending=false;dragging=false;
 clearNotice();a.pause();a.src=src();a.playbackRate=rate;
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
 if(ev==='playing')clearNotice();
 paint();if(ev==='pause'&&!a.ended)save();
}));
a.addEventListener('ended',()=>{
 pending=false;resume=0;
 if(mode==='repeat'){a.currentTime=0;play()}
 else if(mode==='steps'&&current<items.length-1)choose(current+1,true);
 else{progress(length());paint();save()}
});
a.addEventListener('error',()=>{if(a.error)error(false)});
bar.addEventListener('input',()=>{
 dragging=true;const pos=+bar.value;showText(pos);
 $('current').textContent=time(pos);bar.style.setProperty('--pos',pos/length()*100+'%');
});
function seek(){
 const pos=+bar.value;dragging=false;
 if(a.readyState>=1){resume=0;a.currentTime=pos}
 else {resume=pos;a.preload='metadata';a.load()}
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
const requested=linkedTrack();
if(requested>=0){
 if(current!==requested)resume=0;
 current=requested;
}
settings();choose(current,false,resume);
window.addEventListener('hashchange',()=>{
 const i=linkedTrack();
 if(i>=0&&i!==current)choose(i,false,0);
});
})();
