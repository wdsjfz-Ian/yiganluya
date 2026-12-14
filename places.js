'use strict';
const oldIndex='https://www.erliaowang.cn/fenxiang/article-21127.html',review='https://k.sina.cn/article_7030850324_1a312431400100y6kj.html';
// 新条目追加，保留旧收藏及行程的编号。鱼种、实钓鱼种、开放状态分别存储。
const moreSites=[
 ['坪山河 · 龙光城',5,'大亚湾西区龙光城南三期东侧','罗非 黑鱼 鲤鱼',206390,'罗非','有钓友说两小时钓到的都是罗非，另有水质方面的反馈。黑鱼和鲤鱼来自目录。'],
 ['增江 · 虎跳',4,'龙华镇虎跳北侧','翘嘴 罗非 鳜鱼',78956,'','龙华一带的钓友说见过小翘嘴、罗非，也有人质疑黑鱼资源。附近反馈不能当成这个岸段的渔获。'],
 ['沙河 · 义合村',2,'义合村西南一带','马口 罗非 鲮鱼 黄颡鱼',110099,'','目录有马口，尚无明确对应的路亚战报。旧评论提及水质问题，避开高速路范围。'],
 ['西枝江 · 独石村',1,'平潭镇独石村','白条 翘嘴 鲮鱼 鲫鱼',84109,'白条','老评论提到钓到白条，也有人空军、挂底。翘嘴仅见于鱼种表。'],
 ['老圩河 · 南坑村',3,'梁化镇南坑村','罗非 鲫鱼 鲤鱼 草鱼',108575,'罗非','有钓友几次出钓都碰到小罗非，也提到清道夫；鲫、鲤和草鱼是目录信息。'],
 ['东江 · 曾屋村',2,'曾屋村','翘嘴 鲮鱼 鲫鱼 鲤鱼',231022,'','目录只给了村名，没有公开抛投位置和实钓用饵。先确认河岸通行条件。'],
 ['小金河 · 金鸡路',0,'金鸡路益民百货附近','罗非 翘嘴 鲮鱼 鲈鱼',100793,'','评论中有钓友连去三次都没有收获。鱼种表只能作为线索，不代表路亚有口。'],
 ['东江 · 仍图',0,'仍图桂丰园西侧','罗非 鲮鱼 黑鱼 鲶鱼',86060,'罗非','旧评论提到海竿钓到小罗非，关于水深的描述并不一致，其他鱼种按目录收录。'],
 ['西枝江 · 下寮村',0,'群寮路新湖农庄附近','罗非 鲮鱼 鲤鱼 鲫鱼',93088,'','这里是下寮村，不是马安大桥旁的横河村。旧评论见到小罗非，尚无路亚记录。'],
 ['沙河 · 双龙大道',2,'园洲聚远花木场东北一带','罗非 鲮鱼 鲶鱼 黄颡鱼',232554,'','以双龙大道附近为地标，和义合村段分开收录。目录未说明停车或路亚钓获。'],
 ['耀谭河 · 耀潭村',2,'杨村镇耀潭村','鲫鱼 罗非 黑鱼 鲤鱼',207251,'鲫鱼','河名沿用原页。钓友提到小鲫鱼，也有空军反馈；罗非、黑鱼等来自目录。'],
 ['梁化河 · 梁化镇',3,'梁化镇河段','罗非 鲫鱼',review,'罗非 鲫鱼','作者在回顾中提到大板鲫和罗非，也提醒下游水质不佳。仅到河段，未注明路亚。',0,'2021.05.08 · 新浪钓友回顾'],
 ['东江 · 博罗段',2,'博罗段 · 未公开岸线','翘嘴','https://www.bilibili.com/video/BV1pb411u79F/','翘嘴','视频作者用亮片路亚小翘嘴，没有给出具体村名或坐标。不能对应到曾屋村或其他村段。',0,'2019.04 · 哔哩哔哩','路亚实钓',1],
 ['东江 · 鲇鱼角',2,'博罗鲇鱼角','土鲮 罗非','https://www.youtube.com/watch?v=LF7J-nQAH2Q','','视频标题指向博罗鲇鱼角，标签提及土鲮和罗非，未核实钓法及上鱼细节。',0,'YouTube · 钓友分享','钓友线索'],
 ['增江 · 犀牛尾村',4,'麻榨镇犀牛尾村','',oldIndex,'','原文以村委会作地标，没有可核实的鱼种清单。勿把龙华一带的鱼情套在这里。',0,'饵料网 · 河段整理'],
 ['东江 · 龙溪段',2,'龙溪大桥一带','鲮鱼 鲫鱼 鲤鱼',review,'','作者提到春季鲫鱼，其他季节有鲤鱼、鲮鱼。桥名只作地标，不在桥面、坝区或水厂附近作钓。',0,'2021.05.08 · 新浪钓友回顾','钓友线索'],
 ['淡水河 · 半岛文化公园',1,'半岛文化公园周边','', 'https://news.southcn.com/node_da85a943a9/f9b3552820.shtml','','南方网采访记录了附近有人钓上鱼，但未给出鱼种和作钓方式。公园管理另查，不据此安排出行。',1,'2020.06 · 南方网','历史现场'],
 ['东江 · 水口老街',0,'水口老街','鲤鱼',review,'鲤鱼','作者在这片水域钓到过大鲤鱼，其他大鱼传闻未收录。早于现行通告，需核查严管边界。',1,'2021.05.08 · 新浪钓友回顾'],
 ['日月湖半路河',3,'吉隆镇福海楼附近','罗非 鲫鱼 鲤鱼',96763,'','旧评论称河沟较小、难以作钓，暂不参与行程。',1],
 ['西枝江 · 永湖段',1,'永湖镇牛场一带','罗非 翘嘴 黑鱼',126131,'罗非','夜钓评论提到小罗非，翘嘴来自目录。有人反映定位偏差和劝离情况，仅保留旧资料。',1],
 ['飞云河 · 沙田段',1,'沙田镇山河城附近','鲫鱼 马口 罗非',86239,'鲫鱼','河名沿用目录，评论提及鲫鱼和挂底。马口仅见于目录，曾有劝离反馈，暂停推荐。',1],
 ['东江 · 伍塘村',2,'观音阁镇伍塘村','罗非 黑鱼 鲮鱼',208065,'','有钓友反馈入口被围、无法进入。仅保留目录记录，不能作为通行依据。',1],
 ['沙河 · 水心围村',2,'湖镇镇水心围村','鲫鱼 黑鱼 鲤鱼 鲶鱼',120007,'','多条评论提到禁钓和被劝离，不加入路线。',1],
 ['东江 · 坎头村',2,'园洲镇友联码头一带','翘嘴 黑鱼 鲤鱼',206867,'','目录列有翘嘴，评论有被劝离反馈。码头作业区不能作为钓位，不提供导航。',1],
 ['东江 · 永平村',9,'永平村 S120 一带','罗非 鲮鱼 鳜鱼 黑鱼',208202,'','有人提到路亚玩法，旧评论有空军和旁人钓上罗非的描述。邻近潼湖一带，保护范围未核清，不参与行程。',1],
 ['汉塘江 · 轿岭',3,'轿岭一带','',oldIndex,'','目录给出轿岭一带河段，未提供鱼种证据。适合先查水系和保护范围。',0,'饵料网 · 河段整理']
];
for(const [n,c,loc,tags,link,caught,note,blocked,by,type,hidden] of moreSites){
 const id=waters4.length;
 waters4.push({id,n,c,loc,fish:tags?tags.split(' '):[],caught:caught?caught.split(' '):[],w:0,type:type||(caught?'钓友实钓':'钓场目录'),by:by||'钓鱼之家 · '+(caught?'历史评论':'钓场资料'),url:typeof link==='number'?directory+link+'.html':link,note,blocked,pic:[9,11,4,7,3,2,6,0,10,4,9,7,11,3,2,6,10,0,4,9,6,3,7,0,11,4][id-15],landmark:!hidden,query:loc});
}
Object.assign(waters4[9],{url:directory+'78482.html',blocked:1,note:'马安大桥附近的横河村。有钓友反馈现场不允许垂钓，暂不安排出行。下寮村是另一处。'});
Object.assign(waters4[11],{url:directory+'105218.html',blocked:1,note:'旧评论提到入口封闭，罗阳街道东江饮用水水源一级保护区禁止垂钓。当前仅保留资料。'});
waters4[8].landmark=true;
waters4[8].query='博罗县 X193 沙河';
waters4.forEach(p=>{if(!p.caught)p.caught=p.type.endsWith('实钓')?p.fish.slice():[]});
waters4[1].caught=['马口'];
function nearby51(coord,editing,list){
 if(!coord)return;
 const rad=Math.PI/180;
 return list.filter(q=>q!==editing&&validCoord(q)).map(q=>({q,d:6371000*rad*Math.hypot(q.lat-coord.lat,(q.lng-coord.lng)*Math.cos(coord.lat*rad))})).filter(a=>a.d<=50).sort((a,b)=>a.d-b.d)[0]
}
function stats51(logs){
 if(!logs.length)return '';
 const trips=new Map(),lures=new Map();
 let total=0,last='';
 for(const r of logs){
  const day=r.time.slice(0,10),key=day+'|'+(r.outing||''),n=Number(r.count)||0;
  trips.set(key,(trips.get(key)||0)+n);total+=n;
  if(n>0){if(day>last)last=day;const bait=baits[plan(r.s).selected].name;lures.set(bait,(lures.get(bait)||0)+n)}
 }
 const blank=[...trips.values()].filter(n=>!n).length,top=[...lures].sort((a,b)=>b[1]-a[1])[0];
 return '<section class="catch51"><strong>我的实钓记录</strong><div>'+[[trips.size,'出钓次数'],[total,'鱼获（尾）'],[blank,'空军次数'],[Math.round(blank/trips.size*100)+'%','空军率']].map(([num,label])=>'<span><b>'+num+'</b>'+label+'</span>').join('')+'</div>'+
 (top?'最近出鱼 '+last+'<br>累计鱼获最多的拟饵：'+esc(top[0])+' · '+top[1]+' 尾':'暂无出鱼记录')+'<small>同日同名行程合并，未命名按天合并。仅统计已记日记。'+(trips.size<5?' 样本较少，仅供参考。':'')+'</small></section>'
}
const validCoord=m=>Number.isFinite(m.lat)&&Number.isFinite(m.lng)&&Math.abs(m.lat)<=90&&Math.abs(m.lng)<=180;
const pinKey=m=>m.uid||'m'+m.lat+':'+m.lng;
const oneOf=a=>[...new Set(a)];
const personal5=()=>marks.map(m=>{
 const logs=diary.filter(r=>r.placeId?r.placeId===pinKey(m):r.spot===m.name).sort((a,b)=>b.time.localeCompare(a.time)),caught=oneOf(logs.filter(r=>r.count>0).map(r=>fishes[r.s.fish].short));
 return {m,logs,personal:true,n:m.name,id:pinKey(m),pt:validCoord(m)?[m.lat,m.lng]:null,w:m.water,c:m.city,pic:[4,1,2,9,3,8,8][m.water],fish:oneOf([...caught,...(m.species||[])]),caught,loc:m.address||waters[m.water][0],type:'我的钓点',blocked:accessTypes.indexOf(m.access)>=3,landmark:!!m.address}
});
const site5=id=>waters4.find(p=>p.id===+id)||personal5().find(p=>p.id===id);
const possible5=p=>p&&!p.blocked&&p.w<4&&(p.pt||p.landmark||p.personal);
const view5=p=>p.m?.photo||'view'+p.pic+'.webp';
const access5=p=>p.personal?(p.m.access||accessTypes[0]):p.zone?'限公告范围':p.blocked?'仅查资料 · 不推荐':!p.pt&&!p.landmark?'岸线未公开':'开放待核实';
const placeLink5=p=>{
 if(p.blocked)return '';
 if(p.personal&&p.pt)return external(driving(p.m),'高德路线')+external(sat(p.m),'卫星图');
 if(!p.pt&&!p.landmark)return '';
 const q=p.personal?p.m.address:(p.query||p.n.replace(' · ',' '));
 return external(amap(((p.c===6||p.c===7)?'深圳':'惠州')+areaNames[p.c]+q).replace('&city=惠州','&city='+(p.c===6||p.c===7?'深圳':'惠州')),'高德查地标')
};
const myPlaces5=()=>button('my5',icon('MapPin')+'我的钓点','minor');
const new5=()=>button('new5',icon('Plus')+'添加钓点','add5');
const toExplore5=(tab=5)=>{a4={area:0,fish:0,text:'',tab,mode:0};modal.close();if(current!=='explore')location.hash='explore';else pages.explore();requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelector('.waters4')?.scrollIntoView({block:'start'})))};
act.my5=()=>toExplore5();
act.new5=()=>edit5();
act.change5=id=>edit5(site5(id)?.m);
act.editSpot=v=>edit5(allSpots()[v]);
act.addMark=()=>edit5(null,map?.getCenter());
act.remove5=id=>confirmAction('删除个人钓点？日记会保留。',()=>{
 const p=site5(id);if(!p?.personal)return;
 const next=marks.filter(m=>m!==p.m);if(!save('marks',next))return say('存储空间不足，未删除');
 marks=next;if(selectedSpot===p.n)act.detach();if(draft4.site===p.id)draft4.site=5;
 if(current==='spots')act.mode(2);else if(current==='trip')pages.trip();else toExplore5()
});
act.delMark=v=>act.remove5(pinKey(allSpots()[v]));

