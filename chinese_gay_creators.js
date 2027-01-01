/* 华语同志创作者公开频道聚合：通过 YouTube 官方 Atom RSS 读取公开上传，原站网页播放。 */
Park.register({
  key: 'chinese_gay_creators',
  name: '华语同志短片与夫夫日常',
  version: '0.1.0',
  minAppVersion: '0.13.6',
  type: 'video',
  category: 'shortvideo',
  color: '#E66A9A',
  description: '华语同志创作者、夫夫日常、BL短片与中国LGBT微纪录；公开公开视频可免费观看，时长和广告以原站为准',
  language: 'zh',
  homepage: 'https://www.youtube.com/@handsomegaychannel',
  domains: ['youtube.com', 'youtube-nocookie.com'],
  network: {mode: 'native', origin: 'https://www.youtube.com'},
  defaultFeed: 'gay_daily',
  feeds: [
    {key: 'gay_daily', label: '同志夫夫Gay日常'},
    {key: 'beitong', label: '北同：中国同志微纪录'},
    {key: 'ms961024', label: '小銘小玄夫夫日常'}
  ],
  idPattern: '^[A-Za-z0-9_-]{11}$',
  linkPatterns: ['youtube\\.com/watch\\?v=([A-Za-z0-9_-]{11})'],
  channels: {
    gay_daily: {id: 'UCT085LeH4S_hpS1CgDdpZNA', name: '同志夫夫Gay日常'},
    beitong: {id: 'UCZZsJB8-YBUQ-ZpvCF6HSVg', name: 'Beitong北同'},
    ms961024: {id: 'UC7S82NeK2qobXew0y85LghQ', name: '小銘小玄夫夫日常'}
  },
  validId(value) {
    const id = String(value || '');
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) throw Park.error('NOT_FOUND', '视频编号无效');
    return id;
  },
  decode(value) {
    return Park.html.unescape(String(value || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')).trim();
  },
  parse(xml, channel) {
    if (typeof xml !== 'string' || xml.length > 2 * 1024 * 1024) throw Park.error('PARSE', '频道列表解析失败');
    const rows = [], seen = new Set();
    for (const match of xml.matchAll(/<entry(?:\s[^>]*)?>([\s\S]*?)<\/entry>/gi)) {
      const entry = match[1];
      const id = this.decode(/<yt:videoId>([\s\S]*?)<\/yt:videoId>/i.exec(entry)?.[1] || '');
      const title = this.decode(/<title>([\s\S]*?)<\/title>/i.exec(entry)?.[1] || '');
      const published = this.decode(/<published>([\s\S]*?)<\/published>/i.exec(entry)?.[1] || '');
      const thumbTag = /<media:thumbnail\b([^>]*)\/?\s*>/i.exec(entry)?.[1] || '';
      const cover = /(?:^|\s)url=["']([^"']+)["']/i.exec(thumbTag)?.[1] || '';
      if (!/^[A-Za-z0-9_-]{11}$/.test(id) || !title || seen.has(id)) continue;
      seen.add(id);
      rows.push({
        id, title, cover: /^https:\/\//i.test(cover) ? cover : '',
        url: 'https://www.youtube.com/watch?v=' + id,
        subtitle: channel + (published ? ' · ' + published.slice(0, 10) : ''),
        coverAspect: 16/9
      });
    }
    return rows;
  },
  async channelItems(key) {
    const channel = this.channels[key];
    if (!channel) throw Park.error('CONFIG', '未知频道');
    const url = 'https://www.youtube.com/feeds/videos.xml?channel_id=' + channel.id;
    const r = await this.http.get(url, {timeout: 30000, headers: {'Accept': 'application/atom+xml, application/xml, text/xml'}});
    if (!r.ok) throw Park.error('HTTP', '华语频道列表请求失败', {status: r.status});
    return this.parse(r.body, channel.name);
  },
  async feed(key, req = {}) {
    if (!this.channels[key]) throw Park.error('CONFIG', '未知频道列表');
    return {items: await this.channelItems(key), page: 1, hasNext: false};
  },
  async detail(id) {
    id = this.validId(id);
    for (const key of Object.keys(this.channels)) {
      const item = (await this.channelItems(key)).find(row => row.id === id);
      if (item) return {...item, tags: [], chapters: null};
    }
    throw Park.error('NOT_FOUND', '视频不在当前公开频道列表中');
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
