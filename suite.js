'use strict';
const nav4=(s)=>'<div class="nav4">'+s+'</div>',cols4=(a,b)=>'<div class="cols4">'+a+b+'</div>';
const field4=(id,title,values,index=0)=>'<label>'+title+'<select id="'+id+'">'+choices(values,index)+'</select></label>';
const input4=(id,title,type,v,attr='')=>'<label>'+title+'<input id="'+id+'" type="'+type+'" value="'+esc(v)+'" '+attr+'></label>';
const iso4=(n=0)=>new Date(Date.now()+8*36e5+n*864e5).toISOString().slice(0,10);
const options4=()=>[...personal5(),...waters4].filter(possible5);
const travel4=p=>+p.m?.drive||(p.pt?Math.ceil(parseFloat(dist4(p))*1.4/50*60):null);
const walking5=p=>Math.max(20,Number(p.m?.walk||0)+5);
function candidates5(spots,p,x){
 const fish=fishes[x.fish].short,window=mins4(x.end)-mins4(x.start);
 const usable=spots.filter(q=>q.id!==p.id&&possible5(q)&&q.fish.includes(fish));
 const rank=q=>fishGrade5(q,fish)*10+(q.personal&&[1,2].includes(accessTypes.indexOf(q.m.access))?8:0)+Number(fav4.includes(q.id))*2+Number(q.fish.includes(fishes[x.second-1]?.short))-(travel4(q)||0)/500;
 const sorted=usable.sort((a,b)=>rank(b)-rank(a));
 return [sorted.filter(q=>travel4(q)&&travel4(q)<=x.limit&&2*(travel4(q)+walking5(q))+30<=window).slice(0,3),sorted.filter(q=>!travel4(q)).slice(0,3)]
}
let trips4=read('trips4',[]),draft4={site:5,fish:2,second:1,date:iso4(1),start:'05:30',end:'13:00',limit:100,drive:''};
const mins4=t=>+t.slice(0,2)*60+ +t.slice(-2),clock4=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
act.toTrip=v=>{
 const p=site5(v);if(!possible5(p))return say('该地点仅供查资料');
 let fish=mainFish4(p);if(fish<0||fish>6)fish=2;
 draft4={...draft4,site:p.id,drive:p.m?.drive||'',fish,second:fish===0?3:1};modal.close();if(current==='trip')pages.trip();else location.hash='trip'
};
const pickKits4=r=>kits.flatMap((k,i)=>matching(k).filter(b=>b.ok&&b.fish.includes(r.F)).map(({b,j})=>{
 const power=k.rod.toUpperCase().match(/UL|ML|MH|XH|L|M|H/),ok=b.w>=r.R.min&&b.w<=r.R.max;
 return {score:4*(b.id===r.selected)+2*ok+Number(power?.[0]===r.R.power),html:button('tripKit4',esc(k.name)+' · '+baits[b.id].name+' '+b.w+' g'+(power&&power[0]!==r.R.power?' · 核对竿力':'')+(!ok?' · 偏离推荐抛重':''),'outline',[i,j,r.F.id].join(':'))}
})).sort((a,b)=>b.score-a.score).slice(0,3).map(x=>x.html).join('');
pages.trip=()=>{
 let x=draft4,spots=options4(),names=fishes.slice(0,7).map(f=>f.name);
 if(!spots.some(p=>p.id===x.site))x=draft4={...x,site:5,drive:''};
 if(x.date<iso4()||x.date>iso4(6))x.date=iso4(1);
 $('pages').innerHTML=head('出钓计划','深圳坪山出发 · 先查岸段，再算往返时间。',button('check',icon('ListChecks')+'出发清单','outline'))+nav4(sublink('forecast','CloudSun','七日预报')+myPlaces5()+new5()+sublink('plans','Bookmark','配钓方案')+button('rules','垂钓规定'))+
 cols4(box4('安排一天','<form id="outing4">'+field4('dest4','淡水目的地 · 地标需自填车程',spots.map(p=>p.n+(p.zone?' · 公告区':p.personal?' · 个人':!p.pt?' · 地标':' · 待核实')),Math.max(0,spots.findIndex(p=>p.id===x.site)))+
 '<div class="formGrid">'+input4('date4','出钓日期','date',x.date,'required min="'+iso4()+'" max="'+iso4(6)+'"')+input4('max4','单程上限（分钟）','number',x.limit,'required min="5" max="480"')+input4('start4','出发','time',x.start,'required')+input4('end4','最晚回到坪山','time',x.end,'required')+field4('f4','主攻',names,x.fish)+field4('s4','兼顾',['不指定',...names],x.second)+'</div>'+input4('drive4','已查单程车程（分钟，可选）','number',x.drive,'min="1" max="480" placeholder="留空按直线距离 × 1.4、均速 50 km/h 估算"')+
 '<button class="primary">更新行程</button></form>'+hint('估算不含拥堵和找车位时间。出发前用导航复核，另预留停车及步行时间。')),'<div id="agenda4"></div>')+'<div id="upcoming4"></div>';
 const f=$('outing4');f.onsubmit=e=>{e.preventDefault();compute();$('agenda4').scrollIntoView({block:'center',behavior:'smooth'})};
 $('dest4').onchange=()=>{$('drive4').value=spots[+$('dest4').value].m?.drive||''};
 function compute(){
 if(!f.checkValidity()){$('agenda4').innerHTML=hint('请完整填写当天行程。');return}
 const p=spots[+$('dest4').value];
 x=draft4={site:p.id,fish:+$('f4').value,second:+$('s4').value,date:$('date4').value,start:$('start4').value,end:$('end4').value,limit:+$('max4').value,drive:$('drive4').value};
 const t=+x.drive||travel4(p),pad=walking5(p),a=mins4(x.start)+t+pad,b=mins4(x.end)-t-pad;
 const [alternatives,pending]=candidates5(spots,p,x),target=fishes[x.fish].short;
 const renderChoice=q=>button('alternative4',esc(q.n)+' · '+(q.caught.includes(target)?(q.personal?'我的鱼获':q.type):q.personal?'我的标记':'鱼种线索')+(travel4(q)?' · '+travel4(q)+' 分钟':''),'minor',spots.indexOf(q));
 const alt=part(target+'备选 · 从坪山出发',alternatives.length?alternatives.map(renderChoice).join('<br>'):'没有同时符合鱼种与时间要求的其他地点。')+(pending.length?part('有'+target+'线索 · 车程待查',pending.map(renderChoice).join('<br>')):'');
 act.alternative4=v=>{$('dest4').value=v;$('dest4').onchange();compute();$('agenda4').scrollIntoView({block:'start'})};
 const intro='<img class="pic4" src="'+esc(view5(p))+'" alt="'+(p.m?.photo?'个人实拍':'场景示意')+'"><h2>'+esc(p.n)+'</h2>'+hint((p.pt?dist4(p)+' 直线 · ':'')+(t?'单程'+(x.drive||p.m?.drive?'自填':'估算')+' '+t+' 分钟 · ':'')+esc(access5(p)))+links4(button('detail4','查水域资料','',p.id)+placeLink5(p));
 if(!t||t>x.limit||b-a<30||x.date===iso4()&&x.start<chinatime().slice(-5)){$('agenda4').innerHTML=box4('',intro+part(!t?'先确认单程车程':'请调整行程',!t?'这里没有精确坐标。请核对实际落脚点，再填入从坪山出发的分钟数。'+button('fillDrive5','填写车程','outline'):t>x.limit?'超出单程上限。':b-a<30?'扣除往返和两端各 '+pad+' 分钟后，不足半小时。':'今天的出发时间已过。')+alt);return}
 const h=Math.floor(a/60),s={...base,fish:x.fish,water:p.w,period:h<5||h>=20?3:h<9?0:h<17?1:2,season:Math.floor(((+x.date.slice(5,7)+9)%12)/3)},r=plan(s),second=x.second&&x.second!==x.fish+1?plan({...s,fish:x.second-1}):null;
 $('agenda4').innerHTML=box4('',intro+part(x.date+'　'+clock4(a)+' – '+clock4(b),'预留两端各 '+pad+' 分钟步行与整理时间。')+'<p id="agendaWX">正在获取区域预报…</p>'+links4(sublink('forecast','CloudSun','逐小时预报'))+
 part('主攻 · '+r.F.name,r.R.title+' / '+r.reel+' / '+r.line+'。先试 '+r.label+'，'+r.B.how)+(p.fish.includes(r.F.short)?'':hint('该水域尚无站内目标鱼记录，配钓仅供试探。'))+(second?part('兼顾 · '+second.F.name,second.label+'。'+second.B.how):'')+
 links4(button('goPlan4','带入配钓','outline')+button('addPlan4','保存行程','outline'))+part('可用装备','按已录抛重、饵型和竿力排序，线组另核。')+links4(pickKits4(r)||sublink('gear','Backpack','暂无匹配，录入装备'))+alt);
 dayPick=Math.round((Date.parse(x.date)-Date.parse(iso4()))/864e5);
 act.tripKit4=v=>{setState(s);locateDistrict(p.c,p.n);act.useKit(v)};act.goPlan4=()=>{setState(s);locateDistrict(p.c,p.n);homeTo()};
 act.addPlan4=()=>{const next=[{...x,title:p.n},...trips4.filter(z=>!(z.site===x.site&&z.date===x.date&&z.start===x.start))];if(save('trips4',next)){trips4=next;upcoming();say('行程已保存')}else say('本机空间不足')};
 function updateWX(){
 if(current!=='trip'||draft4!==x||!$('agendaWX'))return;
 const hours=fresh(meteo)&&district===p.c?analyzeDay(dayPick).hours.filter(k=>mins4(k.clock)+60>a&&mins4(k.clock)<b):[];
 $('agendaWX').textContent=!hours.length?'区域预报暂不可用，请出发前复核。':areaNames[p.c]+' · '+Math.min(...hours.map(z=>z.temp))+'–'+Math.max(...hours.map(z=>z.temp))+'°C · 最大风速 '+Math.max(...hours.map(z=>z.wind))+' m/s · 降雨概率最高 '+Math.max(...hours.map(z=>z.rain))+'%'+(hours.some(z=>z.code>=95||z.wind>=8)?' · 雷雨或大风，建议取消！':' · 仍需查预警和上游放水。')
 }
 if(district!==p.c){district=p.c;save('city',p.c);act.detach()}weather().then(updateWX)
 }
 function upcoming(){$('upcoming4').innerHTML=trips4.length?box4('我的行程',trips4.map((z,i)=>'<div class="docket4">'+esc(z.date+' '+z.start+' · '+z.title+' · '+fishes[z.fish].short)+links4(button('recall4','查看','',i)+button('dropTrip4','删除','',i))+'</div>').join('')):''}
 act.recall4=v=>{draft4={...trips4[v]};if(!spots.find(p=>p.id===draft4.site)){say('个人点已移除或不再开放');return}if(draft4.date<iso4())say('日期已过，按明天重新估算');pages.trip();scrollTo(0,0)};
 act.dropTrip4=v=>confirmAction('删除已存行程？',()=>{trips4.splice(+v,1);save('trips4',trips4);upcoming()});
 f.onchange=compute;f.oninput=e=>{if(e.target.tagName==='INPUT')$('agenda4').innerHTML=hint('点击更新行程重新计算。')};compute();upcoming()
};

