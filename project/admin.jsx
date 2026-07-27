const {useState,useRef}=React;
const clone=o=>JSON.parse(JSON.stringify(o));
const ACCENTS=['sage','sky','sand','neutral'];
const MAX_IMG_BYTES=2*1024*1024;
function formatBytes(b){if(b<1024)return b+' B';if(b<1024*1024)return (b/1024).toFixed(0)+' KB';return (b/(1024*1024)).toFixed(1)+' MB';}
function dataUrlBytes(u){if(!u)return 0;const i=u.indexOf(',');if(i<0)return 0;const b64=u.slice(i+1);return Math.floor(b64.length*0.75);}

function readFileDataURL(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file);});}

function Field({label,value,onChange,textarea,type='text',placeholder}){
return <div className={'f'+(textarea?' full':'')}>
<label>{label}</label>
{textarea
?<textarea value={value||''} placeholder={placeholder} onChange={e=>onChange(e.target.value)}/>
:<input type={type} value={value||''} placeholder={placeholder} onChange={e=>onChange(e.target.value)}/>}
</div>;
}

function ImageRow({name,hint,src,onFile,onClear}){
const inp=useRef();
const [err,setErr]=useState('');
const size=dataUrlBytes(src);
return <div className="imgrow">
<div className="thumb" style={src?{backgroundImage:`url(${src})`}:{}}>{src?'':'none'}</div>
<div className="imgmeta">
<div className="n">{name}</div>
<div className="s">{hint} · max {formatBytes(MAX_IMG_BYTES)}{src?' · '+formatBytes(size):''}</div>
{err?<div className="s err">{err}</div>:null}
</div>
<input ref={inp} type="file" accept="image/*" style={{display:'none'}} onChange={async e=>{const f=e.target.files[0];if(!f)return;if(f.size>MAX_IMG_BYTES){setErr('File is '+formatBytes(f.size)+' — exceeds the '+formatBytes(MAX_IMG_BYTES)+' limit');e.target.value='';return;}setErr('');onFile(await readFileDataURL(f));e.target.value='';}}/>
<button className="abtn mini" onClick={()=>inp.current.click()}>{src?'Replace':'Upload'}</button>
{src?<button className="abtn mini ghost" onClick={()=>{onClear();setErr('');}}>Clear</button>:null}
</div>;
}

function App(){
const [data,setData]=useState(clone(window.PAM_CONTENT));
const [toast,setToast]=useState('');
const importRef=useRef();
const set=(fn)=>setData(d=>{const n=clone(d);fn(n);return n;});
const setImg=(id,val)=>set(n=>{n.images=n.images||{};if(val)n.images[id]=val;else delete n.images[id];});
const flash=(m)=>{setToast(m);setTimeout(()=>setToast(''),1900);};
const save=()=>{try{window.pamSaveContent(data);flash('Saved — reload the site to see changes');}catch(e){flash('Could not save: '+(e&&e.name==='QuotaExceededError'?'storage full (image too large)':e.message));}};
const resetAll=()=>{if(confirm('Reset all content to the original defaults? This clears your saved edits.')){const d=clone(window.PAM_DEFAULTS);setData(d);window.pamSaveContent(d);flash('Reset to defaults');}};
const exportJSON=()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='pam-content.json';a.click();};
const importJSON=async e=>{const f=e.target.files[0];if(!f)return;try{const t=await f.text();setData(clone(JSON.parse(t)));flash('Imported — review, then Save');}catch(err){flash('Invalid JSON file');}e.target.value='';};

const P=data;
const addRow=(key,row)=>set(n=>{n.aboutPage[key]=n.aboutPage[key].concat([row]);});
const delRow=(key,i)=>set(n=>{n.aboutPage[key]=n.aboutPage[key].filter((_,x)=>x!==i);});

return <React.Fragment>
<div className="admin-top">
<div className="admin-top-inner">
<div className="admin-title">Content Editor<small>Pam portfolio · edits save to this browser</small></div>
<div className="admin-actions">
<a className="abtn ghost" href="index.html" target="_blank" rel="noopener">Open site ↗</a>
<button className="abtn" onClick={()=>{setData(clone(window.PAM_CONTENT));flash('Changes discarded');}}>Cancel</button>
<button className="abtn primary" onClick={save}>Save changes</button>
</div>
</div>
</div>

<div className="admin-wrap">

<div className="card">
<h2>Hero</h2>
<p className="hint">The top of the homepage.</p>
<div className="grid2">
<Field label="Eyebrow" value={P.hero.eyebrow} onChange={v=>set(n=>n.hero.eyebrow=v)}/>
<Field label="Button label" value={P.hero.cta} onChange={v=>set(n=>n.hero.cta=v)}/>
<Field label="Headline" textarea value={P.hero.heading} onChange={v=>set(n=>n.hero.heading=v)}/>
</div>
</div>

