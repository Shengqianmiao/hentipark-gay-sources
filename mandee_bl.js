/* Mandee Channel 泰国BL短剧：官方 YouTube Atom RSS，仅公开上传。 */
Park.register({
  key: 'mandee_bl',
  name: 'Mandee Channel 泰国BL短剧',
  version: '0.1.0',
  minAppVersion: '0.13.6',
  type: 'video',
  category: 'shortvideo',
  color: '#C16B92',
  description: '泰国 Mandee/DoMunDi 官方 BL 系列与公开剧集；按已知BL作品关键词筛选，原站网页播放',
  language: 'th',
  homepage: 'https://www.youtube.com/@MandeeWork',
  domains: ['youtube.com', 'youtube-nocookie.com'],
  network: {mode: 'native', origin: 'https://www.youtube.com'},
  defaultFeed: 'latest',
  feeds: [{key: 'latest', label: '最新公开BL剧集'}],
  idPattern: '^[A-Za-z0-9_-]{11}$',
  linkPatterns: ['youtube\\.com/watch\\?v=([A-Za-z0-9_-]{11})'],
  CHANNEL_ID: 'UC_HtEPrXQYKJ9Pihwg0u1Rw',
  RSS: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC_HtEPrXQYKJ9Pihwg0u1Rw',
  isDrama(title) { return /(\\bBL\\b|boys.? love|DMD|Domundi|Mandee|Cutie Pie|Naughty Babe|Middleman.?s Love|Bed Friend|The Next Prince|Zomvivor)/i.test(String(title || '')); },
  validId(value) {
    const id = String(value || '');
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) throw Park.error('NOT_FOUND', '视频编号无效');
    return id;
  },
  decode(value) {
    return Park.html.unescape(String(value || '').replace(/<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>/g, '$1')).trim();
  },
  parse(xml) {
    if (typeof xml !== 'string' || xml.length > 2 * 1024 * 1024) throw Park.error('PARSE', '频道列表解析失败');
    const rows = [], seen = new Set();
    for (const match of xml.matchAll(/<entry(?:\\s[^>]*)?>([\\s\\S]*?)<\\/entry>/gi)) {
      const entry = match[1];
      const id = this.decode(/<yt:videoId>([\\s\\S]*?)<\\/yt:videoId>/i.exec(entry)?.[1] || '');
      const title = this.decode(/<title>([\\s\\S]*?)<\\/title>/i.exec(entry)?.[1] || '');
      const published = this.decode(/<published>([\\s\\S]*?)<\\/published>/i.exec(entry)?.[1] || '');
      const thumbTag = /<media:thumbnail\\b([^>]*)\\/?\\s*>/i.exec(entry)?.[1] || '';
      const cover = /(?:^|\\s)url=["']([^"']+)["']/i.exec(thumbTag)?.[1] || '';
      if (!/^[A-Za-z0-9_-]{11}$/.test(id) || !title || seen.has(id) || !this.isDrama(title)) continue;
      seen.add(id);
      rows.push({id,title,cover:/^https:\\/\\//i.test(cover)?cover:'',url:'https://www.youtube.com/watch?v='+id,
        subtitle:published?published.slice(0,10):'公开视频',coverAspect:16/9});
    }
    return rows;
  },
  async feed(key) {
    if (key !== 'latest') throw Park.error('CONFIG', '未知视频列表');
    const r = await this.http.get(this.RSS, {timeout:30000,headers:{'Accept':'application/atom+xml, application/xml, text/xml'}});
    if (!r.ok) throw Park.error('HTTP', '官方频道列表请求失败', {status:r.status});
    return {items:this.parse(r.body),page:1,hasNext:false};
  },
  async detail(id) {
    id=this.validId(id);
    return {id,title:'YouTube 视频 '+id,url:'https://www.youtube.com/watch?v='+id,tags:[],chapters:null};
  },
  async webVideo(id) {
    id=this.validId(id);
    return {url:'https://www.youtube.com/watch?v='+id,navigationDomains:['youtube.com','youtube-nocookie.com'],frameDomains:['youtube.com','youtube-nocookie.com']};
  }
});
