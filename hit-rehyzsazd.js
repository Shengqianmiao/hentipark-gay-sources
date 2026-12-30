Park.register({
  key:'hit-rehyzsazd',name:'hit.rehyzsazd.cc',version:'0.1.0',minAppVersion:'0.13.6',
  type:'video',category:'adult',color:'#777777',
  description:'第三方站点适配（页面结构未核实）；仅在原站可公开访问时网页播放',
  homepage:'https://hit.rehyzsazd.cc/',domains:['hit.rehyzsazd.cc'],
  network:{mode:'auto'},media:{mode:'web',scope:'session',origin:'https://hit.rehyzsazd.cc'},
  defaultFeed:'latest',feeds:[{key:'latest',label:'首页'}],
  BASE:'https://hit.rehyzsazd.cc',
  safeUrl(value){
    const u=Park.url.parse(value,this.BASE);
    return u&&Park.url.site(this,u)&&u.protocol==='https:'?u.href:'';
  },
  async page(url){
    const r=await this.http.get(url,{timeout:30000});
    if(!r.ok) throw Park.error('HTTP','目标站点页面暂不可访问',{status:r.status});
    const finalUrl=Park.url.response(this,r,url);
    return {doc:Park.html.parse(r.body),url:finalUrl.href};
  },
  cards(doc){
    const out=[],seen=new Set();
    const selectors=['a[href*="/video/"]','a[href*="/videos/"]','a[href*="/watch/"]','a[href*="viewkey="]','a[href*="/v/"]'];
    for(const selector of selectors) for(const a of doc.querySelectorAll(selector)){
      const href=this.safeUrl(a.getAttribute('href')||'');
      if(!href||seen.has(href)) continue;
      const title=Park.html.text(a)||Park.html.text(a.querySelector('img')?.getAttribute('alt')||'');
      if(!title) continue;
      let node=a; for(let i=0;i<4&&node.parentElement;i++) node=node.parentElement;
      const text=Park.html.text(node);
      if(/members? only|premium|paid only|login to watch|sign in to watch|subscribe to watch/i.test(text)) continue;
      const img=node.querySelector('img');
      const cover=this.safeUrl(img&&(img.getAttribute('data-src')||img.getAttribute('data-original')||img.getAttribute('src'))||'');
      seen.add(href); out.push({id:href,title,url:href,cover:cover||undefined,coverAspect:16/9});
    }
    return out;
  },
  async feed(key,req={}){
    if(key!=='latest') throw Park.error('CONFIG','未知栏目');
    const target=req.cursor||this.BASE+'/';
    const {doc}=await this.page(target);
    const items=this.cards(doc);
    const next=doc.querySelector('a[rel="next"],.pagination a.next,a.next');
    const cursor=next?this.safeUrl(next.getAttribute('href')||''): '';
    return {items,page:req.page||1,hasNext:!!cursor,cursor:cursor||undefined};
  },
  async search(req={}){
    const q=String(req.keyword||'').trim();
    if(!q) return {items:[],page:1,hasNext:false};
    throw Park.error('UNSUPPORTED','该站搜索地址尚未核实，请使用站内搜索');
  },
  async detail(id){
    const url=this.safeUrl(String(id||''));
    if(!url) throw Park.error('NOT_FOUND','视频地址无效或不属于目标站点');
    const {doc}=await this.page(url);
    const title=Park.html.text(doc.querySelector('h1'))||Park.html.text(doc.querySelector('meta[property="og:title"]')?.getAttribute('content'))||Park.html.text(doc.title);
    if(!title) throw Park.error('PARSE','无法识别此页面标题');
    const cover=this.safeUrl(doc.querySelector('meta[property="og:image"]')?.getAttribute('content')||'');
    return {id:url,title,url,cover:cover||undefined,chapters:null,singleChapterId:'_'};
  },
  async webVideo(id){
    const d=await this.detail(id);
    return {url:d.url,navigationDomains:['hit.rehyzsazd.cc'],frameDomains:['hit.rehyzsazd.cc']};
  }
});