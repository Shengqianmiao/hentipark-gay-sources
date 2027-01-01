# 仓库结构与客户端兼容性复核

复核日期：2027-01-02

## 整理原则

1. 一个网站 = 一个独立 JS 文件。
2. 一个 JS 文件只注册一个 `Park.register({...})` 站点，不聚合其他网站。
3. `index.json` 中一个 source 条目只引用一个 JS 文件。
4. `type` 和 `category` 必须使用 HentaiPark 官方 SOURCE_API 支持的值。
5. 只提供原站网页播放器的源实现 `webVideo`，不伪造 `videos` 或媒体直链。
6. YouTube 相关源不纳入本仓库，已从索引及文件目录移除。

## 本轮复核与修复

- 保留 26 条非 YouTube 独立规则，每条索引记录对应一个 JS 文件。
- 逐个静态复核 26 个 JS 文件：每个文件仅有一个 `Park.register`，注册 key 与源文件用途对应。
- 修复 11 个男同网站源中无效的 `media.mode: 'web'`。官方只接受 `native` / `browser`；这些只使用网页播放器的源现改为仅声明 `webVideo`，移除无效 media 配置。
- 修复封面 CDN 域名误过滤：列表与详情封面使用公网 HTTPS 图片 URL 校验，不再要求图片 CDN 必须属于站点主域。
- 为男同站点封面请求补充原站 Referer，并扩展懒加载图片属性读取（`data-src`、`data-original`、`data-lazy-src`、`src`）。
- 修复缺少封面时返回 `undefined` 的情况，统一回退为空字符串，不因缺图丢弃作品。
- 修复 Erodrama 列表封面把已解析字符串当 URL 对象读取 `protocol`，导致封面始终为空的问题。
- 修复 Pornhub 列表对无封面条目的错误过滤，以及详情必须有封面才算解析成功的问题。
- 修复 XVideos 封面 CDN URL 的校验方式，并允许缺图作品继续显示。
- 修复 Fyptt 详情因缺少封面而被误判为详情解析失败的问题。
- 对修改过的源提升版本号，并同步更新 `index.json`。

## 静态检查项目

- `index.json` 是合法 JSON。
- source key 唯一，source file 唯一。
- 每个 source 的 `file` 对应仓库内现存 JS 文件。
- JS 文件中的 `Park.register` 数量为 1，且注册 key 与索引 key 一致。
- `type` 与 `category` 使用客户端允许值。
- 不存在 `media.mode: 'web'` 这种无效枚举。
- 列表与详情封面缺失时使用空字符串，不因封面为空而丢弃作品。

## 尚未完成的在线验证

本次已完成源码静态复核与代码修复，但**没有对全部 26 个网站逐一完成真实 HTTP 请求、封面图片解码和 Android 手机实机播放测试**。因此不能把静态通过说成 26 个站点均已在线可用。网站可能改版、封锁请求、要求登录 / 年龄确认 / 付费，或使用临时 CDN。封面 URL 返回 HTTP 200 也不代表图片有效，最终仍需实际解码确认。

若客户端仍出现空目录或封面空白，需要结合具体源名称、页面 / 作品链接、客户端错误日志继续定位。不要用占位图或虚构媒体地址掩盖解析失败。

## 官方协议

客户端插件接口以 [HentaiPark SOURCE_API.md](https://github.com/twobirdsfly/Hentai-Park/blob/main/docs/SOURCE_API.md) 为准。封面图片只要求公网 HTTPS，不应按 CDN 主机名过滤；只提供网页播放器的源使用 `webVideo`，不声明无效的 media mode。
