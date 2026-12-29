(function(){
var root=document.documentElement,btn=document.querySelector('header .menuicBox');if(!btn)return;
btn.setAttribute('role','button');btn.setAttribute('tabindex','0');
function set(open){root.classList.toggle('kc-menu-open',open);btn.classList.toggle('active',open);btn.setAttribute('aria-expanded',open);btn.setAttribute('aria-label',open?'Close menu':'Open menu');}
set(false);
/* Runs before the theme's slideDown handler and replaces it */
document.addEventListener('click',function(e){if(!btn.contains(e.target))return;e.preventDefault();e.stopImmediatePropagation();set(!root.classList.contains('kc-menu-open'));},true);
document.addEventListener('keydown',function(e){
if(e.target===btn&&(e.key==='Enter'||e.key===' ')){e.preventDefault();set(!root.classList.contains('kc-menu-open'));}
if(e.key==='Escape'&&root.classList.contains('kc-menu-open')){set(false);btn.focus();}});
})();
