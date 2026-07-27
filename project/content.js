/* Central editable content store for the Pam portfolio.
   Loaded (plain <script>) BEFORE shared.jsx on every page and in the admin tool.
   Defaults below are deep-merged with any overrides saved by the admin tool
   into localStorage['pam_content_v1']. */
(function(){try{if(localStorage.getItem('pam_dark')==='1')document.documentElement.setAttribute('data-theme','dark');}catch(e){}})();
function res(id,fallback){return (window.__resources&&window.__resources[id])||fallback;}
(function(){
const DEFAULTS={
hero:{
eyebrow:'Prasetyo Pambudi \u00B7 Product Designer',
heading:'A closer look at the products I\u2019ve helped design\u2014and the thinking behind them.',
cta:'See my work'
},
selectedTitle:'Selected Work',
workedTitle:'Worked with',
worked:[{name:'tokopedia',src:''},{name:'Jiva',src:''},{name:'ninja van',src:''}],
aboutHome:{
heading:'About me',
body:'I\u2019m Pam, a Product Designer with experience designing products across e-commerce, logistics, and enterprise software. I\u2019m curious about how products work and enjoy untangling complex problems.',
link:'Learn more about my journey'
},
aboutPage:{
eyebrow:'About',
heading:'I design with clarity and intention.',
p1:'I\u2019m Pam, a Product Designer with experience across e-commerce, logistics, and enterprise software. I\u2019m curious about how products work and enjoy untangling complex problems \u2014 turning them into thoughtful, practical experiences.',
p2:'I like collaborating with cross-functional teams, and I believe good design speaks simply, stays honest, and adds real value.',
principles:[
['01','Understand before design','I start with context, people, and the real problem before touching a screen.'],
['02','Less, but better','I remove clutter so the things that matter can do their work clearly.'],
['03','Design with empathy','I center people\u2019s goals and feelings, not just the happy path.'],
['04','Build with consistency','I favour predictable, systemic patterns that scale across teams.']
],
experience:[
['Tokopedia','Product Designer \u2014 campaign management, account security, merchant lending, payments','2019 \u2014 2022'],
['Jiva Agriculture Indonesia','Product Designer \u2014 crop transaction & dispatch experience','2023 \u2014 2024'],
['Ninja Van','Product Designer \u2014 logistics solutions for driver operations','2024 \u2014 2026']
],
education:[
['Bachelor of Computer Science (B.Sc.)','IPB University','2015 \u2014 2020']
],
skills:[
['Tools','Figma, Sketch, Miro, Maze, Figma Make'],
['Design','Design thinking, wireframing, prototyping, design systems, AI-assisted (vibe) design with Claude'],
['Research','Usability testing, user interviews, surveys, benchmarking']
],
quote:'Speak simply. Be honest. Add value.'
},
footer:{
lead:'Let\u2019s connect',
blurb:'Open to projects, roles, and good design conversations.'
},
contact:{
email:'prasetyopambudi11@gmail.com',
linkedin:'linkedin.com/in/prasetyo-pam',
linkedinUrl:'https://www.linkedin.com/in/prasetyo-pam',
resume:res('resume-pdf','assets/Prasetyo-Pambudi-Resume.pdf'),
resumeLabel:'Download PDF'
},
projects:[
{slug:'tokopedia',company:'Tokopedia — Account Center',tag:'E-commerce',accent:'sage',
title:'Login by Scan QR',
desc:'Redesigning desktop authentication to remove SMS OTP dependency and login friction.',
externalUrl:'case-study-tokopedia-qr-login.html'},
{slug:'jiva',company:'Tokopedia — Campaign Management',tag:'E-commerce',accent:'sky',
title:'Cart Abandonment Widget',
desc:'A homepage widget that brought customers back to abandoned carts, designed to coexist with everything else competing for that space.',
externalUrl:'case-study-cart-abandonment-widget.html'}
],
/* image id -> data URL or path (set by the admin tool, or defaulted here). ids: hero-art, about-photo,
   about-page-photo, thumb-<slug>, detail-hero-<slug> */
images:{'hero-art':res('hero-art','assets/hero-art.png'),'about-photo':res('about-photo','assets/about-photo.png'),'about-page-photo':res('about-photo','assets/about-photo.png'),'thumb-tokopedia':res('thumb-tokopedia','assets/thumb-tokopedia.jpg'),'detail-hero-tokopedia':res('thumb-tokopedia','assets/thumb-tokopedia.jpg'),'thumb-jiva':res('thumb-jiva','assets/thumb-jiva.jpg'),'detail-hero-jiva':res('thumb-jiva','assets/thumb-jiva.jpg'),'notfound-art':res('notfound-art','assets/notfound-art.png'),'notfound-art-dark':res('notfound-art-dark','assets/notfound-art-dark.png')}
};
const STORE_KEY='pam_content_v2';
function isObj(x){return x&&typeof x==='object'&&!Array.isArray(x);}
function merge(base,over){
const out=Array.isArray(base)?base.slice():Object.assign({},base);
if(!over)return out;
if(Array.isArray(base))return Array.isArray(over)?over.slice():out;
Object.keys(over).forEach(k=>{
if(isObj(base[k])&&isObj(over[k]))out[k]=merge(base[k],over[k]);
else out[k]=over[k];
});
return out;
}
let saved=null;
try{saved=JSON.parse(localStorage.getItem(STORE_KEY)||'null');}catch(e){}
const C=merge(DEFAULTS,saved);
if(Array.isArray(C.worked))C.worked=C.worked.map(w=>typeof w==='string'?{name:w,src:''}:w);
if(!C.workedTitle)C.workedTitle=DEFAULTS.workedTitle;
window.PAM_DEFAULTS=DEFAULTS;
window.PAM_CONTENT=C;
window.PAM={PROJECTS:C.projects,CONTACT:C.contact};
window.PAM_STORE_KEY=STORE_KEY;
window.pamImg=function(id){return (C.images&&C.images[id])||'';};
window.pamSaveContent=function(next){localStorage.setItem(STORE_KEY,JSON.stringify(next));};
})();
