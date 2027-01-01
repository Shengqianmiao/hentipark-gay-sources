Park.register({
  key:'boyfriendtv',name:'BoyFriendTV',version:'0.1.4',minAppVersion:'0.13.6',
  type:'video',category:'adult',color:'#4D83C6',
  description:'男性向公开视频目录；仅原站允许访客访问的影片，原站网页播放',
  homepage:'https://www.boyfriendtv.com',domains:['boyfriendtv.com'], imageHeaders: {Referer: 'https://www.boyfriendtv.com/'}, imageHeaders: {Referer: 'https://www.boyfriendtv.com/'},
  network:{mode:'auto'},
  defaultFeed:'latest',feeds:[{key:'latest',label:'最新'}],searchHint:'可搜 gay men、cute twink、pretty bottom、handsome hunk、Asian gay、adult uniform roleplay；只选明确成年演员内容',
  BASE:'https://www.boyfriendtv.com',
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
    if(!r.ok) throw Park.error('HTTP','BoyFriendTV 页面请求失败',{status:r.status});
    return Park.html.parse(r.body);
  },
  parseCards(doc){
    const items=[],seen=new Set();
    for(const a of doc.querySelectorAll('a[href*="/videos/"]')){
      const href=this.safeUrl(a.getAttribute('href')||'');
      if(!href) continue;
      const path=new URL(href).pathname;
      const m=/^\/videos\/(\d+)\/([A-Za-z0-9_-]+)\/?$/.exec(path);
      if(!m||seen.has(m[1])) continue;
      let node=a;
      for(let i=0;i<5&&node.parentElement;i++) node=node.parentElement;
      const cardText=Park.html.text(node);
      if(/locked|premium|members? only|login to watch|sign in to watch/i.test(cardText)) continue;
      const title=Park.html.text(a)||Park.html.text(node.querySelector('h2,h3,.title'));
      if(!title) continue;
      const img=node.querySelector('img');
      const raw=img&&(img.getAttribute('data-src')||img.getAttribute('data-original')||img.getAttribute('data-lazy-src')||img.getAttribute('src'));
      const cover=this.imageUrl(raw||'');
      seen.add(m[1]);
      items.push({id:m[1]+'/'+m[2],title,url:href,cover:cover||''});
    }
    return items;
  },
  async feed(key,{page=1,cursor=null}={}){
    if(key!=='latest') throw Park.error('CONFIG','未知栏目');
    const n=Math.max(1,Math.floor(Number(page)||1));
    const url=cursor|| (n===1?this.BASE+'/':this.BASE+'/?page='+n);
    const doc=await this.load(url);
    const items=this.parseCards(doc);
    const next=doc.querySelector('a[rel="next"],a.next,.pagination a.next');
    const nextUrl=next?this.safeUrl(next.getAttribute('href')||''):'';
    return {items,page:n,hasNext:!!nextUrl,cursor:nextUrl||undefined};
  },
  async search({keyword,page=1}){
    const q=String(keyword||'').trim();
    if(!q) return {items:[],page:1,hasNext:false};
    const url=this.BASE+'/search/?q='+encodeURIComponent(q)+(page>1?'&page='+page:'');
    const doc=await this.load(url);
    const items=this.parseCards(doc);
    const next=doc.querySelector('a[rel="next"],a.next,.pagination a.next');
    const nextUrl=next?this.safeUrl(next.getAttribute('href')||''):'';
    return {items,page,hasNext:!!nextUrl,cursor:nextUrl||undefined};
  },
  async detail(id){
    const match=/^(\d+)\/([A-Za-z0-9_-]+)$/.exec(String(id||''));
    if(!match) throw Park.error('NOT_FOUND','视频编号无效');
    const url=this.BASE+'/videos/'+match[1]+'/'+match[2]+'/';
    const doc=await this.load(url);
    const title=Park.html.text(doc.querySelector('h1'));
    if(!title) throw Park.error('PARSE','视频详情解析失败');
    const text=Park.html.text(doc.body);
    if(/this video is locked|members only|login to watch|sign in to watch/i.test(text))
      throw Park.error('UNSUPPORTED','原站要求登录或会员权限，此内容不作为免费影片提供');
    const image=doc.querySelector('meta[property="og:image"]')?.getAttribute('content');
    return {id:String(id),title,url,cover:this.imageUrl(image||'')||'',singleChapterId:'_'};
  },
  async webVideo(id){
    const d=await this.detail(id);
    return {url:d.url,navigationDomains:['boyfriendtv.com'],frameDomains:['boyfriendtv.com']};
  }
});