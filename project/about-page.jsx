function AboutPage(){
const c=window.PAM_CONTENT.contact;
const A=window.PAM_CONTENT.aboutPage;
return <React.Fragment>
<Header active="About"/>
<main className="wrap">
<section className="about-hero">
<div>
<span className="eyebrow reveal">{A.eyebrow}</span>
<h1 className="reveal d1">{A.heading}</h1>
<p className="reveal d2">{A.p1}</p>
{A.p2?<p className="reveal d3">{A.p2}</p>:null}
</div>
<div className="about-photo reveal d1">
<MediaSlot cid="about-page-photo" shape="rect" fit="contain" placeholder="Drop your photo"/>
</div>
</section>

<section className="section">
<div className="section-head"><h2 className="reveal">How I work</h2></div>
<div className="principles">
{A.principles.map((pr,i)=>(
<div key={i} className={'principle reveal d'+((i%2)+1)}>
<div className="num">{pr[0]}</div>
<h3>{pr[1]}</h3>
<p>{pr[2]}</p>
</div>))}
</div>
</section>

<section className="section" style={{paddingTop:0}}>
<div className="section-head"><h2 className="reveal">Experience</h2></div>
<div>
{A.experience.map((e,i)=>(
<div key={i} className={'exp-row reveal'+(i?' d1':'')}>
<div className="co">{e[0]}</div>
<div className="role">{e[1]}</div>
<div className="yr">{e[2]}</div>
</div>))}
</div>
</section>

<section className="section" style={{paddingTop:0}}>
<div className="section-head"><h2 className="reveal">Education</h2></div>
<div>
{A.education.map((e,i)=>(
<div key={i} className={'exp-row reveal'+(i?' d1':'')}>
<div className="co">{e[0]}</div>
<div className="role">{e[1]}</div>
<div className="yr">{e[2]}</div>
</div>))}
</div>
</section>

<section className="section" style={{paddingTop:0}}>
<div className="section-head"><h2 className="reveal">Skills</h2></div>
<div className="principles">
{A.skills.map((s,i)=>(
<div key={i} className={'principle reveal d'+((i%2)+1)}>
<h3>{s[0]}</h3>
<p>{s[1]}</p>
</div>))}
</div>
</section>

<section className="section" style={{textAlign:'center'}}>
<p className="quote reveal">&ldquo;{A.quote}&rdquo;</p>
<div className="reveal d1" style={{marginTop:'32px'}}>
<a className="btn" href={'mailto:'+c.email}>Get in touch {Ico.arrowUR({s:18})}</a>
</div>
</section>
</main>
<Footer/>
</React.Fragment>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<AboutPage/>);
window.initReveal();