<div className="card">
<h2>Images</h2>
<p className="hint">JPG or PNG. Large files may exceed this browser’s storage — keep images reasonably sized.</p>
<ImageRow name="Hero illustration" hint="Homepage hero" src={window.pamImgOf(P,'hero-art')} onFile={v=>setImg('hero-art',v)} onClear={()=>setImg('hero-art')}/>
<ImageRow name="About photo (home)" hint="About-me section on homepage" src={window.pamImgOf(P,'about-photo')} onFile={v=>setImg('about-photo',v)} onClear={()=>setImg('about-photo')}/>
<ImageRow name="About photo (about page)" hint="Top of the About page" src={window.pamImgOf(P,'about-page-photo')} onFile={v=>setImg('about-page-photo',v)} onClear={()=>setImg('about-page-photo')}/>
</div>

<div className="card">
<h2>Selected work</h2>
<div className="grid2">
<Field label="Section title" value={P.selectedTitle} onChange={v=>set(n=>n.selectedTitle=v)}/>
</div>
{P.projects.map((pr,i)=>(
<div className="subcard" key={pr.slug}>
<h3><span className="pill">{pr.slug}</span>{pr.title}</h3>
<div className="grid2">
<Field label="Company" value={pr.company} onChange={v=>set(n=>n.projects[i].company=v)}/>
<Field label="Tag" value={pr.tag} onChange={v=>set(n=>n.projects[i].tag=v)}/>
<div className="f"><label>Accent</label><select value={pr.accent} onChange={e=>set(n=>n.projects[i].accent=e.target.value)}>{ACCENTS.map(a=><option key={a} value={a}>{a}</option>)}</select></div>
<Field label="Title" value={pr.title} onChange={v=>set(n=>n.projects[i].title=v)}/>
<Field label="Card description" textarea value={pr.desc} onChange={v=>set(n=>n.projects[i].desc=v)}/>
<Field label="Summary (detail intro)" textarea value={pr.summary} onChange={v=>set(n=>n.projects[i].summary=v)}/>
<Field label="Role" value={pr.role} onChange={v=>set(n=>n.projects[i].role=v)}/>
<Field label="Timeline" value={pr.year} onChange={v=>set(n=>n.projects[i].year=v)}/>
<Field label="Team" value={pr.team} onChange={v=>set(n=>n.projects[i].team=v)}/>
<Field label="Platform" value={pr.platform} onChange={v=>set(n=>n.projects[i].platform=v)}/>
<Field label="Overview" textarea value={pr.overview} onChange={v=>set(n=>n.projects[i].overview=v)}/>
<Field label="The problem" textarea value={pr.problem} onChange={v=>set(n=>n.projects[i].problem=v)}/>
<Field label="Outcome" textarea value={pr.outcome} onChange={v=>set(n=>n.projects[i].outcome=v)}/>
</div>
<ImageRow name="Card thumbnail" hint="Shown on Home & Work grids" src={window.pamImgOf(P,'thumb-'+pr.slug)} onFile={v=>setImg('thumb-'+pr.slug,v)} onClear={()=>setImg('thumb-'+pr.slug)}/>
<ImageRow name="Cover image" hint="Top of the case-study page" src={window.pamImgOf(P,'detail-hero-'+pr.slug)} onFile={v=>setImg('detail-hero-'+pr.slug,v)} onClear={()=>setImg('detail-hero-'+pr.slug)}/>
</div>
))}
</div>

<div className="card">
<h2>Worked with</h2>
<p className="hint">Upload a logo image for each company. The number of logos here is exactly what shows on the homepage. Transparent PNG works best. Add a dark-mode variant if the logo needs different colors on a dark background — it swaps in automatically when dark mode is on.</p>
<div className="grid2">
<Field label="Section title" value={P.workedTitle} onChange={v=>set(n=>n.workedTitle=v)}/>
</div>
{P.worked.map((w,i)=>(
<WorkedRow key={i} w={w} idx={i}
onName={v=>set(n=>n.worked[i].name=v)}
onFile={v=>set(n=>n.worked[i].src=v)}
onClearImg={()=>set(n=>n.worked[i].src='')}
onFileDark={v=>set(n=>n.worked[i].srcDark=v)}
onClearImgDark={()=>set(n=>n.worked[i].srcDark='')}
onDelete={()=>set(n=>n.worked=n.worked.filter((_,x)=>x!==i))}/>
))}
<button className="abtn mini" onClick={()=>set(n=>n.worked=n.worked.concat([{name:'',src:''}]))}>+ Add company</button>
</div>

