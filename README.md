# HentaiPark 视频源集合（含综合成人站）

本仓库是 HentaiPark 第三方视频源集合。**当前收录内容不是“Gay 男同专站合集”**：现有源主要是综合成人视频、短视频或创作视频平台，不能保证搜索结果只包含男性向内容。

## 订阅地址

```
https://raw.githubusercontent.com/Shengqianmiao/hentipark-gay-sources/main/index.json
```

## 当前源的真实定位

- 综合成人视频：Pornhub、XVideos、xHamster、SpankBang、Eporner、Thumbzilla、91视频、iXXX、TubeSafari、肉视频。
- 动画/创作视频：Rule34Video、Iwara。
- 短视频：RedGifs、Tik.porn、Fyptt。

这些站点可能提供 Gay / 男性向标签或搜索结果，但平台本身并非都为男同专站。**不要把本列表理解为 Gay-only 视频源。**

## 男性向 / Gay 内容怎么检索\n\n当前源中有些综合平台支持站内搜索或标签目录，可以尝试检索成年男性向内容；这不代表它们是 Gay 专站，也不保证结果纯度。具体站点、关键词和使用步骤见 [Gay / 男性向视频检索指南](./GAY_SEARCH.md)。\n\n## 关于“无需 VPN 在中国大陆访问”

本仓库没有对中国大陆不同运营商、网络和时间段进行连通性验证，因此不能承诺任何站点在大陆无需 VPN 可访问。公开资料显示，中国大陆对色情内容的网络传播有严格法律限制；《中华人民共和国刑法》第 363–364 条涉及以牟利为目的制作、复制、出版、贩卖、传播淫秽物品，以及情节严重的传播行为。请自行了解并遵守所在地法律。不能把“免费”或“网页能打开”当成合法性或持续可访问性的保证。

## Gay 专用视频源

已新增五个独立的男性向视频源（与上面的15个综合/短视频源分开）：

- **GayForIt**（`gayforit.js`）：原站公开页面可见免费影片目录、最新列表、搜索入口和影片详情；详情页可能提示 HD 画质需 Premium，插件使用原站网页播放器，不伪造 MP4 直链。
- **IceGay**（`icegay.js`）：男性向视频目录，插件使用原站网页播放，不伪造媒体直链。
- **JustTheGays**（`justthegays.js`）：已依据原站最新列表与视频详情页结构实现目录、详情和 `/embed/` 网页播放；不提取媒体直链。
- **GayForFans**（`gayforfans.js`）：已依据原站 Latest/Popular/Trending 列表与 `/video/<slug>` 详情页实现列表、搜索、详情和原站网页播放；跳过页面可识别的锁定/会员内容。
- **BoyFriendTV**（`boyfriendtv.js`）：按 `/videos/<数字>/<slug>/` 影片地址实现目录、搜索、详情和原站网页播放；过滤可识别的登录/会员锁定条目，不解析媒体直链。

目前三个插件已登记在 `index.json`。其他候选站仍需确认页面结构、免费范围与播放方式后才能加入，不能用空壳文件冒充可用源。中国大陆网络可访问性尚未验证，不作保证。

## 上游与许可证

插件源代码来自 [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park)。上游许可证为 AGPL-3.0，详见 [LICENSE](./LICENSE)。本仓库不托管第三方视频内容，也不提供绕过付费、登录、地区限制或年龄验证的方法。

仅限成年人使用。请只访问由成年人自愿制作并合法发布的内容。

- **hit.rehyzsazd.cc**（`hit-rehyzsazd.js`）：临时通用网页适配，页面结构尚未核实；搜索未启用，是否能列出视频取决于原站链接结构。


## 男性向直播源

- **CAM4 男性直播**（`cam4_men.js`）：基于 HentaiPark 上游 CAM4 直播适配，默认筛选男性主播公开直播间。男性主播不等于 Gay 专属；站点内的私密互动、礼物或其他增值功能可能收费。插件只列出公开房间，不绕过登录、付费或年龄验证。尚未在 HentaiPark 客户端实机验证，标记为待测试。