const stamp5=()=>crypto.randomUUID();
const parse5=str=>{
 let match=str.trim().match(/^(\d{1,3}(?:\.\d+)?)\s*[,，、;\s]\s*(\d{1,3}(?:\.\d+)?)$/);
 if(!match)return null;
 let [a,b]=match.slice(1).map(Number);if(a>90)[b,a]=[a,b];
 return a>0&&a<90&&b>0&&b<180?{lat:a,lng:b}:null
};
const coords5=p=>p&&validCoord(p)?[p.lat.toFixed(6),p.lng.toFixed(6)].join(', '):'';
const fieldFish5=['罗非','马口','翘嘴','鳜鱼','黑鱼','白条','黑鲈','鲮鱼','鲫鱼','鲤鱼','海鲈','石斑','鲹鱼'];
function edit5(m=null,center=null,source=null){
 let x=m||{},img=x.photo||'',picked=center||x,localMap,dot,request=0;
 const src=source||{},city=x.city??(src.c<10?src.c:district);
 const row=(title,name,val='',hint='',max=60)=>'<label>'+title+'<input name="'+name+'" value="'+esc(val)+'" maxlength="'+max+'" placeholder="'+esc(hint)+'"></label>';
 openPanel(m?'编辑钓点':'添加钓点','<form id="placeForm5">'+
 '<div class="note5">'+icon('Bookmark')+'仅存当前浏览器，请定期导出备份。只填名字也能保存。</div>'+
 '<label>钓点名称 *<input name="nickname" value="'+esc(x.name||src.n||'')+'" required maxlength="45" placeholder="例如：惠阳溪口的石滩"></label>'+
 '<div class="formGrid"><label>所在区域<select name="city">'+choices(districts.map(d=>d[0]),city)+'</select></label><label>水域类型<select name="water">'+choices(waters.map(w=>w[0]),x.water??src.w??0)+'</select></label></div>'+
 row('地标或地址','address',x.address||src.loc,'村名、路口或附近建筑，选填',100)+
 '<div class="pinBar5">'+button('geo5',icon('LocateFixed')+'用当前位置','outline')+button('pick5',icon('Map')+'地图选点','outline')+button('manual5','填坐标','minor')+'</div>'+
 '<div id="mini5" hidden></div><div id="coord5" '+(coords5(picked)?'':'hidden')+'>'+row('GPS 坐标 · WGS84','coord',coords5(picked),'纬度, 经度（也可反过来）')+hint('高德、微信坐标可能有偏移，优先用设备定位或地图点选。清空则不标点。')+'</div><small id="msg5" role="status"></small>'+
 '<h3>这里有什么鱼？</h3><div class="fishPick5">'+fieldFish5.map(f=>'<label><input type="checkbox" name="species" value="'+f+'" '+(x.species?.includes(f)?'checked':'')+'><span>'+f+'</span></label>').join('')+'</div>'+
 row('其他鱼种','other',(x.species||[]).filter(s=>!fieldFish5.includes(s)).join(' '),'多个用空格分开')+
 '<details class="docket4"><summary>'+icon('Camera')+' 实拍图、用饵与水情</summary><input aria-label="现场照片" name="photo" type="file" accept="image/*"><div id="preview5"></div>'+
 row('有效拟饵与手法','bait',x.bait,'例如：1.5 g 银色亮片，慢收')+row('水深、流速、挂底情况','bottom',x.bottom,'例如：约 1 米，石头多，容易挂底')+
 '<label>备注<textarea maxlength="480" name="notes" placeholder="入口、鱼口时段、注意事项">'+esc(x.desc)+'</textarea></label></details>'+
 '<details class="docket4" '+(m?'open':'')+'><summary>'+icon('ShieldCheck')+' 开放情况、车程与停车</summary>'+noteFields(x)+'<label>从坪山单程（分钟）<input name="drive" type="number" min="1" max="480" placeholder="按导航或实测填写" value="'+esc(x.drive)+'"></label></details>'+
 '<div class="save5"><button class="primary" type="submit">保存钓点</button>'+(!m?'<button type="submit" value="more" class="outline">保存并继续添加</button>':'')+'</div></form>');
 const form=$('placeForm5'),el=form.elements,notice=$('msg5');
 const preview=()=>{$('preview5').innerHTML=img?'<img class="detail4" src="'+img+'" alt="钓点照片">'+button('unpic5','移除照片','minor'):''};preview();
 act.unpic5=()=>{img='';el.photo.value='';preview()};
 el.photo.onchange=async()=>{
 const file=el.photo.files[0];if(!file)return;
 if(file.size>25000000)return say('请选择小于 25 MB 的图片');
 const btns=form.querySelectorAll('[type=submit]');btns.forEach(b=>b.disabled=true);
 try{const url=await thumbnail(file);if(form.isConnected){img=url;preview()}}catch{say('读取失败，请换 JPG 或 PNG')}finally{btns.forEach(b=>b.disabled=false)}
 };
 function mark(p,pan=true){
 if(!localMap||!p)return;
 if(dot)dot.remove();
 dot=L.circleMarker([p.lat,p.lng],{radius:8,color:'#fff',weight:3,fillColor:'#036943',fillOpacity:1}).addTo(localMap);
 if(pan)localMap.setView([p.lat,p.lng],16)
 }
 function choose(p,msg){$('coord5').hidden=false;el.coord.value=coords5(p);notice.textContent=msg;mark(p,false)}
 act.manual5=()=>{$('coord5').hidden=false;el.coord.focus()};
 el.coord.oninput=()=>{request++;let p=parse5(el.coord.value);notice.textContent=el.coord.value&&!p?'请填写两组十进制经纬度。':'';dot?.remove();mark(p)};
 act.pick5=()=>{
 const panel=$('mini5');panel.hidden=!panel.hidden;if(panel.hidden)return;
 if(localMap){localMap.invalidateSize();return}
 if(typeof L==='undefined'){panel.textContent='地图组件不可用，请填写地址或坐标。';return}
 const p=parse5(el.coord.value),d=districts[el.city.value];
 localMap=L.map(panel).setView(p?[p.lat,p.lng]:d.slice(1),p?16:11);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap contributors'}).addTo(localMap).once('tileerror',()=>notice.textContent='底图加载受限，可改用 GPS 或手填地址。');
 mark(p);localMap.on('click',e=>{request++;choose(e.latlng,'已选中地图上的绿点。')});notice.textContent='点击地图设置位置，可缩放后再微调。';
 };
 el.city.onchange=()=>{if(localMap&&!parse5(el.coord.value))localMap.setView(districts[el.city.value].slice(1),11)};
 modal.addEventListener('close',()=>{request++;localMap?.remove()},{once:true});
 act.geo5=()=>{
 const n=++request;notice.textContent='正在获取位置…';
 const fail=()=>{if(n===request)notice.textContent='没有获得定位，请选择地图或直接填地址。'};
 if(!navigator.geolocation)return fail();
 navigator.geolocation.getCurrentPosition(({coords:c})=>{
 if(!form.isConnected||n!==request)return;
 const p={lat:c.latitude,lng:c.longitude};choose(p,'定位精度约 '+Math.ceil(c.accuracy)+' 米，请核对区域和坐标。');mark(p);
 },fail,{enableHighAccuracy:true,timeout:10000})
 };
 form.onsubmit=e=>{
 e.preventDefault();const fd=new FormData(form),val=k=>String(fd.get(k)||'').trim(),name=val('nickname'),coord=parse5(val('coord'));
 if(!name)return say('请填写钓点名称');
 if(val('coord')&&!coord){act.manual5();return say('坐标格式有误，也可留空')}
 if(marks.some(p=>p!==m&&p.name===name))return say('已有同名钓点，请换个名称');
 const water=+val('water'),city=+val('city'),address=val('address'),species=oneOf([...fd.getAll('species'),...val('other').split(/[,，、\s]+/).filter(Boolean)]);
 const rec={...x,...readNote(fd),name,uid:m?pinKey(m):stamp5(),modified:Date.now(),type:2,water,city,address,species,lat:coord?.lat??null,lng:coord?.lng??null,drive:val('drive'),bait:val('bait'),bottom:val('bottom'),photo:img,desc:val('notes'),info:[waters[water][0],address||coords5(coord)].filter(Boolean).join(' · ')};
 const near=nearby51(coord,m,marks);
 if(near&&(!m||coords5(m)!==coords5(coord))&&!confirm('距离「'+near.q.name+'」约 '+Math.round(near.d)+' 米，可能是同一钓点。仍要保存吗？'))return;
 const next=[rec,...marks.filter(p=>p!==m)];
 if(!save('marks',next))return say('本机空间不足，请移除照片或先备份清理');
 marks=next;
 if(m&&selectedSpot===m.name)locateDistrict(city,name);
 if(m&&draft4.site===rec.uid)draft4.drive=rec.drive;
 const again=e.submitter?.value==='more';
 modal.close();
 if(current==='spots'&&coord){mapMode=2;selected=official.length+explore.length;mapPage();act.zoom(selected)}
 else if(current==='trip'&&possible5(site5(rec.uid))){draft4.site=rec.uid;draft4.drive=rec.drive;pages.trip()}
 else toExplore5();
 if(again)modal.addEventListener('close',()=>{edit5();$('placeForm5').elements.city.value=city;$('placeForm5').elements.water.value=water},{once:true});
 say('已保存「'+name+'」')
 }
}

