# HentaiPark 独立站点视频源合集

本仓库按 HentaiPark 官方站点插件接口维护。**每个网站对应一个独立 JS 规则文件、一个独立索引条目**；不把多个网站塞进同一条规则。用户可直接添加本仓库订阅索引，或按需添加单个 JS 文件。

## 一键添加仓库

```
https://raw.githubusercontent.com/Shengqianmiao/hentipark-gay-sources/main/index.json
```

## 单条规则文件

仓库根目录每个 `.js` 文件均对应一个独立站点源。每个文件都有自己的 `Park.register({ key, name, type, category, ... })`，每个索引条目的 `file` 只指向一个 JS 文件。

- 综合成人站：Pornhub、XVideos、xHamster、SpankBang、Eporner、Thumbzilla、91视频、iXXX、TubeSafari、肉视频等各自单独成源。
- 动画 / 短视频站：Rule34Video、Iwara、RedGifs、Tik.porn、Fyptt 等各自单独成源。
- 男同视频站：GayForIt、IceGay、JustTheGays、GayForFans、BoyFriendTV、Gayerdar、JUICY ASIA、G-BOT Taiwan、GayFuckPorn、XNXX Gay、Erodrama 等各自单独成源。
- YouTube 相关源已全部从索引和仓库移除，不再提供 YouTube 频道或 RSS 规则。
- 直播：当前没有符合 Gay 专属筛选要求的已验证直播源。普通男性主播筛选不代表 Gay 专属筛选。

## 按客户端官方分类

规则使用 HentaiPark 官方支持的 `type` 与 `category`，不是自创分类。剧集 / 录播、竖屏短视频、动画和成人目录按实际内容分别归类，不把混合长视频冒充纯短视频。

## 播放能力标注

规则必须按原站真实能力实现目录、详情与播放。支持原生媒体的规则使用客户端支持的媒体方法；只支持原站网页播放器的规则使用 `webVideo`，不伪装成原生 MP4/HLS，不提供虚假的下载能力。封面图片按公网 HTTPS 地址校验，不限制为网站主域，兼容独立 CDN；读取懒加载图片属性，并在原站要求时携带 Referer。缺少封面时保留作品条目，使用客户端占位显示。

付费、会员、年龄确认、地区限制均由原站处理。本仓库不绕过访问限制，不托管第三方视频。

## 审核状态与边界

本仓库做过源码结构与索引静态检查：索引中的每条规则有独立文件，文件各自注册唯一 key，类型 / 分类采用客户端允许值。静态检查不等于对每个网站进行实时在线探测，也不等于在用户手机上实机播放通过。遇到空目录、详情失败或播放器无法启动时，应记录具体源名称和客户端错误，以便定位是原站、网络、登录限制、解析器还是 WebView 问题。

## 复核报告

完整的结构与兼容性静态复核记录见 [AUDIT_REPORT.md](./AUDIT_REPORT.md)。

## 上游与许可证

插件接口遵循 [HentaiPark 官方 SOURCE_API](https://github.com/twobirdsfly/Hentai-Park/blob/main/docs/SOURCE_API.md)。上游许可证为 AGPL-3.0，详见 [LICENSE](./LICENSE)。仅限成年人使用；请遵守所在地法律，只访问由成年人自愿制作并合法发布的内容。
