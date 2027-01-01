Park.register({
  key: 'gayforit', name: 'GayForIt', version: '0.1.3', minAppVersion: '0.13.6',
  type: 'video', category: 'adult', color: '#7A4BAA',
  description: '男性向免费公开视频目录；原站网页播放，高清会员内容仍由原站限制',
  homepage: 'https://www.gayforit.eu', domains: ['gayforit.eu'], language: 'en',
  network: {mode: 'auto'}, 
  defaultFeed: 'latest',
  feeds: [{key:'latest',label:'最新'},{key:'popular',label:'热门'}],
  searchHint: '可搜 gay men、cute twink、pretty bottom、handsome hunk、Asian gay、adult uniform roleplay；只选明确成年演员内容',
  BASE: 'https://www.gayforit.eu',
  safeUrl(value) {
    const u = Park.url.parse(value, this.BASE);
    return u && Park.url.site(this, u) ? u.href : '';
  },
  imageUrl(value) {
    let u;
    try { u = new URL(String(value || ''), this.BASE); } catch (_) { return ''; }
    if (u.protocol !== 'https:') return '';
    return Park.url.parse(u.href, this.BASE, [u.hostname])?.href || '';
  },
  async page(url) {
    const r = await this.http.get(url, {timeout:30000});
    if (!r.ok) throw Park.error('HTTP','GayForIt 页面请求失败',{status:r.status});
    const finalUrl = Park.url.response(this,r,url);
    return {doc:Park.html.parse(r.body),url:finalUrl.href,html:r.body};
  },
  cards(doc) {
    const out=[], seen=new Set();
    for (const a of doc.querySelectorAll('a[href*="/video/"]')) {
      const href=this.safeUrl(a.getAttribute('href')||'');
      const m=href && /^\/video\/(\d+\/[A-Za-z0-9_-]+)/.exec(new URL(href).pathname);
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
    const {doc,html}=await this.page(target);
    const items=this.cards(doc);
    const hasNext=/Next page|Next ›|Older/i.test(Park.html.text(doc.querySelector('.pagination,.paging,.pages')||doc));
    const cursor=hasNext ? (this.BASE+'/videos?page='+(page+1)) : undefined;
    return {items,page,hasNext,cursor};
  },
  async feed(key,req) {
    if(key==='latest') return this.listing(this.BASE+'/videos',req);
    if(key==='popular') return this.listing(this.BASE+'/videos?sort=views',req);
    throw Park.error('CONFIG','未知视频栏目');
  },
  async search(req) {
    const q=String(req.keyword||'').trim();
    if(!q) return {items:[],page:1,hasNext:false};
    const p=new URLSearchParams({search:q});
    return this.listing(this.BASE+'/search?'+p.toString(),req);
  },
  async detail(id) {
    if(!/^\d{1,20}\/[A-Za-z0-9_-]+$/.test(String(id))) throw Park.error('NOT_FOUND','视频编号无效');
    const url=this.BASE+'/video/'+id;
    const {doc,html}=await this.page(url);
    const title=Park.html.text(doc.querySelector('h1'))||Park.html.text(doc.querySelector('meta[property="og:title"]')?.getAttribute('content'));
    const image=doc.querySelector('meta[property="og:image"]')?.getAttribute('content');
    const player=/playvideo\.php\?vkey=([a-zA-Z0-9-]+)/.exec(html);
    if(!title) throw Park.error('PARSE','视频详情解析失败');
    return {id:String(id),title,url,cover:this.imageUrl(image)||'',description:Park.html.text(doc.querySelector('.description,.video-description'))||'',authors:[],chapters:null,singleChapterId:'_'};
  },
  async webVideo(id) {
    const d=await this.detail(id);
    const {html}=await this.page(d.url);
    const m=/playvideo\.php\?vkey=([a-zA-Z0-9-]+)/.exec(html);
    if(!m) return {url:d.url,navigationDomains:['gayforit.eu'],frameDomains:['gayforit.eu']};
    return {url:this.BASE+'/playvideo.php?vkey='+m[1],navigationDomains:['gayforit.eu'],frameDomains:['gayforit.eu']};
  }
});