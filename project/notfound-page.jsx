function NotFoundPage(){
return <React.Fragment>
<Header active=""/>
<main className="wrap">
<section className="notfound">
<div className="notfound-copy">
<div className="notfound-eyebrow reveal">404</div>
<h1 className="reveal d1">Page not found.</h1>
<p className="reveal d2">Looks like the page you&rsquo;re looking for has moved, been removed, or never existed.</p>
<a className="btn reveal d2" href="index.html">Back to home {Ico.arrowUR({s:18})}</a>
<div className="notfound-shrug reveal d3">¯\_(ツ)_/¯</div>
<div className="notfound-hint reveal d3">Let&rsquo;s start from the beginning.</div>
</div>
<div className="notfound-art reveal d1">
<MediaSlot cid="notfound-art" cidDark="notfound-art-dark" shape="rect" fit="contain" placeholder="Drop a 404 illustration"/>
</div>
</section>
</main>
</React.Fragment>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<NotFoundPage/>);
window.initReveal();
