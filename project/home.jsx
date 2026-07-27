const TWEAK_DEFAULTS=/*EDITMODE-BEGIN*/{
"accent":"#A7B99A",
"motion":"lively",
"cardHover":"lift",
"corners":"soft",
"density":"regular",
"headerBlur":true,
"dark":false
}/*EDITMODE-END*/;

const ACCENTS={"#A7B99A":"Sage","#D0E3EA":"Sky","#E6DCC9":"Sand"};
const MOTION={calm:{y:"14px",dur:".55s"},lively:{y:"28px",dur:".8s"},off:{y:"0px",dur:"0s"}};
const HOVER={subtle:{lift:"-3px",shadow:"var(--shadow-md)"},lift:{lift:"-6px",shadow:"var(--shadow-lg)"},bold:{lift:"-10px",shadow:"var(--shadow-lg)"},none:{lift:"0px",shadow:"var(--shadow-sm)"}};
const CORNERS={sharp:"8px",soft:"12px",round:"16px"};
const DENSITY={compact:"64px",regular:"96px",spacious:"128px"};

function applyTweaks(t){
const r=document.documentElement.style;
r.setProperty('--accent',t.accent);
const m=MOTION[t.motion]||MOTION.lively;r.setProperty('--reveal-y',m.y);r.setProperty('--reveal-dur',m.dur);
const h=HOVER[t.cardHover]||HOVER.lift;r.setProperty('--card-lift',h.lift);r.setProperty('--card-shadow',h.shadow);
r.setProperty('--radius-lg',CORNERS[t.corners]||CORNERS.soft);
r.setProperty('--section-pad',DENSITY[t.density]||DENSITY.regular);
document.body.classList.toggle('motion-off',t.motion==='off');
document.body.classList.toggle('no-blur',!t.headerBlur);
if(window.pamSetDark)window.pamSetDark(!!t.dark);
}

function Home(){
const [t,setTweak]=useTweaks(TWEAK_DEFAULTS);
const {PROJECTS}=window.PAM;const C=window.PAM_CONTENT;
React.useEffect(()=>{applyTweaks(t);},[t]);
return <React.Fragment>
<Header active="Home"/>
<main>
<section className="hero-full">
<div className="wrap hero-grid">
<div className="hero-copy">
<div className="hero-meta eyebrow reveal" style={{fontSize:12,textTransform:'capitalize'}}>{C.hero.eyebrow}</div>
<h1 className="reveal d1">{C.hero.heading}</h1>
<div className="hero-cta reveal d2">
<a className="btn" href="#work">{C.hero.cta} {Ico.arrowUR({s:18})}</a>
</div>
</div>
</div>
<div className="hero-art reveal d1">
<MediaSlot cid="hero-art" shape="rect" fit="contain" placeholder="Drop your hero illustration"/>
</div>
</section>

<div className="band-white"><div className="wrap">
<section className="section" id="work">
<div className="section-head">
<h2 className="reveal">{C.selectedTitle}</h2>
<a className="link-arrow reveal" href="work.html">View all work {Ico.arrowR({s:18})}</a>
</div>
<div className="work-grid">
{PROJECTS.map((p,i)=><ProjectCard key={p.slug} p={p} delay={(i%4)+1}/>)}
</div>
</section>

<section className="worked reveal">
<div className="worked-logos">
{C.worked.map((w,i)=>w.src
?<img key={i} className="worked-logo" src={t&&t.dark&&w.srcDark?w.srcDark:w.src} alt={w.name}/>
:<span key={i} className="wordmark">{w.name}</span>)}
</div>
</section>

<section className="section about-band" id="about">
<div>
<h2 className="reveal">{C.aboutHome.heading}</h2>
<p className="reveal d1">{C.aboutHome.body}</p>
<a className="link-arrow reveal d2" href="about.html">{C.aboutHome.link} {Ico.arrowR({s:18})}</a>
</div>
<div className="about-photo reveal d1">
<MediaSlot cid="about-photo" shape="rect" fit="contain" placeholder="Drop your photo"/>
</div>
</section>
</div></div>
</main>
<Footer/>

<TweaksPanel>
<TweakSection label="Theme"/>
<TweakToggle label="Dark mode" value={t.dark} onChange={v=>setTweak('dark',v)}/>
<TweakColor label="Accent" value={t.accent} options={Object.keys(ACCENTS)} onChange={v=>setTweak('accent',v)}/>
<TweakRadio label="Corners" value={t.corners} options={['sharp','soft','round']} onChange={v=>setTweak('corners',v)}/>
<TweakSection label="Layout"/>
<TweakRadio label="Spacing" value={t.density} options={['compact','regular','spacious']} onChange={v=>setTweak('density',v)}/>
<TweakToggle label="Header blur" value={t.headerBlur} onChange={v=>setTweak('headerBlur',v)}/>
<TweakSection label="Motion"/>
<TweakRadio label="Reveal" value={t.motion} options={['calm','lively','off']} onChange={v=>setTweak('motion',v)}/>
<TweakRadio label="Card hover" value={t.cardHover} options={['subtle','lift','bold','none']} onChange={v=>setTweak('cardHover',v)}/>
</TweaksPanel>
</React.Fragment>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<Home/>);
window.initReveal();
