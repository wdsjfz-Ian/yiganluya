'use strict';
const weightOK=n=>typeof n==='number'&&Number.isFinite(n)&&n>0&&n<=1000;
const kitOK=k=>k&&['name','rod','reel','pe','leader'].every(a=>typeof k[a]==='string'&&k[a].length<120)&&weightOK(k.min)&&weightOK(k.max)&&k.min<=k.max&&Array.isArray(k.lures)&&k.lures.length<=50&&k.lures.every(b=>range(b.id,baits.length)&&weightOK(b.w));
const rigOK=k=>k==null||kitOK(k)&&range(k.fish,fishes.length)&&fishes[k.fish].lures.includes(k.bait)&&k.lures.some(b=>b.id===k.bait&&b.w===k.w)&&k.w>=k.min&&k.w<=k.max;
let kits=read('kits',[]).filter(kitOK),rig=read('rig',null);
const activeKit=()=>rig&&rigOK(rig)&&state.fish===rig.fish&&state.bait===rig.bait;
if(!activeKit())rig=null;
const rigText=r=>[r.name===r.rod?'':r.name,r.rod,r.reel,r.pe,r.leader,baits[r.bait].name+' '+r.w+' g'].filter(Boolean).join(' · ');
function selectRig(k){rig=rigOK(k)?k:null;save('rig',rig)}
act.release=()=>{selectRig(null);setState({rod:null,bait:null},false);say('已恢复参考搭配')};
function renderRig(){
 const box=$('ownRig');box.hidden=!activeKit();
 if(!activeKit())return;
 const r=rig;
 box.innerHTML='<span>'+icon('Backpack')+' 使用中 · '+esc(r.name)+'</span>'+button('release','恢复推荐','minor');
 $('recTitle').textContent='我的装备';
 const rows=document.querySelectorAll('#details .row');
 [[r.rod,'竿身标注 '+r.min+'–'+r.max+' g'],[r.reel||'轮型未填',[r.pe,r.leader].filter(Boolean).join(' · ')||'线组未填'],[baits[r.bait].name+' · '+r.w+' g','整饵总重 · '+baits[r.bait].move]].forEach(([title,sub],i)=>{
  rows[i].querySelector('b').textContent=title;rows[i].querySelector('small').textContent=sub;rows[i].dataset.action='rigInfo'
 });
 $('live').textContent=rigText(r)
}
act.rigInfo=()=>openPanel('当前装备',hint(esc(rigText(rig)))+part('竿身抛重',rig.min+'–'+rig.max+' g · 已按整饵重量筛选。')+part('怎么收',baits[rig.bait].how)+part('鱼钩选择',fishes[rig.fish].line)+'<a href="#gear" class="intext">回装备库重新匹配</a>'+button('returnAuto','恢复推荐搭配','primary'));
act.returnAuto=()=>{modal.close();act.release()};
function matching(k){
 return k.lures.map((b,j)=>({b,j,fish:fishes.filter(f=>f.lures.includes(b.id)),ok:b.w>=k.min&&b.w<=k.max}))
}
pages.gear=()=>{
 $('pages').innerHTML=head('我的装备','按竿身抛重和现有拟饵反查目标鱼，线组与竿力仍需单独核对。',button('newKit',icon('Plus')+'添加装备','primary compact'))+
 (kits.length?'<div class="kitList">'+kits.map((k,i)=>'<article class="card panel"><div class="split"><h2>'+icon('FishingRod')+esc(k.name)+'</h2><div class="actions">'+button('editKit','编辑','minor',i)+button('delKit','删除','minor',i)+'</div></div><p>'+esc([k.rod===k.name?'':k.rod,k.min+'–'+k.max+' g',k.reel,k.pe,k.leader].filter(Boolean).join(' · '))+'</p>'+
 (k.lures.length?matching(k).map(({b,j,fish,ok})=>'<div class="rigRow"><img src="'+baits[b.id].pic+'" alt=""><div><strong>'+baits[b.id].name+' · '+b.w+' g</strong>'+(ok?'<div class="links">'+fish.map(f=>button('useKit',f.name+icon('ChevronRight'),'outline',[i,j,f.id].join(':'))).join('')+'</div>':'<p class="warn">总重'+(b.w<k.min?'低于下限':'高于上限')+'，请换竿或换饵。</p>')+'</div></div>').join(''):button('editKit','补录拟饵后查看匹配','outline',i))+'</article>').join('')+'</div>':
 '<div class="card gearIntro"><div><h2>先录一套常带的装备</h2><p>只填竿型和抛重也能保存。之后再补轮线、拟饵与整饵克数，点鱼种就能带入首页。</p>'+button('newKit','录入第一套','primary compact')+'</div><img src="bait2.webp" alt=""></div>')+
 '<div class="links">'+button('storage',icon('Download')+'本机数据与备份','minor')+sublink('plans','Bookmark','我的方案')+'</div>'
};
act.newKit=()=>act.editKit(-1);
act.editKit=v=>{
 const i=+v,k=kits[i]||{lures:[]};
 const input=(id,label,ph,num=false)=>'<label>'+label+'<input name="'+id+'" value="'+esc(k[id])+'" maxlength="55" placeholder="'+ph+'" '+(num?'type="number" min=".01" max="1000" step=".01" required':id==='rod'?'required':'')+'></label>';
 openPanel(i<0?'添加装备':'编辑装备','<form id="kitForm">'+input('name','套装名（可选）','例如：溪流轻装')+input('rod','竿型与长度','按竿身填写型号、长度、硬度')+'<div class="formGrid">'+input('min','抛重下限（g）','最小值',true)+input('max','抛重上限（g）','最大值',true)+input('reel','轮子（选填）','型号和规格')+input('pe','主线（选填）','材质、号数')+'</div>'+input('leader','前导（选填）','材质、磅数')+'<h3>拟饵（可稍后添加）</h3><p>请填含钩、铅头、软饵的总重，可重复添加同类饵。</p><div id="inventory"></div>'+button('addBait',icon('Plus')+'添加拟饵','outline')+'<button class="primary">保存装备</button></form>');
 const form=$('kitForm'),inv=$('inventory');
 const add=(b={})=>{
  if(inv.children.length>=50){say('每套最多 50 个拟饵');return}
  let row=document.createElement('div');row.className='invRow';
  row.innerHTML='<select aria-label="拟饵种类">'+choices(baits.map(b=>b.name),b.id)+'</select><input aria-label="总饵重" type="number" min=".01" step=".01" max="1000" placeholder="总重 g" required value="'+esc(b.w)+'"><button type="button" aria-label="移除拟饵">'+icon('X')+'</button>';
  row.querySelector('button').onclick=()=>row.remove();inv.append(row)
 };
 k.lures.forEach(add);act.addBait=()=>add();
 form.onsubmit=e=>{
  e.preventDefault();let data=Object.fromEntries(new FormData(form));
  for(const a in data)data[a]=data[a].trim();
  data.name=data.name||data.rod;data.min=+data.min;data.max=+data.max;
  if(!data.rod||data.min>data.max){say('请核对竿型和抛重上下限');return}
  data.lures=Array.from(inv.children,r=>({id:+r.querySelector('select').value,w:+r.querySelector('input').value}));
  const next=kits.slice();next[i<0?kits.length:i]=data;
  if(!save('kits',next)){say('空间不足，未保存');return}
  if(i>=0&&rig&&rig.name===k.name)selectRig(null);
  kits=next;modal.close();pages.gear()
 }
};
act.delKit=v=>confirmAction('移除这套装备？已保存方案和日记仍保留快照。',()=>{
 const next=kits.filter((_,i)=>i!==+v);
 if(save('kits',next)){if(rig?.name===kits[v].name)selectRig(null);kits=next;pages.gear()}
});
act.useKit=v=>{
 const [i,j,f]=v.split(':').map(Number),k=kits[i],b=k.lures[j];
 if(b.w<k.min||b.w>k.max)return;
 setState({fish:f,water:fishes[f].sea===(state.water>=4)?state.water:fishes[f].sea?4:0,rod:null,bait:b.id});
 selectRig({...k,fish:f,bait:b.id,w:b.w});homeTo('ownRig');say('已带入 '+k.name+' · 切换鱼种将恢复推荐')
};
const useLog=act.again;
act.again=v=>{selectRig(diary[v].kit||null);useLog(v)};
const openCheck=act.check;
act.check=()=>{openCheck();if(activeKit())$('inside').querySelector('.hint').textContent=rigText(rig)};
function summary(rows){
 if(!rows.length)return '';
 const timed=rows.filter(r=>r.minutes>0),mins=timed.reduce((s,r)=>s+Number(r.minutes),0),rate=rr=>(60*rr.reduce((s,r)=>s+r.count,0)/rr.reduce((s,r)=>s+Number(r.minutes),0)).toFixed(2);
 const groupBy=fn=>{
  const groups=new Map();
  for(const r of timed){const name=fn(r);if(!groups.has(name))groups.set(name,[]);groups.get(name).push(r)}
  return [...groups].sort((a,b)=>rate(b[1])-rate(a[1])).map(([n,arr])=>'<div class="split statLine"><span>'+esc(n)+'</span><b>'+rate(arr)+' 尾/小时 · '+arr.length+' 条</b></div>').join('')
 };
 return '<details class="card panel recap"><summary>空军记录占比 '+Math.round(rows.filter(r=>!r.count).length/rows.length*100)+'% · '+(mins?'平均 '+rate(timed)+' 尾/小时':'暂无计时数据')+'　查看复盘</summary><p>按记录计算，不合并同一天的多条日记。只用填了时长的 '+timed.length+' 条计算效率，共 '+mins+' 分钟，包含空军。样本少时仅供参考。</p>'+(mins?[['拟饵',r=>plan(r.s).B.name],['时段',r=>periods[r.s.period]],['水域',r=>r.spot],['天气',r=>r.skyLog||'未记录'],['水温',r=>r.tempLog?Math.floor(+r.tempLog/5)*5+' 至不足 '+(Math.floor(+r.tempLog/5)+1)*5+'℃':'未测'],['月份',r=>r.time.slice(0,7)]].map(([key,fn])=>'<h3>'+key+'</h3>'+groupBy(fn)).join(''):'')+'</details>'
}
act.offline=()=>{
 const p=plan(state);
 const card=(t,s)=>'<h2>'+esc(t)+'</h2><p>'+esc(s).replaceAll('\n','<br>')+'</p>';
 const doc='<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>一竿 · 离线攻略</title><style>body{font:17px/1.8 system-ui;color:#153c31;background:#f2f7f2;max-width:700px;margin:25px auto;padding:0 18px}h2{margin:24px 0 5px;font-size:1.18em}p,details{margin:6px 0;background:white;padding:12px;border-radius:12px;overflow-wrap:anywhere}summary{cursor:pointer;font-weight:bold}h1{font-size:1.65em}</style><h1>一竿 · '+p.title+'</h1>'+chinatime().slice(0,10)+' · '+esc(selectedSpot||districts[district][0])+card('当前装备',activeKit()?rigText(rig):desc(state))+card(p.spot,p.F.start+p.W[3]+p.seasonTip)+card(p.B.move,p.B.how+p.depthTip)+card('出发与撤离','离线卡不含动态预报。先查天气、开放状态和水情，遇雷雨或急涨水立即撤离。\n'+checklist.join('\n'))+'<h2>没口怎么调</h2>'+problems.map((n,i)=>'<details><summary>'+n+'</summary>'+card('调整顺序',troubleshoot(i,state).slice(0,3).join('\n'))+'</details>').join('')+'<h2>手法速查</h2>'+lessons.map(l=>'<details><summary>'+l[0]+'</summary>'+card(l[1],l[2])+'</details>').join('')+'</html>';
 const a=document.createElement('a');a.download='一竿-'+p.title+'-'+chinatime().slice(0,10)+'.html';a.href=URL.createObjectURL(new Blob([doc],{type:'text/html;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),12000)
};


