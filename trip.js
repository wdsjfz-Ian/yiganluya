'use strict';
const districts=[['惠州 · 惠城',23.083,114.382],['惠州 · 惠阳',22.79,114.456],['惠州 · 博罗',23.176,114.285],['惠州 · 惠东',22.985,114.72],['惠州 · 龙门',23.73,114.25],['惠州 · 大亚湾',22.71,114.53],['深圳 · 坪山',22.69,114.34],['深圳 · 大鹏',22.59,114.48],['惠东 · 巽寮湾',22.68,114.74],['惠州 · 仲恺',23.012,114.326]];
let district=read('city',0);if(!districts[district])district=0;
let selectedSpot=read('place',''),meteo=null,req=0;
const chinatime=()=>new Date(Date.now()+28800000).toISOString().slice(0,16);
const degree=n=>Math.round(n)+'°C';
const dir=d=>['北','东北','东','东南','南','西南','西','西北'][Math.round(d/45)%8]+'风';
function sky(code){
 if(code>=95)return ['雷雨','CloudLightning'];
 if(code===0)return ['晴','Sun'];
 if(code<3)return ['多云','CloudSun'];
 if(code===3)return ['阴','Cloud'];
 if(code<50)return ['雾','CloudFog'];
 if(code>=71&&code<=77||code>84)return ['雪','Snowflake'];
 return [code>=80?'阵雨':code<60?'毛雨':'雨','CloudRain'];
}
function weatherUI(mode=''){
 wxPhase=mode;weather4(); if(current==='forecast')pages.forecast();
 const D=districts[district],c=meteo?.current,y=meteo?.daily;
 const brief=c?[[sky(c.weather_code)[1],sky(c.weather_code)[0]+' '+degree(c.temperature_2m)],['Wind',dir(c.wind_direction_10m)+' '+c.wind_speed_10m+' m/s'],['Gauge',Math.round(c.pressure_msl)+' hPa'],['Sunset','日落 '+y.sunset[0].slice(-5)]].map(([i,t])=>'<span>'+icon(i)+t+'</span>').join(''):'<span class="wxMsg">'+(mode==='loading'?'正在获取当地预报…':'暂时没有天气数据')+'</span>';
 $('weather').innerHTML=button('city',icon('MapPin')+D[0]+icon('ChevronDown'),'city')+brief+button(c?'forecast':'refresh',(c?'逐时天气':mode==='loading'?'天气详情':'重试')+icon(c?'ChevronRight':'RefreshCw'),'forecast');
 let risk=c&&((c.weather_code>=95||c.wind_speed_10m>=8||c.precipitation>=5)?'风雨风险较高，建议暂停作钓，核对当地气象预警。':meteo.hourly.time.some((t,i)=>t>=chinatime().slice(0,13)&&t<=new Date(Date.now()+11*36e5).toISOString().slice(0,16)&&meteo.hourly.weather_code[i]>=95)?'未来三小时预报有雷雨，请暂停户外抛竿。':'');
 $('alert').hidden=!selectedSpot&&!risk;
 $('alert').innerHTML=(selectedSpot?'<span>'+icon('MapPin')+esc(selectedSpot)+' · 区域预报 '+button('detach','取消关联','minor')+'</span>':'')+(risk?'<span>'+icon('TriangleAlert')+risk+'</span>':'');
}
function fresh(x){return x?.current&&x.current.time.slice(0,10)===chinatime().slice(0,10)&&Math.abs(Date.now()-Date.parse(x.current.time+'+08:00'))<7200000&&x.daily?.sunset?.[0]&&x.hourly?.time?.length>=168&&x.daily.time?.length===7}
async function weather(force=false){
 const r=++req,D=districts[district],cache=read('weather'+district,null);
 meteo=fresh(cache)?cache:null;
 if(!force&&meteo&&Date.now()-cache.loaded<900000){weatherUI();return}
 weatherUI('loading');
 let controller=new AbortController(),handle=setTimeout(()=>controller.abort(),11000);
 try{
 const q=new URLSearchParams({latitude:D[1],longitude:D[2],current:'temperature_2m,wind_speed_10m,wind_direction_10m,weather_code,pressure_msl,precipitation',hourly:'temperature_2m,precipitation_probability,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl',daily:'sunrise,sunset,temperature_2m_max,temperature_2m_min,weather_code',timezone:'Asia/Shanghai',wind_speed_unit:'ms',forecast_days:7});
 const res=await fetch('https://api.open-meteo.com/v1/forecast?'+q,{signal:controller.signal,credentials:'omit'});
 const j=await res.json();if(!res.ok||!fresh(j))throw Error('weather');
 if(req!==r)return;
 meteo={...j,loaded:Date.now()};save('weather'+district,meteo);weatherUI();if(force)say('天气已更新')
 }catch{if(req===r){weatherUI();if(force)say(meteo?'更新失败，显示上次预报':'无法获取预报，请检查网络或稍后重试')}}finally{clearTimeout(handle)}
}
function locateDistrict(i,name=''){
 district=districts[i]?+i:0;selectedSpot=name;save('city',district);save('place',name);weather()
}
act.detach=()=>{selectedSpot='';save('place','');weatherUI();renderSave()};
act.refresh=()=>weather(true);
act.city=()=>openPanel('选择天气区域','<p>选择出钓目的地。天气取区域参考点，山谷、沿海和具体钓位可能不同。</p>'+list(districts.map(([n],i)=>pick('district',i,'',n,'',i===district)).join('')));
act.district=v=>{modal.close();if(+v!==district){dayPick=0;locateDistrict(+v)}renderSave()};
act.forecast=()=>{
 if(!meteo||!fresh(meteo)){weather(true);return}
 const {daily:d,hourly:h,current:c}=meteo;
 let rows=h.time.map((t,i)=>({t,i})).filter(({t})=>t>=chinatime().slice(0,13)).slice(0,24);
 openPanel(districts[district][0]+' · 逐时天气','<p>北京时间 '+c.time.replace('T',' ')+' · 区域模型预报</p><div class="daily">'+d.time.slice(0,3).map((t,i)=>'<div><b>'+['今天','明天','后天'][i]+' · '+sky(d.weather_code[i])[0]+'</b><p>'+Math.round(d.temperature_2m_min[i])+'–'+degree(d.temperature_2m_max[i])+'</p><small>日出 '+d.sunrise[i].slice(-5)+'<br>日落 '+d.sunset[i].slice(-5)+'</small></div>').join('')+'</div>'+
 hint('风速单位 m/s，气压为海平面气压 hPa。气温不等于水温，不能只靠气压判断鱼口。雷雨、突涨水或上游放水时不要下竿。')+
 '<table><thead><tr><th>时间</th><th>天气</th><th>降水</th><th>风向风速</th><th>气压</th></tr></thead><tbody>'+rows.map(({t,i})=>'<tr><td>'+(t.endsWith('00:00')?'次日 ':'')+t.slice(-5)+'</td><td>'+sky(h.weather_code[i])[0]+' '+degree(h.temperature_2m[i])+'</td><td>'+h.precipitation_probability[i]+'%</td><td>'+dir(h.wind_direction_10m[i])+' '+h.wind_speed_10m[i]+'</td><td>'+Math.round(h.pressure_msl[i])+'</td></tr>').join('')+'</tbody></table>'+
 '<a href="#forecast" class="intext">查看七天出钓预报和水情</a>'+split(external('https://open-meteo.com/','天气数据 · Open-Meteo'),button('retry',icon('RefreshCw')+'刷新','outline')))
};
act.retry=async()=>{modal.close();await weather(true);if(meteo&&!modal.open)act.forecast()};
setInterval(()=>{if(!document.hidden&&['home','forecast'].includes(current))weather()},900000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&['home','forecast'].includes(current))weather()});
const notice='https://static.nfnews.com/content/202508/08/c11600682.html?enterColumnId=0';
const inland='https://www.hzzk.gov.cn/zzgxqzdlyxxgk/xczxxxgk/gzdt/content/post_5726046.html';
const zoneLaw='https://zsepb.zs.gov.cn/gkmlpt/content/2/2641/post_2641886.html';
const atlasRoot='https://media.nfnews.com/media-nfh/image/202508/08/';
const zonePics=['8a34302bd3da4fb7b0f7ba6b8e10a4c6','c926a6989d48493a804e1b4cab8e2d6d','1f39d114b88e4b5ba51066d5a75e6654'];
// 地图以附近桥梁、河湾及道路对应的区域居中，不作边界或导航坐标。
const official=[
 ['惠博大道垂钓区',23.1197,114.3950,'850 米','东江','沿岸找缓水与主流相接的位置。先看岸线标识，避开城市道路。'],
 ['沿江路垂钓区',23.1114,114.4285,'合计 500 米','东江','范围图中是两段分开的岸线，中间的空档不要当成开放区。'],
 ['惠沙堤二路垂钓区',23.0683,114.4436,'540 米','西枝江','沿弯道观察小鱼散开的水面。注意步道行人和身后的抛竿空间。']
].map(([name,lat,lng,len,r,desc],i)=>({name,lat,lng,desc,info:r+' · '+len,src:atlasRoot+zonePics[i]+'.png',city:0,water:0,type:0}));
const explore=[
 {name:'增江 · 龙门段',info:'龙门 · 山区河段',city:4,water:0,lat:23.727,lng:114.25,desc:'龙城、龙华、麻榨一带可先查河道地形。找马口时优先看支流的砂砾浅滩和潭口。避开施工和水源保护范围。',src:'https://www.longmen.gov.cn/lmxrmzfmhwz/zwgk/gzwj/tzgg/content/mpost_5437611.html'},
 {name:'西枝江 · 惠东段',info:'惠东 · 江河',city:3,water:0,lat:22.989,lng:114.72,desc:'先在地图上看河湾与支流汇入口，到场再辨认清浑交界和缓流滩。水闸、桥面、取水口不作为落点。',src:'https://www.huidong.gov.cn/hdxwz/zjhd/content/mpost_5174006.html'},
 {name:'东江 · 博罗段',info:'博罗 · 江河',city:2,water:0,lat:23.161,lng:114.28,desc:'先看主河道弯位和支流口外侧，小鱼群被追散时才考虑用沉水铅笔横搜。避开航道、渡口、水源保护区。',src:inland}
].map(p=>({...p,type:1}));
act.rules=()=>openPanel('惠州垂钓规定',
 part('惠城中心区 · 先确认岸段','惠城府〔2025〕65 号自 2025 年 8 月 24 日施行，有效期三年。东江中信大桥至京九铁路东江特大桥、西枝江东新桥至三环路桥、新开河全段和金山湖属于严管区。区内仅在划定垂钓区作钓。')+
 '<div class="links">'+external(notice,'通告原文及划区图')+external(atlasRoot+'e586bfeba7694854997d62ff18bade49.png','严管区原图')+'</div>'+
 part('区内也有限制','不得占道、在桥面或输电线下作钓；不得使用有毒有害饵料、搭棚、破坏设施、遗留垃圾或捕捉国家重点保护水生野生动物。')+part('春季禁渔和禁钓分开查','惠州 2026 年珠江水域春季禁渔期为 3 月 1 日至 6 月 30 日。该通知对娱乐性垂钓作了区分，仍须遵守所在岸段的禁钓与用钩规定。其他年份请查当年公告。')+
 '<div class="links">'+external(inland,'2026 年禁渔说明')+'</div>'+
 part('潼湖国家湿地公园','未经许可禁止垂钓。'+external('https://www.hzzk.gov.cn/bmpd/thgjsdgyghzx/tzgg/content/post_5761218.html','查看公示'))+part('水源保护与现场安全','饮用水水源一级保护区禁止垂钓。不要在桥面、输电线下、泄洪区抛投。出行前确认临时封闭、拟饵钩数、是否允许路亚及留鱼限制。')+
 '<div class="links">'+external(zoneLaw,'广东省水污染防治条例')+'</div>'+
 hint('当地管理要求或现场标牌更严格时，以更严格的为准。不确定时先拨惠州 0752-12345 咨询。'));