<div className="card">
<h2>About (homepage teaser)</h2>
<div className="grid2">
<Field label="Heading" value={P.aboutHome.heading} onChange={v=>set(n=>n.aboutHome.heading=v)}/>
<Field label="Link label" value={P.aboutHome.link} onChange={v=>set(n=>n.aboutHome.link=v)}/>
<Field label="Body" textarea value={P.aboutHome.body} onChange={v=>set(n=>n.aboutHome.body=v)}/>
</div>
</div>

<div className="card">
<h2>About page</h2>
<div className="grid2">
<Field label="Eyebrow" value={P.aboutPage.eyebrow} onChange={v=>set(n=>n.aboutPage.eyebrow=v)}/>
<Field label="Heading" value={P.aboutPage.heading} onChange={v=>set(n=>n.aboutPage.heading=v)}/>
<Field label="Paragraph 1" textarea value={P.aboutPage.p1} onChange={v=>set(n=>n.aboutPage.p1=v)}/>
<Field label="Paragraph 2" textarea value={P.aboutPage.p2} onChange={v=>set(n=>n.aboutPage.p2=v)}/>
<Field label="Closing quote" value={P.aboutPage.quote} onChange={v=>set(n=>n.aboutPage.quote=v)}/>
</div>

<div className="subcard">
<h3>How I work — principles</h3>
{P.aboutPage.principles.map((r,i)=>(
<div className="rowline" key={i}>
<input value={r[0]} placeholder="01" onChange={e=>set(n=>n.aboutPage.principles[i][0]=e.target.value)}/>
<input value={r[1]} placeholder="Title" onChange={e=>set(n=>n.aboutPage.principles[i][1]=e.target.value)}/>
<input value={r[2]} placeholder="Description" onChange={e=>set(n=>n.aboutPage.principles[i][2]=e.target.value)}/>
<button className="abtn mini ghost" onClick={()=>delRow('principles',i)}>Remove</button>
</div>))}
<button className="abtn mini" onClick={()=>addRow('principles',['','',''])}>+ Add principle</button>
</div>

<div className="subcard">
<h3>Experience</h3>
{P.aboutPage.experience.map((r,i)=>(
<div className="rowline exp" key={i}>
<input value={r[0]} placeholder="Company" onChange={e=>set(n=>n.aboutPage.experience[i][0]=e.target.value)}/>
<input value={r[1]} placeholder="Role" onChange={e=>set(n=>n.aboutPage.experience[i][1]=e.target.value)}/>
<input value={r[2]} placeholder="Years" onChange={e=>set(n=>n.aboutPage.experience[i][2]=e.target.value)}/>
<button className="abtn mini ghost" onClick={()=>delRow('experience',i)}>Remove</button>
</div>))}
<button className="abtn mini" onClick={()=>addRow('experience',['','',''])}>+ Add role</button>
</div>
</div>

<div className="card">
<h2>Footer &amp; contact</h2>
<div className="grid2">
<Field label="Footer heading" value={P.footer.lead} onChange={v=>set(n=>n.footer.lead=v)}/>
<Field label="Footer blurb" value={P.footer.blurb} onChange={v=>set(n=>n.footer.blurb=v)}/>
<Field label="Email" value={P.contact.email} onChange={v=>set(n=>n.contact.email=v)}/>
<Field label="LinkedIn (display text)" value={P.contact.linkedin} onChange={v=>set(n=>n.contact.linkedin=v)}/>
<Field label="LinkedIn URL" value={P.contact.linkedinUrl} onChange={v=>set(n=>n.contact.linkedinUrl=v)}/>
<Field label="Resume link label" value={P.contact.resumeLabel} onChange={v=>set(n=>n.contact.resumeLabel=v)}/>
<Field label="Resume link (URL)" value={P.contact.resume==='#'||(P.contact.resume||'').indexOf('data:')===0?'':P.contact.resume} placeholder="https://…" onChange={v=>set(n=>n.contact.resume=v||'#')}/>
</div>
<ResumeUpload P={P} set={set}/>
</div>

</div>
<div className={'toast'+(toast?' show':'')}>{toast}</div>
</React.Fragment>;
}

