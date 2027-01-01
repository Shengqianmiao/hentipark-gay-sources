# 仓库结构与客户端兼容性复核

复核日期：2027-01-02

## 整理原则

1. 一个网站 = 一个独立 JS 文件。
2. 一个 JS 文件只注册一个 `Park.register({...})` 站点，不聚合其他网站。
3. `index.json` 中一个 source 条目只引用一个 JS 文件。
4. `type` 和 `category` 必须使用 HentaiPark 官方 SOURCE_API 支持的值。
5. 原站网页播放必须使用 `webVideo`；不得伪装成原生媒体播放或下载。
6. YouTube 相关源不纳入本仓库，已从索引及文件目录移除。

## 本轮已完成

- 从 `index.json` 移除全部 11 条 YouTube 频道 / RSS 源。
- 删除对应的 11 个独立 JS 文件。
- 索引从 37 条调整为 26 条非 YouTube 独立规则。
- 保留其余独立网站源，不将多个网站合并。
- 保留 CAM4 / SOOP 男性主播旧规则已移除的状态：男性身份筛选不等于 Gay 专属筛选。
- 未经验证的占位源已删除。

## 索引检查要求

- `index.json` 必须是合法 JSON。
- 每个 source key 唯一。
- 每个 source 的 `file` 必须唯一，并且对应仓库根目录的独立 JS 文件。
- 每个源的插件 `key` 应与索引 key 一致。
- 允许的客户端类型：`comic`、`video`、`voice`、`novel`、`tavern`、`game`、`article`。
- 允许的客户端分类：`doujin`、`anime`、`aiDrama`、`jav`、`adult`、`asmr`、`shortvideo`、`recording`、`live`、`gallery`、`illustration`、`novel`、`tavern`、`game`、`onlineGame`、`other`、`feed`。

## 播放验证边界

本次属于仓库文件删除、索引整理和静态兼容性检查。没有对用户手机执行安装或播放，也没有把“文件存在 / 代码有播放函数”当成站点实时可用的证明。其他站点可能有登录、年龄验证、付费、地区或网络限制。任何源的目录为空都需要结合实时原站响应进一步诊断。

## 官方协议

客户端插件接口以 [HentaiPark SOURCE_API.md](https://github.com/twobirdsfly/Hentai-Park/blob/main/docs/SOURCE_API.md) 为准。修改插件前应核对该文档和官方示例，不要自行猜测 manifest 字段、方法签名或分类。
