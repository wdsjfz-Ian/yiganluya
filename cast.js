'use strict';
const lessons=[
 ['匀速收线','稳住竿尖','收掉松线，缓慢转轮，先在脚边试出饵能稳定摆动的最低速度。','匀速收','保持泳层',1],
 ['快慢交替','慢收后加速','慢收几圈后短暂加速，再回到原速。观察咬口出现在加速还是减速时。','慢收','短促加速',5],
 ['抽停','两抽一停','用手腕小幅抽两下，停一下，收回多余松线。图示为缓沉饵，悬停或浮水款表现不同。','轻抽两下','停顿',2],
 ['跳底','抬起再跟线','在干净硬底试。轻抬竿尖让饵离底，放低竿尖时保持微张力，感到触底再重复。','抬竿','跟线下落',0],
 ['水面遛狗','左右摆头','俯视图。换用能走水面的浮水铅笔，竿尖短点后马上回一点松线，让饵左右转头。','短点竿尖','回松线',-1],
 ['小跳慢拖','停顿看线','小幅提起，落底后缓拖再停一下。遇乱石改成离底慢游，不要把钩拖进石缝。','小跳','慢拖停顿',8],
 ['分层搜索','先浅后深','三次抛投依次试上、中、下层。根据近岸试出的沉速逐次延长入水等待，挂底多时停止下探。','等饵下沉','匀速带回',5],
 ['扇形搜索','分角度找鱼','俯视图。人站在稳固平岸，每次换一个落点。先近后远，确认身后、侧方和水面都无人。','确认落点','收回岸边',1],
 ['顺流与逆流','看水流再控线','俯视图，水从左往右。上游落饵要及时收松线，横流注意线弧，下游落饵逆流回收要减速。','落饵','控线回收',2]
];
const problems=['有追无口','看见鱼却不吃','炸水打不中','老是挂底','中鱼后跑鱼','浑水没口','走水太快','一小时没动静'];
const preferred=[5,0,2,5,3,4,0,1,3,1];
let issue=0,method=-1,raf=0;
function stopDemo(){cancelAnimationFrame(raf);raf=0}
function troubleshoot(n,s){
 const p=plan(s),f=p.F,alt=f.lures.find(x=>x!==p.selected);
 const altName=alt==null?'换小一号同类饵':'试试'+baits[alt].name;
 return [
 ['别急着换位。把停顿移到鱼掉头之前，不要一直收到底。',p.B.change,altName+'，保持原来的抛投方向，一次只改一个条件。',[5,0,2,5,3,1,4,1,5][p.selected]],
 ['从鱼侧面带过，不要直接砸到鱼头上。先确认鱼在主动觅食，避开护巢鱼。',f.miss,'再试'+p.spot+'外侧，连续没有反应就换位置。',1],
 ['先看是不是小鱼被追散。把饵落在水花外侧，横穿活动带。',s.fish===5?'雷蛙被撞后先收松线，感到持续重量再扬竿。':'把饵的轮廓缩到接近现场小鱼，略加速通过。','如果目标鱼不在表层，不要追着每个水花抛。'+f.start,s.fish===5?4:1],
 ['暂停拖底。把原路线改为沿障碍外沿平行收回。','缩短下沉等待，抬高竿尖，先在近岸确认泳层。','仍挂底就换较干净的落点。不要朝自己绷线猛弹，检查前导有无磨损。',0],
 ['先查线结、前导磨痕、钩尖和钩门。确认钩体没有被饵身挡住。','中鱼后稳住弯弓，别忽然收松或锁死泄力。准备好抄网。',f.miss,0],
 ['若水位急涨、水流突变，先离岸，不继续试饵。','稳定浑水可以先试'+p.B.color[2]+'的'+p.B.name+'，从近岸有轮廓的地方开始。','缩短每次搜索距离，在同一路线上慢收，再加一次变速。',1],
 ['先确认没有涨水、放水或上游暴雨风险，不下水追饵。','从主流退到安全的缓流边，减小抛投距离，及时收掉线弧。',s.fish===5?'雷蛙不需要沉底，换到静水草边。':'仍压不住线再考虑小幅加重，先核对竿身抛重和整饵总重。',8],
 ['重新观察'+f.key+'。没有活动迹象时先换位置。',f.start,'保持一种饵，先换角度再换层。仍没口再'+altName+'。',7]
 ][n]
}
function classHead(anim){
 const p=plan(state);
 return head('实战课堂','按当前水情调整下一竿，也可以直接看慢动作。','<a class="outline" href="#home">'+icon('SlidersHorizontal')+'修改配钓</a>')+
 '<div class="switcher"><a href="#clinic" class="'+(!anim?'chosenTab':'')+'">鱼口诊断</a><a href="#motion" class="'+(anim?'chosenTab':'')+'">手法演示</a><a href="#photo">照片读水</a><a href="#sim">控饵模拟</a></div>'+
 '<div class="context">'+[p.title,p.B.name,periods[state.period],colors[state.color],depths[state.depth]].join('　·　')+'</div>'
}
pages.clinic=()=>{
 const p=plan(state),x=troubleshoot(issue,state);
 $('pages').innerHTML=classHead(false)+'<div class="twoCol"><section class="card panel"><h2>'+icon('LifeBuoy')+'遇到什么情况？</h2><div class="issues">'+problems.map((n,i)=>button('issue',n,issue===i?'on':'',i)).join('')+'</div><img class="target" src="'+p.F.pic+'" alt="'+p.F.name+'"></section><section class="card panel remedy"><h2>'+problems[issue]+'</h2><ol>'+x.slice(0,3).map(t=>'<li>'+t+'</li>').join('')+'</ol>'+hint(p.spot+' · '+p.F.layer+'。'+p.W[3]+(issue===5?'':p.colorTip)+(state.depth>1?' '+p.depthTip:''))+
 '<div class="rowActions">'+button('watch',icon('Waves')+'看'+lessons[x[3]][0]+'演示','primary compact',x[3])+button('bait',activeKit()?'换饵并解除套装':'换个拟饵','outline')+'</div></section></div>'
};
act.issue=v=>{issue=+v;pages.clinic();if(innerWidth<=790)document.querySelector('.remedy').scrollIntoView({block:'nearest'})};
act.watch=v=>{method=+v;location.hash='motion'};
act.demo=v=>{method=+v;pages.motion()};
pages.motion=()=>{
 stopDemo();
 const i=method<0?preferred[state.fish]:method,l=lessons[i],top=[4,7,8].includes(i);
 $('pages').innerHTML=classHead(true)+'<div class="twoCol studio"><section class="card panel"><h2>'+icon('Waves')+'收饵与搜索</h2><div class="issues">'+lessons.map((m,k)=>button('demo',m[0],i===k?'on':'',k)).join('')+'</div></section>'+
 '<section class="card panel"><div class="split"><h2>'+l[0]+'</h2><small>'+(top?'俯视':'水下侧视')+' · 轨迹示意</small></div><canvas id="pond" width="1080" height="440" aria-label="'+l[0]+'操作轨迹"></canvas><div class="controls">'+button('pause','暂停','outline')+'<input type="range" id="seek" min="0" max="1000" value="0" aria-label="播放进度"><select id="speed" aria-label="播放速度"><option value=".5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option></select></div><h3>'+l[1]+'</h3><p>'+l[2]+'</p><small>演示不代表实际沉速或水深，按现场情况调整。</small></section></div>';
 animate(i)
};
function animate(i){
 const c=$('pond'),ctx=c.getContext('2d'),l=lessons[i],top=[4,7,8].includes(i),seek=$('seek'),s=$('speed'),btn=document.querySelector('[data-action="pause"]');
 let time=0,prev=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const pi=Math.PI;
 const path=(a,b,color,w=2)=>{ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()};
 function pos(t){
 const n=Math.min(i===7?4:2,Math.floor(t*(i===7?5:3))),u=t*(i===7?5:3)-n,r=(t*6)%1;
 let x=988-905*t,y=213+5*Math.sin(t*36),m=0;
 switch(i){
 case 1:x+=18*Math.sin(8*pi*t);y+=17*Math.sin(t*8*pi);m=+(Math.cos(t*8*pi)<0);break;
 case 2:x=998-150*(Math.floor(6*t)+Math.min(1,2*r));y+=r<.5?-25*Math.sin(4*pi*r):40*(r-.5);m=+(r>=.5);break;
 case 3:y=351-123*Math.sin(r*pi);m=+(r>.5);break;
 case 4:y+=68*Math.sin(t*11*pi);m=+(Math.cos(t*11*pi)<0);break;
 case 5:y=351-(r<.42?51*Math.sin(r*pi/.42):0);m=+(r>=.42);break;
 case 6:x=980-883*Math.max(0,(u-.18)/.82);y=54+(66+n*105)*Math.min(1,u/.18);m=+(u>.18);break;
 case 7:x=540+(n-2)*221*(1-u);y=390-(306-Math.abs(n-2)*39)*(1-u);m=+(u>.1);break;
 case 8:x=540+(n-1)*388*(1-u)+54*Math.sin(u*pi);y=390-309*(1-u);m=+(u>.1);break;
 }
 return [x,y,m,n]
 }
 function draw(){
 let t=Math.min(.99999,time),[x,y,m,n]=pos(t);
 const grad=ctx.createLinearGradient(0,0,0,440);grad.addColorStop(0,'#43958e');grad.addColorStop(.7,'#124d54');grad.addColorStop(1,'#07333d');ctx.fillStyle=grad;ctx.fillRect(0,0,1080,440);
 for(let k=0;k<75;k++){let a=(k*307+time*57)%1080,b=60+k*157%340;path([a,b],[a+(top?24:3),b],'#c1fff533',2)}
 if(!top){
 path([0,51],[1080,51],'#bcf0cf',4);
 for(let k=0;k<38;k++){ctx.fillStyle=k%2?'#0a3436':'#113d3b';ctx.beginPath();ctx.ellipse(k*31,417,46,35+15*Math.cos(k*4),.13,0,pi*2);ctx.fill()}
 for(let k=0;k<14;k++){let a=k*13;path([a,410],[a+10,321+42*Math.sin(k)],'#276b5c',6)}
 }else path([0,421],[1080,421],'#80a984',38);
 if(i===8)for(let a=60;a<1080;a+=170){path([a,260],[a+70,260],'#99e0cb99',4);path([a+53,247],[a+70,260],'#99e0cb99',4);path([a+53,273],[a+70,260],'#99e0cb99',4)}
 for(let k=1;k<=340;k++){
 const q=pos((k-1)/340),z=pos(Math.min(.99999,k/340));if(i>5&&q[3]!==z[3])continue;
 if(k/340<=t||k%6<3)path(q,z,k/340<=t?'#ffd388':'#f4fff969',k/340<=t?4:2)
 }
 path(i===7||i===8?[540,401]:[10,top?223:19],[x,y],'#fff9',2);
 ctx.save();ctx.translate(x,y);ctx.rotate(i===7||i===8?Math.atan2(y-390,x-540):i===4?-.48*Math.cos(t*11*pi):i===3?Math.cos(pi*r)*.52:0);
 ctx.fillStyle='#ffb85a';ctx.beginPath();ctx.ellipse(0,0,33,13,0,0,2*pi);ctx.fill();ctx.beginPath();ctx.moveTo(22,0);ctx.lineTo(47,-15);ctx.lineTo(47,15);ctx.fill();ctx.fillStyle='#082532';ctx.beginPath();ctx.arc(-19,-2,4,0,pi*2);ctx.fill();ctx.restore();
 ctx.font='bold '+(c.clientWidth<480?38:25)+'px sans-serif';ctx.fillStyle='#fff';ctx.fillText((i===8?['上游','横流','下游'][n]+' · ':i===6?['上层','中层','下层'][n]+' · ':'')+l[m+3],24,40);
 ctx.textAlign='right';ctx.fillText(top?(i===8?'水流 →':'俯视'):'水面',1055,40);ctx.textAlign='left';seek.value=time*1000
 }
 function frame(now){if(!c.isConnected)return;if(prev)time=(time+Math.min(80,now-prev)*Number(s.value)/(i>5?15000:8500))%1;prev=now;draw();if(!paused)raf=requestAnimationFrame(frame)}
 const toggle=()=>{stopDemo();btn.textContent=paused?'播放':'暂停';prev=0;draw();if(!paused)raf=requestAnimationFrame(frame)};
 btn.onclick=()=>{paused=!paused;toggle()};seek.oninput=()=>{paused=true;time=+seek.value/1000;toggle()};toggle()
}
const oldSetBait=act.setBait;
act.setBait=v=>{oldSetBait(v);if(current==='clinic')pages.clinic()};

