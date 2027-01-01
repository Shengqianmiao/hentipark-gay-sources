/* 小蓝视频公开 YouTube 频道：只收录频道 RSS 中公开发布的视频，网页播放不提取媒体直链。 */
Park.register({
  key: 'xiaolan_gay_shorts',
  name: '小蓝视频（YouTube公开短片）',
  version: '0.1.0',
  minAppVersion: '0.13.6',
  type: 'video',
  category: 'shortvideo',
  color: '#4B8BFF',
  description: '小蓝视频公开频道短片与BL/同志主题内容；公开视频免费，广告及地区限制以原站为准',
  language: 'zh',
  homepage: 'https://www.youtube.com/@xlspGV',
  domains: ['youtube.com', 'youtube-nocookie.com'],
  network: {mode: 'native', origin: 'https://www.youtube.com'},
  defaultFeed: 'latest',
  feeds: [{key: 'latest', label: '最新公开视频'}],
  idPattern: '^[A-Za-z0-9_-]{11}$',
  linkPatterns: ['youtube\\.com/watch\\?v=([A-Za-z0-9_-]{11})'],
  CHANNEL_ID: 'UCtp8ug1QHWBConptxbeKJAw',
  RSS: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCtp8ug1QHWBConptxbeKJAw',
  validId(value) {
    const id = String(value || '');
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) throw Park.error('NOT_FOUND', '视频编号无效');
    return id;
  },
  decode(value) {
    return Park.html.unescape(String(value || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')).trim();
  },
  attr(tag, name) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const m = new RegExp('(?:^|\\s)' + escaped + '=["\\']([^"\\']+)["\\']', 'i').exec(tag);
    return m ? this.decode(m[1]) : '';
  },
  parse(xml) {
    if (typeof xml !== 'string' || xml.length > 2 * 1024 * 1024) throw Park.error('PARSE', '频道列表解析失败');
    const rows = [], seen = new Set();
    for (const match of xml.matchAll(/<entry(?:\\s[^>]*)?>([\\s\\S]*?)<\\/entry>/gi)) {
      const entry = match[1];
      const id = this.decode(/<yt:videoId>([\\s\\S]*?)<\\/yt:videoId>/i.exec(entry)?.[1] || '');
      const title = this.decode(/<title>([\\s\\S]*?)<\\/title>/i.exec(entry)?.[1] || '');
      const published = this.decode(/<published>([\\s\\S]*?)<\\/published>/i.exec(entry)?.[1] || '');
      const thumbTag = /<media:thumbnail\\b([^>]*)\\/?\s*>/i.exec(entry)?.[1] || '';
      const cover = this.attr(thumbTag, 'url');
      if (!/^[A-Za-z0-9_-]{11}$/.test(id) || !title || seen.has(id)) continue;
      seen.add(id);
      rows.push({id, title, cover: /^https:\\/\\//i.test(cover) ? cover : '', url: 'https://www.youtube.com/watch?v=' + id,
        subtitle: published ? published.slice(0, 10) : '公开视频', coverAspect: 16/9});
    }
    return rows;
  },
  async feed(key, req = {}) {
    if (key !== 'latest') throw Park.error('CONFIG', '未知视频列表');
    const r = await this.http.get(this.RSS, {timeout: 30000, headers: {'Accept': 'application/atom+xml, application/xml, text/xml'}});
    if (!r.ok) throw Park.error('HTTP', '小蓝视频频道列表请求失败', {status: r.status});
    const items = this.parse(r.body);
    return {items, page: 1, hasNext: false};
  },
  async detail(id) {
    id = this.validId(id);
    const r = await this.http.get(this.RSS, {timeout: 30000, headers: {'Accept': 'application/atom+xml, application/xml, text/xml'}});
    if (!r.ok) throw Park.error('HTTP', '小蓝视频频道列表请求失败', {status: r.status});
    const item = this.parse(r.body).find(v => v.id === id);
    if (!item) throw Park.error('NOT_FOUND', '视频不在当前公开频道列表中');
    return {...item, tags: [], chapters: null};
  },
  async webVideo(id) {
    id = this.validId(id);
    return {
      url: 'https://www.youtube.com/watch?v=' + id,
      navigationDomains: ['youtube.com', 'youtube-nocookie.com'],
      frameDomains: ['youtube.com', 'youtube-nocookie.com']
    };
  }
});
