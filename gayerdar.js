/* Gayerdar：男同成人短剧/视频目录；按原站标注 Free/Coin/VIP/SVIP，网页播放。 */
Park.register({
  key:'gayerdar', name:'Gayerdar 男同成人视频', version:'0.1.4', minAppVersion:'0.13.6',
  type:'video', category:'adult', color:'#8C4CCB',
  description:'18+ 男同性恋成人视频与短剧目录；部分单集免费，其余 Coin/VIP/SVIP 付费，播放回原站',
  language:'zh', homepage:'https://gayerdar.com/en-US', domains:['gayerdar.com','shorts.gayerdar.com'], imageHeaders: {Referer: 'https://gayerdar.com/'}, imageHeaders: {Referer: 'https://gayerdar.com/'},
  network:{mode:'auto'}, 
  defaultFeed:'latest', feeds:[{key:'latest',label:'最新成人内容'}],
  BASE:'https://gayerdar.com/en-US',
  safeUrl(value){
    const u=Park.url.parse(value,this.BASE);
    return u&&['gayerdar.com','shorts.gayerdar.com'].includes(u.hostname)&&u.protocol==='https:'?u.href:'';
  },
  imageUrl(value) {
    let u;
    try { u = new URL(String(value || ''), this.BASE); } catch (_) { return ''; }
    if (u.protocol !== 'https:') return '';
    return Park.url.parse(u.href, this.BASE, [u.hostname])?.href || '';
  },
  async page(url){
    const r=await this.http.get(url,{timeout:30000});
    if(!r.ok) throw Park.error('HTTP','Gayerdar 页面请求失败',{status:r.status});
    const finalUrl=Park.url.response(this,r,url);
    if(!this.safeUrl(finalUrl.href)) throw Park.error('BLOCKED','Gayerdar 页面跳转到非预期地址');
    return {doc:Park.html.parse(r.body),url:finalUrl.href};
  },
  cards(doc){
    const out=[],seen=new Set();
    for(const a of doc.querySelectorAll('a[href]')){
      const href=this.safeUrl(a.getAttribute('href')||'');
      if(!href||!(/\/shorts\//i.test(href)||/\/video\//i.test(href))||seen.has(href)) continue;
      const title=Park.html.text(a)||Park.html.text(a.querySelector('img')?.getAttribute('alt')||'');
      if(!title||/watch now|view all|videos|models/i.test(title)) continue;
      const img=a.querySelector('img');
      const cover=img?this.imageUrl(img.getAttribute('data-src')||img.getAttribute('data-original')||img.getAttribute('data-lazy-src')||img.getAttribute('src')||''):'';
      seen.add(href); out.push({id:href,title,url:href,cover:cover||'',coverAspect:16/9});
    }
    return out;
  },
  async feed(key,req={}){
    if(key!=='latest') throw Park.error('CONFIG','未知栏目');
    const {doc}=await this.page(req.cursor||this.BASE);
    const items=this.cards(doc);
    return {items,page:req.page||1,hasNext:false};
  },
  async detail(id){
    const url=this.safeUrl(String(id||''));
    if(!url) throw Park.error('NOT_FOUND','作品地址无效');
    const {doc}=await this.page(url);
    const title=Park.html.text(doc.querySelector('h1'))||Park.html.text(doc.title);
    if(!title) throw Park.error('PARSE','无法识别作品标题');
    const image=doc.querySelector('meta[property="og:image"]')?.getAttribute('content')||'';
    const cover=this.imageUrl(image);
    const body=Park.html.text(doc.body);
    const access=/\bFree\b/i.test(body)?'含免费单集；其他单集可能需 Coin/VIP/SVIP':'原站可能要求 Coin/VIP/SVIP 解锁';
    return {id:url,title,url,cover:cover||'',subtitle:access,chapters:null,singleChapterId:'_'};
  },
  async webVideo(id){
    const d=await this.detail(id);
    return {url:d.url,navigationDomains:['gayerdar.com','shorts.gayerdar.com'],frameDomains:['gayerdar.com','shorts.gayerdar.com']};
  }
});