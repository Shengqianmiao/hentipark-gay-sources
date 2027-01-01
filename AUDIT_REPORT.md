# HentaiPark 源仓库复核报告

复核日期：2027-01-02

## 范围

索引当前包含 26 条独立源，逐一读取了 index.json 与 26 个 JS 文件。没有删除或停用任何订阅源。本轮额外针对“点开后无内容 / 作品已删除 / 空详情 / 空列表”检查了解析器的列表、详情、错误处理和分页逻辑，并对 26 个站点首页做了公开网页探测。

## 当前可确认的结果

### 结构与代码检查

- index.json 为合法 JSON，26 个条目各自指向独立 JS 文件。
- 26 个脚本均有唯一 Park.register，注册 key/version 与索引对应。
- 15 个源声明 videos()；11 个源只声明 webVideo()，不会被误标为原生媒体播放。
- 已检查主要解析器的 NOT_FOUND / HTTP / PARSE / 空结果分支；但源码静态检查不能证明站点的每个作品 ID 仍然存在。
- 未对 Android HentaiPark 客户端实际执行 26 站点的列表、详情、封面解码和播放全链路，因此不能把本报告写成实机通过。

### 公开网页探测

本轮对索引中 26 个站点首页逐一发起公开网页探测。工具可读取到内容的页面中，部分站点有正常目录/作品信息；另有站点先显示年龄确认页或 JavaScript 提示。部分成人站点被当前网页探测环境拒绝访问，这不等于站点下线。

明确观察到的访问门槛/限制：
- Eporner：当前探测环境先显示地区年龄验证页。
- 91porn、rou.video：先显示年龄确认页。
- RedGifs：返回需要启用 JavaScript 的提示。
- Pornhub、XVideos、xHamster、SpankBang、Iwara、BoyFriendTV、XNXX 等站点在当前网页探测环境不可读取；不能据此判定原站或插件一定失效。

可读取页面的例子包括 GayForIt、IceGay、JustTheGays、GayForFans、Gayerdar、JUICY ASIA、G-BOT Taiwan、GayFuckPorn、Erodrama、Rule34Video、iXXX、TubeSafari、Thumbzilla、Tik.Porn 与 FYPTT。公开网页能打开不等于对应插件选择器已在 Android QuickJS 环境验证成功。

## 发现的内容质量/空内容风险

1. **Gayerdar**：当前首页有大量 Diamond SVIP 系列。抽查一部系列详情，只有第一集标记 Free，其余集标记 Diamond SVIP。当前规则把系列作为单条网页作品返回，没有把每集的免费/付费状态拆成客户端可见的章节。因此用户可能点入后遇到锁定集或误以为整部免费。不能将会员集伪装为免费内容。
2. **JUICY ASIA GV**：首页同时有“播放 / 影片资讯 / 最新上片”等栏目；当前规则以较宽泛的 URL 路径关键词（video/watch/movie/detail/play/product/film）识别卡片，存在把非影片产品/资讯误收为视频条目的风险。需要针对实际列表页结构收紧选择器。
3. **G-BOT Taiwan**：站点导航包含短片作品、专辑作品、男体写真和购买通路；当前规则只按 /album/ 收录，站点本身混有写真/商品目录。应进一步区分短片作品与图集/商品，避免把非视频条目显示成可播放视频。
4. **GayForFans / BoyFriendTV**：规则主动跳过页面明确标记 locked、premium、members only 的条目。这是避免把付费内容误报为免费内容的保护；若某页所有条目都受限，列表会呈现空结果，而不是显示不可用的付费作品。
5. **年龄确认、地区限制、登录墙、JS 防护和内容删除**都可能让详情请求返回非作品页面。遇到这些页面时应明确报访问限制 / NOT_FOUND / PARSE，而不是把空 HTML 当作正常作品。

## 本轮暂未直接修改站点解析器的原因

目前通过公开网页探测可以确认部分站点首页可访问、部分页面有访问门槛，但尚未获得每个站点在 HentaiPark 原生 HTTP/QuickJS 下的真实请求响应、用户实际点开的失效作品 ID，以及完整详情 HTML。仅凭首页或网页搜索结果直接改写选择器，容易把有效源修坏，或把登录/付费/删除页误识别为作品。

