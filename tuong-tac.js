const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const num=n=>String(n).padStart(2,'0'), go='<svg><use href="#go"/></svg>', arr='<svg><use href="#arr"/></svg>'
const sections=all('main section'),menu=$('#menu'),toggle=$('.burger'),dlg=$('dialog'),detail=$('#detail')
const state={cast:0,story:0,gallery:0,category:0,place:0}
let active=-1, currentDetail=null
const people=[
 ['Elia Vane','Cô gái đưa thư','Elia mang một bức thư niêm phong đến dinh thự Bellmore. Ngay khi cánh cổng khép lại sau lưng, cô biết chuyến giao thư này sẽ khác hẳn mọi lần.',0,'#bbdef2'],
 ['Iris Bellmore','Con nuôi người thợ đồng hồ','Cha nuôi của Iris từng làm việc cho gia tộc Bellmore. Cô biết ba bộ phận của chiếc đồng hồ cổ đang được giấu trong khu nghĩa trang.',4,'#ffd08c'],
 ['Morrow Vale','Người gác đèn','Lời nguyền trói buộc Morrow Vale với dinh thự Bellmore. Ánh đèn của người gác vẫn lẩn khuất trong màn sương, đuổi theo những ai tìm cách rời đi.',-1,'#ff9c7d']
]
const locs=[
 ['Cổng sắt Bellmore',2,'Elia Vane đến dinh thự Bellmore để giao một bức thư niêm phong. Vừa bước qua cổng, cô nghe hai cánh sắt khép lại sau lưng.',3,'Sân xe ngựa','Gặp Elia Vane','cast',0,536,534],
 ['Đồng hồ trung tâm',6,'Giữa những vòng cây, chiếc đồng hồ cổ dừng ở 11 giờ 59 phút. Từ sau biến cố của gia tộc Bellmore, màn sương quanh dinh thự chưa một lần tan.',4,'Nhìn từ trên cao','Đọc câu chuyện','story',0,634,340],
 ['Nhà thờ',7,'Nhìn từ cổng chính qua những vòng cây, hai tháp cao hiện lên ở cuối sân. Khung cửa tròn nằm giữa hai mặt đồng hồ, ngay phía trên lối vào.',1,'Nhìn từ sân chính','Xem đồng hồ','place',1,692,148],
 ['Cây phong cổ thụ',8,'Tán phong đỏ nổi bật giữa những bức tường đá xanh. Từ lối vào, nhìn sang bên phải là khoảng sân dưới những nhánh cây.',1,'Toàn cảnh','Trở lại cổng sắt','place',0,797,454],
 ['Khu nghĩa trang',9,'Theo lời Iris, ba bộ phận của chiếc đồng hồ đã bị giấu trong khu nghĩa trang. Để rời khỏi Bellmore, cô và Elia phải tìm lại chúng.',5,'Đèn lồng trong tán lá','Gặp Iris Bellmore','cast',1,942,176],
 ['Nhà nguyện',10,'Dọc theo bức tường phía bên trái sân, mái nhọn của nhà nguyện hiện lên trong bóng tối. Ô cửa kính màu hắt ánh sáng ra lối đi.',1,'Toàn cảnh','Xem đồng hồ','place',1,371,288],
 ['Đường vào điền trang',11,'Từ ven rừng, con đường dẫn tới cổng sắt Bellmore. Theo dấu Elia để đến nơi cô phải giao bức thư niêm phong.',14,'Góc nhìn ven rừng','Đến cổng sắt','place',0],
 ['Cầu đá bên hồ liễu',12,'Bên ngoài khuôn viên, cây cầu bắc qua mặt nước. Nhìn gần hơn để thấy những chiếc đèn trên lan can đá.',13,'Đèn trên lan can','Xem đường vào','place',6]
]
const chapters=[
 ['Bí mật của gia tộc Bellmore',6,'Nhiều năm trước, tất cả những người trong dinh thự Bellmore bỗng biến mất. Chiếc đồng hồ cổ dừng ở 11 giờ 59 phút. Từ đó, màn sương bao phủ nơi này chưa từng tan.',null,null,'Đến đồng hồ trung tâm','place',1],
 ['Bức thư niêm phong',2,'Rất lâu sau biến cố ấy, Elia Vane nhận giao một bức thư đến dinh thự Bellmore. Ngay khi cô bước vào, cánh cổng sắt đóng lại.',null,null,'Gặp Elia Vane','cast',0],
 ['Cuộc gặp trong sương',9,'Trong dinh thự, Elia gặp Iris Bellmore. Iris cho biết họ cần tìm lại ba bộ phận của chiếc đồng hồ trong khu nghĩa trang để có thể thoát ra ngoài.',null,null,'Gặp Iris Bellmore','cast',1],
 ['Người gác đèn',5,'Ánh đèn lồng của Morrow Vale vẫn di chuyển trong màn sương. Bị lời nguyền ràng buộc, người gác đèn truy đuổi bất kỳ ai tìm cách rời đi.',null,null,'Gặp Morrow Vale','cast',2]
]
const albums=[
 ['Ảnh chủ đạo',[[1,'Tháp đồng hồ Bellmore'],[2,'Ánh trăng'],[0,'Cánh cổng đã đóng lại'],[5,'Thoát khỏi Bellmore'],[11,'Một phút trước nửa đêm']]],
 ['Ấn phẩm',[[3,'Bàn tay từ bóng tối'],[4,'Vũng nước'],[6,'Elia Vane'],[7,'Iris Bellmore'],[8,'Morrow Vale'],[9,'Elia bên cổng sắt'],[10,'Người gác đèn'],[12,'Standee Elia Vane']]],
 ['Phong cảnh',locs.map(p=>['goc'+p[1],p[0]])]
]
function art(a){return 'hinh/'+(typeof a==='number'?'v':'')+a+'.webp'}
const scene=i=>art('goc'+i)
function animate(el){el.classList.remove('appear');void el.offsetWidth;el.classList.add('appear')}
function list(el,arr,fn){el.innerHTML=arr.map(fn).join('')}
function pressed(sel,idx){all(sel).forEach((b,j)=>b.setAttribute('aria-pressed',j===idx))}
function collapse(){menu.classList.remove('open');toggle.setAttribute('aria-expanded',false);toggle.setAttribute('aria-label','Mở menu')}
toggle.onclick=()=>{let on=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',on);toggle.setAttribute('aria-label',on?'Đóng menu':'Mở menu')}
list(menu,sections,s=>'<a href="#'+s.id+'">'+s.getAttribute('aria-label')+'</a>')
list($('#index'),sections,(s,i)=>'<button aria-label="Đến '+s.getAttribute('aria-label')+'">'+num(i+1)+'</button>')
function visit(i){
 if(i<0||i>=sections.length)return
 collapse()
 sections[i].scrollIntoView({block:'start'})
}
all('#index button').forEach((b,i)=>b.onclick=()=>visit(i))
$('.up').onclick=()=>visit(active-1);$('.down').onclick=()=>visit(active+1)
all('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();visit(sections.findIndex(s=>s.id===a.hash.slice(1)))})
function track(){
 const center=(innerHeight+$('header').offsetHeight)/2
 const i=sections.findLastIndex(s=>s.getBoundingClientRect().top<=center)
 if(i===active||i<0)return
 active=i
 ;['nav a','#index button'].forEach(g=>all(g).forEach((el,k)=>k===i?el.setAttribute('aria-current','location'):el.removeAttribute('aria-current')))
 $('.up').disabled=i===0;$('.down').disabled=i===sections.length-1
}
window.addEventListener('scroll',track,{passive:true});window.addEventListener('resize',track);track()
document.addEventListener('click',e=>{if(!e.target.closest('header'))collapse()})
for(let clock of all('.clock')){
 list(clock,'XII I II III IV V VI VII VIII IX X XI'.split(' '),(t,i)=>'<b style="--turn:'+i*30+'deg">'+t+'</b>')
}
const music=$('.music'),audio=$('audio')
audio.volume=.29
let autoMusic=location.search!=='?kiem-tra'
function tryMusic(e){
 if(!autoMusic||!audio.paused||movie.open||e?.target?.closest?.('.music,.watch,#trailer'))return
 if(e?.type==='keydown'&&(e.key==='Escape'||e.ctrlKey||e.metaKey||e.altKey))return
 audio.play().catch(()=>{})
}
music.onclick=async()=>{
 autoMusic=false
 if(!audio.paused)audio.pause()
 else try{await audio.play()}catch{music.setAttribute('aria-label','Không mở được nhạc');return}
}
for(let event of ['play','pause'])audio.addEventListener(event,()=>{
 music.setAttribute('aria-pressed',!audio.paused)
 music.setAttribute('aria-label',audio.paused?'Bật nhạc':'Tắt nhạc')
})
const movie=$('#trailer'),film=movie.querySelector('video'),note=$('.download-note')
let resumeMusic=false,noticeTimer
for(const event of ['pointerdown','touchend','click','keydown'])document.addEventListener(event,tryMusic,{capture:true,passive:true})
tryMusic()
function hideNote(){clearTimeout(noticeTimer);note.hidden=true}
note.querySelector('button').onclick=hideNote
$('.steam').addEventListener('click',()=>{
 collapse();hideNote();note.hidden=false
 noticeTimer=setTimeout(hideNote,9000)
})
$('.watch').onclick=()=>{
 hideNote()
 resumeMusic=autoMusic||!audio.paused
 if(resumeMusic)audio.pause()
 movie.showModal()
 film.currentTime=0
 film.play().catch(error=>{
  if(movie.open&&error.name!=='NotAllowedError'&&error.name!=='AbortError')$('.film-error').hidden=false
 })
}
film.onerror=()=>{$('.film-error').hidden=false}
film.onplaying=()=>{$('.film-error').hidden=true}
movie.querySelector('.close').onclick=()=>movie.close()
movie.onclick=e=>{if(e.target===movie)movie.close()}
movie.onclose=()=>{
 film.pause()
 if(resumeMusic)audio.play().catch(()=>{})
 resumeMusic=false
}
list($('#faces'),people,([name],i)=>'<button aria-label="'+name+'"><img src="hinh/lop'+i+'.webp" alt=""></button>')
all('#faces button').forEach((btn,i)=>btn.onclick=()=>cast(i))
function cast(i){
 state.cast=i
 const [name,role,bio,loc,color]=people[i],figure=$('.figure'),copy=$('.bio')
 $('#nhan-vat').style.setProperty('--tone',color)
 figure.className='figure p'+i
 figure.innerHTML='<img src="hinh/lop'+i+'.webp" alt="">'+(i===0?'<img class="letter" src="hinh/lop3.webp" alt="">':i===2?'<img class="lamp" src="hinh/lop4.webp" alt="">':'')
 copy.innerHTML='<div class="eyebrow">'+role+'</div><h3>'+name.replace(' ',' <br>')+'</h3><p>'+bio+'</p><button class="cta">'+(loc===-1?'Bản đồ Bellmore':locs[loc][0])+go+'</button>'
 copy.querySelector('button').onclick=()=>loc<0?visit(2):showDetail('place',loc)
 pressed('#faces button',i);animate(figure);animate(copy)
}
cast(0)
list($('#places'),locs,([name],i)=>(i===0?'<h3>Khuôn viên</h3>':i===6?'<h3>Ngoại cảnh</h3>':'')+'<button data-p="'+i+'"><b>'+num(i+1)+'</b>'+name+'</button>')
list($('#pins'),locs.slice(0,6),(p,i)=>'<button aria-label="'+p[0]+'" data-p="'+i+'" style="--x:'+p[8]*100/1280+'%;--y:'+p[9]*100/720+'%">'+num(i+1)+'</button>')
function highlight(i){state.place=i;all('[data-p]').forEach(b=>b.classList.toggle('lit',+b.dataset.p===i))}
all('[data-p]').forEach(b=>{
 const i=+b.dataset.p
 b.onpointerenter=b.onfocus=()=>highlight(i)
 b.onclick=()=>showDetail('place',i)
})
highlight(0)
list($('.chapterdots'),chapters,([t],i)=>'<button aria-label="Chọn chương '+(i+1)+'"></button>')
all('.chapterdots button').forEach((b,i)=>b.onclick=()=>story(i))
function story(i){
 state.story=i
 $('.haze').style.backgroundImage='url('+scene(chapters[i][1])+')'
 list($('.covers'),[-1,0,1],v=>{
  const k=(4+i+v)%4,[title,bg]=chapters[k]
  return '<button class="file '+(v===0?'front':v<0?'m1':'p1')+'" data-ch="'+k+'"><img alt="" src="'+scene(bg)+'"><span class="num">'+num(k+1)+'</span><span class="fileinfo"><strong>'+title+'</strong><span>'+(v===0?'Đọc chương':'Chương '+(k+1))+go+'</span></span></button>'
 })
 all('[data-ch]').forEach(b=>b.onclick=()=>+b.dataset.ch===i?showDetail('story',i):story(+b.dataset.ch))
 pressed('.chapterdots button',i);animate($('.covers'))
}
story(0)
list($('.filters'),albums,([category],i)=>'<button>'+category+'</button>')
all('.filters button').forEach((b,i)=>b.onclick=()=>choose(i))
const images=()=>albums[state.category][1]
function choose(i){
 state.category=i
 pressed('.filters button',i)
 list($('.thumbs'),images(),([v,title])=>'<button aria-label="'+title+'"><img src="'+art(v)+'" loading="lazy" alt=""></button>')
 all('.thumbs button').forEach((b,j)=>b.onclick=()=>gallery(j))
 gallery(0)
}
function gallery(j){
 state.gallery=j
 const img=$('#enlarge img'),[v,title]=images()[j]
 img.src=art(v);img.alt=title
 $('.imagecaption').innerHTML=title+'<span>'+num(j+1)+' &nbsp;/&nbsp; '+num(images().length)+'</span>'
 animate(img);pressed('.thumbs button',j)
}
choose(0)
$('#enlarge').onclick=()=>showDetail('gallery',state.gallery)
function step(group,dir){
 const size={cast:3,story:4,gallery:images().length}[group]
 const id=(state[group]+dir+size)%size
 ;({cast,story,gallery})[group](id)
 if(dlg.open&&group==='gallery')showDetail('gallery',id)
}
function swipe(zone){
 const type=zone.dataset.swipe
 zone.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>step(type,+b.dataset.step))
 let start,swiped=false
 zone.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  start=[e.clientX,e.clientY,e.pointerId];swiped=false
 })
 zone.addEventListener('pointermove',e=>{
  if(!start||start[2]!==e.pointerId)return
  if(Math.abs(e.clientX-start[0])>16&&Math.abs(e.clientX-start[0])>Math.abs(e.clientY-start[1])*1.3)zone.setPointerCapture(e.pointerId)
 })
 zone.addEventListener('pointercancel',()=>{start=null})
 // Touch capture moves from the pressed child to the swipe area.
 zone.addEventListener('lostpointercapture',e=>{if(e.target===zone&&start?.[2]===e.pointerId)start=null})
 zone.addEventListener('pointerup',e=>{
  if(!start||start[2]!==e.pointerId)return
  const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null
  if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.35){swiped=true;step(type,dx>0?-1:1)}
 })
 zone.addEventListener('click',e=>{if(swiped&&e.detail){swiped=false;e.stopPropagation();e.preventDefault()}},true)
}
all('[data-swipe]').forEach(swipe)
function showDetail(kind,i){
 currentDetail={kind,i}
 if(kind==='gallery'){
  const [v,title]=images()[i]
  if(!$('.light')){
   detail.innerHTML='<div class="light" data-swipe="gallery"><img alt=""><div class="group"><button class="prev" data-step="-1" aria-label="Xem ảnh trước">'+arr+'</button><h2 id="detail-title"></h2><button data-step="1" aria-label="Xem ảnh sau">'+arr+'</button></div></div>'
   swipe($('.light'))
  }
  $('.light img').src=art(v);$('.light img').alt=title;$('#detail-title').textContent=title
 }else{
  const entries=kind==='place'?locs:kind==='story'?chapters:[['Last Chimes',11,'Trò chơi của nhóm zerotwo sẽ ra mắt trên Steam ngày 30/12/2026.',null,null,'Khám phá Bellmore','map',0]]
  const [title,bg,body,b,alt,cta,to,target]=entries[i]
  const label=kind==='place'?((i<6?'Khuôn viên':'Ngoại cảnh')+' &nbsp; / &nbsp; '+num(i+1)):kind==='story'?'Chương '+num(i+1):'Thông tin phát hành'
  if(kind==='place')highlight(i)
  detail.innerHTML='<div class="split"><div class="shot"><img src="'+scene(bg)+'" alt="'+title+'">'+(b?'<button>'+alt+' &nbsp; ↔</button>':'')+'</div><div class="copy"><div class="eyebrow">'+label+'</div><h2 id="detail-title">'+title+'</h2><p>'+body+'</p><button class="cta">'+cta+go+'</button>'+(entries.length>1?'<div class="pager"><button class="prev">'+arr+' Trước</button><span>'+num(i+1)+' / '+num(entries.length)+'</span><button>Tiếp '+arr+'</button></div>':'')+'</div></div>'
  if(b){
   let other=false
   $('.shot button').onclick=e=>{other=!other;$('.shot img').src=scene(other?b:bg);$('.shot img').alt=other?alt:title;e.currentTarget.textContent=(other?'Góc chính':alt)+'  ↔'}
  }
  $('.copy .cta').onclick=()=>{
   if(to==='place'){showDetail(to,target);return}
   if(to==='story'){story(target);showDetail(to,target);return}
   dlg.close()
   if(to==='cast'){cast(target);visit(1)}
   if(to==='map')visit(2)
  }
  all('.pager button').forEach((btn,k)=>btn.onclick=()=>{
   const next=(i+(k?1:-1)+entries.length)%entries.length
   if(kind==='story')story(next)
   showDetail(kind,next)
  })
 }
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
all('[data-release]').forEach(b=>b.onclick=()=>showDetail('release',0))
$('.close').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
dlg.onclose=()=>{currentDetail=null}
document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||movie.open)return
 if(e.key==='Escape'){collapse();hideNote();return}
 const horizontal=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0
 if(dlg.open){
  if(horizontal&&currentDetail?.kind==='gallery')step('gallery',horizontal)
  else if(horizontal&&$('.pager'))all('.pager button')[horizontal>0?1:0].click()
  return
 }
 if(e.key==='PageDown'||e.key==='PageUp'){
  if(sections[active].offsetHeight>innerHeight)return
  e.preventDefault();visit(active+(e.key==='PageDown'?1:-1))
 }
 const kind={1:'cast',3:'story',4:'gallery'}[active]
 if(horizontal&&kind){e.preventDefault();step(kind,horizontal)}
})
// A separate comparison sheet can request measurements for this specific mockup.
if(location.search==='?kiem-tra'){
 const report=()=>{
  const issues=[],bounds=s=>$(s).getBoundingClientRect()
  const inSection=(child,parent)=>{
   const a=bounds(child),b=bounds(parent)
   if(a.width>0&&(a.left<b.left-1||a.right>b.right+1||a.bottom>b.bottom+1||a.top<b.top-1))issues.push(child)
  }
  const apart=(a,b)=>{
   const l=bounds(a),r=bounds(b)
   if(l.width&&r.width&&Math.min(l.right,r.right)>Math.max(l.left,r.left)+2&&Math.min(l.bottom,r.bottom)>Math.max(l.top,r.top)+2)issues.push(a+' / '+b)
  }
  if(document.documentElement.scrollWidth>document.documentElement.clientWidth+1)issues.push('Chiều rộng')
  for(const s of ['.steam','.music','header>a'])inSection(s,'header')
  for(const s of ['.heroinfo','.scroll'])inSection(s,'#trang-chu')
  inSection('.watch','#trang-chu')
  apart('.watch','.scroll')
  for(const s of ['.bio','.faces'])inSection(s,'#nhan-vat')
  for(const s of ['.directory','#pins button:last-child'])inSection(s,'#ban-do')
  for(const s of ['.front','.chapterdots'])inSection(s,'#cot-truyen')
  for(const s of ['.filters','.thumbs','.imagecaption'])inSection(s,'#thu-vien')
  for(const s of ['.team','footer'])inSection(s,'#zerotwo')
  for(const pair of [['.heroinfo','.scroll'],['.bio','.faces'],['.chapterdots','.front'],['.filters','.exhibit'],['.team','footer']])apart(...pair)
  if($('.letter')){
   const a=bounds('.letter'),b=bounds('.faces')
   if(a.top+a.height*.61>b.top&&a.left+a.width*.6>b.left&&a.left+a.width*.6<b.right)issues.push('Dấu sáp')
  }
  if(!issues.length&&all('img').some(i=>i.complete&&i.naturalWidth===0))issues.push('Ảnh')
  let targets=0
  if(!dlg.open&&!menu.classList.contains('open')){
   for(const button of all('#pins button,#places button')){
    const r=button.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2
    if(y<bounds('header').bottom||y>=innerHeight)continue
    if(!button.contains(document.elementFromPoint(x,y)))issues.push('Bị che '+button.innerText.trim())
    else targets++
   }
  }
  parent.postMessage({check:'lc-02',issues,targets},'*')
 }
 document.fonts.ready.then(report)
 addEventListener('load',report)
 addEventListener('resize',report)
 let timer
 addEventListener('scroll',()=>{clearTimeout(timer);timer=setTimeout(report,150)},{passive:true})
 dlg.addEventListener('close',report)
 new ResizeObserver(report).observe($('.bio'))
}

