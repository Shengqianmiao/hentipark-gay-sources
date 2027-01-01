# HentaiPark 源仓库复核报告

复核日期：2027-01-02

## 本轮范围

仓库当前索引包含 26 条非 YouTube 源。每个索引条目对应一个独立 JavaScript 文件；没有把多个网站合并成同一规则。YouTube 频道 / RSS 源已从索引和文件目录移除。

## 静态检查结果

逐一读取索引对应的 26 个 JS 文件，并核对：

- `index.json` 可解析为合法 JSON。
- 每个索引 key 唯一，文件路径唯一。
- 每个引用的 JS 文件均存在。
- 每个 JS 文件只有一个 `Park.register(...)`。
- 脚本注册的 `key`、`version`、`type`、`category` 与索引一致。
- `type` / `category` 均使用 HentaiPark 官方允许值。
- 未发现 `media.mode: 'web'` 这类不受支持的媒体模式。
- 未发现重复的 `imageHeaders` 属性。
- 未发现 YouTube 域名或 YouTube 频道源残留。
- 代码中未发现因列表封面为空就直接丢弃作品的条件；缺少封面应回传空字符串，让客户端显示占位样式。

## 本轮封面与识别修复

以下源已更新脚本版本，并同步更新索引版本：

- **XVideos**：不再因封面 URL 不是绝对 HTTPS 字符串而跳过作品；支持相对封面地址及更多懒加载属性，并统一规范化封面 URL。
- **91视频**：封面缺失不再导致列表作品被过滤，详情也不再仅因封面为空而解析失败。
- **肉视频（rou.video）**：API 列表作品不再必须带封面才能显示；网页卡片支持更多懒加载属性，详情无封面时仍保留作品。
- **RedGifs**：API 返回有效作品但没有缩略图时，仍保留作品记录，封面留空。
- **Fyptt**：列表允许没有图片元素的作品进入结果，封面可留空；相对图片地址会规范化，避免图片缺失影响条目识别。
- **iXXX**：列表和详情统一返回规范化后的封面 URL，而不是未经处理的原始属性值。
- **Pornhub、SpankBang、Thumbzilla、Rule34Video、iXXX、TubeSafari**：扩展封面提取，兼容更多常见懒加载图片属性。
- **GayForFans、BoyFriendTV、Gayerdar、JUICY ASIA、G-BOT TAIWAN、GayFuckPorn、XNXX Gay**：清理重复的 `imageHeaders` 声明，保留单一正确 Referer 配置。

## 在线抽查情况

本轮通过公开网页访问抽查了部分源站首页，确认有些站点当前可以返回目录内容，有些会先显示年龄确认页或要求 JavaScript / 浏览器会话。抽查结果不等于对 26 个源逐个执行了客户端插件请求。

## 仍需实机验证的事项

**本报告不声称 26 个站点的每张封面都已在 Android 客户端成功解码，也不声称 26 个站点都已通过真实播放测试。** 目前完成的是源码静态检查、封面提取逻辑修复，以及部分站点首页的在线抽查。

HentaiPark 官方接口指出，封面 CDN 可能更换主机；图片 URL 应按公网 HTTPS 规则验证，不应把图片 CDN 限制为站点主域。即使图片请求返回 HTTP 200，也必须实际解码才能证明封面有效。

如果客户端仍有单个源识别失败或封面空白，需要用客户端的实际请求结果进一步确认：是站点改版、HTML 结构变化、图片 CDN、防盗链、年龄确认、网络阻断，还是客户端图片解码问题。不要用虚构图片地址或占位媒体伪装成修复成功。

## 官方协议

插件行为以 [HentaiPark 官方 SOURCE_API](https://github.com/twobirdsfly/Hentai-Park/blob/main/docs/SOURCE_API.md) 为准。尤其是列表作品字段、图片 URL 校验、`imageHeaders`、`imageNetwork` 与 `media` 权限。