let marks=read('marks',[]),map,layer,selected=0,mapMode=0,navspot=null;
const allSpots=()=>[...official,...explore,...marks.filter(validCoord)];
const amap=n=>'https://uri.amap.com/search?keyword='+encodeURIComponent(n)+'&city=惠州&view=map&src=yigan&callnative=1';
function destroyMap(){if(map){map.remove();map=null;layer=null;navspot=null}}
function mapPage(){
 destroyMap();const items=allSpots();
 $('pages').innerHTML=head('水域地图','深圳出发，先查惠州水域范围，再找安全的岸边落点。',sublink('explore','Compass','探索全部水域'))+
 nav4(new5()+myPlaces5()+button('rules','垂钓规定'))+mapSearch()+'<div class="mapLayout"><div class="card mapBox"><div id="geo" aria-label="惠州水域交互地图"></div><div id="geoNote" hidden></div>'+
 '<div class="maptools">'+split(button('gps',icon('LocateFixed')+'我的位置','minor'),button('addMark',icon('MapPin')+'保存地图中心','outline'))+
 '<div id="mapRead"></div><p>移动或点击地图选点，十字中心为待标记位置。地图只供概览，不表示可抛竿边界。</p></div></div>'+
 '<div class="card spotList">'+filterButtons('mode',['公告垂钓区','查水域','我的标点'],mapMode)+'<div id="siteList"></div></div></div>'+
 '<div class="card mapnotes">'+split('<h2>从地图到岸边</h2>',external(notice,'核对通告及附图'))+'<p>三处垂钓区来自惠城府〔2025〕65 号，图标为附近区域，实际位置请用通告中的红线和现场界牌核对。其余水域只供查地形，未确认开放或具体鱼种。里程为坪山区域参考点出发的直线距离。导航及卫星图会向对应地图服务传递所选坐标，路线与开放情况请现场核对。</p></div>';
 if(typeof L!=='undefined'){
 const shown=items.filter(p=>p.type===mapMode);
 map=L.map('geo',{scrollWheelZoom:false,zoomControl:false,attributionControl:true});
 if(shown.length)map.fitBounds(shown.map(p=>[p.lat,p.lng]),{paddingTopLeft:[38,91],paddingBottomRight:[38,36],maxZoom:mapMode===0?13:mapMode===1?11:16});
 else map.setView([districts[district][1],districts[district][2]],11);
 L.control.zoom({position:'topright'}).addTo(map);
 const g=map,tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'});
 let success=0,errors=0;
 tiles.on('tileload',()=>{success++;if(g===map)$('geoNote').hidden=true});
 tiles.on('tileerror',()=>{if(!success&&g===map&&++errors>2){$('geoNote').hidden=false;$('geoNote').textContent='底图未加载，请直接查看岸段范围图或高德地图。'}});
 tiles.addTo(map);layer=L.layerGroup().addTo(map);map.on('click',e=>map.panTo(e.latlng));
 }else $('geo').textContent='当前地图组件未加载，可在列表中查阅通告附图。';
 displaySites();if(map){map.on('moveend',readCenter);readCenter()}
}
function displaySites(){
 const items=allSpots();
 const labels=['公告划定','开放待核实','个人记录'];
 const description=['仅限公告图中红线岸段。请另查当天是否允许路亚。','以下仅供了解地形，并未核实可钓范围或鱼情。','这里只列已填坐标的个人点，全部记录请看「我的钓点」。请自行核实进入权限与垂钓要求。'];
 $('siteList').innerHTML='<p>'+description[mapMode]+'</p>'+items.map((p,i)=>p.type!==mapMode?'':'<div class="loc '+(i===selected?'chosen':'')+'">'+button('selectSite','<span><b>'+esc(p.name)+'</b><small>'+esc(p.info)+' · '+km(p)+'</small></span>'+icon(i===selected?'ChevronDown':'ChevronRight'),'locrow',i)+
 (i===selected?'<div><p>'+esc(p.desc)+'</p><div class="links">'+(p.src?external(p.src,p.type===0?'岸段范围原图':'参考资料')+external(amap(p.name.replace('垂钓区','').replace(' · ','')),'高德搜附近'):external('https://www.openstreetmap.org/?mlat='+p.lat+'&mlon='+p.lng+'#map=16/'+p.lat+'/'+p.lng,'打开坐标'))+'</div>'+
 spotTools(p,i)+split(button('useSite','带入配钓','outline',i),p.type===2?button('delMark','删除标点','minor',i):button('zoom','定位区域','minor',i))+'</div>':'')+'</div>').join('')+
 (mapMode===2&&!marks.length?'<div class="empty">还没有带坐标的个人标点。把地图中心移到岸边，点「保存地图中心」。</div>':'');
 if(!layer)return;
 layer.clearLayers();
 items.forEach((p,i)=>{if(p.type!==mapMode)return;
 const marker=L.marker([p.lat,p.lng],{title:p.name,icon:L.divIcon({className:'',html:'<div class="mapDot '+(selected===i?'on':'')+'">'+icon('MapPin')+'</div>',iconSize:[35,35],iconAnchor:[17,35]})}).addTo(layer);
 const text=document.createElement('span');text.textContent=p.name;
 marker.bindTooltip(text,{permanent:i===selected,direction:'top',offset:[0,-36]});
 marker.on('click',()=>act.selectSite(i))
 })
}
pages.spots=mapPage;
act.mode=v=>{mapMode=+v;selected=allSpots().findIndex(p=>p.type===mapMode);mapPage()};
act.selectSite=v=>{selected=+v;displaySites();act.zoom(v)};
act.zoom=v=>{const p=allSpots()[v];map?.setView([p.lat,p.lng],p.type===0?14:p.type===1?11:16);if(innerWidth<850)$('geo').scrollIntoView({block:'center'})};
act.useSite=v=>{let p=allSpots()[v];if((p.water>=4)!==fishes[state.fish].sea)selectRig(null);locateDistrict(p.city,p.name);setState({water:p.water,fish:(p.water>=4)===fishes[state.fish].sea?state.fish:p.water>=4?7:0},true,true);homeTo('weather');say('已关联'+p.name)};
act.gps=()=>{
 if(!map||!navigator.geolocation){say('不能定位，请拖动地图手动选点');return}
 const startMap=map;
 navigator.geolocation.getCurrentPosition(pos=>{
 if(!map||map!==startMap)return;
 const {latitude:lat,longitude:lng}=pos.coords;
 map.setView([lat,lng],15);navspot?.remove();navspot=L.circleMarker([lat,lng],{radius:6,fillOpacity:.9,color:'#2277dc'}).addTo(map);say('蓝点为设备提供的位置，请核对偏差')
 },()=>say('定位不可用，请拖动地图手动选点'),{timeout:8000,enableHighAccuracy:true})
};
