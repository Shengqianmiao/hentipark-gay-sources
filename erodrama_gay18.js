/* Erodrama Gay：官方 18+ 男男 AI 短剧目录；免费公开剧集，原站网页播放。 */
Park.register({
  key:'erodrama_gay18', name:'Erodrama 18+ Gay短剧', version:'0.1.4', minAppVersion:'0.13.6',
  type:'video', category:'adult', color:'#A64D79',
  description:'官方 Gay/BL 成人短剧专区；站方声明所有角色均为成年人，公开剧集免费，原站网页播放',
  language:'en', homepage:'https://erodrama.com/en/gay/', domains:['erodrama.com','www.erodrama.com'], imageHeaders: {Referer: 'https://erodrama.com/'},
  network:{mode:'auto'}, 
  defaultFeed:'latest', feeds:[{key:'latest',label:'最新18+男同短剧'}],
  BASE:'https://erodrama.com',
  safeUrl(value){
    const u=Park.url.parse(value,this.BASE);
    return u&&u.protocol==='https:'&&['erodrama.com','www.erodrama.com'].includes(u.hostname)&&
      /^\/en\/(?:gay|drama)\//.test(u.pathname)&&!u.username&&!u.password&&!u.hash?u.href:'';
  },
  imageUrl(value) {
    let u;
    try { u = new URL(String(value || ''), this.BASE); } catch (_) { return ''; }
    if (u.protocol !== 'https:') return '';
    return Park.url.parse(u.href, this.BASE, [u.hostname])?.href || '';
  },
  async page(url){
    const r=await this.http.get(url,{timeout:30000});
    if(!r.ok) throw Park.error('HTTP','Erodrama 页面请求失败',{status:r.status});
    const final=Park.url.response(this,r,url);
    if(!this.safeUrl(final.href)) throw Park.error('BLOCKED','Erodrama 页面跳转到非预期地址');
    if(r.body.length>5*1024*1024) throw Park.error('PARSE','Erodrama 页面过大');
    return {doc:Park.html.parse(r.body),url:final.href};
  },
  posterFrom(node){
    if(!node) return '';
    const selectors=['img','picture img','[data-poster]','[data-thumbnail]','[style*="background-image"]'];
    for(const selector of selectors){
      const el=node.matches?.(selector)?node:node.querySelector?.(selector);
      if(!el) continue;
      const raw=el.getAttribute('data-poster')||el.getAttribute('data-thumbnail')||
        el.getAttribute('data-src')||el.getAttribute('data-original')||
        el.getAttribute('data-lazy-src')||el.getAttribute('data-lazy')||
        el.getAttribute('data-image')||el.getAttribute('src')||
        el.getAttribute('srcset')||el.getAttribute('data-srcset')||'';
      let value=raw;
      if(/srcset/i.test(selector)||/\\s+\\d+(?:w|x)(?:,|$)/i.test(value)){
        value=value.split(',')[0].trim().split(/\\s+/)[0];
      }
      if(!value){
        const style=el.getAttribute('style')||'';
        value=(style.match(/url\\((['"]?)(.*?)\\1\\)/i)||[])[2]||'';
      }
      if(value){
        const cover=this.imageUrl(value);
        if(cover) return cover;
      }
    }
    return '';
  },
  cards(doc){
    const out=[],seen=new Set();
    for(const a of doc.querySelectorAll('a[href]')){
      const href=this.safeUrl(a.getAttribute('href')||'');
      if(!href||!/^\\/en\\/drama\\/[a-z0-9-]+\\/(?:ep-\\d+\\/)?$/i.test(new URL(href).pathname)||seen.has(href)) continue;
      const title=Park.html.text(a);
      if(!title||/^(?:episode\\s*\\d+|ep\\.?\\s*\\d+)$/i.test(title)) continue;
      let node=a,cover=this.posterFrom(a);
      for(let i=0;!cover&&i<8&&node.parentElement;i++){
        node=node.parentElement;
        cover=this.posterFrom(node);
      }
      seen.add(href);
      out.push({id:href,title,url:href,cover:cover||'',coverAspect:16/9});
    }
    return out;
  },
  async feed(key,req={}){
    if(key!=='latest') throw Park.error('CONFIG','未知栏目');
    const {doc}=await this.page(req.cursor||this.BASE+'/en/gay/');
    const items=this.cards(doc);
    const next=doc.querySelector('a[rel="next"],.pagination a.next');
    const cursor=next?this.safeUrl(next.getAttribute('href')||''):''; 
    return {items,page:req.page||1,hasNext:!!cursor,cursor:cursor||undefined};
  },
  async detail(id){
    const url=this.safeUrl(String(id||''));
    if(!url||!/^\/en\/drama\/[a-z0-9-]+\/(?:ep-\d+\/)?$/i.test(new URL(url).pathname))
      throw Park.error('NOT_FOUND','短剧地址无效');
    const {doc}=await this.page(url);
    const title=Park.html.text(doc.querySelector('h1'))||Park.html.text(doc.querySelector('meta[property="og:title"]')?.getAttribute('content'));
    if(!title) throw Park.error('PARSE','无法识别短剧标题');
    const coverRaw=doc.querySelector('meta[property="og:image"]')?.getAttribute('content')||'';
    const cover=this.imageUrl(coverRaw);
    const episodes=[];
    for(const a of doc.querySelectorAll('a[href]')){
      const href=this.safeUrl(a.getAttribute('href')||'');
      if(!href||!/^\/en\/drama\/[a-z0-9-]+\/ep-\d+\/$/i.test(new URL(href).pathname)) continue;
      const label=Park.html.text(a);
      if(label) episodes.push({id:href,title:label,url:href});
    }
    const summary=Park.html.text(doc.querySelector('.synopsis,.description,[class*="synopsis"]'));
    return {id:url,title,url,cover:cover||'',description:summary||'',subtitle:'站方标注18+；公开剧集免费，字幕情况以原站为准',chapters:episodes.length?episodes:null,singleChapterId:'_'};
  },
  async webVideo(id){
    const d=await this.detail(id);
    return {url:d.url,navigationDomains:['erodrama.com','www.erodrama.com'],frameDomains:['erodrama.com','www.erodrama.com']};
  }
});