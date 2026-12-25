const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const num=n=>String(n).padStart(2,'0'), go='<svg><use href="#go"/></svg>', arr='<svg><use href="#arr"/></svg>'
const sections=all('main section'),menu=$('#menu'),toggle=$('.burger'),dlg=$('dialog'),detail=$('#detail')
const state={cast:0,story:0,gallery:0,category:0,place:0}
let active=-1, currentDetail=null
const people=[
 ['Elia Vane','Cô gái đưa thư','Elia hai mươi tuổi, làm nghề đưa thư. Bưu điện giao cho cô một bức thư niêm phong đã nằm trong kho hai mươi năm, dặn đúng tên cô phải đi giao. Cô chỉ định giao thư rồi về nhà.',0,'#bbdef2'],
 ['Iris Bellmore','Con nuôi người thợ đồng hồ','Elia gặp Iris khi cánh cổng đã đóng. Iris biết cách tránh người gác đèn, và biết muốn ra khỏi Bellmore phải tìm đủ ba bánh răng của chiếc đồng hồ. Có những câu hỏi cô không trả lời thật.',4,'#ffd08c'],
 ['Morrow Vale','Người gác đèn','Đêm này qua đêm khác, Morrow xách đèn đi tuần quanh Bellmore. Ông gần như mù, chỉ thấy những gì ánh đèn soi tới. Nhưng ông nghe được hết.',-1,'#ff9c7d']
]
const locs=[
 ['Cổng sắt Bellmore',2,'Dinh thự đã bỏ hoang từ lâu, vậy mà cánh cổng tự mở khi Elia Vane tới gần. Cô vừa bước vào, hai cánh sắt đóng sập lại sau lưng. Cô gọi, không ai đáp.',3,'Sân xe ngựa','Gặp Elia Vane','cast',0,536,534],
 ['Đồng hồ trung tâm',6,'Giữa mê cung cây, chiếc đồng hồ lớn dừng ở 11 giờ 59 phút. Ba bánh răng của nó đã bị tháo ra và giấu đi. Ngoài kia hai mươi năm đã trôi qua, bên trong vẫn là một phút trước nửa đêm.',4,'Nhìn từ trên cao','Đọc câu chuyện','story',0,634,340],
 ['Nhà thờ',7,'Hai tháp cao hiện lên ở cuối sân, khung cửa tròn nằm giữa hai mặt đồng hồ. Nghĩa trang ở phía sau nhà thờ. Từ sân trước, muốn tới đó phải đi vòng lối phía đông.',1,'Nhìn từ sân chính','Xem đồng hồ','place',1,692,148],
 ['Cây phong cổ thụ',8,'Người ta kể một gia chủ đời trước đem cây phong về bằng thuyền, từ bên kia thế giới. Nó rụng lá quanh năm mà không bao giờ trụi. Mỗi lần nhà này chôn một người, lá lại đỏ thêm.',1,'Toàn cảnh','Trở lại cổng sắt','place',0,797,454],
 ['Khu nghĩa trang',9,'Các đời gia chủ Bellmore nằm lại ở đây, ai cũng chết trẻ. Theo lời Iris, ba bánh răng của chiếc đồng hồ được giấu giữa những ngôi mộ này.',5,'Đèn lồng trong tán lá','Gặp Iris Bellmore','cast',1,942,176],
 ['Nhà nguyện',10,'Bên trái sân, mái nhọn của nhà nguyện hiện lên trong bóng tối. Ô cửa kính màu vẫn sáng, dù trong dinh thự gần như không còn ai.',1,'Toàn cảnh','Xem đồng hồ','place',1,371,288],
 ['Đường vào điền trang',11,'Từ ven rừng, con đường dẫn tới cổng sắt Bellmore. Elia đi lối này để giao bức thư đã nằm trong kho bưu điện hai mươi năm.',14,'Góc nhìn ven rừng','Đến cổng sắt','place',0],
 ['Cầu đá bên hồ liễu',12,'Bên ngoài khuôn viên, cây cầu bắc qua mặt nước. Nhìn gần hơn để thấy những chiếc đèn trên lan can đá.',13,'Đèn trên lan can','Xem đường vào','place',6]
]
const chapters=[
 ['Một phút trước nửa đêm',6,'Hai mươi năm trước, chiếc đồng hồ lớn của Bellmore dừng ở 11 giờ 59 phút. Từng người trong dinh thự tan vào sương. Ngoài cổng, năm tháng vẫn trôi. Bên trong, nửa đêm chưa bao giờ tới.',null,null,'Đến đồng hồ trung tâm','place',1],
 ['Bức thư hai mươi năm',2,'Elia Vane nhận giao một bức thư niêm phong đã nằm trong kho bưu điện hai mươi năm, dặn đúng tên cô phải đi giao. Cô không biết vì sao và cũng không hỏi. Cổng Bellmore tự mở khi cô tới gần, rồi đóng sập lại.',null,null,'Gặp Elia Vane','cast',0],
 ['Cô gái trong mê cung',4,'Lần theo ánh đèn trong mê cung, Elia gặp Iris. Iris bảo muốn ra khỏi đây phải tìm đủ ba bánh răng của chiếc đồng hồ, đang được giấu trong nghĩa trang.',null,null,'Gặp Iris Bellmore','cast',1],
 ['Người gác đèn',5,'Hai người vừa đi thì có tiếng chân. Họ nép vào tường cây, nín thở. Morrow xách đèn đi sát bên mà không thấy họ. Ông chỉ thấy những gì ánh đèn soi tới.',null,null,'Gặp Morrow Vale','cast',2],
 ['Dưới cây phong đỏ',8,'Dưới tán phong đỏ, Elia khe khẽ hát cho đỡ sợ. Iris hát tiếp câu sau. Hai người mới gặp nhau đêm nay, vậy mà thuộc cùng một bài hát ru.',null,null,'Đến cây phong','place',3]
]
const rules=[
 ['Giữ im lặng','Cúi thấp mà đi thì ông không nghe thấy. Bước thường ở gần, ông quay lại soi. Chạy thì từ xa ông cũng nghe và lao tới.'],
 ['Tránh ánh đèn','Ra khỏi quầng sáng rồi đứng yên, ông có thể đi qua ngay bên cạnh. Lọt vào ánh đèn mà không có gì che, ông sẽ đuổi.'],
 ['Nép vào chỗ khuất','Nép sát tường cây hoặc sau bia mộ, đèn không soi tới và ông mất dấu bạn.'],
 ['Tìm ba bánh răng','Soi bia mộ, mở cửa, gom đủ ba bánh răng rồi mang về chiếc đồng hồ giữa vườn. Nếu bị bắt, bạn trở lại chỗ cũ. Vẫn là 11:59.']
]
const albums=[
 ['Ảnh chủ đạo',[[1,'Tháp đồng hồ Bellmore'],[2,'Ánh trăng'],[0,'Cánh cổng đã đóng lại'],[5,'Thoát khỏi Bellmore'],[11,'Một phút trước nửa đêm']]],
 ['Ấn phẩm',[[3,'Bàn tay từ bóng tối'],[4,'Vũng nước'],[6,'Elia Vane'],[7,'Iris Bellmore'],[8,'Morrow Vale'],[9,'Elia bên cổng sắt'],[10,'Người gác đèn'],[12,'Standee Elia Vane']]],
 ['Phong cảnh',locs.map(p=>['goc'+p[1],p[0]])]
]
function art(a){return 'hinh/'+(typeof a==='number'?'v':'')+a+'.webp'}
const scene=i=>art('goc'+i)
const small=a=>'hinh/nho/'+(typeof a==='number'?'v':'')+a+'.webp'
const calm=matchMedia('(prefers-reduced-motion: reduce)'),checking=location.search==='?kiem-tra'
// dir: 1 tới, -1 lui, 0 hiện tại chỗ
function enter(el,dir=0,delay=0){
 if(calm.matches)return
 el.animate([{opacity:0,translate:dir?dir*38+'px 0':'0 12px'},{opacity:1,translate:'0 0'}],{duration:440,delay,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})
}
async function ready(src){const i=new Image;i.src=src;try{await i.decode()}catch{}}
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
$('#nhan-vat .clock').insertAdjacentHTML('beforeend','<i class="moment"></i>')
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
const movie=$('#trailer'),film=movie.querySelector('video')
let resumeMusic=false
for(const event of ['pointerdown','touchend','click','keydown'])document.addEventListener(event,tryMusic,{capture:true,passive:true})
tryMusic()
$('.watch').onclick=()=>{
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
function cast(i,dir=Math.sign(i-state.cast)){
 state.cast=i
 const [name,role,bio,loc,color]=people[i],figure=$('.figure'),copy=$('.bio')
 $('#nhan-vat').style.setProperty('--tone',color)
 figure.className='figure p'+i
 figure.innerHTML='<img src="hinh/lop'+i+'.webp" alt="">'+(i===0?'<img class="letter" src="hinh/lop3.webp" alt="">':i===2?'<img class="lamp" src="hinh/lop4.webp" alt="">':'')
 copy.innerHTML='<div class="eyebrow">'+role+'</div><h3>'+name.replace(' ',' <br>')+'</h3><p>'+bio+'</p><button class="cta">'+(loc===-1?'Bản đồ Bellmore':locs[loc][0])+go+'</button>'
 copy.querySelector('button').onclick=()=>loc<0?visit(2):showDetail('place',loc)
 pressed('#faces button',i);enter(figure,dir)
 ;[...copy.children].forEach((el,k)=>enter(el,dir,k*50))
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
// Thẻ được giữ nguyên trong trang và chỉ đổi vị trí, nhờ vậy chúng trượt thật.
list($('.covers'),chapters,([title,bg],k)=>'<button class="file" data-ch="'+k+'"><img alt="" loading="lazy" src="'+scene(bg)+'"><span class="num">'+num(k+1)+'</span><span class="fileinfo"><strong>'+title+'</strong><span><i></i>'+go+'</span></span></button>')
all('[data-ch]').forEach((b,k)=>b.onclick=()=>k===state.story?showDetail('story',k):story(k))
$('.haze').innerHTML='<i></i><i></i>'
let hazeTurn=0
async function haze(){
 if(!$('#cot-truyen').classList.contains('near'))return
 const turn=++hazeTurn,src=scene(chapters[state.story][1])
 await ready(src)
 if(turn!==hazeTurn)return
 const [a,b]=all('.haze i'),next=a.classList.contains('on')?b:a
 next.style.backgroundImage='url('+src+')'
 a.classList.toggle('on',next===a);b.classList.toggle('on',next===b)
}
function story(i){
 state.story=i
 const n=chapters.length,half=n>>1
 all('[data-ch]').forEach((b,k)=>{
  const v=((k-i+half)%n+n)%n-half
  b.className='file '+(v===0?'front':v===-1?'m1':v===1?'p1':v<0?'m2':'p2')
  b.querySelector('.fileinfo i').textContent=v===0?'Đọc chương':'Chương '+(k+1)
 })
 pressed('.chapterdots button',i);haze()
}
story(0)
list($('#rules'),rules,([t,p],i)=>'<li><b>'+num(i+1)+'</b><div><h3>'+t+'</h3><p>'+p+'</p></div></li>')
list($('.filters'),albums,([category],i)=>'<button>'+category+'</button>')
all('.filters button').forEach((b,i)=>b.onclick=()=>choose(i))
const images=()=>albums[state.category][1]
function choose(i){
 state.category=i
 pressed('.filters button',i)
 list($('.thumbs'),images(),([v,title])=>'<button aria-label="'+title+'"><img src="'+small(v)+'" loading="lazy" alt=""></button>')
 all('.thumbs button').forEach((b,j)=>b.onclick=()=>gallery(j))
 gallery(0,0)
}
let shown=0
async function gallery(j,dir=Math.sign(j-state.gallery)){
 state.gallery=j
 const img=$('#enlarge img'),set=images(),[v,title]=set[j],turn=++shown
 $('.imagecaption').innerHTML=title+'<span>'+num(j+1)+' &nbsp;/&nbsp; '+num(set.length)+'</span>'
 pressed('.thumbs button',j)
 await ready(art(v))
 if(turn!==shown)return
 img.src=art(v);img.alt=title;enter(img,dir)
 if($('#thu-vien').classList.contains('near'))for(const k of [1,set.length-1])ready(art(set[(j+k)%set.length][0]))
}
choose(0)
$('#enlarge').onclick=()=>showDetail('gallery',state.gallery)
function step(group,dir){
 const size={cast:people.length,story:chapters.length,gallery:images().length}[group]
 const id=(state[group]+dir+size)%size
 ;({cast,story,gallery})[group](id,dir)
 if(dlg.open&&group==='gallery')showDetail('gallery',id,dir)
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
function showDetail(kind,i,dir=0){
 const wasOpen=dlg.open
 currentDetail={kind,i}
 if(kind==='gallery'){
  const [v,title]=images()[i]
  if(!$('.light')){
   detail.innerHTML='<div class="light" data-swipe="gallery"><img alt=""><div class="group"><button class="prev" data-step="-1" aria-label="Xem ảnh trước">'+arr+'</button><h2 id="detail-title"></h2><button data-step="1" aria-label="Xem ảnh sau">'+arr+'</button></div></div>'
   swipe($('.light'))
  }
  $('.light img').src=art(v);$('.light img').alt=title;$('#detail-title').textContent=title
  if(wasOpen)enter($('.light img'),dir)
 }else{
  const entries=kind==='place'?locs:kind==='story'?chapters:[['Last Chimes',11,'Game nhập vai truy đuổi, sinh tồn và khám phá bí mật của nhóm zerotwo, dài khoảng 20–30 phút. Ra mắt trên Steam ngày 30/12/2026.',null,null,'Khám phá Bellmore','map',0]]
  const [title,bg,body,b,alt,cta,to,target]=entries[i]
  const label=kind==='place'?((i<6?'Khuôn viên':'Ngoại cảnh')+' &nbsp; / &nbsp; '+num(i+1)):kind==='story'?'Chương '+num(i+1):'Thông tin phát hành'
  if(kind==='place')highlight(i)
  detail.innerHTML='<div class="split"><div class="shot"><img src="'+scene(bg)+'" alt="'+title+'">'+(b?'<button>'+alt+' &nbsp; ↔</button>':'')+'</div><div class="copy"><div class="eyebrow">'+label+'</div><h2 id="detail-title">'+title+'</h2><p>'+body+'</p><button class="cta">'+cta+go+'</button>'+(entries.length>1?'<div class="pager"><button class="prev">'+arr+' Trước</button><span>'+num(i+1)+' / '+num(entries.length)+'</span><button>Tiếp '+arr+'</button></div>':'')+'</div></div>'
  if(b){
   let other=false
   $('.shot button').onclick=e=>{other=!other;e.currentTarget.textContent=(other?'Góc chính':alt)+'  ↔'
    const img=$('.shot img'),src=scene(other?b:bg),name=other?alt:title
    ready(src).then(()=>{if(!img.isConnected||src!==scene(other?b:bg))return;img.src=src;img.alt=name;enter(img)})}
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
   showDetail(kind,next,k?1:-1)
  })
  if(wasOpen){enter($('.shot img'),dir);[...$('.copy').children].forEach((el,k)=>{if(!el.matches('.pager'))enter(el,dir,k*40)})}
 }
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
all('[data-release]').forEach(b=>b.onclick=()=>{collapse();showDetail('release',0)})
$('.close').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
dlg.onclose=()=>{currentDetail=null}
document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||movie.open)return
 if(e.key==='Escape'){collapse();return}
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
 const kind={1:'cast',3:'story',5:'gallery'}[active]
 if(horizontal&&kind){e.preventDefault();step(kind,horizontal)}
})
// Ảnh nền tải khi sắp tới phần đó; nội dung hiện dần một lần khi phần vào khung nhìn.
function near(s){if(!s.classList.contains('near')){s.classList.add('near');if(s.id==='cot-truyen')haze()}}
if(checking)sections.forEach(near)
else{
 if(!calm.matches)document.documentElement.classList.add('motion')
 const watch=(fn,rootMargin)=>{
  const io=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting){fn(e.target);io.unobserve(e.target)}}),{rootMargin})
  sections.forEach(s=>io.observe(s))
 }
 watch(near,'100% 0px')
 watch(s=>s.classList.add('seen'),'0px 0px -22% 0px')
}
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
  for(const s of ['.law','#rules'])inSection(s,'#loi-choi')
  apart('.law','#rules')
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