act.heart4=(v,el)=>{
 const p=site5(v),id=p.id;
 const next=fav4.includes(id)?fav4.filter(x=>x!==id):[...fav4,id];
 if(!save('fav4',next))return say('本机存储空间不足');
 fav4=next;if(a4.tab===4)show4();else{el.classList.toggle('liked');el.setAttribute('aria-pressed',fav4.includes(id))}
};
const fishGrade5=(p,t)=>!t?0:p.caught.includes(t)?(p.personal?6:p.type==='路亚实钓'?5:4):p.fish.includes(t)?(p.personal?3:2):0;
const status5=(p,t)=>p.personal?(p.logs.length?p.logs.length+' 条日记':'个人记录'):p.type.endsWith('实钓')&&t&&!p.caught.includes(t)?'该鱼仅有线索':p.type;
const card5=(p,t)=>{
 const h=fav4.includes(p.id),src=view5(p);
 return '<article class="water4"><button data-action="detail4" data-v="'+esc(p.id)+'" class="waterBtn"><img loading="lazy" alt="'+(p.m?.photo?'钓点实拍':'水域示意')+'" src="'+esc(src)+'"><div class="body4"><div class="line4"><h3>'+esc(p.n)+'</h3><small>'+(p.pt?'约 '+dist4(p):p.landmark?'地标':'')+'</small></div><p>'+icon('MapPin')+areaNames[p.c]+' · '+esc(p.loc)+'</p>'+tag4(p)+'<div class="line4 meta4 '+(p.blocked?'warn5':'')+'">'+esc(status5(p,t)+' · '+access5(p))+icon('ChevronRight')+'</div></div></button>'+ (p.personal?'<span class="flag5">'+(p.m.photo?'我的实拍':'我的钓点')+'</span>':'')+'<button aria-label="收藏'+esc(p.n)+'" aria-pressed="'+h+'" class="heart4 '+(h?'liked':'')+'" data-action="heart4" data-v="'+esc(p.id)+'">'+icon('Heart')+'</button></article>'
};
function show4(){
 destroyMap();
 const t=fishTags[a4.fish-1],q=a4.text.replace(/罗非鱼|马口鱼/g,s=>s.slice(0,2)).toLowerCase(),mine=personal5();
 const rows=[...mine,...waters4].filter(p=>(!a4.area||p.c===regions[a4.area-1])&&(!t||p.fish.includes(t))&&[p.n,p.loc,p.fish.join(''),areaNames[p.c],p.type,p.m?.desc,p.m?.bait,p.m?.parking].join(' ').toLowerCase().includes(q)&&[true,p.type.endsWith('实钓')&&(!t||p.caught.includes(t)),p.zone,p.type==='钓场目录',fav4.includes(p.id),p.personal,p.type==='路亚实钓'&&(!t||p.caught.includes(t))][a4.tab]);
 rows.sort((a,b)=>Number(!!a.blocked)-Number(!!b.blocked)||fishGrade5(b,t)-fishGrade5(a,t));
 $('views4').innerHTML=[2,0,1].map(i=>button('mode4',icon(['Grid4','List4','Map'][i])+'<span>'+['卡片','列表','地图'][i]+'模式</span>',a4.mode===i?'active4':'',i)).join('');
 $('views4').querySelectorAll('button').forEach(b=>b.setAttribute('aria-label',b.textContent));
 $('filters4').innerHTML=[0,5,6,1,2,3,4].map(i=>button('tab4',['全部','钓友实钓','公告垂钓区','钓场目录','我的收藏','我的钓点'+(mine.length?' '+mine.length:''),'路亚实钓'][i],i===a4.tab?'active4':'',i)).join('');
 $('total5').textContent=rows.length+' 条资料';
 const pins=rows.filter(p=>p.pt&&!p.blocked);
 const header=(a4.tab===5?'<div class="line4 note5">只对自己可见 · '+mine.length+' 个钓点'+button('storage',icon('Cloud')+'备份','minor')+'</div>':'')+
 ((a4.text||a4.fish||a4.area)?'<div class="line4 note5">'+esc([areaNames[regions[a4.area-1]],t,a4.text].filter(Boolean).join(' · '))+'　'+rows.length+' 条'+button('clear4','清除筛选','minor')+'</div>':'');
 $('list4').innerHTML=header+(!rows.length?box4(a4.tab===5&&!mine.length?'记下你的第一个钓点':'没有符合条件的水域',a4.tab===5&&!mine.length?hint('先填名字保存。到岸边后再补定位、鱼种和实拍图。')+new5():button('clear4','查看全部','outline')):(a4.mode===2?'<div class="line4">'+hint('显示 '+pins.length+' 个参考点。无坐标和暂停推荐的记录只在列表显示。')+sublink('spots','MapPin','地图选点')+'</div><div id="atlas4"></div>':'')+
 '<div class="waterGrid4 '+(a4.mode?'row4':'')+'">'+rows.map(p=>card5(p,t)).join('')+'</div>');
 if($('atlas4')&&typeof L!=='undefined'){
 map=L.map('atlas4',{scrollWheelZoom:false});
 if(pins.length)map.fitBounds(pins.map(p=>p.pt),{padding:[35,35],maxZoom:14});else map.setView([23.04,114.46],10);
 const tile=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors'}).addTo(map);
 tile.once('tileerror',()=>{if($('atlas4'))say('底图加载受限，可从下方列表打开资料')});
 pins.forEach(p=>{const label=document.createElement('span');label.textContent=p.n;L.circleMarker(p.pt,{color:'#fff',weight:2,radius:10,fillColor:p.personal?'#126db0':p.zone?'#096239':'#b86816',fillOpacity:1,bubblingMouseEvents:false}).bindTooltip(label).addTo(map).on('click',()=>act.detail4(p.id))});
 map.on('click',e=>edit5(null,e.latlng))
 }
}
act.tab4=v=>{if(+v===5)a4={area:0,fish:0,text:'',tab:5,mode:0};else a4.tab=+v;show4();const f=$('filters4'),b=f.querySelector('.active4');f.scrollLeft+=b.getBoundingClientRect().left-f.getBoundingClientRect().left-30};
function mainFish4(p){const f=fishTags[a4.fish-1];return fishes.findIndex(z=>z.short===(p.fish.includes(f)?f:p.fish[0]))}
act.detail4=v=>{
 const p=site5(v);if(!p)return;
 const m=p.m,models=p.fish.map(t=>fishes.find(f=>f.short===t&&f.sea===(p.w>=4))).filter(Boolean);
 const other=p.fish.filter(f=>!p.caught.includes(f));
 const title='<img class="detail4" src="'+esc(view5(p))+'" alt="'+(m?.photo?'我的实拍':'示意图')+'">'+hint((m?.photo?'我的实拍':'场景示意')+' · '+areaNames[p.c]+' / '+esc(p.loc))+tag4(p);
 const evidence=(p.caught.length?part(m?'日记中钓到过':'实钓记录涉及',esc(p.caught.join('、'))):'')+(other.length?part(m?'手动标记的鱼种':'其他鱼种线索 · 非确认钓获',esc(other.join('、'))):'');
 const personal=m?links4(button('change5',icon('Edit3')+'编辑钓点','outline',v)+button('log5',icon('NotebookPen')+'记鱼获','outline',v)+button('remove5','删除','minor',v))+
 part(esc(access5(p)),esc([m.checked?'核对于 '+m.checked:'',coords5(m),m.parking&&'停车：'+m.parking,m.walk&&'步行 '+m.walk+' 分钟',m.drive&&'单程 '+m.drive+' 分钟'].filter(Boolean).join(' · ')||'还未补充岸况'))+
 (m.bait?part('有效拟饵与手法',esc(m.bait)):'')+(m.bottom?part('水情',esc(m.bottom)):'')+(m.desc?part('备注',esc(m.desc)):'')+
 stats51(p.logs)+(p.logs.length?part('最近作钓',p.logs.slice(0,4).map(r=>esc(r.time.slice(0,10)+' · '+fishes[r.s.fish].name+' '+r.count+' 尾 · '+baits[plan(r.s).selected].name)).join('<br>')):''):'';
 const pub=m?'':part(p.type+' · '+p.by,p.note)+links4(external(p.url,'原始资料')+(p.zone?external(official[p.id-3].src,'公告范围图'):'')+(p.id===5?external(directory+'97291.html','附近鱼种 · 非划线区证明'):''))+
 part('出发前核实',p.zone?'按公告附图核对边界和当天开放要求。':p.blocked?'存在管理、通行或其他疑问，已从导航和行程中排除。':'旧分享不是开放许可。先核对保护区、现场标牌、通行和用钩要求。');
 openPanel(p.n,title+personal+evidence+pub+links4(button('rules',icon('ShieldCheck')+'规定')+placeLink5(p)+(p.c<10?button('localWX','区域天气','',v):''))+
 (p.blocked?'':links4((possible5(p)?button('toTrip','制定计划','primary compact',v):'')+(!m&&p.c<10?button('clone5','另存为我的钓点','outline',v):''))+
 (models.length?part('路亚思路 · 非原帖用饵',models.map(f=>{let r=plan({...base,fish:f.id,water:p.w});return f.short+'：'+r.R.power+' 竿，'+r.label+'。'+r.B.how}).join('<br>'))+links4(models.map(f=>button('fromWater',f.short+'配钓','outline',v+'|'+f.id)).join('')):'')))
};
act.clone5=v=>edit5(null,null,site5(v));
act.localWX=v=>{locateDistrict(site5(v).c);modal.close();location.hash='forecast'};
act.fromWater=v=>{let [id,i]=v.split('|'),p=site5(id);setState({fish:+i,water:p.w});locateDistrict(p.c,p.n);homeTo()};
act.log5=v=>{
 const p=site5(v);locateDistrict(p.c,p.n);
 const i=mainFish4(p);
 if(!p.blocked)setState({fish:i>=0&&fishes[i].sea===(p.w>=4)?i:p.w>=4?7:0,water:p.w},true,true);
 logForm(-1)
};



