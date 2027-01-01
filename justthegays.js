Park.register({
  key: 'justthegays', name: 'JustTheGays', version: '0.1.3', minAppVersion: '0.13.6',
  type: 'video', category: 'adult', color: '#D64B87',
  description: '男性向公开视频聚合目录；仅使用原站网页播放器，不提取或伪造媒体直链',
  homepage: 'https://justthegays.tv', domains: ['justthegays.tv'], language: 'en',
  network: {mode: 'auto'},
  
  defaultFeed: 'latest',
  feeds: [{key:'latest',label:'最新'}],
  BASE: 'https://justthegays.tv',
  safeUrl(value) {
    const u=Park.url.parse(value,this.BASE);
    return u && Park.url.site(this,u) ? u.href : '';
  },
  imageUrl(value) {
    let u;
    try { u = new URL(String(value || ''), this.BASE); } catch (_) { return ''; }
    if (u.protocol !== 'https:') return '';
    return Park.url.parse(u.href, this.BASE, [u.hostname])?.href || '';
  },
  async page(url) {
    const r=await this.http.get(url,{timeout:30000});
    if(!r.ok) throw Park.error('HTTP','JustTheGays 页面请求失败',{status:r.status});
    const finalUrl=Park.url.response(this,r,url);
    return {doc:Park.html.parse(r.body),url:finalUrl.href};
  },
  cards(doc) {
    const out=[],seen=new Set();
    for(const a of doc.querySelectorAll('a[href*="/video/"]')) {
      const href=this.safeUrl(a.getAttribute('href')||'');
      if(!href) continue;
      const path=new URL(href).pathname;
      const m=/^\/video\/([A-Za-z0-9_-]+)\/?$/.exec(path);
      if(!m||seen.has(m[1])) continue;
      let node=a;
      for(let i=0;i<5&&node.parentElement;i++) node=node.parentElement;
      const title=Park.html.text(a)||Park.html.text(node.querySelector('h2,h3,.title'));
      if(!title) continue;
      const img=node.querySelector('img');
      const raw=img&&(img.getAttribute('data-src')||img.getAttribute('data-original')||img.getAttribute('data-lazy-src')||img.getAttribute('src'));
      const cover=this.imageUrl(raw||'');
      seen.add(m[1]);
      out.push({id:m[1],title, url:href,cover:cover||'',coverAspect:16/9});
    }
    return out;
  },
  async feed(key,{page=1,cursor=null}={}) {
    if(key!=='latest') throw Park.error('CONFIG','未知视频栏目');
    const n=Math.max(1,Math.floor(Number(page)||1));
    const url=cursor|| (n===1?this.BASE+'/p7180/latest':this.BASE+'/p7180/latest?page='+n);
    const {doc}=await this.page(url);
    const items=this.cards(doc);
    const next=doc.querySelector('a[rel="next"],.pagination a.next,a.next[href]');
    const nextUrl=next?this.safeUrl(next.getAttribute('href')||''):'';
    return {items,page:n,hasNext:!!nextUrl,cursor:nextUrl||undefined};
  },
  async detail(id) {
    const slug=String(id||'');
    if(!/^[A-Za-z0-9_-]{1,220}$/.test(slug)) throw Park.error('NOT_FOUND','视频编号无效');
    const url=this.BASE+'/video/'+slug;
    const {doc}=await this.page(url);
    const title=Park.html.text(doc.querySelector('h1'));
    const image=doc.querySelector('meta[property="og:image"]')?.getAttribute('content');
    if(!title) throw Park.error('PARSE','视频详情解析失败');
    const description=Park.html.text(doc.querySelector('.description,.video-description,.entry-content'))||'';
    return {id:slug,title,url,cover:this.imageUrl(image||'')||'',description,authors:[],chapters:null,singleChapterId:'_'};
  },
  async webVideo(id) {
    const d=await this.detail(id);
    const embed=this.BASE+'/embed/'+encodeURIComponent(d.id)+'/';
    return {url:embed,navigationDomains:['justthegays.tv'],frameDomains:['justthegays.tv']};
  }
});