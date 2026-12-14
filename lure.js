'use strict';
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=(n,cls='')=>'<svg viewBox="0 0 24 24" aria-hidden="true" class="icon '+cls+'"><use href="icons.svg#'+n+'"/></svg>';
const button=(a,txt,cls='',v='')=>'<button type="button" class="'+cls+'" data-action="'+a+'" data-v="'+esc(v)+'">'+txt+'</button>';
const external=(url,t)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+t+icon('ExternalLink')+'</a>';
const choices=(vals,v)=>vals.map((l,i)=>'<option value="'+i+'" '+(v===i?'selected':'')+'>'+esc(l)+'</option>').join('');
const sel=(k,l,vals,v)=>'<label>'+l+'<select data-select="'+k+'">'+choices(vals,v)+'</select></label>';
const pick=(a,id,src,head,sub,on=false)=>'<button type="button" class="pick" data-action="'+a+'" data-v="'+id+'" aria-pressed="'+on+'">'+(src?'<img alt="" src="'+src+'">':'')+'<span><b>'+head+'</b><small>'+sub+'</small></span>'+icon(on?'Check':'ChevronRight')+'</button>';
const list=t=>'<div class="optionList">'+t+'</div>', hint=t=>'<p class="hint">'+t+'</p>', split=(a,b)=>'<div class="split">'+a+b+'</div>', part=(title,d)=>'<h3>'+title+'</h3><p>'+d+'</p>';
const head=(title,sub,act='')=>'<div class="pagehead"><div><h1>'+title+'</h1><p>'+sub+'</p></div>'+act+'</div>';
const modal=$('dialog');
let transient={},timer;
function read(k,def){try{return JSON.parse(localStorage.getItem('cast2-'+k))??def}catch{return transient[k]??def}}
function save(k,v){
 try{localStorage.setItem('cast2-'+k,JSON.stringify(v));return true}
 catch{transient[k]=v;return false}
}
function say(t){
 clearTimeout(timer);$('toast').textContent=t;$('toast').classList.add('on');
 if(modal.open)modal.append($('toast'));else document.body.append($('toast'));
 timer=setTimeout(()=>$('toast').classList.remove('on'),2700)
}
function openPanel(t,h){
 $('modalTitle').textContent=t;$('inside').innerHTML=h;
 if(!modal.open)modal.showModal();modal.scrollTop=0;$('close').focus({preventScroll:true})
}
modal.addEventListener('click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}});
let state=read('state',base);if(!isPlan(state))state={...base};
let plans=read('plans',[]).filter(t=>isPlan(t.s));
const act={close:()=>modal.close()},change={};
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');
 if(el&&act[el.dataset.action])act[el.dataset.action](el.dataset.v,el);
});
document.addEventListener('change',e=>{
 const k=e.target.dataset.select;
 if(change[k])change[k](+e.target.value,e.target);
});
let current='home',filterFish=0,filterLure=0;
const pages={home:()=>render(),fish:fishPage,lures:baitPage,plans:savedPage};
function route(){
 if(modal.open)modal.close();
 if(map)destroyMap();
 stopDemo();
 current=location.hash.slice(1);if(!Object.hasOwn(pages,current))current='explore';document.body.dataset.page=current;
 document.querySelectorAll('nav a:not(.brand)').forEach(a=>{const active=a.hash==='#'+current||a.hash==='#clinic'&&['motion','sim','photo'].includes(current)||a.hash==='#book'&&['fish','lures'].includes(current)||a.hash==='#diary'&&current==='report'||a.hash==='#trip'&&current==='forecast'||a.hash==='#explore'&&current==='spots'||(a.hash==='#more'&&['gear','plans','fish','lures','diary'].includes(current));a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 $('home').hidden=current!=='home';$('pages').hidden=current==='home';
 pages[current]();window.scrollTo(0,0);if(current==='forecast'&&!fresh(meteo)&&wxPhase!=='loading'&&req)weather();
}
function homeTo(el='conditions'){
 if(modal.open)modal.close();
 if(current!=='home')location.hash='home';
 else render();
 requestAnimationFrame(()=>requestAnimationFrame(()=>$(el).scrollIntoView({block:'start'})))
}
window.addEventListener('hashchange',route);
function setState(fields,clear=true,keepSpot=false){
 if(!keepSpot&&((fields.fish!==undefined&&fields.fish!==state.fish)||fields.rod!==undefined||fields.bait!==undefined))selectRig(null);
 if(!keepSpot&&fields.water!==undefined&&fields.water!==state.water&&selectedSpot){
  selectedSpot='';save('place','');weatherUI()
 }
 if(rig&&fields.fish!==undefined&&fields.fish!==rig.fish)selectRig(null);
 state={...state,...(clear?{rod:null,bait:null}:{}),...fields,...(activeKit()?{bait:rig.bait}:{} )};save('state',state);render()
}
const defaultFish=[0,1,2,3];
function option(k,i,img,title,on){
 return '<button class="option '+k+'" data-action="'+k+'" data-v="'+i+'" aria-pressed="'+on+'"><img alt="" src="'+img+'.webp">'+icon('Check','tick')+'<span>'+title+'</span></button>'
}
function render(){
 const s=state,p=plan(s),salt=p.F.sea;
 const waterIDs=salt?[4,5,6]:[0,1,2,3], fishIDs=salt?[7,8,9]:defaultFish.includes(s.fish)?defaultFish:[0,1,2,s.fish];
 const optClass='options'+(salt?' three':'');
 const prev=document.activeElement, focussed=prev.closest('#choices')?prev:null;
 $('choices').innerHTML='<div class="group">'+split('<h3>作钓水域</h3>','<div class="switch">'+['淡水','海水'].map((v,i)=>'<button data-action="salt" data-v="'+i+'" aria-pressed="'+(salt===!!i)+'">'+v+'</button>').join('')+'</div>')+
 '<div class="'+optClass+'">'+waterIDs.map(i=>option('water',i,waters[i][1],waters[i][0],s.water===i)).join('')+'</div></div>'+
 '<div class="group">'+split('<h3>目标鱼种</h3>',button('more','更多鱼种'+icon('ChevronRight'),'minor'))+
 '<div class="'+optClass+'">'+fishIDs.map(i=>option('fish',i,fishes[i].pic.split('.')[0],fishes[i].name,s.fish===i)).join('')+'</div></div>'+
 '<div class="group grid fields">'+sel('period','时段',periods,s.period)+sel('color','水色',colors,s.color)+sel('depth','水深',depths,s.depth)+'</div>';
 if(focussed){const d=focussed.dataset;const node=d.select?document.querySelector('[data-select="'+d.select+'"]'):document.querySelector('#choices [data-action="'+d.action+'"][data-v="'+(d.v||'')+'"]');node?.focus({preventScroll:true})}
 $('combo').textContent=p.title;$('large').src=p.F.pic;$('large').className=p.title.length>5?'long':'';
 $('recTitle').textContent=s.rod!==null||s.bait!==null?'自选方案':'推荐方案';
 const row=(type,sym,name,title,sub)=>button(type,'<span class="rowLabel">'+sym+name+'</span><span class="rowText"><b>'+title+'</b><small>'+sub+'</small></span>'+icon('ChevronRight'),'row '+type);
 $('details').innerHTML=row('rod',icon('FishingRod'),'钓竿',p.R.title,'参考饵重 '+p.R.range+'，按含钩整套总重核对。')+
 row('line',icon('Spool'),'轮线',p.reel+' · PE '+p.R.pe+' 号',p.R.lb==='0'?'重草区可用编织线直连雷蛙。':p.R.lb+' lb 碳前导，先用 '+p.R.leader+' 米。')+
 row('bait','<img src="'+p.B.pic+'" alt="">','拟饵',p.label,p.warning||[p.size,p.color,p.B.move].join(' · '))+
 row('spot',icon('MapPin'),'钓位',p.spot,p.F.layer+'，点开看选位。');
 renderSave();
 $('live').textContent=[p.title,p.R.title,p.label,p.spot].join('，');
 $('play').innerHTML=split('<h2>'+icon('Waves')+'到水边怎么搜</h2>',sel('season','季节',seasons,s.season))+
 '<div class="steps">'+[[icon('Eye'),'先看哪里',p.F.start+' '+p.periodTip],['<img src="'+p.B.pic+'" alt="">','怎么收饵',p.B.how+' '+p.depthTip],[icon('RefreshCw'),'没口怎么换',p.F.miss+' '+p.B.change]].map(([ic,h,c])=>'<article><h3>'+ic+h+'</h3><p>'+c+'</p></article>').join('')+'</div>'+
 '<div class="seasonTip">'+icon('Info')+'<div>'+(p.check?'<b>'+p.check+'</b> ':'')+p.seasonTip+' '+p.colorTip+'</div></div>';
 renderRig();$('shortcuts').innerHTML=[['spots','MapPin','惠州找水域','查垂钓区与岸段范围'],['check','ListChecks','出发清单','核对装备和安全事项'],['newlog','NotebookPen','记录这次作钓','带入当前拟饵和装备']].map(([key,ic,a,b])=>button(key,icon(ic)+'<span><b>'+a+'</b><small>'+b+'</small></span>'+icon('ChevronRight'),'card quick')).join('');
}
act.reset=()=>{selectRig(null);if(selectedSpot)act.detach();setState(base);say('已恢复江河钓罗非方案')};
act.salt=v=>{if(+v!==Number(state.water>=4))setState({fish:+v?7:0,water:+v?4:0})};
act.water=v=>{if(state.water!==+v)setState({water:+v})};
act.fish=v=>{if(state.fish!==+v)setState({fish:+v,...fishes[v].sea!==fishes[state.fish].sea?{water:fishes[v].sea?4:0}:{}});if(modal.open)modal.close()};
for(const k of ['period','depth','color','season'])change[k]=v=>setState({[k]:v},k!=='season');
act.more=()=>openPanel('选择目标鱼',list(fishes.map(f=>pick('fish',f.id,f.pic,f.name,(f.sea?'海水':'淡水')+' · '+f.key,state.fish===f.id)).join('')));
act.rod=()=>{
 const p=plan(state);
 openPanel('路亚竿怎么选','<p>'+p.R.why+'</p>'+hint('UL、L、ML、M、MH、H 依次变硬。快调指弯曲更靠前端。不同厂牌标注有差异，以竿身标注的抛重为准。')+
 list([p.ri,...tackle.map((r,i)=>i).filter(i=>i!==p.ri)].map(i=>pick('setRod',i,'',tackle[i].title+(i===p.ri?'<em>推荐</em>':''),'参考饵重 '+tackle[i].range+' · '+tackle[i].reel+' 型轮，PE '+tackle[i].pe+' 号',p.R===tackle[i])).join(''))+
 '<p class="hint">换竿会带入配套轮线。换水域、鱼种、时段、水深或水色后恢复推荐。</p>')
};
act.setRod=v=>{setState({rod:plan(state).ri===+v?null:+v},false);modal.close();say(plan(state).warning||'钓竿和轮线已更新')};
act.line=()=>{
 const p=plan(state);
 openPanel('轮线与鱼钩',part(p.reel,p.R.why)+part(p.line,p.R.lb==='0'?'确认线结和雷蛙连接可靠。':'从 '+p.R.leader+' 米前导起步，用熟悉的 FG 结或双 Uni 结连接 PE 主线和碳前导。收紧前润湿线结，轻拉确认没有滑动。')+
 part('鱼钩选择',p.F.line)+hint('路亚常用前导连接拟饵，通常不需要传统台钓的浮漂和双子线。PE 号是线径规格，lb 是标称拉力，两者不能直接换算。')+button('rod','更换竿轮组合','primary'))
};
act.bait=()=>{
 const p=plan(state);
 openPanel('拟饵与手法', '<img class="specimen" src="'+p.B.pic+'" alt="">'+part(p.label,p.B.how)+hint(p.size+' · '+p.color+'。'+p.colorTip+' '+(soft(p.selected)?'这里的克数是铅头重量，另计软饵。':'克数为整饵参考重量。')+p.warning)+part('换一种试试','按当前目标鱼筛选，换饵保留其他条件。')+list(p.F.lures.map(i=>{const q=plan({...state,bait:i});return pick('setBait',i,q.B.pic,q.label+(i===p.bi?'<em>推荐</em>':''),q.B.move+' · '+q.size+' · '+q.color,p.selected===i)}).join(''))+'<a class="intext" href="#lures">查看全部拟饵指南</a>')
};
act.setBait=v=>{setState({bait:plan(state).bi===+v?null:+v},false);modal.close();say('已切换到'+baits[v].name+'，下方手法已更新')};
act.spot=()=>{
 const p=plan(state);openPanel(p.W[0]+' · '+p.spot,part('选第一处落点',p.F.start)+part('试哪个水层',p.F.layer+'。'+p.depthTip)+part(seasons[state.season]+' · '+periods[state.period],p.periodTip+' '+p.seasonTip)+hint(p.check+' '+p.W[3])+'<a class="primary" href="#spots">查看水域地图</a>')
};
const filterButtons=(key,tabs,sel)=>'<div class="chips">'+tabs.map((v,i)=>button(key,v,i===sel?'selected':'',i)).join('')+'</div>';
function fishPage(){
 $('pages').innerHTML=head('鱼种图鉴','按习性找鱼，查看竿线、拟饵和搜索顺序。插画供参考，不作物种鉴定。')+filterButtons('filterFish',['全部','淡水','海水','微物'],filterFish)+
 '<div class="catalog">'+fishes.filter(f=>!filterFish||(filterFish===3?[0,1,6].includes(f.id):f.sea===(filterFish===2))).map(f=>button('fishInfo','<div class="plate"><img src="'+f.pic+'" alt=""></div><div>'+split('<h3>'+f.name+'</h3>','<em>'+f.kind+'</em>')+'<p>'+f.key+'</p></div>','card specimenCard',f.id)).join('')+'</div>'
}
act.filterFish=v=>{filterFish=+v;fishPage()};
act.fishInfo=v=>{
 const f=fishes[v],r=tackle[f.gear];
 openPanel(f.name,'<img class="specimen" src="'+f.pic+'" alt=""><p>'+f.traits+'</p>'+part('找鱼 · '+f.layer,f.start)+part(r.title+' · PE '+r.pe+' 号',f.lures.map(i=>baits[i].name).join(' / ')+'。'+f.line)+part('没口怎么办',f.miss)+button('useFish','用'+f.name+'配钓','primary',v))
};
act.useFish=v=>{act.fish(v);homeTo()};
function baitPage(){
 $('pages').innerHTML=head('拟饵指南','先选水层，再看怎么收。点开拟饵查看适用鱼种和操作节奏。')+
 filterButtons('filterLure',['全部','软饵','硬饵','金属饵','水面饵'],filterLure)+'<div class="catalog">'+baits.filter(b=>!filterLure||b.cat===['','软饵','硬饵','金属饵','水面饵'][filterLure]).map(b=>button('baitInfo','<div class="plate"><img src="'+b.pic+'" alt=""></div><div>'+split('<h3>'+b.name+'</h3>','<em>'+b.cat+'</em>')+'<p>'+b.move+' · '+fishes.filter(f=>f.lures.includes(b.id)).map(f=>f.short).join('、')+'</p></div>','card specimenCard',b.id)).join('')+'</div>'
}
act.filterLure=v=>{filterLure=+v;baitPage()};
act.baitInfo=v=>{
 const b=baits[v],fs=fishes.filter(f=>f.lures.includes(+v));
 openPanel(b.name,'<img class="specimen" src="'+b.pic+'" alt=""><p>'+b.what+'</p>'+part(b.move,b.how)+part('没口时',b.change)+part('选目标鱼带入配钓','水域不匹配时将切换到江河或河口。')+list(fs.map(f=>pick('pair',f.id+':'+v,f.pic,f.name,f.key)).join('')))
};
act.pair=v=>{let [f,b]=v.split(':').map(Number);act.fish(f);setState({bait:b,rod:null},false);homeTo('result')};
function savedIndex(){
 return plans.findIndex(t=>Object.keys(base).every(k=>t.s[k]===state[k])&&t.location===district&&t.area===selectedSpot&&JSON.stringify(t.kit||null)===JSON.stringify(rig))
}
function renderSave(){
 $('num').hidden=!plans.length;$('num').textContent=plans.length;
 const done=savedIndex()>=0;
 $('save').classList.toggle('saved',done);$('save').innerHTML=done?icon('BookmarkCheck')+'已保存，查看方案':icon('Bookmark')+'保存方案';
}
function desc(s){
 const p=plan(s);
 return [p.title,[seasons[s.season],periods[s.period],colors[s.color],depths[s.depth]].join(' · '),p.R.title+'（'+p.R.range+'）',p.reel+' · '+p.line,p.label+' · '+p.size+' · '+p.color,p.spot+' · '+p.F.layer,p.B.how].join('\n');
}
act.save=()=>{
 if(savedIndex()>=0){location.hash='plans';return}
 plans.unshift({s:{...state},area:selectedSpot,location:district,kit:rig});
 if(!save('plans',plans)){plans.shift();say('浏览器存储空间不足，请先备份记录');return}
 renderSave();say('已加入「我的方案」')
};
function savedPage(){
 $('pages').innerHTML=head('我的方案','保存在当前浏览器。重新使用时恢复水域、竿线和拟饵，天气按最新预报显示。','<a href="hand.html" class="outline">手竿配钓</a>')+(plans.length?'<div class="savedlist">'+plans.map((t,i)=>{
 const p=plan(t.s);return '<article class="card saveditem"><img src="'+p.F.pic+'" alt=""><div><h2>'+p.title+' · '+seasons[t.s.season]+'</h2><p>'+esc(t.area||districts[t.location]?.[0])+' · '+periods[t.s.period]+' · '+colors[t.s.color]+' · '+depths[t.s.depth]+'</p><p>'+(t.kit?esc(rigText(t.kit)):p.R.title+' · '+p.label)+'</p></div><div class="actions">'+button('apply','使用方案','outline',i)+button('copy','复制','outline',i)+button('removePlan',icon('Trash2')+'删除','minor',i)+'</div></article>'
 }).join('')+'</div>':'<div class="card empty"><h2>还没有路亚方案</h2><p>选好水域和鱼种后，点「保存方案」留作下次出钓参考。</p><a class="outline" href="#home">去配钓</a></div>')
}
act.apply=v=>{const t=plans[v];selectRig(t.kit||null);locateDistrict(t.location,t.area);setState(t.s,false,true);homeTo();say('已恢复 '+plan(t.s).title+' 方案')};
act.copy=async v=>{
 const t=plans[v],txt=(t.area||districts[t.location][0])+'\n'+(t.kit?rigText(t.kit)+'\n对照方案：\n':'')+desc(t.s);
 try{await navigator.clipboard.writeText(txt);say('方案已复制')}catch{openPanel('长按复制方案','<textarea readonly rows="10">'+esc(txt)+'</textarea>')}
};
function confirmAction(title,callback){
 openPanel(title,'<p>删除后无法恢复。</p>'+button('confirmed','确认删除','primary')+button('close','取消','cancel'));act.confirmed=()=>{callback();modal.close()}
}
act.removePlan=v=>confirmAction('删除这套方案？',()=>{plans.splice(+v,1);save('plans',plans);renderSave();savedPage()});
act.spots=()=>location.hash='spots';
const checklist=['已核对岸段公告、现场界线、钩数和开放时段','已查降雨、雷电、上游放水和返程路线','救生衣、防滑鞋、饮水、防晒、手机电量','钓竿、轮子、备用前导、剪线钳、抄网','拟饵、备用钩、长嘴钳、控鱼器、垃圾袋','身后无行人和电线，岸边有安全起鱼点','收竿检查鱼钩、废线和个人物品'];
act.check=()=>{
 const key='checks', today=chinatime().slice(0,10);let checks=read('checksDay','')===today?read(key,[]):[];
 openPanel('出发清单',hint(esc(selectedSpot||districts[district][0])+' · '+plan(state).label+' · '+plan(state).R.title)+(state.water>=4?hint('海边还要核对当地潮汐表、风浪预警与涨潮退路。'):'' )+checklist.map((x,i)=>'<label class="todo"><input type="checkbox" '+(checks.includes(i)?'checked':'')+' value="'+i+'">'+x+'</label>').join('')+button('clearChecks','重新核对','outline'));
 document.querySelectorAll('.todo input').forEach(el=>el.onchange=()=>{save('checksDay',today);save(key,Array.from(document.querySelectorAll('.todo input:checked'),x=>+x.value))})
};
act.clearChecks=()=>{save('checks',[]);act.check()};

