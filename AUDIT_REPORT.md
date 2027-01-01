# 仓库结构与客户端兼容性复核

复核日期：2027-01-02

## 本次整理原则

1. 一个网站 / 一个官方频道 = 一个独立 JS 文件。
2. 一个 JS 文件只注册一个 `Park.register({...})` 站点，不聚合其他网站或多个频道。
3. `index.json` 中一个 source 条目只引用一个 JS 文件。
4. `type` 和 `category` 必须使用 HentaiPark 官方 SOURCE_API 支持的值。
5. 原站网页播放必须使用 `webVideo`；不得伪装成原生媒体播放或下载。

## 本轮已完成

- 将原本合并三个 YouTube 创作者频道的 `chinese_gay_creators.js` 改为单频道源「同志夫夫 Gay 日常」。
- 新增 `beitong_gay.js`，仅对应 Beitong 北同频道。
- 新增 `xiaoming_xiaoxuan.js`，仅对应小銘小玄夫夫日常频道。
- 三个频道各有唯一 key、独立 homepage、独立频道 ID、独立 RSS、独立 feed 和独立播放入口。
- 将三个创作者频道按混合录播 / Vlog / 纪实性质标为 `type: video`, `category: recording`，不误放入竖屏短视频流。
- `index.json` 更新为 37 条独立规则。
- 从索引和仓库删除 CAM4 / SOOP 男性主播旧规则：男性身份筛选不等于 Gay 专属筛选。
- 删除未经验证的 `hit-rehyzsazd.js` 占位源。
- README 改写为一站一规则的使用说明。

## 索引检查

- `index.json` 必须是合法 JSON。
- 每个 source key 唯一。
- 每个 source 的 `file` 必须唯一，并且对应仓库根目录的独立 JS 文件。
- 每个源的插件 `key` 应与索引 key 一致。
- 允许的客户端类型：`comic`、`video`、`voice`、`novel`、`tavern`、`game`、`article`。
- 允许的客户端分类：`doujin`、`anime`、`aiDrama`、`jav`、`adult`、`asmr`、`shortvideo`、`recording`、`live`、`gallery`、`illustration`、`novel`、`tavern`、`game`、`onlineGame`、`other`、`feed`。

## 播放验证边界

本次属于仓库文件拆分、索引整理和静态兼容性检查。没有对用户手机执行安装或播放，也没有把“文件存在 / 代码有播放函数”当成站点实时可用的证明。

YouTube RSS 只返回频道近期公开上传，不是历史全量目录；播放通过 YouTube WebView 页面，可能受 Android System WebView、地区、账号、视频下架等影响。其他站点可能有登录、年龄验证、付费、地区或网络限制。任何源的目录为空都需要结合实时原站响应进一步诊断。

## 官方协议

客户端插件接口以 [HentaiPark SOURCE_API.md](https://github.com/twobirdsfly/Hentai-Park/blob/main/docs/SOURCE_API.md) 为准。修改插件前应核对该文档和官方示例，不要自行猜测 manifest 字段、方法签名或分类。
