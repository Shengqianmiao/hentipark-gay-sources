# HentaiPark 独立站点视频源合集

本仓库按 HentaiPark 官方站点插件接口维护。**每个网站 / 官方频道对应一个独立 JS 规则文件、一个独立索引条目**；不把多个网站塞进同一条规则，也不把多个创作者频道合并成一个源。用户可直接添加本仓库订阅索引，或按需添加单个 JS 文件。

## 一键添加仓库

```
https://raw.githubusercontent.com/Shengqianmiao/hentipark-gay-sources/main/index.json
```

## 单条规则文件

仓库根目录每个 `.js` 文件均对应一个站点源。可在 GitHub 文件页查看单条规则；每个文件都有自己的 `Park.register({ key, name, type, category, ... })`，每个索引条目的 `file` 只指向一个 JS 文件。

- 每个站点独立：Pornhub、XVideos、xHamster、SpankBang、Eporner、Thumbzilla、Rule34Video、Iwara、RedGifs、91视频、iXXX、TubeSafari、肉视频、Tik.porn、Fyptt 等各自单独成源。
- 男同视频站独立：GayForIt、IceGay、JustTheGays、GayForFans、BoyFriendTV、Gayerdar、JUICY ASIA、G-BOT Taiwan、GayFuckPorn、XNXX Gay、Erodrama 等各自单独成源。
- BL / 同志频道独立：STRONGBERRY、Oxin Films、Dear Straight People、GagaOOLala 国际频道、GagaOOLala 华语频道、Mandee、MeMindY、小蓝视频、同志夫夫 Gay 日常、Beitong 北同、小銘小玄夫夫日常，各自单独成源。三个华语创作者频道现已拆成三个 JS 文件，不再共用一个频道聚合规则。
- 直播：当前没有符合 Gay 专属筛选要求的已验证直播源。CAM4 / SOOP 旧规则只识别男性主播，不代表 Gay，已从索引和仓库移除。

## 按客户端官方分类

规则使用 HentaiPark 官方支持的 `type` 与 `category`，不是自创分类：

- `type: video`, `category: adult`：综合成人视频 / 男同视频目录。
- `type: video`, `category: recording`：剧集、网剧、频道录播与点播内容。
- `type: video`, `category: shortvideo`：适合竖屏连续播放的短视频源。
- `type: video`, `category: anime`：动画 / 同人动画视频。
- `type: video`, `category: live`：直播；只有真实直播规则才可使用。
- 不把普通男性主播归类为 Gay，也不把混合长视频 / 纪录片频道冒充纯短视频。

## 播放能力标注

规则必须按原站真实能力实现目录、详情与播放。支持原生媒体的规则使用客户端支持的媒体方法；只支持原站网页播放器的规则使用 `webVideo`，不伪装成原生 MP4/HLS，不提供虚假的下载能力。YouTube 频道源读取官方公开 Atom RSS，使用 YouTube 网页播放器；RSS 仅包含近期公开上传，不能代表历史全量目录，且受地区、账号和 WebView 限制。

付费、会员、年龄确认、地区限制均由原站处理。本仓库不绕过访问限制，不托管第三方视频。

## 审核状态与边界

本仓库做过源码结构与索引静态检查：索引中的每条规则有独立文件，文件各自注册唯一 key，类型 / 分类采用客户端允许值。静态检查不等于对每个网站进行实时在线探测，也不等于在用户手机上实机播放通过。遇到空目录、详情失败或播放器无法启动时，应记录具体源名称和客户端错误，以便定位是原站、网络、登录限制、解析器还是 WebView 问题。

## 上游与许可证

插件接口遵循 [HentaiPark 官方 SOURCE_API](https://github.com/twobirdsfly/Hentai-Park/blob/main/docs/SOURCE_API.md)。上游许可证为 AGPL-3.0，详见 [LICENSE](./LICENSE)。仅限成年人使用；请遵守所在地法律，只访问由成年人自愿制作并合法发布的内容。