let costs4=read('costs4',[]),year4=iso4().slice(0,4);
const snapshot4=()=>({version:'yigan-lure-1',updated:chinatime(),plans,marks,diary,kits,fav4,costs4,trips4});
const validExtra4=d=>(d.fav4||[]).every(i=>range(i,waters4.length)||validId5(i))&&(d.costs4||[]).every(c=>typeof c.key==='string'&&c.key.length<1100&&c.v.length===6&&c.v.every(v=>Number.isFinite(v)&&v>=0&&v<=100000))&&(d.trips4||[]).every(t=>range(t.fish,7)&&range(t.second,8)&&typeof t.title==='string'&&typeof t.date==='string'&&/^\d{4}-\d\d-\d\d$/.test(t.date)&&[t.start,t.end].every(x=>/^\d\d:\d\d$/.test(x))&&t.limit>0&&t.limit<=480&&(!t.drive||t.drive>0&&t.drive<=480));
function merge4(d,merge){
 let f=merge(fav4,d.fav4||[]),t=merge(trips4,d.trips4||[]),c=[...costs4,...(d.costs4||[]).filter(a=>!costs4.some(b=>b.key===a.key))];
 if(!save('fav4',f)||!save('trips4',t)||!save('costs4',c)){save('fav4',fav4);save('trips4',trips4);save('costs4',costs4);return false}
 fav4=f;trips4=t;costs4=c;return true
}
const costNames4=['油费或电费','路桥费','停车','餐饮','装备','挂底损耗'];
const sum4=arr=>arr.reduce((a,b)=>a+b,0),money4=n=>'¥'+n.toFixed(2);
const group4=r=>r.time.slice(0,10)+' · '+(r.outing||r.spot);
pages.report=()=>{
 const years=[...new Set([iso4().slice(0,4),...diary.map(r=>r.time.slice(0,4)),...costs4.map(c=>c.key.slice(0,4))])].sort().reverse();
 if(!years.includes(year4))year4=years[0];
 const rows=diary.filter(r=>r.time.startsWith(year4)),cs=costs4.filter(c=>c.key.startsWith(year4));
 const ids=[...new Set([...rows.map(group4),...cs.map(c=>c.key)])].sort().reverse();
 const total=sum4(rows.map(r=>r.count)),cost=sum4(cs.map(c=>sum4(c.v))),pb=Math.max(0,...rows.map(r=>+r.size||0)),best=rows.find(r=>+r.size===pb&&pb),days=[...new Set(rows.map(r=>r.time.slice(0,10)))].sort();
 let streak=0,run=0;days.forEach((d,j)=>{run=Date.parse(d)-Date.parse(days[j-1])===86400000?run+1:1;streak=Math.max(run,streak)});
 const stats=[new Set(rows.map(group4)).size+' 次出钓',total+' 尾',sum4(rows.map(r=>+r.catchWeight||0))+' g 已称',best?'最长 '+fishes[best.s.fish].name+' '+pb+' cm':'暂无长度纪录','最长连续 '+streak+' 天',money4(cost)+' 已记支出',total?money4(cost/total)+' / 尾':'暂无单尾成本'];
 $('pages').innerHTML=head('年度鱼获与费用','同一天、同一行程名只计费一次。未填行程名则按当天钓点分组。',sel('year4','年份',years,years.indexOf(year4)))+nav4(sublink('diary','NotebookPen','返回日记')+button('newlog','记一笔')+button('storage','本地备份'))+box4('年度概览','<div class="strip4">'+stats.map(t=>'<b>'+t+'</b>').join('')+'</div>'+hint('数量按日记目标鱼归类，混获请分开记。成本用已记费用除以全部鱼获，含空军行程。'))+
 cols4(box4('鱼种收集 · '+new Set(rows.filter(r=>r.count).map(r=>r.s.fish)).size+' / '+fishes.length,fishes.map(f=>{
 const records=rows.filter(r=>r.count&&r.s.fish===f.id).sort((a,b)=>+b.size- +a.size),r=records[0],photo=records.find(a=>a.photo);
 return '<div class="rigRow"><img src="'+(photo?.photo||f.pic)+'" alt="" '+(!r?'style="filter:grayscale(1);opacity:.4"':'')+'><div><b>'+f.name+'</b><p>'+(r?sum4(records.map(a=>a.count))+' 尾'+(r.size?' · PB '+esc(r.size)+' cm':''):'未记录')+'</p></div>'+(r?button('poster4','海报','minor',diary.indexOf(photo||r)):'')+'</div>'
 }).join('')),box4('逐次账单',ids.map((key,i)=>{
 let rr=rows.filter(r=>group4(r)===key),n=sum4(rr.map(r=>r.count)),c=cs.find(c=>c.key===key),v=c?sum4(c.v):0;
 return '<div class="docket4"><b>'+esc(key)+'</b><p>'+(rr.length?n+' 尾':'日记已移除')+' · '+(c?money4(v)+(n?' · '+money4(v/n)+' / 尾':''):'费用未记')+'</p>'+links4(button('expense4','记费用','',i)+(c?button('clearCost4','清除账单','',i):'')+rr.filter(r=>r.photo).map((r,j)=>button('poster4','照片海报 '+(j+1),'',diary.indexOf(r))).join(''))+'</div>'
 }).join('')||hint('先写一条日记，空军填 0 尾。')));
 change.year4=i=>{year4=years[i];pages.report()};
 act.clearCost4=i=>confirmAction('清除此行程的账单？',()=>{costs4=costs4.filter(c=>c.key!==ids[i]);save('costs4',costs4);pages.report()});
 act.expense4=i=>{const key=ids[i],c=cs.find(c=>c.key===key);openPanel('行程费用 · 元',hint(esc(key))+'<form id="cost4"><div class="formGrid">'+costNames4.map((n,i)=>input4('fee'+i,n,'number',c?.v[i]||'','min="0" max="100000" step=".01" placeholder="0"')).join('')+'</div><button class="primary">保存账单</button></form>');
 $('cost4').onsubmit=e=>{e.preventDefault();let next=[{key,v:costNames4.map((n,j)=>+$('fee'+j).value)},...costs4.filter(z=>z.key!==key)];if(!save('costs4',next))return say('空间不足');costs4=next;modal.close();pages.report()}}
};
function download4(canvas,name){const a=document.createElement('a');a.download=name+'.png';a.href=canvas.toDataURL();a.click()}
act.poster4=v=>{
 const r=diary[v];openPanel('鱼获海报','<canvas id="poster4" class="canvas4" width="900" height="1140"></canvas>'+hint('不显示钓点和坐标。分享前请确认照片背景没有泄露位置。')+button('exportPoster4','下载 PNG','primary'));
 const c=$('poster4'),g=c.getContext('2d'),img=new Image();
 img.onload=()=>{g.fillStyle='#083d30';g.fillRect(0,0,900,1140);let scale=Math.max(900/img.width,730/img.height);g.save();g.beginPath();g.rect(0,0,900,730);g.clip();g.drawImage(img,(900-img.width*scale)/2,(730-img.height*scale)/2,img.width*scale,img.height*scale);g.restore();
 g.fillStyle='#fcf6df';g.font='bold 72px serif';g.fillText(fishes[r.s.fish].name+' · '+r.count+' 尾',55,860);g.font='38px sans-serif';g.fillText([baits[plan(r.s).selected].name,r.size?'最长 '+r.size+' cm':'',r.catchWeight?r.catchWeight+' g':''].filter(Boolean).join('   /   '),55,946,780);g.fillStyle='#bbd292';g.font='34px serif';g.fillText('一竿　·　'+r.time.slice(0,10)+(r.photo?'':'　/　配图示意'),55,1070)};
 img.src=r.photo||'river4.webp';act.exportPoster4=()=>download4(c,'一竿鱼获')
};

