Park.register({
  key:'xnxx_gay',name:'XNXX Gay',version: '0.1.6',minAppVersion:'0.13.6',
  type:'video',category:'adult',color:'#E0A12E',
  description:'XNXX Gay 分类免费视频目录；跳过标题含年龄/学生身份风险词条，原站网页播放',
  homepage:'https://www.xnxx.com/gay',domains:['xnxx.com','www.xnxx.com','xnxx-cdn.com'], imageHeaders: {Referer: 'https://www.xnxx.com/'},
  network:{mode:'auto'},
  defaultFeed:'latest',feeds:[{key:'latest',label:'最新'},{key:'popular',label:'热门'}],
  BASE:'https://www.xnxx.com',
  safeUrl(value){
    const u=Park.url.parse(value,this.BASE);
    return u && Park.url.site(this,u) ? u.href : '';
  },
  adultTitle(title){
    return !/(^|[^a-z])(teen|young|boy|boys|school|schoolboy|student|college|frat|son|step.?son|barely.?legal|underage)([^a-z]|$)/i.test(String(title||''));
  },
  imageUrl(value) {
    let u;
    try { u = new URL(String(value || ''), this.BASE); } catch (_) { return ''; }
    if (u.protocol !== 'https:') return '';
    return Park.url.parse(u.href, this.BASE, [u.hostname])?.href || '';
  },
  async load(url){
    const r=await this.http.get(url,{timeout:30000});
    if(!r.ok) throw Park.error('HTTP','XNXX 页面请求失败',{status:r.status});
    return Park.html.parse(r.body);
  },
  cards(doc){
    const out=[],seen=new Set();
    // XNXX 同时存在旧版 .mozaique 和新版 .video-listing.mozaique 页面结构。
    // 以视频链接为准，不依赖某一种卡片外层 DOM。
    const anchors=doc.querySelectorAll('.mozaique a[href*="/video-"],.video-listing a[href*="/video-"],.thumb-block a[href*="/video-"],a[href*="/video-"]');
    for(const a of anchors){
      const href=this.safeUrl(a.getAttribute('href')||'');
      if(!href) continue;
      let path;
      try { path=new URL(href).pathname; } catch (_) { continue; }
      const m=/^\\/video-([A-Za-z0-9]+)(?:\\/([^/]+))?\\/?$/.exec(path);
      if(!m||seen.has(m[1])) continue;

      // 优先定位最近的视频卡片，避免固定向上五层时取到整页标题或广告容器。
      let node=null;
      if(typeof a.closest==='function'){
        node=a.closest('.thumb-block,[id^="video_"],[id^="video-thumb-"],.video-listing > div');
      }
      if(!node){
        node=a;
        for(let i=0;i<6&&node.parentElement;i++) node=node.parentElement;
      }
      if(node.classList&&node.classList.contains('thumb-cat')) continue;

      const img=node.querySelector('img');
      const titleNode=node.querySelector('.thumb-under p.title,.thumb-inside p.title,.thumb-under .title,.thumb-inside .title,.title,h2,h3');
      const title=
        Park.html.text(a)||
        a.getAttribute('title')||
        (img&&(img.getAttribute('alt')||img.getAttribute('title')))||
        (titleNode&&Park.html.text(titleNode))||
        (node.getAttribute&&node.getAttribute('data-title'))||
        '';
      if(!title||!this.adultTitle(title)) continue;

      const raw=img&&(img.getAttribute('data-src')||img.getAttribute('data-original')||img.getAttribute('data-lazy-src')||img.getAttribute('data-thumb')||img.getAttribute('src'));
      const cover=this.imageUrl(raw||'');
      seen.add(m[1]);
      out.push({id:m[1]+(m[2]?'/'+m[2]:''),title:String(title).trim(),url:href,cover:cover||'',coverAspect:16/9});
    }
    return out;
  },
  async feed(key,{page=1,cursor=null}={}){
    const routes={latest:'/gay/',popular:'/gay/best/'};
    if(!routes[key]) throw Park.error('CONFIG','未知栏目');
    const n=Math.max(1,Math.floor(Number(page)||1));
    const url=cursor||this.BASE+routes[key]+(n>1?'?p='+n:'');
    const doc=await this.load(url);
    const items=this.cards(doc);
    const next=doc.querySelector('a[rel="next"],a.next,.pagination a.next');
    const nextUrl=next?this.safeUrl(next.getAttribute('href')||''):'';
    return {items,page:n,hasNext:!!nextUrl,cursor:nextUrl||undefined};
  },
  async search({keyword,page=1}){
    const q=String(keyword||'').trim();
    if(!q) return {items:[],page:1,hasNext:false};
    const doc=await this.load(this.BASE+'/search/'+encodeURIComponent(q)+'/');
    return {items:this.cards(doc),page,hasNext:false};
  },
  async detail(id){
    const m=/^([A-Za-z0-9]+)(?:\/([A-Za-z0-9_-]{1,180}))?$/.exec(String(id||''));
    if(!m) throw Park.error('NOT_FOUND','视频编号无效');
    const url=this.BASE+'/video-'+m[1]+'/'+(m[2]||'')+'/';
    const doc=await this.load(url);
    const title=Park.html.text(doc.querySelector('h1'))||Park.html.text(doc.querySelector('meta[property="og:title"]')?.getAttribute('content'));
    if(!title||!this.adultTitle(title)) throw Park.error('UNSUPPORTED','标题存在年龄或学生身份歧义，已跳过');
    const image=doc.querySelector('meta[property="og:image"]')?.getAttribute('content');
    return {id:String(id),title,url,cover:this.imageUrl(image||'')||'',description:Park.html.text(doc.querySelector('.video-description'))||'',singleChapterId:'_'};
  },
  async webVideo(id){
    const d=await this.detail(id);
    return {url:d.url,navigationDomains:['xnxx.com'],frameDomains:['xnxx.com','xnxx-cdn.com']};
  }
});
