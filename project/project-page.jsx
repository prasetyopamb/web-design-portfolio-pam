function ProjectPage(){
const {PROJECTS}=window.PAM;
const slug=new URLSearchParams(location.search).get('p');
let idx=PROJECTS.findIndex(x=>x.slug===slug); if(idx<0) idx=0;
const p=PROJECTS[idx];
const next=PROJECTS[(idx+1)%PROJECTS.length];
const prev=PROJECTS[(idx-1+PROJECTS.length)%PROJECTS.length];
React.useEffect(()=>{document.title=p.title+' — Prasetyo Pambudi';},[]);
return <React.Fragment>
<Header active="Work"/>
<main className="wrap">
<section className="page-head">
<div className="breadcrumb reveal"><a href="work.html">Work</a><span>/</span><span>{p.company}</span></div>
<div className="reveal d1" style={{margin:'18px 0'}}><span className={'badge '+p.accent}>{p.tag}</span></div>
<h1 className="reveal d1">{p.title}</h1>
<p className="reveal d2">{p.summary}</p>
</section>
<div className="detail-hero-media reveal">
<MediaSlot cid={'detail-hero-'+p.slug} shape="rect" placeholder={p.company+' — drop a cover image'}/>
</div>
<section className="meta-grid reveal">
<div className="meta-item"><div className="k">Role</div><div className="v">{p.role}</div></div>
<div className="meta-item"><div className="k">Timeline</div><div className="v">{p.year}</div></div>
<div className="meta-item"><div className="k">Team</div><div className="v">{p.team}</div></div>
<div className="meta-item"><div className="k">Platform</div><div className="v">{p.platform}</div></div>
</section>
<section className="detail-body">
<div className="col-label reveal">Case study</div>
<div className="prose reveal d1">
<h3>Overview</h3>
<p>{p.overview}</p>
<h3>The problem</h3>
<p>{p.problem}</p>
<h3>Outcome</h3>
<p>{p.outcome}</p>
</div>
</section>
<section className="gallery">
<div className="g-item full reveal"><image-slot id={'g1-'+p.slug} shape="rect" placeholder="Drop a screen"></image-slot></div>
<div className="g-item reveal d1"><image-slot id={'g2-'+p.slug} shape="rect" placeholder="Drop a screen"></image-slot></div>
<div className="g-item reveal d2"><image-slot id={'g3-'+p.slug} shape="rect" placeholder="Drop a screen"></image-slot></div>
</section>
<section className="detail-nav">
<a href={'project.html?p='+prev.slug}><span className="dir">Previous</span><span className="t">{prev.title}</span></a>
<a className="next" href={'project.html?p='+next.slug}><span className="dir">Next</span><span className="t">{next.title}</span></a>
</section>
</main>
<Footer/>
</React.Fragment>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<ProjectPage/>);
window.initReveal();