function WorkedRow({w,idx,onName,onFile,onClearImg,onFileDark,onClearImgDark,onDelete}){
const inp=useRef();
const inpDark=useRef();
const [err,setErr]=useState('');
const [errDark,setErrDark]=useState('');
const size=dataUrlBytes(w.src);
const sizeDark=dataUrlBytes(w.srcDark);
return <div className="imgrow" style={{alignItems:'flex-start'}}>
<div className="thumb" style={w.src?{backgroundImage:`url(${w.src})`,backgroundSize:'contain',backgroundColor:'var(--white)'}:{}}>{w.src?'':'logo'}</div>
<div style={{flex:1}}>
<div style={{display:'flex',alignItems:'center',gap:10}}>
<input value={w.name||''} placeholder={'Company name '+(idx+1)} onChange={e=>onName(e.target.value)} style={{flex:1,fontFamily:'var(--font-sans)',fontSize:14,border:'1px solid var(--gray-300)',borderRadius:'var(--radius-md)',padding:'8px 10px'}}/>
<input ref={inp} type="file" accept="image/*" style={{display:'none'}} onChange={async e=>{const f=e.target.files[0];if(!f)return;if(f.size>MAX_IMG_BYTES){setErr('File is '+formatBytes(f.size)+' — exceeds the '+formatBytes(MAX_IMG_BYTES)+' limit');e.target.value='';return;}setErr('');onFile(await readFileDataURL(f));e.target.value='';}}/>
<button className="abtn mini" onClick={()=>inp.current.click()}>{w.src?'Replace':'Upload'}</button>
{w.src?<button className="abtn mini ghost" onClick={()=>{onClearImg();setErr('');}}>Clear</button>:null}
<button className="abtn mini ghost" onClick={onDelete}>Delete</button>
</div>
<div className="s" style={{marginTop:6,fontSize:12,color:'var(--text-muted)'}}>{w.src?'Logo image uploaded':'Text shown until you upload a logo'} · max {formatBytes(MAX_IMG_BYTES)}{w.src?' · '+formatBytes(size):''}</div>
{err?<div className="s err" style={{marginTop:2}}>{err}</div>:null}
<div style={{display:'flex',alignItems:'center',gap:10,marginTop:10,paddingTop:10,borderTop:'1px dashed var(--gray-200)'}}>
<div className="thumb" style={Object.assign({width:56,height:40},w.srcDark?{backgroundImage:`url(${w.srcDark})`,backgroundSize:'contain',backgroundColor:'#1C1F23'}:{backgroundColor:'#1C1F23'})}>{w.srcDark?'':''}</div>
<span style={{fontSize:13,color:'var(--text-muted)',flex:1}}>Dark-mode logo {w.srcDark?'uploaded · '+formatBytes(sizeDark):'(optional — falls back to the logo above)'} · max {formatBytes(MAX_IMG_BYTES)}{errDark?<span className="err" style={{display:'block'}}>{errDark}</span>:null}</span>
<input ref={inpDark} type="file" accept="image/*" style={{display:'none'}} onChange={async e=>{const f=e.target.files[0];if(!f)return;if(f.size>MAX_IMG_BYTES){setErrDark('File is '+formatBytes(f.size)+' — exceeds the '+formatBytes(MAX_IMG_BYTES)+' limit');e.target.value='';return;}setErrDark('');onFileDark(await readFileDataURL(f));e.target.value='';}}/>
<button className="abtn mini" onClick={()=>inpDark.current.click()}>{w.srcDark?'Replace':'Upload'}</button>
{w.srcDark?<button className="abtn mini ghost" onClick={()=>{onClearImgDark();setErrDark('');}}>Clear</button>:null}
</div>
</div>
</div>;
}

function ResumeUpload({P,set}){
const inp=useRef();
const isPdf=(P.contact.resume||'').indexOf('data:')===0;
return <div className="imgrow" style={{marginTop:8}}>
<div className="thumb" style={{fontSize:20}}>{isPdf?'PDF':'—'}</div>
<div className="imgmeta"><div className="n">Resume file (PDF)</div><div className="s">{isPdf?'A PDF is attached — the footer link downloads it.':'Or paste a URL above instead.'}</div></div>
<input ref={inp} type="file" accept="application/pdf" style={{display:'none'}} onChange={async e=>{const f=e.target.files[0];if(f){const r=new FileReader();r.onload=()=>set(n=>n.contact.resume=r.result);r.readAsDataURL(f);}e.target.value='';}}/>
<button className="abtn mini" onClick={()=>inp.current.click()}>{isPdf?'Replace':'Upload PDF'}</button>
{isPdf?<button className="abtn mini ghost" onClick={()=>set(n=>n.contact.resume='#')}>Clear</button>:null}
</div>;
}

// helper: read image from a working-copy object (not global store)
window.pamImgOf=function(obj,id){return (obj.images&&obj.images[id])||'';};

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