下一轮修复应以客户端日志中的 source key、method、作品 ID、HTTP 状态和错误码为依据；对已确认的失效路径修复解析，对确已删除的单条作品返回 NOT_FOUND；保留所有源，不因单条作品失效而从 index.json 删除站点。

## 官方协议

插件行为以 [HentaiPark 官方 SOURCE_API](https://github.com/twobirdsfly/Hentai-Park/blob/main/docs/SOURCE_API.md) 为准。官方文档要求区分空匹配与解析失败；真实作品必须有有效的作品字段，真实媒体接口才可声明 videos()。

## 全仓库复核补充（2027-01-02，本次）

### 索引与脚本一致性

- 重新读取当前 main 分支的递归文件树：索引包含 26 条源，均有对应的独立 JS 文件；未发现索引指向缺失文件。
- 对 26 个 JS 文件逐一检查注册入口：每个文件均只有一个 Park.register()，注册 key 与索引 key 一一对应，版本号与索引版本一致。
- 所有 26 个脚本均具备 feed() 与 detail() 入口；除 JustTheGays、Gayerdar、JUICY ASIA GV、G-BOT Taiwan、Erodrama Gay 外，其余 21 个源还声明了 search()。未声明搜索的源不应在客户端被当作支持搜索。
- index.json 可正常解析为 JSON；本轮没有删除、停用或改动其他源的索引条目。

### 需要重点关注的空列表/误收录风险

1. XNXX Gay：旧版只依赖 .mozaique 与较少的标题节点。已将卡片选择器扩展为兼容 .video-listing、.thumb-block 等常见容器，并改为多来源提取标题；规则与索引版本均更新至 0.1.6。此项仍待客户端实测，不能视为已验证恢复。
2. JUICY ASIA GV（已收紧，待实机验证）：列表只接收路径明确包含 video/videos/watch/movie/movies/film/films 的链接，要求存在封面图，并排除 product/purchase/shop/资讯等文字；不再用 product 等宽泛路径关键词匹配。严格筛选可能减少条目，若原站实际影片路径不符合这些模式，客户端可能显示空列表，需用客户端结果再校准。
3. G-BOT Taiwan（已增加保守过滤，待实机验证）：仍以 /album/ 作为作品入口，但要求卡片有封面图，并排除 photo/gallery/shop/product/store 路径及写真、商品、购买等标题；详情明确提示目录/预览不代表免费完整影片。由于原站可能把真实影片也称为 album，仍需实机确认是否误过滤。
4. Gayerdar（已修正误导提示，待实机验证）：详情不再因页面任意位置出现 Free 字样就宣称“含免费单集”，改为明确提示系列内每集权限可能不同，Free/Coin/VIP/SVIP 以原站逐集标记为准；当前规则仍是系列网页入口，不会把整部系列标成免费。
5. GayForFans / BoyFriendTV：过滤 locked、premium、members only 条目可能令某些列表变空；这是避免误报付费内容的保护，不应为追求有内容而取消。
6. 依赖站点动态 API 或 JavaScript 的源（例如 RedGifs、Iwara、xHamster 等）即使代码结构完整，也需要客户端真实请求验证；网页探测环境的 JS/地区/年龄限制不能直接等同于源代码故障。

### 本次审计边界与下一步

本轮完成的是仓库文件、索引映射、注册入口和主要接口的静态复核，并复查了既有风险记录。没有 HentaiPark 客户端日志、各站点实时 HTTP 响应和逐条作品 ID，因此不能诚实地宣称 26 个源都已实时可用，也不能批量改写所有选择器。下一步应按用户反馈或客户端日志逐源修复：记录 source key、feed key、method、作品 ID、HTTP 状态及错误码；修复确认的解析问题，遇到年龄验证、登录、付费、地区限制或原站删除时明确保留原因。所有源继续保留在订阅索引中。


## 本轮风险修复记录（2027-01-02）

- JUICY ASIA GV、G-BOT Taiwan、Gayerdar 三个规则文件升级至 0.1.6，index.json 已同步版本与描述。
- JUICY ASIA GV 收紧卡片 URL 与图片/标题筛选，避免将产品、购买入口和资讯页当作影片。
- G-BOT Taiwan 过滤明显写真/商品/商店入口，并要求卡片含图片；详情提示原站目录/预览不等于免费完整片。
- Gayerdar 不再以页面任意位置的 Free 字样推断系列含免费集，明确逐集权限以原站标记为准。
- 上述三项属于静态代码层面的风险缓解，尚未在 HentaiPark Android 客户端验证。若严格过滤后栏目为空，需要根据客户端实际列表 HTML/日志进一步调整，不会为了填充列表而将非视频或付费条目误标。
- GayForFans / BoyFriendTV 的会员过滤保留；动态 API / JS 防护站点仍需客户端日志才能完成实测修复。没有验证依据的情况下不绕过年龄验证、登录、付费、地区限制或 DRM。


## Erodrama HentaiPark 协议复核补充（2027-01-02）

- 对照官方 `docs/SOURCE_API.md`（视频 `videos(id, episodeId)`、网页视频 `webVideo(id, episodeId)`、媒体权限与错误处理）复核 Erodrama 规则。
- 发现旧版 Erodrama 规则的若干正则转义多了一层反斜杠，可能造成脚本解析错误或选择器识别异常；已修正并用 JavaScript 语法编译检查通过。
- Erodrama 当前公开页面确认的是浏览器内免费播放；本轮可访问的页面资料未提供可验证的 MP4/HLS 媒体地址或可确认的公开媒体 API。因此继续只实现 `webVideo()`，不添加伪造的 `videos()`，避免 H端进入原生播放器后报空地址或播放失败。
- 规则版本与索引已同步升级至 0.1.5。此为源码语法与索引一致性修复，不代表 Android HentaiPark 实机播放测试通过。
- 后续若取得公开页面真实媒体结构，可在不绕过登录、付费、年龄确认、DRM 或其他访问控制的前提下，再评估原生媒体解析。


## 2027-01-02：HentaiPark 官方协议复核（第一轮）

- 依据官方简体中文 `docs/SOURCE_API.md`、`docs/DEVELOPMENT.md`、`AGENTS.md`，以及 `add-source`、`verify-source`、`release-check` 三项官方技能重新核对本仓库。
- 当前仓库包含 26 个源脚本；静态 JavaScript 编译检查发现 `xnxx_gay.js` 存在正则字面量转义错误，导致脚本无法编译。本轮修复该错误并将脚本与索引版本同步升级至 `0.1.7`。
- 本轮为仓库静态检查，不代表已完成各站点真实首页、分页、搜索、详情、封面解码或 H端设备播放验证。后续按官方验证流程逐站复核；任何源不会因暂时不可用而从索引删除。


## 2027-01-02：API v2 清单兼容性补齐与全量复核结果

- 对照官方 `docs/SOURCE_API.md` 的仓库发布示例及官方 `sources/index.json`，确认每个源条目都应明确标注 `apiVersion: 2`。此前本仓库只有顶层声明，26 个条目缺少该字段；现已为全部 26 个源条目补齐 `apiVersion: 2`，顶层仍为 `apiVersion: 2`。
- 再次逐一读取 26 个脚本并进行 JavaScript 编译检查：26/26 语法通过；全部 `key`、脚本 `version`、`minAppVersion` 与索引对应一致；索引 26/26 条目均声明 API v2。
- 15 个源实现 `videos()`，均同时声明媒体权限；另有 11 个源只提供 `webVideo()`，按 H端协议保留网页播放能力，不虚构原生媒体接口。部分源同时支持两种方式，原生播放优先、仅在返回 `UNSUPPORTED` 时回退网页。
- 该轮为静态编译和清单契约核对。尚未在 H端 Android 设备逐站验证首页、第二页、搜索、详情、封面像素解码、视频开始播放及网页 iframe；不能据此宣称 26 个站点都实测可用。
