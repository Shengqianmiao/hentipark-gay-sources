Park.register({
  key:'gayforfans',name:'GayForFans',version:'0.1.3',minAppVersion:'0.13.6',
  type:'video',category:'adult',color:'#C84C82',
  description:'男性向公开视频目录；列表为免费公开影片，原站网页播放',
  homepage:'https://gayforfans.com',domains:['gayforfans.com','cdn.gff.network'], imageHeaders: {Referer: 'https://gayforfans.com/'}, imageHeaders: {Referer: 'https://gayforfans.com/'},
  network:{mode:'auto'},
  defaultFeed:'latest',
  searchHint:'可搜 gay men、cute twink、pretty bottom、handsome hunk、Asian gay、adult uniform roleplay；只选明确成年演员内容',
  feeds:[
    {key:'latest',label:'最新'},
    {key:'popular',label:'热门'},
    {key:'trending',label:'趋势'}
  ],
  BASE:'https://gayforfans.com',
  safeUrl(value){
    const u=Park.url.parse(value,this.BASE);
    return u && Park.url.site(this,u) ? u.href : '';
  },
  imageUrl(value) {
    let u;
    try { u = new URL(String(value || ''), this.BASE); } catch (_) { return ''; }
    if (u.protocol !== 'https:') return '';
    return Park.url.parse(u.href, this.BASE, [u.hostname])?.href || '';
  },
  async load(url){
    const r=await this.http.get(url,{timeout:30000});
    if(!r.ok) throw Park.error('HTTP','GayForFans 页面请求失败',{status:r.status});
    return Park.html.parse(r.body);
  },
  parseCards(doc){
    const items=[],seen=new Set();
    for(const a of doc.querySelectorAll('a[href*="/video/"]')){
      const href=this.safeUrl(a.getAttribute('href')||'');
      if(!href) continue;
      const id=new URL(href).pathname.replace(/^\/video\//,'').replace(/\/$/,'');
      if(!id||seen.has(id)) continue;
      let node=a;
      for(let i=0;i<4&&node.parentElement;i++) node=node.parentElement;
      const title=Park.html.text(a)||Park.html.text(node.querySelector('h2,h3,.title'));
      if(!title) continue;
      const img=node.querySelector('img');
      const raw=img&&(img.getAttribute('data-src')||img.getAttribute('data-original')||img.getAttribute('data-lazy-src')||img.getAttribute('src'));
      const cover=this.imageUrl(raw||'');
      const locked=/locked|premium|members only/i.test(Park.html.text(node));
      if(locked) continue;
      seen.add(id);
      items.push({id,title,url:href,cover:cover||''});
    }
    return items;
  },
  async feed(key,{page=1,cursor=null}={}){
    const routes={latest:'/latest',popular:'/popular',trending:'/trending'};
    if(!routes[key]) throw Park.error('CONFIG','未知栏目');
    const n=Math.max(1,Math.floor(Number(page)||1));
    const url=cursor||this.BASE+routes[key]+(n>1?'?page='+n:'');
    const doc=await this.load(url);
    const items=this.parseCards(doc);
    const next=doc.querySelector('a[rel="next"],a.next,[aria-label="Next"]');
    const nextUrl=next?this.safeUrl(next.getAttribute('href')||''):'';
    return {items,page:n,hasNext:!!nextUrl,cursor:nextUrl||undefined};
  },
  async search({keyword,page=1}){
    const q=String(keyword||'').trim();
    if(!q) return {items:[],page:1,hasNext:false};
    const url=this.BASE+'/search?q='+encodeURIComponent(q)+(page>1?'&page='+page:'');
    const doc=await this.load(url);
    const items=this.parseCards(doc);
    const next=doc.querySelector('a[rel="next"],a.next,[aria-label="Next"]');
    const nextUrl=next?this.safeUrl(next.getAttribute('href')||''):'';
    return {items,page,hasNext:!!nextUrl,cursor:nextUrl||undefined};
  },
  async detail(id){
    const slug=String(id||'');
    if(!/^[A-Za-z0-9_-]{1,220}$/.test(slug)) throw Park.error('NOT_FOUND','视频编号无效');
    const url=this.BASE+'/video/'+slug;
    const doc=await this.load(url);
    const title=Park.html.text(doc.querySelector('h1'));
    if(!title) throw Park.error('PARSE','GayForFans 详情页解析失败');
    const image=doc.querySelector('meta[property="og:image"]')?.getAttribute('content');
    const desc=Park.html.text(doc.querySelector('[class*="description"],.video-description'));
    return {id,title,url,cover:this.imageUrl(image||'')||'',description:desc||'',singleChapterId:'_'};
  },
  async webVideo(id){
    const d=await this.detail(id);
    return {url:d.url,navigationDomains:['gayforfans.com'],frameDomains:['gayforfans.com','cdn.gff.network']};
  }
});