act.fillDrive5=()=>{$('drive4').scrollIntoView({block:'center'});$('drive4').focus()};
const validId5=id=>typeof id==='string'&&/^[\w.:+-]{1,100}$/.test(id);
function checkMark5(m){
 return (validCoord(m)||m.lat===null&&m.lng===null&&validId5(m.uid))&&
 (m.uid===undefined||validId5(m.uid))&&(!m.access||accessTypes.includes(m.access))&&
 (!m.photo||typeof m.photo==='string'&&/^data:image\/jpeg;base64,[\w+/=]+$/.test(m.photo))&&
 (!m.species||Array.isArray(m.species)&&m.species.every(t=>typeof t==='string'&&t.length<=60))&&
 ['parking','address','bait','bottom','checked'].every(k=>m[k]===undefined||typeof m[k]==='string'&&m[k].length<=200)&&
 (!m.walk||Number.isInteger(+m.walk)&&+m.walk>=0&&+m.walk<=999)&&(!m.drive||Number.isInteger(+m.drive)&&+m.drive>=1&&+m.drive<=480)
}
function oldId5(r){
 const data=JSON.stringify(r);
 let n=2166136261;for(let i=0;i<data.length;i++)n=Math.imul(n^data.charCodeAt(i),16777619);
 return 'legacy-'+data.length+'-'+(n>>>0)
}
function mergeRec5(local,incoming,key){
 const result=new Map();
 for(const r of [...local,...incoming]){
 const k=key(r);if(!result.has(k)||Number(r.modified||0)>Number(result.get(k).modified||0))result.set(k,r)
 }
 return [...result.values()]
}
pages.mine=()=>{history.replaceState(null,'','#explore');current='explore';a4={area:0,fish:0,text:'',tab:5,mode:0};document.body.dataset.page='explore';pages.explore();requestAnimationFrame(()=>document.querySelector('.waters4')?.scrollIntoView({block:'start'}))};
pages.addspot=()=>{history.replaceState(null,'','#explore');current='explore';document.body.dataset.page='explore';pages.explore();edit5()};

