(function(){
var d=document,root=d.documentElement,drawer=d.getElementById('drawer'),tog=d.querySelector('.menu-toggle'),mq=window.matchMedia('(min-width:769px)');
function setOpen(o){if(!drawer)return;drawer.classList.toggle('open',o);root.style.overflow=o?'hidden':'';if(tog)tog.setAttribute('aria-expanded',o?'true':'false');if(o){var c=drawer.querySelector('.drawer-close');if(c)c.focus();}else if(tog){tog.focus();}}
if(tog)tog.addEventListener('click',function(){setOpen(true)});
var cl=d.querySelector('.drawer-close');if(cl)cl.addEventListener('click',function(){setOpen(false)});
if(drawer)drawer.addEventListener('click',function(e){var a=e.target.closest('a');if(a)setOpen(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer&&drawer.classList.contains('open'))setOpen(false)});
function onq(e){if(e.matches&&drawer&&drawer.classList.contains('open')){drawer.classList.remove('open');root.style.overflow='';if(tog)tog.setAttribute('aria-expanded','false');}}
if(mq.addEventListener)mq.addEventListener('change',onq);else if(mq.addListener)mq.addListener(onq);
var dd=d.querySelector('.has-dd>button');if(dd){dd.addEventListener('click',function(){var li=dd.parentNode;var o=li.classList.toggle('open');dd.setAttribute('aria-expanded',o?'true':'false')});}
})();
