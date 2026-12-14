'use strict';
let wxPhase='',dayPick=0;
const sublink=(hash,ic,t)=>'<a href="#'+hash+'">'+icon(ic)+t+'</a>';
$('dock').innerHTML=[['explore','Compass','探索'],['trip','CalendarDays','计划'],['home','FishingRod','配钓'],['clinic','LifeBuoy','实战'],['more','Menu','更多']].map(v=>sublink(...v)).join('');
$('extraActions').innerHTML=sublink('clinic','LifeBuoy','鱼口诊断')+sublink('motion','Waves','手法演示')+sublink('gear','Backpack','我的装备')+button('offline',icon('Download')+'离线攻略');
pages.more=()=>{$('pages').innerHTML=head('我的路亚','装备、记录与常用工具')+'<div class="card panel more">'+[['book','BookOpen','路亚百科'],['spots','Map','水域地图'],['forecast','CloudSun','出钓预报'],['gear','Backpack','我的装备'],['diary','NotebookPen','作钓日记'],['plans','Bookmark','我的方案'],['fish','Fish','鱼种图鉴'],['lures','Worm','拟饵指南'],['motion','Waves','手法演示']].map(v=>sublink(...v)).join('')+new5()+myPlaces5()+button('offline',icon('Download')+'离线攻略')+button('storage',icon('Upload')+'本地备份')+button('rules',icon('ShieldCheck')+'垂钓规定')+button('check',icon('ListChecks')+'出发清单')+'</div>'};
function theme(dark){document.documentElement.classList.toggle('dark',dark);$('theme').innerHTML=icon(dark?'Sun':'Moon');$('theme').title=dark?'日间模式':'夜钓模式';$('theme').setAttribute('aria-label',$('theme').title);document.querySelector('meta[name="theme-color"]').content=dark?'#102922':'#07472f'}
act.theme=()=>{const d=!document.documentElement.classList.contains('dark');theme(d);save('dark',d)};
theme(read('dark',false));
const hydro=()=>'<div class="card panel hydro"><h2>'+icon('Waves')+'水情与上游预警</h2><div class="rainBox"><label>选择雨量对照区<select data-select="rainPeer">'+choices(rainPlaces.map(v=>v[0]),peerIndex())+'</select></label><div id="rainStatus" aria-live="polite">正在获取近 24 小时雨量…</div></div><p>微信搜索「广东水文」公众号 → 掌上水情 → 查询目的河段及上游雨量站、水文站。出发前和到岸后都要核对。</p><p>这里不提供实时水位或水库泄洪通知。遇雷声、急涨水或放水警报，立即撤到安全处。</p><div class="links">'+external('https://gd.people.com.cn/n2/2023/0810/c123932-40527044.html','掌上水情使用说明')+external('https://www.weather.com.cn/alarm/','气象预警')+button('rules','惠州垂钓规定','minor')+'</div></div>';
function analyzeDay(k){
 const {hourly:h,daily:d}=meteo,now=chinatime(),sun=d.sunrise[k],set=d.sunset[k];
 const hours=h.time.map((t,i)=>({i,t,clock:t.slice(-5),rain:h.precipitation_probability[i],wind:h.wind_speed_10m[i],dir:h.wind_direction_10m[i],code:h.weather_code[i],press:h.pressure_msl[i],temp:h.temperature_2m[i]})).filter(r=>r.t.startsWith(d.time[k]));
 let best,score=Infinity;
 const left=hours.filter(r=>r.t>=now.slice(0,13)&&r.t<set);
 const alarm=left.some(r=>r.code>=95),gale=left.some(r=>r.wind>=8);
 if(!alarm&&!gale)hours.forEach((r,i)=>{
  let b=hours[i+1],end=hours[i+2];
  if(!end||end.code>=95||r.t<now||r.t<sun||end.t>set||[b,end].some(q=>q.rain==null||q.rain>=50)||[r,b,end].some(q=>[q.wind,q.temp,q.code].some(v=>v==null)||q.wind>=6||q.temp>=35||q.code>=51))return;
  let s=b.rain+end.rain+5*(r.wind+b.wind)+Math.abs(r.temp-24)+((r.clock<'09:00'||r.clock>='16:00')?0:5);
  if(s<score){score=s;best=[r,b,end]}
 });
 const a=best?.[0],b=best?.[1],end=best?.[2];
 const reason=alarm?'白天有雷雨信号，暂停出钓。':gale?'白天有较强风，建议改期。':!left.length?'今天的日间时段已结束，看看明天。':!best?'没有筛到连续两小时的合适时段，请看逐时预报。':'时段降雨概率最高 '+Math.max(b.rain,end.rain)+'% · 风速最高 '+Math.max(a.wind,b.wind,end.wind).toFixed(1)+' m/s · 气压 '+Math.round(a.press)+' → '+Math.round(end.press)+' hPa';
 return {hours,best,reason,range:best?a.clock+'–'+end.clock:alarm||gale?'建议改期':'暂无窗口',sun:sun.slice(-5),set:set.slice(-5),date:d.time[k]}
}
const dayName=(s,i)=>(['今天','明天','后天'][i]||'周'+'日一二三四五六'[new Date(s+'T12:00:00+08:00').getUTCDay()]);
pages.forecast=()=>{
 const title=head('出钓预报','对比七天白天的风雨，挑一段适合到水边的时间。',split(button('city',icon('MapPin')+districts[district][0]+icon('ChevronDown'),'outline'),button('wxReload',icon('RefreshCw')+'刷新','outline')));
 const el=$('pages');
 if(!fresh(meteo)){el.innerHTML=title+'<div class="card empty"><h2>'+(wxPhase==='loading'?'正在获取区域预报…':'暂无有效预报')+'</h2><p>预报需要联网。若无法加载，请查看当地气象台信息。</p>'+external('https://www.weather.com.cn/','中国天气网')+'</div>'+hydro();rainStatus();return}
 const d=meteo.daily,days=d.time.map((s,k)=>analyzeDay(k)),r=days[dayPick],b=r.best;
 el.innerHTML=title+'<div class="week">'+days.map((x,i)=>button('wxDay','<b>'+dayName(x.date,i)+'</b><small>'+x.date.slice(5).replace('-','/')+'</small>'+icon(sky(d.weather_code[i])[1])+'<strong>'+Math.round(d.temperature_2m_min[i])+'–'+degree(d.temperature_2m_max[i])+'</strong><small>'+x.range+'</small>','card day'+(dayPick===i?' selected':''),i)).join('')+'</div>'+
 '<div class="forecastLayout"><div><div class="card wxsummary panel"><div>'+icon('CalendarDays')+' '+r.date+' · '+(b?'候选时段':'日间评估')+'</div><strong>'+r.range+'</strong><p>'+r.reason+'</p><p>'+icon('Sunrise')+' '+r.sun+'　'+icon('Sunset')+' '+r.set+'</p>'+(b?button('useWindow','按这个时段配钓'+icon('ArrowRight'),'outline'):'')+'</div>'+hydro()+
 '<div class="card panel"><h2>筛选依据</h2><p>只比较剩余日照内的整两小时，逐时降雨概率对应此前一小时。排除预报降水、降雨概率 ≥ 50%、风速 ≥ 6 m/s 或气温 ≥ 35°C 的小时。白天有雷雨或风速 ≥ 8 m/s 时不推荐。优先少雨、风小的组合。</p><p>这是行程筛选条件，不是安全保证或鱼口概率。气压为海平面气压。北京时间 '+meteo.current.time.replace('T',' ')+' · '+external('https://open-meteo.com/','Open-Meteo')+'</p></div></div>'+
 '<div class="card panel hours"><h2>'+icon('Clock')+r.date.slice(5)+' 逐时天气</h2><table><thead><tr><th>时间</th><th>天气</th><th>降雨</th><th>风 / m/s</th><th>hPa</th></tr></thead><tbody>'+r.hours.map(x=>'<tr class="'+(b&&x.t>=b[0].t&&x.t<b[2].t?'hit':'')+'"><td>'+x.clock+'</td><td>'+sky(x.code)[0]+' '+degree(x.temp)+'</td><td>'+x.rain+'%</td><td>'+dir(x.dir)+' '+Number(x.wind).toFixed(1)+'</td><td>'+Math.round(x.press)+'</td></tr>').join('')+'</tbody></table></div></div>';
 rainStatus();
 const rail=el.querySelector('.week'),day=rail.querySelector('.selected');rail.scrollLeft=day.offsetLeft-rail.offsetLeft-(rail.clientWidth-day.offsetWidth)/2;
};
act.wxDay=v=>{dayPick=+v;pages.forecast()};
act.wxReload=async()=>{wxPhase='loading';pages.forecast();await weather(true)};
act.useWindow=()=>{if(!fresh(meteo)){weather(true);return}let r=analyzeDay(dayPick);if(!r.best){pages.forecast();return}
 const hr=+r.best[0].clock.slice(0,2);
 setState({period:hr<9?0:hr>=16?2:1,season:Math.floor(((+r.date.slice(5,7)+9)%12)/3)},false);homeTo('conditions');say('已带入'+r.date.slice(5)+' '+r.range+' 对应的季节和时段')};
