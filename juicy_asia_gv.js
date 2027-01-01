/* JUICY ASIA GV：官方男同成人影音目录；网页播放/预告以原站为准。 */
Park.register({
  key:'juicy_asia_gv', name:'JUICY ASIA GV', version: '0.1.5', minAppVersion:'0.13.6',
  type:'video', category:'adult', color:'#D84B75',
  description:'台湾华语男同成人影音平台；官方说明作品收费，官网可见预告/片段，完整影片可能付费',
  language:'zh', homepage:'https://juicycc.com/', domains:['juicycc.com','cdn.juicycc.com'], imageHeaders: {Referer: 'https://juicycc.com/'},
  network:{mode:'auto'}, 
  defaultFeed:'latest', feeds:[{key:'latest',label:'最新上片'}],
  BASE:'https://juicycc.com/',
  safeUrl(value){
    const u=Park.url.parse(value,this.BASE);
    return u&&['juicycc.com','cdn.juicycc.com'].includes(u.hostname)&&u.protocol==='https:'?u.href:'';
  },
  imageUrl(value) {
    let u;
    try { u = new URL(String(value || ''), this.BASE); } catch (_) { return ''; }
    if (u.protocol !== 'https:') return '';
    return Park.url.parse(u.href, this.BASE, [u.hostname])?.href || '';
  },
  async page(url){
    const r=await this.http.get(url,{timeout:30000});
    if(!r.ok) throw Park.error('HTTP','JUICY 页面请求失败',{status:r.status});
    const finalUrl=Park.url.response(this,r,url);
    if(!this.safeUrl(finalUrl.href)) throw Park.error('BLOCKED','JUICY 页面跳转到非预期地址');
    return {doc:Park.html.parse(r.body),url:finalUrl.href};
  },
  cards(doc){
    const out=[],seen=new Set();
    // 只接收路径明确属于影片/播放页的链接；不再把 product、资讯和导航页当成视频。
    for(const a of doc.querySelectorAll('a[href]')){
      const href=this.safeUrl(a.getAttribute('href')||'');
      if(!href||seen.has(href)) continue;
      const path=Park.url.parse(href,this.BASE)?.pathname||'';
      if(!/(?:^|\\/)(?:video|videos|watch|movie|movies|film|films)(?:\\/|$)/i.test(path)) continue;
      const img=a.querySelector('img');
      if(!img) continue;
      const title=(Park.html.text(a)||img.getAttribute('alt')||img.getAttribute('title')||'').trim();
      if(!title||/about|privacy|terms|faq|login|register|more|product|purchase|shop|商品|購買|资讯|資訊/i.test(title)) continue;
      const cover=this.imageUrl(img.getAttribute('data-src')||img.getAttribute('data-original')||img.getAttribute('data-lazy-src')||img.getAttribute('src')||'');
      seen.add(href); out.push({id:href,title,url:href,cover:cover||'',coverAspect:16/9});
    }
    return out;
  },
  async feed(key,req={}){
    if(key!=='latest') throw Park.error('CONFIG','未知栏目');
    const {doc}=await this.page(req.cursor||this.BASE);
    return {items:this.cards(doc),page:req.page||1,hasNext:false};
  },
  async detail(id){
    const url=this.safeUrl(String(id||''));
    if(!url) throw Park.error('NOT_FOUND','作品地址无效');
    const {doc}=await this.page(url);
    const title=Park.html.text(doc.querySelector('h1'))||Park.html.text(doc.querySelector('meta[property="og:title"]')?.getAttribute('content'))||Park.html.text(doc.title);
    if(!title) throw Park.error('PARSE','无法识别作品标题');
    const cover=this.safeUrl(doc.querySelector('meta[property="og:image"]')?.getAttribute('content')||'');
    return {id:url,title,url,cover:cover||'',subtitle:'官网可见预告/片段；完整影片收费状态以原站为准',chapters:null,singleChapterId:'_'};
  },
  async webVideo(id){
    const d=await this.detail(id);
    return {url:d.url,navigationDomains:['juicycc.com','cdn.juicycc.com'],frameDomains:['juicycc.com','cdn.juicycc.com']};
  }
});