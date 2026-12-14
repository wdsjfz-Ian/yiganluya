'use strict';
const areaNames=['惠城区','惠阳区','博罗县','惠东县','龙门县','大亚湾','坪山区','大鹏新区','巽寮湾','仲恺区','惠州沿海'];
const directory='https://m.diaoyu.com/diaochang/huizhou/';
const waters4=[
 ['西枝江 · 水岸城',0,'水岸城附近','翘嘴',0,'路亚实钓','2020.03.28 · 哔哩哔哩','https://www.bilibili.com/video/BV16p4y117t8','视频作者用 VIB 钓获翘嘴。这是严管通告施行前的旧记录，不是可下竿位置。请改查公告划线区。',0,null,1],
 ['博罗山溪',2,'溪名未公开','马口 罗非 白条',1,'路亚实钓','2025.07.05 · 什么值得买转载','https://post.smzdm.com/zz/p/agw27r8w/','视频为溪流弹射钓马口。转载页自动摘要还提到罗非、白条、1.5 g 亮片及马口放流，这些细节未逐帧核实。原帖未公开溪名，适合参考钓法，无法据此导航。',1],
 ['西枝江 · 良井段',1,'良井镇坝仔一带','翘嘴 罗非',0,'钓友实钓','2021.06.30 · 每日头条','https://kknews.cc/zh-tw/n/lgok4o2.html','作者改钓浮后钓到小翘嘴和罗非，属于传统钓记，不是路亚战报。先查良井镇河道边界、通行和水位，坝体与泄洪口不要靠近。',2,[22.98,114.56]],
 ...official.map((s,i)=>[s.name,0,s.info,'',0,'公告垂钓区','2025.08 · 惠城府〔2025〕65 号',notice,s.desc+' 公告说明范围，不包含鱼获数据。请以原图、管理方和现场界线为准。',[3,6,10][i],[s.lat,s.lng]]),
 ['淡水河 · 星河东路',1,'淡水街道','罗非 鲤鱼',0,'钓场目录','钓鱼宝 · 钓点分享','https://diaoyubao.aifeiku.com/diaodian/5952.html','分享中提到罗非和鲤鱼，未核实钓法和近期鱼口。雨后涨水不要靠近，避开桥面与道路。',9,[22.79,114.46]],
 ['园洲内河',2,'园洲镇','翘嘴 土鲫',0,'钓友实钓','抖音 · 园洲钓记合集','https://www.douyin.com/shipin/7637688091658750004','手竿记录有小翘嘴和土鲫，作者还提到岸草和罗非。不是路亚战报，河沟和下竿位置不明确。',4,[23.12,113.97]],
 ['沙河 · 博罗段',2,'X193 沿线','罗非 翘嘴 鲮鱼',0,'钓场目录','钓鱼之家 · 沙河河道',directory+'213198.html','目录列有罗非、翘嘴和鲮鱼，只有道路信息，不代表沿线开放。',11],
 ['西枝江 · 横河村',0,'马安镇','罗非 黄颡鱼 鲮鱼',0,'钓场目录','钓鱼之家 · 西枝江',directory+'93088.html','钓场页列有罗非、黄颡鱼和鲮鱼，未给出可验证的路亚战报。先核对严管边界及村道通行。',7,[23.05,114.53]],
 ['东江 · 江南大道',0,'江南大道一带','翘嘴 罗非 鳜鱼 马口',0,'钓场目录','钓鱼之家 · 东江',directory+'235480.html','旧目录列举多种鱼，未证明近期鱼获。涉及惠城严管范围核查，不按旧钓场地址导航。',6,null,1],
 ['东江 · 罗阳段',2,'博罗大桥一带','罗非 鲮鱼 草鱼 鲤鱼 鲫鱼',0,'钓场目录','钓鱼之家 · 惠州目录',directory+'list-0-0-0-27.html','鱼种来自钓场列表，不代表路亚钓获。大桥只作地标，勿在桥上、航道或保护区作钓。',3,[23.16,114.28]],
 ['惠州海岸',10,'具体岸段未公开','黑鲷 红友',5,'路亚实钓','2025.01.13 · 哔哩哔哩','https://www.bilibili.com/video/BV1rk6nYKEtX/','视频记录黑鲷、红友，未标明具体海岸，不能据此推断是惠东或大亚湾。海边必须另查潮汐、涌浪和回撤路线。',8],
 ...explore.slice(0,2).map((x,i)=>[x.name,x.city,x.info,'',0,'地形线索','当地政府 · 河段信息',x.src,x.desc+' 仅作地形参考，不代表有鱼获或允许垂钓。',[5,2][i],[x.lat,x.lng]])
].map(([n,c,loc,fish,w,type,by,url,note,pic,pt,blocked],id)=>({id,n,c,loc,fish:fish?fish.split(' '):[],w,type,by,url,note,pic,pt,blocked,zone:type==='公告垂钓区'}));
let fav4=read('fav4',[]),a4={area:0,fish:0,text:'',tab:0,mode:0};
let fishTags=[],regions=[];
const dist4=p=>p.pt?km({lat:p.pt[0],lng:p.pt[1]}):'';
const tag4=p=>'<div class="tags4">'+(p.fish.length?p.fish:[p.zone?'公告未列鱼种':'鱼种待核实']).map(t=>'<span class="'+(p.caught.includes(t)?'landed5':'')+'">'+esc(t)+'</span>').join('')+'</div>';
const box4=(l,s)=>'<section class="card panel">'+(l?'<h2>'+l+'</h2>':'')+s+'</section>';
const links4=s=>'<div class="links">'+s+'</div>';
function weather4(){
 if(!$('sky4'))return;
 let c=meteo?.current;
 $('sky4').innerHTML=button('city',icon('MapPin')+districts[district][0])+ (c?'<a href="#forecast">'+icon(sky(c.weather_code)[1])+sky(c.weather_code)[0]+' '+degree(c.temperature_2m)+'</a><span>'+icon('Wind')+dir(c.wind_direction_10m)+' '+c.wind_speed_10m+' m/s</span><span>'+icon('Gauge')+Math.round(c.pressure_msl)+' hPa</span>':sublink('forecast','CloudSun','七日天气预报')+sublink('spots','Map','水域地图'))
}
pages.explore=()=>{
 const points=[...waters4,...personal5()];
 fishTags=oneOf(['罗非','马口','翘嘴',...points.flatMap(p=>p.fish)]);
 regions=oneOf(points.map(p=>p.c)).sort((a,b)=>a-b);

 $('pages').innerHTML='<section class="cover4"><div class="wrap"><h1>去惠州，<br>找一处好水。</h1><div id="sky4"></div></div><form id="look4">'+
 '<label>'+icon('MapPin')+'<select aria-label="地区">'+choices(['全部区域',...regions.map(i=>areaNames[i])],a4.area)+'</select>'+icon('ChevronDown')+'</label>'+
 '<label>'+icon('Fish')+'<select aria-label="鱼种">'+choices(['全部鱼种',...fishTags],a4.fish)+'</select>'+icon('ChevronDown')+'</label>'+
 '<label>'+icon('Search')+'<input aria-label="搜索河流或钓点" placeholder="搜索河流或钓点" maxlength="50" value="'+esc(a4.text)+'"></label><button>查找钓点</button></form></section>'+
 '<div class="wrap waters4"><div class="line4"><h2>水域探索</h2><div class="placeActions5"><div id="views4"></div>'+new5()+'</div></div><div class="under5"><div id="filters4"></div><span id="total5"></span></div><div id="list4"></div>'+
 '<div class="foot4">距离为深圳坪山到区域参考点的直线估算，非车程。鱼种来自历史分享或目录，不保证有口；未核实开放的水域仅供查资料。'+links4(sublink('spots','MapPin','我的钓点与 GPS 标记')+button('rules',icon('ShieldCheck')+'查看禁钓与开放规定')+sublink('photo','Camera','照片读水'))+'</div></div>';
 weather4();const f=$('look4');function apply(){a4.area=+f[0].value;a4.fish=+f[1].value;a4.text=f[2].value.trim();show4()}
 f.onchange=apply;f[2].oninput=apply;f.onsubmit=e=>{e.preventDefault();apply();document.querySelector('.waters4').scrollIntoView({behavior:'smooth',block:'start'})};show4()
};
act.mode4=v=>{a4.mode=+v;show4()};act.tab4=v=>{a4.tab=+v;show4()};
act.clear4=()=>{a4={area:0,fish:0,text:'',mode:0,tab:0};pages.explore()};
