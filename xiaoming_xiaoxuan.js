/* 小銘小玄夫夫日常：独立官方 YouTube 频道源，只读取本频道公开 RSS，使用 YouTube 原站网页播放器。 */
Park.register({
  key: 'xiaoming_xiaoxuan',
  name: '小銘小玄夫夫日常',
  version: '0.1.1',
  minAppVersion: '0.13.6',
  type: 'video',
  category: 'recording',
  color: '#4B8BFF',
  description: '独立频道：华语夫夫生活、情侣 Vlog、旅行与公开上传；不与其他创作者频道合并',
  language: 'zh',
  homepage: 'https://www.youtube.com/channel/UC7S82NeK2qobXew0y85LghQ',
  domains: ['youtube.com', 'youtube-nocookie.com'],
  network: {mode: 'native', origin: 'https://www.youtube.com'},
  defaultFeed: 'latest',
  feeds: [{key: 'latest', label: '最新公开上传'}],
  idPattern: '^[A-Za-z0-9_-]{11}$',
  linkPatterns: ['youtube\\.com/watch\\?v=([A-Za-z0-9_-]{11})'],
  CHANNEL_ID: 'UC7S82NeK2qobXew0y85LghQ',
  CHANNEL_NAME: '小銘小玄夫夫日常',
  RSS: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC7S82NeK2qobXew0y85LghQ',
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
      if (!/^[A-Za-z0-9_-]{11}$/.test(id) || !title || seen.has(id)) continue;
      seen.add(id);
      rows.push({
        id, title,
        cover: /^https:\\/\\//i.test(cover) ? cover : '',
        url: 'https://www.youtube.com/watch?v=' + id,
        subtitle: this.CHANNEL_NAME + (published ? ' · ' + published.slice(0, 10) : ''),
        coverAspect: 16 / 9
      });
    }
    return rows;
  },
  async feed(key) {
    if (key !== 'latest') throw Park.error('CONFIG', '未知视频列表');
    const r = await this.http.get(this.RSS, {
      timeout: 30000,
      headers: {'Accept': 'application/atom+xml, application/xml, text/xml'}
    });
    if (!r.ok) throw Park.error('HTTP', '官方频道列表请求失败', {status: r.status});
    return {items: this.parse(r.body), page: 1, hasNext: false};
  },
  async detail(id) {
    id = this.validId(id);
    const r = await this.http.get(this.RSS, {
      timeout: 30000,
      headers: {'Accept': 'application/atom+xml, application/xml, text/xml'}
    });
    if (!r.ok) throw Park.error('HTTP', '官方频道列表请求失败', {status: r.status});
    const item = this.parse(r.body).find(row => row.id === id);
    if (!item) throw Park.error('NOT_FOUND', '视频不在当前频道最近公开上传列表中');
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
