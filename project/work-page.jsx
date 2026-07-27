function WorkPage(){
const {PROJECTS}=window.PAM;
return <React.Fragment>
<Header active="Work"/>
<main className="wrap">
<section className="page-head">
<span className="eyebrow reveal">Selected work</span>
<h1 className="reveal d1">Products I&rsquo;ve helped design</h1>
<p className="reveal d2">A selection of work across e-commerce, logistics, and enterprise software &mdash; and the thinking behind each one.</p>
</section>
<section className="section" style={{paddingTop:'40px'}}>
<div className="work-grid cols-2">
{PROJECTS.map((p,i)=><ProjectCard key={p.slug} p={p} twoCol delay={(i%2)+1}/>)}
</div>
</section>
</main>
<Footer/>
</React.Fragment>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<WorkPage/>);
window.initReveal();
