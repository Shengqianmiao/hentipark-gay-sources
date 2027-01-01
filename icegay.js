Park.register({
  key: 'icegay', name: 'IceGay', version: '0.1.3', minAppVersion: '0.13.6',
  type: 'video', category: 'adult', color: '#36A7D6',
  description: '男性向公开视频目录；网页播放，按原站访问权限提供内容',
  homepage: 'https://www.icegay.tv', domains: ['icegay.tv'], language: 'en',
  network: {mode: 'auto'}, 
  defaultFeed: 'newest',
  feeds: [{key:'popular',label:'热门'},{key:'newest',label:'最新'},{key:'toprated',label:'评分最高'}],
  searchHint: '搜索 IceGay 视频',
  BASE: 'https://www.icegay.tv',
  safeUrl(value) {
    const u=Park.url.parse(value,this.BASE);
    return u&&Park.url.site(this,u)?u.href:'';
  },
  imageUrl(value) {
    let u;
    try { u = new URL(String(value || ''), this.BASE); } catch (_) { return ''; }
    if (u.protocol !== 'https:') return '';
    return Park.url.parse(u.href, this.BASE, [u.hostname])?.href || '';
  },
  async page(url) {
    const r=await this.http.get(url,{timeout:30000});
    if(!r.ok) throw Park.error('HTTP','IceGay 页面请求失败',{status:r.status});
    const finalUrl=Park.url.response(this,r,url);
    return {doc:Park.html.parse(r.body),url:finalUrl.href,html:r.body};
  },
  cards(doc) {
    const out=[],seen=new Set();
    for(const a of doc.querySelectorAll('a[href*="/movies/"]')) {
      const href=this.safeUrl(a.getAttribute('href')||'');
      const m=href&&/^\/movies\/(\d+\/[A-Za-z0-9_-]+)/.exec(new URL(href).pathname);
      const title=Park.html.text(a);
      if(!m||!title||seen.has(m[1])) continue;
      let node=a;
      for(let i=0;i<4&&node.parentElement;i++) node=node.parentElement;
      const img=node.querySelector('img');
      const raw=img&&(img.getAttribute('data-src')||img.getAttribute('data-original')||img.getAttribute('data-lazy-src')||img.getAttribute('src'));
      const cover=this.imageUrl(raw||'');
      seen.add(m[1]);
      out.push({id:m[1],title,cover:cover||'',coverAspect:16/9});
    }
    return out;
  },
  async listing(url,req) {
    const page=Math.max(1,Math.floor(Number(req.page)||1));
    const target=req.cursor||url;
    const {doc}=await this.page(target);
    const items=this.cards(doc);
    const next=doc.querySelector('a[rel="next"],a[href*="page="].next,.pagination a.next');
    const cursor=next?this.safeUrl(next.getAttribute('href')||''):undefined;
    return {items,page,hasNext:!!cursor,cursor};
  },
  async feed(key,req) {
    if(key==='newest') return this.listing(this.BASE+'/newest',req);
    if(key==='toprated') return this.listing(this.BASE+'/top-rated',req);
    if(key==='popular') return this.listing(this.BASE+'/videos',req);
    throw Park.error('CONFIG','未知视频栏目');
  },
  async search(req) {
    const q=String(req.keyword||'').trim();
    if(!q) return {items:[],page:1,hasNext:false};
    return this.listing(this.BASE+'/search?search='+encodeURIComponent(q),req);
  },
  async detail(id) {
    if(!/^\d{1,20}\/[A-Za-z0-9_-]+$/.test(String(id))) throw Park.error('NOT_FOUND','视频编号无效');
    const url=this.BASE+'/movies/'+id;
    const {doc}=await this.page(url);
    const title=Park.html.text(doc.querySelector('h1'))||Park.html.text(doc.querySelector('meta[property="og:title"]')?.getAttribute('content'));
    const image=doc.querySelector('meta[property="og:image"]')?.getAttribute('content');
    if(!title) throw Park.error('PARSE','视频详情解析失败');
    const authors=Array.from(doc.querySelectorAll('a[href*="/channels/"],a[href*="/pornstars/"]')).map(a=>Park.html.text(a)).filter(Boolean);
    return {id:String(id),title,url,cover:this.imageUrl(image)||'',description:'',authors,chapters:null,singleChapterId:'_'};
  },
  async webVideo(id) {
    const d=await this.detail(id);
    return {url:d.url,navigationDomains:['icegay.tv'],frameDomains:['icegay.tv']};
  }
});