const practice4=()=>nav4(sublink('clinic','LifeBuoy','鱼口诊断')+sublink('motion','Waves','手法演示')+sublink('photo','Camera','照片读水')+sublink('sim','Settings2','控饵模拟'));
pages.photo=()=>{
 $('pages').innerHTML=head('照片读水','在本机分析水色边界，点选水面校正。照片不上传。')+practice4()+
 box4('现场照片','<label>选择河岸或溪流照片<input type="file" id="scene4" accept="image/*"></label><div class="nav4" id="tool4"></div><canvas id="readWater" class="canvas4"></canvas><p id="insight4"></p>'+hint('初始为示例图。色块相似不等于同一水域，倒影、树荫会误判。不能据此判断水深、鱼群、通行、架空线或安全站位。')+links4(button('picSave4',icon('Download')+'下载标注图','outline')+button('resetPic4','重置标注')+sublink('home','FishingRod','路亚配钓')));
 const c=$('readWater'),g=c.getContext('2d'),buf=document.createElement('canvas'),ctx=buf.getContext('2d',{willReadFrequently:true});
 let pic,mode=0,stand=null,manual=[],auto=[],seed=[.5,.69],w,h;
 function tools(){ $('tool4').innerHTML=['点水面校正','标站位','加落点','标障碍','删除最近'].map((s,i)=>button('pTool4',s,mode===i?'chosenTab':'',i)).join('')}
 act.pTool4=v=>{if(+v===4){if(manual.length)manual.pop();else stand=null;draw();return}mode=+v;tools()};
 function analyze(){
 const W=96,H=72;buf.width=W;buf.height=H;ctx.drawImage(pic,0,0,W,H);
 const rgb=ctx.getImageData(0,0,W,H).data,pts=Array.from({length:W*H},(_,i)=>[rgb[4*i],rgb[4*i+1],rgb[4*i+2],Math.abs(rgb[4*i+1]-rgb[4*Math.max(0,i-1)+1])]);
 const diff=(a,b)=>a.reduce((n,v,j)=>n+(v-b[j])**2,0),idx=(x,y)=>Math.max(0,Math.min(H-1,Math.floor(y*H)))*W+Math.max(0,Math.min(W-1,Math.floor(x*W)));
 let centers=[pts[idx(...seed)]],clusters;
 for(let k=1;k<6;k++){let best=0,far=-1;pts.forEach((p,i)=>{let d=Math.min(...centers.map(b=>diff(p,b)));if(d>far){far=d;best=i}});centers.push(pts[best])}
 for(let k=0;k<7;k++){
 const sums=centers.map(()=>[0,0,0,0,0]);
 clusters=pts.map(p=>{let d=centers.map(q=>diff(p,q)),j=d.indexOf(Math.min(...d));p.forEach((v,i)=>sums[j][i]+=v);sums[j][4]++;return j});
 centers=centers.map((q,i)=>sums[i][4]?sums[i].slice(0,4).map(v=>v/sums[i][4]):q)
 }
 const tag=clusters[idx(...seed)],points=[];
 for(let x=6;x<W-6;x++)for(let y=12;y<H-5;y++){
 const i=y*W+x;if(clusters[i]!==tag)continue;
 let near=0,far=0,rough=0;
 for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++){
 let n=i+j+k*W;if(clusters[n]===tag){if(k>=0)near++;else far++}rough+=pts[n][3]}
 if(near>=17&&far<10)points.push([x/W,y/H,near-far,rough])
 }
 auto=[];for(let j=0;j<3;j++){
 const pool=points.filter(p=>auto.every(a=>Math.hypot(p[0]-a[0],p[1]-a[1])>.21));
 const score=p=>p[2]+(j===1?1:-1)*p[3]*.012-Math.hypot(p[0]-seed[0],p[1]-seed[1])*14;
 if(pool.length)auto.push(pool.sort((a,b)=>score(b)-score(a))[0])
 }
 draw()
 }
 function draw(){
 if(!pic)return;
 g.drawImage(pic,0,0,w,h);const r=Math.max(10,Math.min(w,h)*.031);
 function dot(p,t,color){let x=w*p[0],y=h*p[1];g.fillStyle=color;g.strokeStyle='white';g.lineWidth=r*.13;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();g.stroke();g.font='bold '+r*1.1+'px sans-serif';g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)}
 const targets=manual.some(p=>p[2]===2)?manual.filter(p=>p[2]===2):auto;
 if(stand){targets.forEach(p=>{let x=p[0]*w,y=p[1]*h,a=Math.atan2((p[1]-stand[1])*h,(p[0]-stand[0])*w);g.strokeStyle='#ffdf79';g.lineWidth=r*.18;g.beginPath();g.moveTo(stand[0]*w,stand[1]*h);g.lineTo(x,y);g.stroke();g.beginPath();for(let s of [-1,1]){g.moveTo(x-r*Math.cos(a),y-r*Math.sin(a));g.lineTo(x-r*2.3*Math.cos(a+s*.35),y-r*2.3*Math.sin(a+s*.35))}g.stroke()});dot(stand,'站','#1b4533')}
 dot(seed,'水','#036caa');targets.forEach((p,i)=>dot(p,i+1,'#087349'));manual.filter(p=>p[2]===3).forEach(p=>dot(p,'!','#bd4926'));
 $('insight4').textContent=(targets===auto?(auto.length?'色带交界候选 '+auto.length+' 处。① 先辨别水面与倒影'+(auto.length>1?'；② 比较纹理变化，观察有无回流':'')+(auto.length>2?'；③ 确认无障碍后换角度复查':'')+'。':'没有找到清晰交界，请重新点选水面或手动标记。'):'已切换至自选落点。')+' 标记站位后可预览直线路径，须自行避开行人和障碍。'
 }
 function load(src){const im=new Image();im.onload=()=>{if(src.startsWith('blob:'))URL.revokeObjectURL(src);pic=im;const scale=1500/Math.max(im.width,im.height);w=c.width=Math.max(1,im.width*scale);h=c.height=Math.max(1,im.height*scale);act.resetPic4()};im.onerror=()=>say('无法解码，请选择 JPG 或 PNG 照片');im.src=src}
 act.resetPic4=()=>{stand=null;manual=[];mode=0;seed=[.5,.69];tools();if(pic)analyze()};
 c.onclick=e=>{if(!pic)return;let b=c.getBoundingClientRect(),p=[(e.clientX-b.x)/b.width,(e.clientY-b.y)/b.height];if(mode===0){seed=p;analyze()}else if(mode===1)stand=p;else manual.push([...p,mode]);draw()};
 $('scene4').onchange=e=>{let f=e.target.files[0];if(f&&f.size<25000000)load(URL.createObjectURL(f));else if(f)say('请选择小于 25 MB 的照片')};
 act.picSave4=()=>download4(c,'一竿读水');load('view11.webp')
};
pages.sim=()=>{
 const vals=[['水深','m',.5,10,.5,3],['流速','m/s',0,1.5,.1,.2],['总饵重','g',.5,40,.5,6],['收线速度','m/s',.2,2,.1,.8],['竿尖仰角','°',0,75,5,25],['每收 3 秒停','秒',0,5,.5,1]];
 $('pages').innerHTML=head('控饵模拟','改变一项参数，比较同一竿的离底高度。示意模型，不代替现场试泳。')+practice4()+cols4(box4('水下轨迹','<canvas id="swim4" width="820" height="460" class="canvas4"></canvas><p id="meter4"></p>'+links4(button('pause4','暂停','outline')+button('rewind4','重新抛投','outline')+sublink('motion','Waves','查看手法'))),box4('作钓参数',field4('lure4','拟饵类型',baits.map(b=>b.name),plan(state).selected)+'<div class="formGrid">'+vals.map(([l,u,min,max,step,v],i)=>input4('val4'+i,l+' <span id="read4'+i+'"></span>','range',v,'min="'+min+'" max="'+max+'" step="'+step+'"')).join('')+'</div><p id="tip4"></p>'+hint('假设顺流向岸收线，米诺按浮水型、雷蛙按水面型演示。鱼线阻力、钩型、真实沉速未测量。')));
 const c=$('swim4'),g=c.getContext('2d');let pause=false,t=0,x=0,z=0,path=[],last=0,params,j;
 function reset(){params=vals.map(([l,u],i)=>{const n=+$('val4'+i).value;$('read4'+i).textContent=n+u;return n});j=+$('lure4').value;$('tip4').textContent=baits[j].how;x=z=t=0;path=[]}
 $('lure4').onchange=reset;vals.forEach((_,i)=>$('val4'+i).oninput=reset);reset();
 act.pause4=(v,el)=>{pause=!pause;el.textContent=pause?'继续':'暂停'};act.rewind4=reset;
 function frame(now){
 const dt=Math.min(.045,(now-last)/1000);last=now;const [d,flow,m,s,angle,wait]=params,stop=t%(3+wait)>=3;
 if(!pause){
 t+=dt;x+=dt*((stop?0:s)+flow*.22);
 let sink=[.12,.1,-.11,.1,.2,.09,0,.23,.135][j]*Math.sqrt(m);
 let lift=stop?0:s*(.13+angle/160+flow*.13);
 z=j===6?0:Math.min(d,Math.max(0,z+dt*(j===2&&!stop?(Math.min(1.3,s*1.4)*(1-angle/105)-z)*2:sink-lift)));
 if(x>15)reset()
 }
 const X=760-x*46,Y=65+z/d*330;
 let grad=g.createLinearGradient(0,60,0,400);grad.addColorStop(0,'#388f8b');grad.addColorStop(1,'#072d36');g.fillStyle=grad;g.fillRect(0,0,820,460);g.fillStyle='#dfefd9';g.fillRect(0,0,820,63);g.fillStyle='#443f2d';g.fillRect(0,397,820,63);
 g.fillStyle='white';g.font='20px sans-serif';for(let i=1;i<=4;i++){g.fillText((d*i/4).toFixed(1)+'m',10,70+i*82.5);g.fillStyle='#ffffff33';g.fillRect(75,65+i*82.5,730,1);g.fillStyle='white'}
 if(!pause)path.push([X,Y]);g.beginPath();path.forEach(p=>g.lineTo(...p));g.strokeStyle='#ffdb77';g.lineWidth=3;g.stroke();
 const rad=angle*Math.PI/180,tip=[12+83*Math.cos(rad),60-54*Math.sin(rad)];g.beginPath();g.moveTo(...tip);g.lineTo(X,Y);g.strokeStyle='#ffffffb3';g.lineWidth=2;g.stroke();g.beginPath();g.moveTo(12,60);g.lineTo(...tip);g.strokeStyle='#173525';g.lineWidth=8;g.stroke();
 g.fillStyle='#ffb949';g.beginPath();g.ellipse(X,Y,19,8,.22*Math.sin(t*14),0,7);g.fill();g.fillStyle='#002e24';g.fillText(baits[j].name+'　'+m+' g',130,38);g.fillText('← '+flow+' m/s',660,38);
 g.fillStyle='white';g.fillText(z===d?'触底 · 及时抬竿防挂':stop?'停顿':'收线',24,435);
 $('meter4').textContent=t.toFixed(1)+' 秒 · 泳深 '+z.toFixed(2)+' m · 离底 '+(d-z).toFixed(2)+' m'+(z===d?' · 试减重或缩短停顿':'');
 raf=requestAnimationFrame(frame)
 }raf=requestAnimationFrame(frame)
};

