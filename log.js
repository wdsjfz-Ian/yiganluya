'use strict';
let diary=read('diary',[]),reportFilter=-1;

function diaryPage(){
 let rows=diary.map((r,i)=>({...r,i})).filter(r=>reportFilter===-1||reportFilter===r.s.fish).sort((a,b)=>b.time.localeCompare(a.time));
 const count=rows.reduce((n,r)=>n+r.count,0),good=rows.filter(r=>r.count>0).length,biggest=Math.max(0,...rows.map(r=>+r.size||0));
 const rank=baits.map(b=>({name:b.name,c:rows.filter(r=>plan(r.s).selected===b.id).reduce((n,r)=>n+r.count,0)})).sort((a,b)=>b.c-a.c);
 $('pages').innerHTML=head('作钓日记','记下水情、拟饵和鱼口，空军也值得记录。每条记录对应一套搭配。',button('newlog',icon('Plus')+'记一笔','primary compact'))+
 nav4(myPlaces5()+new5()+sublink('report','ChartColumn','年度鱼获与费用')+button('storage',icon('Cloud')+'数据与本地备份'))+split('<h2>'+icon('NotebookPen')+'我的鱼获</h2>',sel('logfilter','目标鱼',['全部鱼种',...fishes.map(f=>f.name)],reportFilter+1))+
 '<div class="stats card">'+[['作钓记录',rows.length+' 条'],['合计鱼获',count+' 尾'],['有收获的记录',good+' 条'],['最长鱼获',biggest?biggest+' cm':'—'],['累计鱼获最多的饵',count?rank[0].name:'—']].map(([l,v])=>'<div><small>'+l+'</small><b>'+v+'</b></div>').join('')+'</div>'+
 summary(rows)+(rows.length?'<div class="savedlist">'+rows.map(r=>{
 const p=plan(r.s);
 return '<article class="card saveditem entrylog">'+(r.photo?button('photo','<img alt="查看鱼获照片" src="'+r.photo+'">','photobtn',r.i):'<img src="'+p.F.pic+'" alt="">')+'<div><h2>'+p.F.name+' · '+(r.count?r.count+' 尾':'空军')+(r.size?' · '+r.size+' cm':'')+'</h2><p>'+esc(r.time.replace('T',' '))+' · '+esc(r.spot)+'</p><p>'+p.W[0]+' · '+p.B.name+(r.grams?' '+esc(r.grams)+' g':'')+' · '+colors[r.s.color]+' · '+depths[r.s.depth]+'</p><p>'+esc([r.skyLog,r.tempLog?'水温 '+r.tempLog+'℃':'',r.minutes?r.minutes+' 分钟':'',r.kit?r.kit.name:'',r.note].filter(Boolean).join(' · '))+'</p></div><div class="actions">'+button('again','复用搭配','outline',r.i)+button('edit','编辑','outline',r.i)+button('deleteLog','删除','minor',r.i)+'</div></article>'}).join('')+'</div>':
 '<div class="card empty"><h2>还没有这类记录</h2><p>从首页配好装备再记一笔，日记会自动带入当前搭配。</p>'+button('newlog','添加记录','outline')+'</div>')+
 '<p class="fineprint">统计仅来自本机日记，按记录条数计算。日记显示实填总饵重，未关联装备的记录在复用时重新给出参考克数。同一趟如记了多种拟饵，请分别填写各自的鱼获数。</p>';
}
pages.diary=diaryPage;change.logfilter=i=>{reportFilter=i-1;diaryPage()};
act.photo=i=>openPanel('我的鱼获','<img class="logphoto" alt="鱼获" src="'+diary[i].photo+'">');
act.again=i=>{const r=diary[i];locateDistrict(r.city,r.spot);setState(r.s,false,true);homeTo('result')};
act.deleteLog=i=>confirmAction('删除这条作钓记录？',()=>{if(save('diary',diary.filter((_,j)=>j!==+i)))diary.splice(+i,1);diaryPage()});
async function thumbnail(file){
 const bmp=await createImageBitmap(file);
 const k=Math.min(1,780/Math.max(bmp.width,bmp.height)),canvas=document.createElement('canvas');
 canvas.width=Math.max(1,Math.round(bmp.width*k));canvas.height=Math.max(1,Math.round(bmp.height*k));canvas.getContext('2d').drawImage(bmp,0,0,canvas.width,canvas.height);
 bmp.close();return canvas.toDataURL('image/jpeg',.74)
}
act.newlog=()=>logForm(-1);act.edit=v=>logForm(+v);
function logForm(i){
 const editing=i>=0, r=editing?diary[i]:{s:{...state},time:chinatime(),spot:selectedSpot||districts[district][0],city:district,count:0,size:'',kit:activeKit()?rig:null,grams:activeKit()?String(rig.w):'',note:'',photo:''};
 let s={...r.s},photo=r.photo,custom=r.kit||null;
 const defaultChoose=(l,key,vals,v)=>'<label>'+l+'<select name="'+key+'">'+choices(vals,v)+'</select></label>';
 openPanel(editing?'编辑日记':'记录作钓','<form id="logForm"><label>日期与时间（北京时间）<input name="time" type="datetime-local" required max="'+chinatime()+'" value="'+r.time+'"></label><label>钓点<input name="spot" required maxlength="65" value="'+esc(r.spot)+'" placeholder="输入自己的钓点名"></label>'+
 '<div class="formGrid">'+defaultChoose('目标鱼','fish',fishes.map(f=>f.name),s.fish)+defaultChoose('水域','water',waters.map(v=>v[0]),s.water)+
 defaultChoose('水色','color',colors,s.color)+defaultChoose('水深','depth',depths,s.depth)+
 '<label>实际拟饵<select name="bait"></select></label>'+defaultChoose('竿轮组合','rod',tackle.map(t=>t.title),tackle.indexOf(plan(s).R))+
 '</div><p class="hint" id="loginfo"></p><div class="formGrid"><label>钓获（尾）<input name="count" required type="number" min="0" max="9999" value="'+r.count+'"></label><label>最长（cm，可选）<input name="size" type="number" min="0.1" max="500" step=".1" value="'+esc(r.size)+'"></label></div>'+
 '<div class="formGrid"><label>本组总鱼重（g）<input type="number" name="catchWeight" min="1" max="9999999" value="'+esc(r.catchWeight)+'" placeholder="未称留空"></label><label>同日行程名（选填）<input name="outing" maxlength="35" value="'+esc(r.outing)+'" placeholder="默认按钓点分组"></label></div><div class="formGrid"><label>实际天气<select name="skyLog">'+['','晴','多云','阴','小雨','阵雨','其他'].map(t=>'<option value="'+t+'" '+(r.skyLog===t?'selected':'')+'>'+(t||'未记录')+'</option>').join('')+'</select></label><label>实测水温（℃）<input type="number" name="tempLog" min="-3" max="50" step="0.1" placeholder="未测留空" value="'+esc(r.tempLog)+'"></label></div><label>本组作钓时长（分钟，可选）<input type="number" min="1" max="1440" name="minutes" value="'+esc(r.minutes)+'" placeholder="按这套饵实际使用的分钟数填写"></label><label>实际总饵重（g，可选，含钩和配重）<input name="grams" type="number" min="0.01" max="500" step="0.01" placeholder="例如：2.5" value="'+esc(r.grams||'')+'"></label><label>备注<textarea name="note" maxlength="800" placeholder="落点、收线速度、风向、跟口和跑鱼情况…">'+esc(r.note)+'</textarea></label>'+
 '<label>鱼获照片（可选，保存在本机）<input type="file" accept="image/*" name="photo"></label><div id="imagePreview"></div><button type="submit" class="primary">保存日记</button></form>');
 const form=$('logForm'),el=form.elements, info=()=>{$('loginfo').textContent=custom?'已带入 '+rigText(custom)+'。改鱼种、水域、拟饵、竿轮或重量后解除关联。':'配钓参考 · '+plan(s).label+' · '+plan(s).line};
 const options=()=>{el.bait.innerHTML=fishes[s.fish].lures.map(j=>'<option value="'+j+'" '+(plan(s).selected===j?'selected':'')+'>'+baits[j].name+'</option>').join('');el.rod.value=tackle.indexOf(plan(s).R);info()};
 options();
 if(custom){
  el.rod.add(new Option(custom.rod,'own'));el.rod.value='own';
  el.grams.oninput=()=>{if(custom){custom=null;el.rod.querySelector('[value=own]')?.remove();el.rod.value=tackle.indexOf(plan(s).R);info()}}
 }
 const preview=()=>{$('imagePreview').innerHTML=photo?'<img src="'+photo+'" alt="鱼获照片预览"><button type="button" class="minor" id="unpic">移除照片</button>':'';if(photo)$('unpic').onclick=()=>{photo='';el.photo.value='';preview()}};
 preview();
 for(const k of ['fish','water','bait','rod','color','depth'])el[k].onchange=()=>{
  if(['fish','water','bait','rod'].includes(k)){
   if(custom&&k==='rod'&&el.rod.value==='own')return;
   custom=null;el.rod.querySelector('[value=own]')?.remove();
   if(k==='bait'||k==='fish'||k==='water')el.grams.value='';
   if(k==='bait'&&s.rod===null)el.rod.value=tackle.indexOf(plan(s).R);
  }
  s[k]=+el[k].value;
  if(k==='fish'||k==='water'){
   if(fishes[s.fish].sea!==(s.water>=4)){
    if(k==='fish')el.water.value=s.water=fishes[s.fish].sea?4:0;
    else el.fish.value=s.fish=s.water>=4?7:0
   }
   if(s.water!==r.s.water&&el.spot.value===r.spot&&r.spot!==districts[r.city][0])el.spot.value='';
   s.bait=null;s.rod=null;options()
  }else info()
 };
 el.photo.onchange=async()=>{
  const file=el.photo.files[0];if(!file)return;
  const submit=form.querySelector('[type=submit]');submit.disabled=true;
  try{photo=await thumbnail(file);preview()}catch{say('图片读取失败，请用 JPG 或 PNG');el.photo.value=''}finally{submit.disabled=false}
 };
 form.onsubmit=e=>{
  e.preventDefault();
  const count=+el.count.value,spot=el.spot.value.trim();
  if(!spot){say('请填写钓点名称');return}
  if(!count&&(el.size.value||el.catchWeight.value)){say('空军记录无需填写长度和鱼重');return}
  const dt=el.time.value,hr=+dt.slice(11,13);
  const rec={uid:r.uid||(editing?oldId5(r):stamp5()),modified:Date.now(),placeId:spot===r.spot&&r.placeId?r.placeId:marks.find(m=>m.name===spot)?pinKey(marks.find(m=>m.name===spot)):undefined,outing:el.outing.value.trim(),catchWeight:el.catchWeight.value,s:{...s,period:hr>=5&&hr<9?0:hr>=9&&hr<17?1:hr>=17&&hr<20?2:3,season:Math.floor(((+dt.slice(5,7)+9)%12)/3),rod:custom?null:+el.rod.value,bait:+el.bait.value},skyLog:el.skyLog.value,tempLog:el.tempLog.value,minutes:el.minutes.value,kit:custom,city:r.city,spot,time:dt,count,size:el.size.value,grams:el.grams.value,note:el.note.value.trim(),photo};
  const next=diary.slice();if(editing)next[i]=rec;else next.unshift(rec);
  if(!save('diary',next)){say('存储空间不足，请移除照片或备份后清理');return}
  diary=next;modal.close();reportFilter=-1;
  if(current==='diary')diaryPage();else location.hash='diary';say('日记已保存')
 }
}
act.storage=()=>{
 openPanel('数据与本地备份','<p>数据只保存在当前浏览器。换设备、换网址或清理缓存前，请先导出文件。备份含个人钓点和照片，请勿上传到公开仓库。</p>'+button('backup',icon('Download')+'导出路亚数据','primary')+
 '<label class="import">从备份合并数据<input id="loadData" type="file" accept=".json,application/json"></label>');
 $('loadData').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  try{
   if(file.size>12000000)throw 0;
   const data=JSON.parse(await file.text());
   const validStr=(x,n=1024)=>typeof x==='string'&&x.length<=n;
   if(!(data.kits||[]).every(kitOK)||data.version!=='yigan-lure-1'||!data.plans.every(p=>isPlan(p.s)&&rigOK(p.kit)&&range(p.location,districts.length)&&validStr(p.area))||
   !validExtra4(data)||!data.diary.every(r=>(r.outing===undefined||validStr(r.outing,35))&&(r.catchWeight===undefined||validStr(r.catchWeight,16)&&(!r.catchWeight||+r.catchWeight>0&&+r.catchWeight<=9999999))&&isPlan(r.s)&&rigOK(r.kit)&&(!r.skyLog||validStr(r.skyLog,10))&&(!r.tempLog||validStr(r.tempLog,8)&&+r.tempLog>=-3&&+r.tempLog<=50)&&(!r.minutes||validStr(r.minutes,4)&&Number.isInteger(+r.minutes)&&+r.minutes>0&&+r.minutes<=1440)&&range(r.city,districts.length)&&validStr(r.spot)&&validStr(r.note)&&Number.isInteger(r.count)&&r.count>=0&&validStr(r.time,16)&&/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(r.time)&&(r.grams===undefined||r.grams===''||(validStr(r.grams,16)&&+r.grams>0&&+r.grams<=500))&&validStr(r.size,16)&&(!r.size||Number(r.size)>0)&&typeof r.photo==='string'&&(r.photo===''||/^data:image\/jpeg;base64,[\w+/=]+$/.test(r.photo)))||
   !data.marks.every(m=>m.type===2&&range(m.city,districts.length)&&range(m.water,waters.length)&&validStr(m.name,50)&&validStr(m.info)&&validStr(m.desc)&&!m.src&&checkMark5(m)))throw 0;
   const merge=(a,b)=>[...new Set([...a,...b].map(v=>JSON.stringify(v)))].map(s=>JSON.parse(s));
   const gear=merge(kits,data.kits||[]),p=merge(plans,data.plans),m=mergeRec5(marks,data.marks,pinKey),d=mergeRec5(diary,data.diary,r=>r.uid||oldId5(r));
   if(!save('kits',gear)||!save('diary',d)||!save('plans',p)||!save('marks',m)||!merge4(data,merge)){save('diary',diary);save('plans',plans);save('marks',marks);save('kits',kits);say('空间不足，未导入');return}
   kits=gear;plans=p;diary=d;marks=m;renderSave();route();say('导入完成，钓点和日记已去重')
  }catch{say('文件格式不匹配，请选择一竿导出的备份')}
 }
};
act.backup=()=>{
 const url=URL.createObjectURL(new Blob([JSON.stringify(snapshot4())],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='一竿路亚备份-'+chinatime().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),15000)
};

