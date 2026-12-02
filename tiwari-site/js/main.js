(function(){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.classList.remove('rv','in','l','rt');t.style.removeProperty('--d')},1300)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
 document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
 // counters
 var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,t=el.dataset.n,m=t.match(/^(\d+)(.*)$/);if(!m)return;var end=+m[1],s=m[2],st=performance.now();(function f(n){var p=Math.min((n-st)/1400,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)})(st)})},{threshold:.5});
 document.querySelectorAll('[data-n]').forEach(function(el){co.observe(el)});
 // mobile menu
 var b=document.querySelector('.menu-btn'),n=document.querySelector('nav.main');
 if(b)b.addEventListener('click',function(){n.classList.toggle('open')});
 // 3D tilt on photo cards
 if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.pc').forEach(function(c){
  c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='translateY(-8px) perspective(900px) rotateY('+x*5+'deg) rotateX('+(-y*5)+'deg)'});
  c.addEventListener('mouseleave',function(){c.style.transform=''});
 });
 // mobile bottom nav: sliding indicator + tap animation
 var mn=document.querySelector('.mnav');
 if(mn){var ind=mn.querySelector('.ind'),as=[].slice.call(mn.querySelectorAll('a')),cur=as.findIndex(function(a){return a.classList.contains('active')}),prev=cur;
  try{var p=sessionStorage.getItem('mnav');if(p!==null)prev=+p;sessionStorage.setItem('mnav',cur)}catch(e){}
  mn.style.setProperty('--i',prev);ind.style.setProperty('--i',prev);mn.style.setProperty('--i',prev);
  requestAnimationFrame(function(){requestAnimationFrame(function(){mn.style.setProperty('--i',cur)})});
  as.forEach(function(a,k){a.addEventListener('click',function(e){if(a.classList.contains('active'))return;e.preventDefault();var r=a.getBoundingClientRect(),d=document.createElement('span');d.className='rip';d.style.left=(e.clientX-r.left)+'px';d.style.top=(e.clientY-r.top)+'px';a.appendChild(d);a.classList.add('tap');mn.style.setProperty('--i',k);try{sessionStorage.setItem('mnav',k)}catch(x){};setTimeout(function(){location.href=a.href},380)})});
  window.addEventListener('pageshow',function(ev){if(ev.persisted)location.reload()})}
 // contact form -> WhatsApp
 var f=document.getElementById('quote-form');
 if(f){
  var q=new URLSearchParams(location.search).get('service');
  if(q){var s=f.querySelector('#c-service');for(var i=0;i<s.options.length;i++)if(s.options[i].value===q)s.selectedIndex=i}
  f.addEventListener('submit',function(e){e.preventDefault();var g=function(i){return f.querySelector('#'+i).value.trim()};
   var t='Hello Tiwari Industrial Services,%0AName: '+encodeURIComponent(g('c-name'))+'%0ACompany: '+encodeURIComponent(g('c-company'))+'%0AMobile: '+encodeURIComponent(g('c-phone'))+'%0AService: '+encodeURIComponent(g('c-service'))+'%0AWorkforce: '+encodeURIComponent(g('c-count'))+'%0ADetails: '+encodeURIComponent(g('c-msg'));
   window.open('https://wa.me/917009860367?text='+t,'_blank');});
 }
})();