const rows4=arr=>arr.map(([q,a])=>'<details class="docket4"><summary>'+q+'</summary><p>'+a+'</p></details>').join('');
const knots4=[
 ['帕洛玛结',['线头对折成袢，让双线穿过连接环。','用双线打一个宽松的单结，连接环留在下方。','将整枚连接件穿过最初对折的线袢。','将线袢理到环眼上方，润湿后均匀拉紧，检查没有压线。']],
 ['改良克林奇结',['单股尼龙或碳线穿过环眼，留出足够线头。','线头绕主线约五圈，排列整齐。','回穿紧贴环眼的小圈，再穿回刚形成的大圈。','润湿，缓慢拉主线让线圈并拢。确认不滑脱后修剪余线。']]
];
pages.book=()=>{
 $('pages').innerHTML=head('路亚百科','从一套竿线开始，按目标鱼查拟饵，再练连接结。')+nav4(sublink('fish','Fish','鱼种图鉴')+sublink('lures','Worm','拟饵图鉴')+sublink('motion','Waves','九种手法')+sublink('gear','Backpack','我的装备'))+
 cols4(box4('选竿与线组',rows4([['马口 · 溪流微物','从短 UL 竿、小型纺车轮试起。小亮片需要能压动竿尖，先从岸上检查背后枝条和同伴位置。'],['罗非 · 浅滩慢搜','UL 或 L 竿，铅头配小软饵；以钩、铅、软饵相加的实际总重核对抛重。天冷先检查近岸向阳缓水。'],['翘嘴 · 江面横搜','L 到 ML 起步，按岸线空间选长度，不盲目加铅。先在近岸试泳，然后扇形扩大搜索。'],['硬度与调性怎么分？','UL、L、ML、M 是竿力的相对等级；调性描述受力弯曲的位置。品牌标注不可直接等同，先看实际抛重范围。'],['主线和前导怎么配？','PE 线灵敏但易磨，石区留意前导起毛，发现损伤及时换线。PE 号与 lb 不能直接等同，优先核对厂商实测拉力。']])+part('参考组合','点开配置查看适用环境。')+rows4(tackle.map(r=>[r.title+' · '+r.range,r.why+' '+r.reel+' 型轮 / PE '+r.pe+' 号'+(r.lb==='0'?' 直连':' / '+r.lb+' lb 前导，约 '+r.leader+' 米')]))),
 box4('装饵与现场判断','<img class="pic4" src="bait3.webp" alt="软饵示意" style="object-fit:contain">'+rows4([['铅头钩 · 软饵总是打转','先在饵身比好钩尖出点，从头部中心穿入，沿中线出钩。放直后在脚边慢拉，歪转就重装。'],['德州钓组 · 草边','依次穿子弹铅、绑曲柄钩。让钩尖贴住软饵背部，避免饵身弯曲。留意铅重与竿身抛重。'],['倒钓 · 离底定层','前导上方绑单钩、下端挂坠。铅坠触底，轻抖后停，斜线会让实际离底高度低于钩坠间距。'],['亮片 · 一直翻滚','减慢收线，观察是否恢复左右摆动。流水中尝试改变抛投夹角，避免盲目加速。'],['VIB · 频繁挂底','减短下沉时间或换轻饵，在障碍上方掠过。不要对着人或自己拉弹挂底的饵。'],['放流和留鱼','先辨种、查保护及外来种管理规定，不跨水域转移活鱼。湿手托住鱼体，减少离水时间。']])+links4(sublink('photo','Camera','照片读水')+sublink('sim','Waves','控饵模拟'))))+
 box4('连接结分步练习',field4('knot4','线结',knots4.map(k=>k[0]))+'<canvas width="760" height="230" id="thread4" class="canvas4" style="max-width:760px"></canvas><p id="step4"></p>'+links4(button('prevK4','上一步','outline')+button('nextK4','下一步','outline')+button('againK4','重播','outline')+external('https://seaguar.com/blogs/knot-guide/tie-a-fg-knot','FG 前导结视频'))+hint('动画只示意走线方向，不展示全部上下穿插。先用粗绳练习，实钓前避开钩尖测试结强。'));
 let k=0,step=0;const c=$('thread4'),g=c.getContext('2d');
 function draw(){
 stopDemo();$('step4').textContent=(step+1)+' / 4　'+knots4[k][1][step];
 let t=performance.now();
 function paint(now){
 const progress=Math.min(1,(now-t)/1300);
 g.fillStyle='#102f2a';g.fillRect(0,0,760,230);
 const line=(path,col,width=6,dash=false)=>{g.strokeStyle=col;g.lineWidth=width;g.lineCap='round';g.setLineDash(dash?[progress*1400,3000]:[]);g.stroke(new Path2D(path));g.setLineDash([])};
 line('M560 123 L670 123','#bbd4d2',12);line('M560 123a30 30 0 1 1 -60 0a30 30 0 1 1 60 0','#bbd4d2',12);
 line('M35 100 L510 110','#8bdbc7');
 const strings=k?['M510 110 Q550 170 641 185','M510 110 Q490 202 422 125 Q380 35 379 108 Q385 170 350 105 Q320 33 319 107 Q325 170 291 104 Q260 32 259 105 Q265 170 230 104 Q200 32 199 103','M200 104 Q287 215 470 137 Q475 88 401 139 L343 209','M510 110 Q495 168 475 115 L460 95 L458 123 L445 95 L443 123 L430 95 L428 123 L415 96 L413 123 L398 99 L474 146 L410 186']:
 ['M510 110 C705 25 720 196 520 137 L100 130','M100 130 C340 130 320 24 395 37 C500 62 306 188 285 93 C265 25 474 146 517 133 Q654 150 656 51','M515 133 C755 199 739 33 567 44 C470 53 376 180 511 194 Q695 215 698 111','M105 128 L421 125 Q495 59 510 120 Q466 172 445 87 L469 136 L482 91'];
 if(k&&step===2)line(strings[1],'#77b599',4);
 line(strings[step],'#ffc866',6,true);if(progress<1)raf=requestAnimationFrame(paint)
 }raf=requestAnimationFrame(paint)
 }
 $('knot4').onchange=e=>{k=+e.target.value;step=0;draw()};act.prevK4=()=>{step=(step+3)%4;draw()};act.nextK4=()=>{step=(step+1)%4;draw()};act.againK4=draw;draw()
};
