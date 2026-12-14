'use strict';
const $ = id => document.getElementById(id);
const icon = (name, cls='') => '<svg viewBox="0 0 24 24" aria-hidden="true" class="icon '+cls+'"><use href="icons.svg#'+name+'"/></svg>';
const waters=['江河','湖泊','水库','池塘'];
const fishes=['鲫鱼','鲤鱼','草鱼','罗非鱼'];
const seasons=['春季','夏季','秋季','冬季'];
const profiles=[
 ['体侧扁，背部隆起，嘴角没有须。','常在水草附近觅食。先从小饵团试起，鱼口轻时再缩小一号。','底层为主，先让饵轻触底。'],
 ['身披大鳞，嘴角有须，体色常偏金黄。','喜欢在底部拱食。找软硬底交界处，安静守钓，少频繁抛竿。','底层为主，避开容易陷饵的厚淤泥。'],
 ['身体修长，背部青灰，鳞片边缘深。','留意芦苇倒伏或嫩草被啃食的地方。大鱼冲劲足，先确认岸边有足够空间。','先靠近底部，有鱼在水面吃草时再逐步钓浅。'],
 ['背鳍长而有硬棘，尾部常见条纹。','偏好暖水。降温后觅食会变少，寒冷地区先确认水域是否有这种鱼。摘钩时注意背鳍。','从近底开始，看到鱼群上浮再试浅一层。']
];
const spots=[
 [
 ['回水湾草边','水流放缓，草边容易积下食物。','看漂浮的草叶在哪儿放慢或打转，选靠近草边的明水，别把钩抛进密草里。'],
 ['缓流交界处','快慢水相接，先试靠缓流的那一侧。','观察水面纹路，找一侧水急、一侧平缓的分界。若浮漂不断被冲走，就往湾里移。'],
 ['湾内芦苇边','找岸草伸入水中的缓流带。','留意随水流摆动的草叶和啃咬痕迹，把饵放在草丛外侧，给鱼留出游动空间。'],
 ['向阳缓流区','避开急流，在水流平稳的暖湾试钓。','选择阳光照得到的缓流湾，优先找浅滩连接较深水域的地方。']
 ],[
 ['水草外沿','草边有遮蔽，鲫鱼常沿着边缘觅食。','顺着草带找到朝向开阔水面的缺口。先贴着草外侧下饵，容易挂草时再往明水移一点。'],
 ['深浅交界处','先找缓坡变深的位置，贴底试钓。','在安全岸边用浮漂试探远近水深，选择坡度出现变化且水底较干净的地方。'],
 ['芦苇带外缘','观察嫩叶和新鲜的啃食痕迹。','选芦苇旁有开阔水面的地带，避开水下草根。若看到草叶被拖动，可试钓离底。'],
 ['向阳浅湾','暖水浅湾食物较多，可从草边找鱼。','沿浅湾寻找与深水相连的平缓岸段。水温偏低时往较深的一侧试。']
 ],[
 ['库湾草带','避开大浪，先找有水草的缓坡。','选有遮挡的小湾，在草带外侧由近及远找底，水位变化时及时调整。'],
 ['伸出岸角两侧','岸角两侧的坡底常有鲤鱼巡游。','站在平坦、允许垂钓的岸段，先测岸角两侧的水深，把饵落在斜坡转平的位置。'],
 ['淹草区外围','水位上涨后，先看新淹没的草滩。','在稳定的高岸上找没入水中的草带，选草带与开阔水面的接缝。别进入涨水区。'],
 ['背风库湾','湾内水面平静，先试向阳的一侧。','观察湾内向阳岸有没有鱼活动，优先试浅滩下沿。避开泄洪、取水设施。']
 ],[
 ['岸边草隙','从草丛旁边的明水开始，轻放饵。','沿岸找一小块草边空隙，先试近处，再逐渐向塘心探。'],
 ['塘底缓坡','近岸浅滩落向深水的地方适合守底。','用漂比较远近的水深，找缓坡底部平整的地方。若饵总陷进泥里，换一处硬底。'],
 ['岸草边缘','岸边垂下的嫩草能提供天然食物。','留意是否有新鲜断草漂在水面，选草带旁没有树枝、电线阻挡的开阔位置。'],
 ['浅滩外侧','浅处暖得快，先试与深水相连的边缘。','查看有无鱼群活动和水底小坑，找离岸不远的缓坡，避开增氧设备和电缆。']
 ]
];
const baitTypes={
 '腥香拉饵':['小团入口轻，适合春季试探鲫鱼口。','按饵料包装上的水比拌匀，静置吸水后轻拉成小团。鱼只碰不吃时，先把饵团缩小。'],
 '麦香搓饵':['味道清淡，小鱼多时可搓得紧一点。','少量分次加水，捏成能挂稳的小团。抛竿后饵很快散掉，就多揉几下。'],
 '小段蚯蚓':['水温低、鱼口轻时，可用小段试钓。','仅在允许活饵的水域使用。选细小的一段，保持钩尖外露，不把剩余活饵丢入水中。'],
 '谷物搓饵':['谷香自然，搓成小团贴底试钓。','按包装标明的水比开饵。静水中可以调软些，流水中将饵团搓紧以免过快散落。'],
 '嫩玉米粒':['颗粒耐泡，适合守钓，也能减少小鱼干扰。','选一粒饱满、能轻松掐出汁的嫩玉米，从外皮穿入，露出钩尖。久等无口再换小一点的饵。'],
 '熟红薯丁':['软糯带甜，适合在平缓水底守钓。','蒸至熟而不烂，切成适合钩大小的小丁。若下水就脱钩，换稍硬一些的薯丁。'],
 '腥香搓饵':['低温时用小而软的饵团贴底试探。','按包装建议少量开饵，搓成比平时更小的团，先试底层，观察漂相后再调整。'],
 '嫩草叶':['有啃草迹象时，试用新鲜嫩叶。','选干净、未喷药的嫩草叶，折叠后穿钩。若看到鱼在水面吃草，可从草带外侧逐渐试浅。'],
 '草本谷物饵':['植物香配谷物，适合从近底开始试。','按包装配比加水，揉成能稳定附钩的饵团。冷水里草鱼不活跃，少量试钓即可。'],
 '虾腥搓饵':['用小团虾腥饵，先试近底水层。','选虾粉类商品饵，按包装加水开成软团。先用小团，若抛投时散落就多揉几下。'],
 '原塘颗粒':['熟悉的颗粒味，适合有投喂习惯的池塘。','先向塘主了解常用饲料。取少量颗粒泡软，用少量同味商品饵调整附钩性。'],
 '肝味罗非饵':['味道较浓，适合在暖水区小团试口。','用成品罗非饵，按包装要求保存和开饵。少量多次取用，天热时避免长时间暴晒。']
};
const menus=[
 ['腥香拉饵','麦香搓饵','小段蚯蚓'],
 ['谷物搓饵','嫩玉米粒','熟红薯丁','腥香搓饵'],
 ['草本谷物饵','嫩草叶','嫩玉米粒'],
 ['虾腥搓饵','肝味罗非饵','原塘颗粒']
];
const lengths=['3.6','4.5','5.4','6.3'];
const rodTips=[
 ['轻便好抛，适合近岸和小水面。','近岸就有鱼时更省力。若够不到草带外侧，可向更合适的平坦岸段移动。'],
 ['远近兼顾，适合反复抛竿找鱼。','适合多数开阔缓坡和中等距离钓点。先从近处试，握竿抛投时留意头顶和身后。'],
 ['能伸到更远的坎边，岸边要留出空间。','适合岸边偏浅、需要向外多探一段的水域。频繁抛投会更累，可搭配竿架。'],
 ['适合大水面探远，优先确认抛竿空间。','长竿更重，需要宽裕的头顶和背后空间。若身后有树，换开阔钓位或短竿。']
];
const timing=['晴天可先试升温快的浅边，遇到降温再往深处探。','清晨和傍晚先试岸边，午间日照强时找有遮阴、稍深的水域。','水温平稳时从深浅交界处试起。气温骤降就往深处找。','尽量选连续晴天的中午前后，优先试背风、向阳且水温稳定的深处。'];
const defaults={w:1,f:0,s:0,r:null,b:null};
let state={...defaults};
function plan(t){
 const {w,f,s}=t;
 const rodDefault=Math.min(3,[[1,2,2,1],[1,2,2,1],[2,2,3,2],[0,1,1,0]][w][f]+(s===3&&w!==3?1:0));
 const baitDefault=f===3&&w===3&&s!==3?2:[[0,1,0,2],[0,1,2,3],[0,1,2,0],[0,1,0,0]][f][s];
 const r=t.r??rodDefault,b=t.b??baitDefault;
 const bait=menus[f][b], rod=lengths[r]+' 米手竿';
 const low=s===3&&f>=2;
 const spot=spots[w][f].slice();
 if(s===3){
  spot[0]=['背风深湾','向阳深坎','库湾深浅交界','向阳深水区'][w];
  spot[1]=['选水流缓、阳光能照到的深湾。','靠近浅滩的深水一侧，水温更稳定。','从避风的湾内沿缓坡往深处探。','从向阳的坡底开始，少量试钓。'][w];
  spot[2]='先在背风岸段测水深，找浅滩连着深水的地方。优先试坡底平缓处，若连续晴暖再向浅水移动。';
 }
 let baitTip=baitTypes[bait][0];
 if(bait==='腥香拉饵'&&s!==0)baitTip='饵团轻软，适合鲫鱼小口吸食。';
 if(low)baitTip=f===3?'罗非鱼怕冷，水温低时建议改钓鲫鱼。':'低温下草鱼吃口少，先少量试钓。';
 return {rod,bait,r,b,rodDefault,baitDefault,spot,low,baitTip,title:waters[w]+'钓'+fishes[f],rodTip:r===1&&f===0&&w===1?'够到近岸草边，频繁抛竿也轻便。':rodTips[r][0]};
}
const storageKey='yigan-plans-v1';
const valid=t=>t&&[t.w,t.f,t.s].every(i=>Number.isInteger(i)&&i>=0&&i<4)&&(t.r===null||Number.isInteger(t.r)&&!!lengths[t.r])&&(t.b===null||Number.isInteger(t.b)&&!!menus[t.f][t.b]);
let saved=[],persistent=true;
try{const raw=JSON.parse(localStorage.getItem(storageKey)||'[]'); if(Array.isArray(raw))saved=raw.filter(valid)}catch{persistent=false}
function persist(){
 try{localStorage.setItem(storageKey,JSON.stringify(saved));persistent=true}
 catch{persistent=false}
}
function same(a,b){
 return a.w===b.w&&a.f===b.f&&a.s===b.s&&plan(a).r===plan(b).r&&plan(a).b===plan(b).b;
}
const sections=[['w','作钓水域','water',waters],['f','目标鱼种','fish',fishes],['s','作钓季节','seasons',seasons]];
$('choices').innerHTML=sections.map(([key,label,type,values])=>`<section class="group"><h3 id="${key}">${label}</h3>
<div role="group" aria-labelledby="${key}" class="options">${values.map((v,i)=>`<button type="button" class="option ${type}" data-key="${key}" data-i="${i}">${key==='s'?'':'<img src="'+type+i+'.webp" alt="">'+icon('Check','tick')}<span>${v}</span></button>`).join('')}</div></section>`).join('');
function row(id,symbol,name,title,tip){
 return `<button class="row ${id}" data-open="${id}" aria-haspopup="dialog"><span class="rowLabel">${icon(symbol)}${name}</span><span class="rowText"><b>${title}</b><small>${tip}</small></span>${icon('ChevronRight')}</button>`;
}
function updateSaved(){
 const exists=saved.some(t=>same(t,state));
 $('save').innerHTML=exists?icon('Check')+'已保存，查看方案':icon('Bookmark')+'保存方案';
 $('save').classList.toggle('saved',exists);
 $('num').hidden=!saved.length;
 $('num').textContent=saved.length;
}
function render(){
 document.querySelectorAll('.option').forEach(btn=>btn.setAttribute('aria-pressed',state[btn.dataset.key]===Number(btn.dataset.i)));
 const p=plan(state);
 $('large').src='fish'+state.f+'.webp';
 $('large').classList.toggle('long',state.f===3);
 $('combo').textContent=p.title;
 $('season').textContent=seasons[state.s];
 $('details').innerHTML=row('rod','FishingRod','钓竿',p.rod,p.rodTip)+row('bait','Soup','鱼饵',p.bait,p.baitTip)+row('spot','MapPin','钓位',p.spot[0],p.spot[1]);
 $('live').textContent=[seasons[state.s],p.title,p.rod,p.bait,p.spot[0]].join('，');
 updateSaved();
}
let toastTimer;
function say(msg){
 clearTimeout(toastTimer);$('toast').textContent=msg;$('toast').classList.add('on');
 toastTimer=setTimeout(()=>$('toast').classList.remove('on'),2200);
}
function choose(k,i){
 if(state[k]===i)return;
 state[k]=i;state.r=null;state.b=null;
 render();
}
$('choices').onclick=e=>{const el=e.target.closest('[data-key]');if(el)choose(el.dataset.key,+el.dataset.i)};
$('reset').onclick=()=>{state={...defaults};render();say('已重置为春季湖泊钓鲫鱼')};
const modal=$('dialog');
function openPanel(title,html){
 $('modalTitle').textContent=title;
 $('inside').innerHTML=html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
 $('close').focus({preventScroll:true});
}
$('close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}};
function detail(type){
 const p=plan(state), f=state.f;
 if(type==='spot'){
  openPanel('钓位 · '+p.spot[0],`<p>${p.spot[2]}</p><h3>试哪个水层？</h3><p>${profiles[f][2]}</p><h3>${seasons[state.s]}什么时候去？</h3><p>${timing[state.s]}</p><p class="hint">${p.low?p.baitTip:'优先找允许垂钓、岸边平坦、上方没有电线的地方。若不确定是否开放，先向水域管理方确认。'}</p>`);
  return;
 }
 const isRod=type==='rod', k=isRod?'r':'b', best=isRod?p.rodDefault:p.baitDefault;
 const values=isRod?lengths.map(l=>l+' 米手竿'):menus[f];
 const note=isRod?['钓鲫鱼可先选轻便的鲫鱼竿，频繁抛投更省力。','钓鲤鱼可以选腰力充足的综合竿或鲤鱼竿。','草鱼冲劲大，选有足够承载能力的综合竿或大物竿。','钓罗非鱼可选易控鱼的综合竿，先根据岸边水深定长度。'][f]:(p.low?p.baitTip:'根据鱼口和手边的材料选一种。换水域、鱼种或季节后，会恢复自动推荐。');
 openPanel(isRod?'选择钓竿':'选择鱼饵',`<p>${note}</p><div class="optionList">${values.map((v,i)=>`<button class="pick" data-choice="${k}" data-i="${i}" aria-pressed="${i===p[k]}"><span><b>${v}${best===i?'<em>推荐</em>':''}</b><small>${isRod?rodTips[i][1]:baitTypes[v][1]}</small></span>${p[k]===i?icon('Check'):''}</button>`).join('')}</div>`);
}
$('details').onclick=e=>{const el=e.target.closest('[data-open]');if(el)detail(el.dataset.open)};
$('guide').onclick=()=>openPanel('鱼种图鉴',`<p>看看它们在哪里觅食，选一种作为目标鱼。</p><div class="optionList">${fishes.map((v,i)=>`<button class="pick" data-fish="${i}"><img src="fish${i}.webp" alt=""><span><b>${v}</b><small>${profiles[i][0]} ${profiles[i][1]}</small></span>${icon('ChevronRight')}</button>`).join('')}</div>`);
function showSaved(){
 openPanel('我的方案',saved.length?`<p>${persistent?'方案仅保存在当前浏览器。':'无法访问本地存储，方案仅在本次页面有效。'}点击方案即可重新使用。</p><div class="optionList">${saved.map((t,i)=>{
  const p=plan(t);
  return `<div class="entry"><button data-apply="${i}"><img src="fish${t.f}.webp" alt=""><span><b>${p.title} · ${seasons[t.s]}</b><small>${p.rod} · ${p.bait}<br>${p.spot[0]}</small></span></button><button data-remove="${i}" aria-label="删除${p.title}方案" class="smallButton remove">${icon('Trash2')}</button></div>`;
 }).join('')}</div>`:'<p>还没有保存的方案。选好作钓条件后，点「保存方案」，下次就可以直接使用。</p><button class="primary" data-back>去配钓</button>');
}
$('mine').onclick=showSaved;
$('save').onclick=()=>{
 if(saved.some(t=>same(t,state)))return showSaved();
 saved.unshift({...state});persist();updateSaved();say(persistent?'已保存到「我的方案」':'仅本次打开页面时有效');
};
function reveal(){if($('result').getBoundingClientRect().bottom>innerHeight||$('result').getBoundingClientRect().top<0)$('result').scrollIntoView({block:'nearest'})}
$('inside').onclick=e=>{
 const el=e.target.closest('button');if(!el)return;
 const d=el.dataset;
 if('choice' in d){
  modal.close();state[d.choice]=+d.i;render();
  document.querySelector(d.choice==='r'?'.rod':'.bait').focus({preventScroll:true});
 }else if('fish' in d){modal.close();choose('f',+d.fish);reveal()}
 else if('apply' in d){modal.close();state={...saved[d.apply]};render();reveal();say('已使用这套方案')}
 else if('remove' in d){
  const idx=+d.remove, old=saved[idx];
  el.closest('.entry').innerHTML='<span>确认删除这套方案？</span><button data-cancel>取消</button><button data-confirm="'+idx+'">删除</button>';
  if(old)$('inside').querySelector('[data-cancel]').focus();
 }else if('cancel' in d)showSaved();
 else if('confirm' in d){saved.splice(+d.confirm,1);persist();updateSaved();showSaved()}
 else if('back' in d){modal.close();$('conditions').scrollIntoView({block:'nearest'})}
};
render();