// 距离只按坪山区域中心估算，不标成驾驶里程。
const origin=[22.69,114.34];
function km(p){const rad=Math.PI/180,d=Math.sin((p.lat-origin[0])*rad/2)**2+Math.cos(origin[0]*rad)*Math.cos(p.lat*rad)*Math.sin((p.lng-origin[1])*rad/2)**2;return (12742*Math.asin(Math.sqrt(Math.min(1,d)))).toFixed(1)+' km'}
const sat=p=>'https://www.google.com/maps/@?api=1&map_action=map&center='+p.lat+','+p.lng+'&zoom=16&basemap=satellite';
const driving=p=>'https://uri.amap.com/navigation?from=114.34,22.69,坪山&to='+p.lng+','+p.lat+',目的地区域&mode=car&coordinate=wgs84&src=yigan&callnative=1';
function readCenter(){let p=map.getCenter();$('mapRead').innerHTML='<small>坪山直线约 '+km(p)+'</small>'+external(sat(p),'卫星图')+external(driving(p),'高德路线')}
function spotTools(p,i){
 const here=diary.filter(r=>r.spot===p.name).sort((a,b)=>b.time.localeCompare(a.time)),species=Array.from(new Set(here.filter(r=>r.count>0).map(r=>fishes[r.s.fish].name)));
 return (p.type===2?'<p>'+esc([p.access,p.walk&&'步行 '+p.walk+' 分钟',p.parking&&'停车：'+p.parking,p.checked&&'核对于 '+p.checked].filter(Boolean).join(' · '))+'</p>':'')+(here.length?'<p>日记 '+here.length+' 条 · 最近 '+esc(here[0].time.slice(0,10))+(species.length?' · 已钓获 '+species.join('、'):'')+'</p>':'')+'<div class="links">'+external(sat(p),'卫星图')+external(driving(p),'坪山出发')+button('siteWx','查看雨量与预报','minor',i)+(p.type===2?button('editSpot','编辑钓点','minor',i):'')+'</div>'
}
function mapSearch(){return '<form id="findwater" class="searchbar">'+icon('Search')+'<input id="riverQ" placeholder="搜索河流、区域或私人标点" aria-label="搜索水域" maxlength="45" list="riverList"><datalist id="riverList">'+allSpots().map(p=>'<option value="'+esc(p.name)+'"></option>').join('')+'</datalist><button type="submit" class="primary compact">查找</button></form><div id="riverFound"></div>'}
document.addEventListener('submit',e=>{
 if(e.target.id!=='findwater')return;e.preventDefault();
 const q=$('riverQ').value.trim(),matches=allSpots().map((p,i)=>({p,i})).filter(({p})=>(p.name+p.info+districts[p.city][0]).includes(q));
 $('riverFound').innerHTML='<div class="links">'+matches.map(({p,i})=>button('goSpot',icon('MapPin')+esc(p.name),'outline',i)).join('')+(!matches.length?'站内暂无匹配。':'')+(q?external(amap(q),'高德搜索「'+esc(q)+'」'):'')+'</div>';
});
act.goSpot=v=>{mapMode=allSpots()[v].type;selected=+v;mapPage();act.zoom(+v)};
const accessTypes=['开放待核实','现场允许 · 免费','现场允许 · 收费','暂时封闭','禁止垂钓'];
function noteFields(p){return '<div class="formGrid"><label>现场情况<select name="access">'+accessTypes.map(t=>'<option '+(t===p.access?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label>最近核对<input name="checked" type="date" max="'+chinatime().slice(0,10)+'" value="'+esc(p.checked)+'"></label><label>停车位置<input name="parking" maxlength="60" value="'+esc(p.parking)+'"></label><label>步行分钟<input type="number" min="0" max="999" name="walk" value="'+esc(p.walk)+'"></label></div>'}
const readNote=f=>Object.fromEntries(['access','checked','parking','walk'].map(k=>[k,f.get(k)]));
act.editSpot=v=>{
 const p=allSpots()[v];
 openPanel('编辑岸况','<form id="editShore"><b>'+esc(p.name)+'</b>'+noteFields(p)+'<label>岸边观察<textarea maxlength="280" name="notes">'+esc(p.desc)+'</textarea></label><button class="primary">保存修改</button></form>');
 $('editShore').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),next=marks.map(m=>m===p?{...m,...readNote(f),desc:f.get('notes').trim()}:m);
 if(!save('marks',next)){say('空间不足');return}marks=next;modal.close();displaySites()}
};
const takeSite=act.useSite;
act.useSite=v=>{const p=allSpots()[v];if(accessTypes.indexOf(p.access)>=3){say('标点已标为封闭或禁钓，请换水域');return}takeSite(v)};

const rainPlaces=[...districts,['河源 · 源城',23.734,114.696],['惠州 · 横沥',23.17,114.62]];
const peerIndex=()=>{const saved=read('peer'+district,null);return range(saved,rainPlaces.length)&&saved!==district?saved:(district===0||district===2?10:0)};
change.rainPeer=i=>{if(i!==district)save('peer'+district,i);rainStatus()};
act.siteWx=v=>{const p=allSpots()[v];dayPick=0;if(district!==p.city)locateDistrict(p.city);location.hash='forecast'};
let rains=new Map(),rainReq=0;
async function rainAt(i){
 const [n,y,x]=rainPlaces[i],hour=chinatime().slice(0,13)+':00',key=i+hour;
 if(rains.has(key))return rains.get(key);
 const task=(async()=>{
   const c=new AbortController(),id=setTimeout(()=>c.abort(),10000);
   try{
    let url='https://api.open-meteo.com/v1/forecast?'+new URLSearchParams({latitude:y,longitude:x,past_days:1,forecast_days:2,timezone:'Asia/Shanghai',hourly:'precipitation'});
    const res=await fetch(url,{signal:c.signal,credentials:'omit'});
    if(!res.ok)throw Error();
    let h=(await res.json()).hourly,end=h.time.indexOf(hour)+1;
    if(end<24||end+12>h.time.length)throw Error();
    const mm=ar=>ar.every(Number.isFinite)?ar.reduce((a,b)=>a+b,0).toFixed(1)+' mm':'—';
    return [n,mm(h.precipitation.slice(end-24,end)),mm(h.precipitation.slice(end,end+12))]
   }finally{clearTimeout(id)}
 })();
 rains.set(key,task);
 try{return await task}catch(e){rains.delete(key);throw e}
}
async function rainStatus(){
 const el=$('rainStatus'),request=++rainReq;if(!el)return;
 const select=document.querySelector('[data-select=rainPeer]');
 select.options[district].disabled=true;select.value=peerIndex();
 const indexes=[district,peerIndex()];el.textContent='正在获取雨量…';
 const result=await Promise.allSettled(indexes.map(rainAt));if(!el.isConnected||request!==rainReq)return;
 el.innerHTML='<table><thead><tr><th>参考区</th><th>过去 24h</th><th>未来 12h</th></tr></thead><tbody>'+result.map((r,i)=>'<tr>'+(r.status==='fulfilled'?r.value:[rainPlaces[indexes[i]][0],'暂无数据','—']).map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table><small>截至 '+chinatime().slice(5,13).replace('T',' ')+':00 · Open-Meteo 区域模型估算，与上方所选日期无关。对照区不一定在上游，不能据此判断河水是否安全。</small>'+(result.some(r=>r.status==='rejected')?button('retryRain','重试雨量','minor'):'')
}
act.retryRain=rainStatus;
