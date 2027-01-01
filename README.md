# HentaiPark Gay / 男同视频源合集

这是一个面向成年用户的 HentaiPark 第三方视频源仓库。目标是优先收录真实男同 / Gay 内容；综合成人站、普通短视频和官方 BL 频道会单独标明，不把“男性主播”或普通男性内容冒充 Gay 专属。

## 订阅地址

```
https://raw.githubusercontent.com/Shengqianmiao/hentipark-gay-sources/main/index.json
```

## 本次复查结果（2027-01-02）

- 活动索引：35 条规则源。
- 从活动索引移除 CAM4 男性主播、SOOP 男性主播：原站筛选依据是男性性别/男性主播标签，不能证明主播是同性恋，也不能满足 Gay 直播分类要求。旧 JS 文件保留在仓库作为未发布文件，不会再被订阅安装。
- 将 7 个官方 BL 短剧规则从 `shortvideo` 改为 `recording`：它们是连续剧/短剧的录播目录，不应进入 HentaiPark 的竖屏短视频流。
- 7 个 BL 规则版本升至 `0.1.1`，索引同步更新。
- 索引 JSON 可解析；活动源 key 无重复；35 个索引 JS 文件均逐个回读，均有注册、目录、详情和播放处理函数。此项为静态检查，不等于原站实时可访问或客户端实机播放。

## 内容分组

### 男同 / Gay 视频目录

`gayforit`、`icegay`、`justthegays`、`gayforfans`、`boyfriendtv`、`gayerdar`、`juicy_asia_gv`、`gbot_taiwan`、`gayfuckporn`、`xnxx_gay`。

其中部分站点混有免费预览、会员或付费作品；目录可见不代表整部作品免费。大部分采用原站网页播放，不伪造媒体直链，也不绕过登录、付费、地区或年龄验证。

### 男同 / BL 短剧与录播目录

`strongberry_bl`、`oxin_bl`、`dearstraight_bl`、`gagaoolala_bl`、`gagaoolala_zh`、`mandee_bl`、`memindy_bl`、`erodrama_gay18`。

前 7 个规则读取官方 YouTube 频道公开 RSS，显示近期公开上传，播放使用 YouTube 网页播放器；不是完整历史片库，会员专属内容不会出现在公开 RSS。Erodrama 读取官方 Gay 短剧目录并使用原站网页播放。

### 其他成人视频 / 动画 / 短视频源

包括 Pornhub、XVideos、xHamster、SpankBang、Eporner、Thumbzilla、91视频、iXXX、TubeSafari、肉视频、Rule34Video、Iwara、RedGifs、Tik.porn、Fyptt，以及小蓝视频公开频道和华语同志创作者公开频道。综合平台不是 Gay-only，需使用站内 Gay / 男同分类或关键词，搜索结果不保证全部符合主题。

## 直播源说明

当前活动索引**不发布 Gay 直播源**。CAM4 与 SOOP 的旧规则仅能筛选男性主播或男性直播标签，不能识别主播性取向，因此已从活动索引移除。不会再用“男性主播”标签冒充“Gay 主播”。

## 播放与验证边界

本次是仓库源码和索引修复，不是对用户手机的远程实机测试。尤其是 YouTube 网页播放器：HentaiPark 官方接口说明，只有实现 `webVideo` 的源会打开应用内网页，Android 需要较新的 Android System WebView；这类源不提供原生媒体下载，也不保证所有设备均能播放。若短剧源仍打不开，需要结合客户端的具体错误提示判断是 WebView、YouTube 地区/账号限制，还是原站内容问题。

建议在 HentaiPark 更新仓库后，逐个测试：目录是否有条目、详情是否能打开、播放是否能持续、下一页是否有效。遇到失败时记录源名称和错误截图，不把“网页能打开”算作“视频可播放”。

## 上游与许可证

插件接口遵循 [HentaiPark 官方站点插件 API](https://github.com/twobirdsfly/Hentai-Park/blob/main/docs/SOURCE_API.md)。上游许可证为 AGPL-3.0，详见 [LICENSE](./LICENSE)。本仓库不托管第三方视频内容。仅限成年人使用，请遵守所在地法律并只访问由成年人自愿制作、合法发布的内容。
