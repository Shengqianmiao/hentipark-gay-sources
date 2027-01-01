/* G-BOT TAIWAN：GV 成人作品目录导航；商品/预览网页回原站，不解析付费媒体。 */
Park.register({
  key:'gbot_taiwan', name:'G-BOT TAIWAN GV目录', version: '0.1.6', minAppVersion:'0.13.6',
  type:'video', category:'adult', color:'#B94B54',
  description:'日本/台湾 GV 成人作品目录；商品以付费购买为主，部分页面提供免费预览，非免费完整片源',
  language:'zh', homepage:'https://gbot.tw/', domains:['gbot.tw','www.pubu.com.tw'], imageHeaders: {Referer: 'https://gbot.tw/'},
  network:{mode:'auto'}, 
  defaultFeed:'latest', feeds:[{key:'latest',label:'最新 GV 作品'}],
  BASE:'https://gbot.tw/',
  safeUrl(value){
    const u=Park.url.parse(value,this.BASE);
    return u&&['gbot.tw','www.pubu.com.tw'].includes(u.hostname)&&u.protocol==='https:'?u.href:'';
  },
  imageUrl(value) {
    let u;
    try { u = new URL(String(value || ''), this.BASE); } catch (_) { return ''; }
    if (u.protocol !== 'https:') return '';
    return Park.url.parse(u.href, this.BASE, [u.hostname])?.href || '';
  },
  async page(url){
    const r=await this.http.get(url,{timeout:30000});
    if(!r.ok) throw Park.error('HTTP','G-BOT 页面请求失败',{status:r.status});
    const finalUrl=Park.url.response(this,r,url);
    if(!this.safeUrl(finalUrl.href)) throw Park.error('BLOCKED','G-BOT 页面跳转到非预期地址');
    return {doc:Park.html.parse(r.body),url:finalUrl.href};
  },
  cards(doc){
    const out=[],seen=new Set();
    for(const a of doc.querySelectorAll('a[href]')){
      const href=this.safeUrl(a.getAttribute('href')||'');
      if(!href||!(/\\/album\\//i.test(href))||seen.has(href)) continue;
      const path=Park.url.parse(href,this.BASE)?.pathname||'';
      if(/\\/(?:photo|gallery|shop|product|store)(?:\\/|$)/i.test(path)) continue;
      const img=a.querySelector('img');
      // 不收录没有封面图的导航文字链接，避免把购买/分类菜单伪装成作品。
      if(!img) continue;
      const title=(Park.html.text(a)||img.getAttribute('alt')||img.getAttribute('title')||'').trim();
      if(!title||/写真|相片|photo|gallery|商品|購買|purchase|shop|store/i.test(title)) continue;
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
    const title=Park.html.text(doc.querySelector('h1'))||Park.html.text(doc.title);
    if(!title) throw Park.error('PARSE','无法识别作品标题');
    const cover=this.safeUrl(doc.querySelector('meta[property="og:image"]')?.getAttribute('content')||'');
    const body=Park.html.text(doc.body);
    const price=(body.match(/售價\s*NT\$?\s*[\d,]+/)||[])[0]||'付费购买为主';
    return {id:url,title,url,cover:cover||'',subtitle:price+'；此源仅提供原站目录/预览入口，不代表免费完整影片',chapters:null,singleChapterId:'_'};
  },
  async webVideo(id){
    const d=await this.detail(id);
    return {url:d.url,navigationDomains:['gbot.tw','www.pubu.com.tw'],frameDomains:['gbot.tw','www.pubu.com.tw']};
  }
});