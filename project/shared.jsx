/* Shared components + data for the Pam portfolio site. Loaded on every page. */
const {useState,useEffect,useRef}=React;

/* ---------- data ---------- */
/* Editable content lives in content.js (window.PAM_CONTENT / window.PAM). */

/* ---------- icons ---------- */
const Ico={
arrowUR:p=>React.createElement('svg',{className:'ic',width:p&&p.s||18,height:p&&p.s||18,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','strokeWidth':2,'strokeLinecap':'round','strokeLinejoin':'round'},React.createElement('path',{d:'M7 17 17 7M8 7h9v9'})),
arrowR:p=>React.createElement('svg',{className:'ic',width:p&&p.s||18,height:p&&p.s||18,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','strokeWidth':2,'strokeLinecap':'round','strokeLinejoin':'round'},React.createElement('path',{d:'M5 12h14M13 6l6 6-6 6'})),
arrowL:p=>React.createElement('svg',{className:'ic',width:p&&p.s||18,height:p&&p.s||18,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','strokeWidth':2,'strokeLinecap':'round','strokeLinejoin':'round'},React.createElement('path',{d:'M19 12H5M11 6l-6 6 6 6'})),
menu:()=>React.createElement('svg',{width:24,height:24,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','strokeWidth':2,'strokeLinecap':'round'},React.createElement('path',{d:'M3 6h18M3 12h18M3 18h18'})),
mail:()=>React.createElement('svg',{className:'contact-ic',width:22,height:22,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','strokeWidth':1.8,'strokeLinecap':'round','strokeLinejoin':'round'},React.createElement('rect',{x:3,y:5,width:18,height:14,rx:2}),React.createElement('path',{d:'m3 7 9 6 9-6'})),
linkedin:()=>React.createElement('svg',{className:'contact-ic',width:22,height:22,viewBox:'0 0 24 24',fill:'currentColor'},React.createElement('path',{d:'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.3c0-1.26-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8V21h-4z'})),
file:()=>React.createElement('svg',{className:'contact-ic',width:22,height:22,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','strokeWidth':1.8,'strokeLinecap':'round','strokeLinejoin':'round'},React.createElement('path',{d:'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z'}),React.createElement('path',{d:'M14 3v5h5M9 13h6M9 17h6'})),
sun:()=>React.createElement('svg',{width:18,height:18,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','strokeWidth':2,'strokeLinecap':'round','strokeLinejoin':'round'},React.createElement('circle',{cx:12,cy:12,r:4}),React.createElement('path',{d:'M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4'})),
moon:()=>React.createElement('svg',{width:18,height:18,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','strokeWidth':2,'strokeLinecap':'round','strokeLinejoin':'round'},React.createElement('path',{d:'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z'}))
};
window.Ico=Ico;

/* ---------- logo ---------- */
function Logo(){
return React.createElement('svg',{className:'brand-mark',viewBox:'0 0 40 40',fill:'none'},
React.createElement('path',{d:'M9 6v28',stroke:'currentColor','strokeWidth':2.4,'strokeLinecap':'round'}),
React.createElement('path',{d:'M9 6h11a9 9 0 0 1 0 18h-6',stroke:'currentColor','strokeWidth':2.4,'strokeLinecap':'round','strokeLinejoin':'round'}),
React.createElement('circle',{cx:15,cy:15,r:2.2,fill:'currentColor'}));
}

/* ---------- page transition loading overlay ---------- */
function ensureLoadBar(){
let bar=document.getElementById('pam-loadbar');
if(!bar){
bar=document.createElement('div');
bar.id='pam-loadbar';
bar.innerHTML='<div class="pam-spinner"></div>';
document.body.appendChild(bar);
}
return bar;
}
function pamNavigate(url){
if(!url)return;
const bar=ensureLoadBar();
bar.classList.add('active');
setTimeout(()=>{window.location.href=url;},480);
}
window.pamNavigate=pamNavigate;
window.pamSetDark=function(v){
try{localStorage.setItem('pam_dark',v?'1':'0');}catch(e){}
document.documentElement.setAttribute('data-theme',v?'dark':'light');
};
document.addEventListener('click',function(e){
const a=e.target.closest('a[href]');
if(!a)return;
if(a.closest('.ds-nav-wrap')||a.closest('.mobile-menu'))return;
if(a.target&&a.target!=='_self')return;
if(a.hasAttribute('download'))return;
const href=a.getAttribute('href');
if(!href||href.charAt(0)==='#'||href.indexOf('mailto:')===0||href.indexOf('tel:')===0||/^https?:\/\//.test(href))return;
e.preventDefault();
pamNavigate(href);
},true);

/* ---------- header (design-system Navbar) ---------- */
function Header({active='Work'}){
const {Navbar}=window.PrasetyoPambudiDesignLanguage_fde255;
const [scrolled,setScrolled]=useState(false);
const [open,setOpen]=useState(false);
const [dark,setDark]=useState(()=>{try{return localStorage.getItem('pam_dark')==='1';}catch(e){return false;}});
const hamRef=useRef(null);
const toggleRef=useRef(null);
const toggleDark=()=>{const v=!dark;setDark(v);if(window.pamSetDark)window.pamSetDark(v);};
useEffect(()=>{const f=()=>setScrolled(window.scrollY>8);f();window.addEventListener('scroll',f);return()=>window.removeEventListener('scroll',f);},[]);
const map={Home:'index.html',Work:'work.html',About:'about.html'};
useEffect(()=>{
const brand=document.querySelector('.ds-nav-wrap nav > div:first-child');
if(brand){brand.style.cursor='pointer';brand.onclick=()=>{window.location.href='index.html';};}
const navEl=document.querySelector('.ds-nav-wrap nav');
const linksEl=navEl&&navEl.querySelector('div:nth-child(2)');
if(linksEl&&toggleRef.current&&toggleRef.current.parentElement!==linksEl)linksEl.appendChild(toggleRef.current);
if(navEl&&hamRef.current&&hamRef.current.parentElement!==navEl)navEl.appendChild(hamRef.current);
const links=document.querySelectorAll('.ds-nav-wrap nav a');
links.forEach(a=>{
if(a.textContent.trim()===active){
a.style.background=scrolled?'var(--gray-100)':'var(--white)';
a.style.color='var(--ink)';
a.style.fontWeight='600';
a.style.padding='6px 16px';
a.style.boxShadow=scrolled?'none':'var(--shadow-sm)';
a.style.border='1px solid var(--gray-200)';
}
});
});
return React.createElement(React.Fragment,null,
React.createElement('div',{className:'ds-nav-wrap'+(scrolled?' scrolled':'')},
React.createElement('div',{className:'wrap nav-row'},
React.createElement(Navbar,{logo:(window.__resources&&window.__resources.logo)||'assets/logo.png',links:['Home','Work','About'],active,
onNavigate:(l)=>{pamNavigate(map[l]);}}),
React.createElement('button',{ref:toggleRef,className:'theme-toggle nav-theme-toggle','aria-label':'Toggle dark mode',onClick:toggleDark},dark?Ico.sun():Ico.moon()),
React.createElement('button',{ref:hamRef,className:'hamburger','aria-label':'Menu','aria-expanded':open,onClick:()=>setOpen(o=>!o)},
open?React.createElement('svg',{width:22,height:22,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','strokeWidth':2,'strokeLinecap':'round'},React.createElement('path',{d:'M6 6l12 12M18 6L6 18'})):Ico.menu()),
React.createElement('div',{className:'mobile-menu'+(open?' open':'')},
['Home','Work','About'].map(l=>React.createElement('a',{key:l,href:map[l],className:l===active?'active':'',onClick:()=>setOpen(false)},l)),
React.createElement('button',{key:'dm',className:'mobile-theme-toggle',onClick:()=>{toggleDark();setOpen(false);}},dark?Ico.sun():Ico.moon(),dark?'Light mode':'Dark mode')))));
}
window.Header=Header;

/* ---------- footer ---------- */
function Footer(){
const c=window.PAM_CONTENT.contact;const f=window.PAM_CONTENT.footer;
return React.createElement('footer',{className:'footer',id:'connect'},
React.createElement('div',{className:'wrap footer-inner'},
React.createElement('div',{className:'footer-top'},
React.createElement('div',{className:'footer-lead reveal'},
React.createElement('h2',null,f.lead),
React.createElement('p',null,f.blurb)),
React.createElement('div',{className:'contacts reveal d1'},
React.createElement('div',{className:'contact'},Ico.mail(),React.createElement('div',{className:'contact-text'},React.createElement('span',{className:'contact-label'},'Email'),React.createElement('a',{href:'mailto:'+c.email},c.email))),
React.createElement('div',{className:'contact'},Ico.linkedin(),React.createElement('div',{className:'contact-text'},React.createElement('span',{className:'contact-label'},'LinkedIn'),React.createElement('a',{href:c.linkedinUrl,target:'_blank',rel:'noopener'},c.linkedin))),
React.createElement('div',{className:'contact'},Ico.file(),React.createElement('div',{className:'contact-text'},React.createElement('span',{className:'contact-label'},'Resume'),React.createElement('a',{href:c.resume,download:(c.resume&&c.resume.indexOf('data:')===0)?'Prasetyo-Pambudi-Resume.pdf':undefined},c.resumeLabel||'Download PDF'))))),
React.createElement('div',{className:'footer-bottom'},
React.createElement('span',null,'\u00A9 '+new Date().getFullYear()+' Prasetyo Pambudi. All rights reserved.'))));
}
window.Footer=Footer;

/* ---------- media slot (uploaded image or drag-drop placeholder) ---------- */
function MediaSlot({cid,cidDark,shape='rect',radius,placeholder,fit='cover'}){
const isDark=typeof document!=='undefined'&&document.documentElement.getAttribute('data-theme')==='dark';
const src=(isDark&&cidDark&&window.pamImg(cidDark))||window.pamImg(cid);
if(src)return React.createElement('img',{src,alt:'',style:{width:'100%',height:'100%',objectFit:fit,display:'block'}});
const pr={id:cid,shape,placeholder,fit};if(radius)pr.radius=radius;
return React.createElement('image-slot',pr);
}
window.MediaSlot=MediaSlot;

/* ---------- project card ---------- */
function ProjectCard({p,twoCol,delay}){
return React.createElement('a',{className:'pcard reveal'+(delay?' d'+delay:''),href:p.externalUrl||('project.html?p='+p.slug)},
React.createElement('div',{className:'pcard-media'},
React.createElement(MediaSlot,{cid:'thumb-'+p.slug,shape:'rect',placeholder:p.company+' \u2014 drop a project image'})),
React.createElement('div',{className:'pcard-body'},
React.createElement('span',{className:'pcard-tag'},p.tag),
React.createElement('h3',null,p.title),
React.createElement('p',null,p.desc),
React.createElement('div',{className:'pcard-foot'},
React.createElement('span',{className:'pcard-view'},'View case study'),
React.createElement('span',{className:'pcard-arrow'},Ico.arrowR({s:20})))));
}
window.ProjectCard=ProjectCard;

/* ---------- reveal on scroll ---------- */
let _revealIO=null,_revealMO=null;
function _scanReveal(){
if(!_revealIO){
_revealIO=new IntersectionObserver((entries)=>{
entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');_revealIO.unobserve(e.target);}});
},{threshold:.08,rootMargin:'0px 0px -6% 0px'});
}
document.querySelectorAll('.reveal:not(.watched)').forEach(el=>{el.classList.add('watched');_revealIO.observe(el);});
}
function initReveal(){
_scanReveal();
if(!_revealMO){_revealMO=new MutationObserver(()=>_scanReveal());_revealMO.observe(document.body,{childList:true,subtree:true});}
// React commits concurrently; re-scan for ~1.5s to catch late nodes, then a final fallback.
let n=0;const iv=setInterval(()=>{_scanReveal();if(++n>=10)clearInterval(iv);},150);
setTimeout(()=>document.querySelectorAll('.reveal:not(.in)').forEach(el=>{
const r=el.getBoundingClientRect();if(r.top<window.innerHeight&&r.bottom>0)el.classList.add('in');
}),700);
}
window.initReveal=initReveal;
