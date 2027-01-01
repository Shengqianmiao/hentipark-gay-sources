# HentaiPark 视频源集合（含综合成人站）

本仓库是 HentaiPark 第三方视频源集合。**当前收录内容不是“Gay 男同专站合集”**：现有源主要是综合成人视频、短视频或创作视频平台，不能保证搜索结果只包含男性向内容。

## 订阅地址

```
https://raw.githubusercontent.com/Shengqianmiao/hentipark-gay-sources/main/index.json
```

## 当前源的真实定位

- 综合成人视频：Pornhub、XVideos、xHamster、SpankBang、Eporner、Thumbzilla、91视频、iXXX、TubeSafari、肉视频。
- 动画/创作视频：Rule34Video、Iwara。
- 短视频：RedGifs、Tik.porn、Fyptt、小蓝视频（YouTube公开频道）。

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


- **SOOP 男性直播**（`soop_men.js`）：使用 SOOP 原站 `남캠` 男性主播标签搜索，并仅保留公开、非密码、非订阅房间；不是 Gay 身份认证，男性主播不一定是同性恋。需要在客户端验证实时列表和播放。


## 新增：中文小蓝短视频

- **小蓝视频（YouTube公开频道）**（`xiaolan_gay_shorts.js`）：订阅小蓝视频公开 YouTube 频道 RSS，收录频道公开发布的短片；可见内容包含 BL、双男主、同志主题推荐和日常短片。使用 YouTube 原站网页播放器，不提取或伪造媒体直链。
- **免费标记**：频道公开公开视频可免费观看（可能有平台广告或地区限制）；不代表频道内所有关联内容、外链或会员内容均免费。
- 该频道内容并非全部成人内容，也并非每条视频都属于男同题材；插件不会把普通内容伪标成 Gay 专属。
- 搜同视频、男同网及若干“小蓝TV/GTV”同名站目前能检索到宣传页，但本次看到的页面没有可解析的真实视频条目/播放器地址，因此暂不把空页面包装成可用规则。后续发现实际公开视频列表或真实播放页后，再补成独立规则。


## 新增：华语同志短片与夫夫日常

- **华语同志短片与夫夫日常**（`chinese_gay_creators.js`）：使用 YouTube 官方公开 Atom RSS，提供三个独立频道入口：
  - **同志夫夫Gay日常**：同志、夫夫互动、BL短片、肌肉/健身相关短片与创作者精选。频道公开资料与近期 Shorts 可见短片内容。
  - **Beitong北同**：中国大陆同志视角、北京生活、LGBT人物访谈及大陆同志微纪录；偏纪实和Vlog，不是纯竖屏短视频。
  - **小銘小玄夫夫日常**：华语夫夫生活、情侣Vlog、婚姻与旅行内容；频道来自台湾，中文内容为主。
- **免费状态**：以上频道的公开公开视频可免费观看，可能有 YouTube 广告、会员专属内容或地区限制；规则只读取公开 RSS，不访问会员内容。
- **播放方式**：打开 YouTube 原站网页播放器，不抓取或伪造媒体直链。频道 RSS 只返回最近公开上传，当前实现不提供历史全量归档。
- **内容说明**：频道的公开上传可能混有长视频、短视频和非同志主题内容；源按频道分开展示，不把每条视频都标成男同或成人内容。


## 新增：18+ 男同成人 GV 目录（收费状态明确标注）

- **Gayerdar**（`gayerdar.js`）：18+ 男同成人短剧/视频目录。原站单集会分别标注 Free、Coin、VIP、SVIP；已确认有免费单集，也有大量付费解锁内容。插件只跳转原站播放，不绕过付费。
- **JUICY ASIA GV**（`juicy_asia_gv.js`）：台湾华语男同成人影音平台。官方站有最新上片入口；公开资料说明官网提供预告/片段，完整影片收费。规则尝试解析公开作品链接，播放回原站。
- **G-BOT TAIWAN**（`gbot_taiwan.js`）：GV 成人作品目录导航，商品以付费购买为主，部分商品页有免费预览。不是免费完整片源；个别合辑可能包含异性场景，浏览时需按作品内容自行筛选。
- 三个规则均为原站网页播放，不抓取付费媒体直链，不绕过会员、付费或年龄验证。已提交代码和订阅索引，但尚未在 HentaiPark 客户端实机验证；JUICY/G-BOT 的列表解析尤其需要客户端回归测试。


## 新发现的候选网站（待验证）

本次搜索发现的 Gay Male Tube、GayFuckPorn、GayBoysTube 和 XNXX（Gay 分类）已统一登记在 [候选网站目录](./CANDIDATE_SITES.md)。这些站点目前**没有被冒充成可用规则**：其中两个存在聚合跳转/年龄含糊内容问题，另两个尚未完成当前页面结构和播放流程验证。通过验证后再加入 `index.json`。


## 新增规则：GayFuckPorn 与 XNXX Gay

- **GayFuckPorn**（`gayfuckporn.js`）：已按原站热门/最新列表与 `/<slug>/<id>.html` 详情结构实现列表、搜索、详情和原站网页播放；标题中明显含年龄或学生身份歧义词的条目会被跳过。
- **XNXX Gay**（`xnxx_gay.js`）：按 XNXX 视频路径与 `.mozaique` 卡片结构实现 Gay 分类、搜索、详情和原站网页播放；分类页和分页仍需在 HentaiPark 客户端实测。
- 两个源已登记在 `index.json`。原站网页播放，不提取付费媒体直链；标题过滤不能替代对演员年龄的判断，也不保证所有影片免费完整播放。
- Gay Male Tube 与 GayBoysTube 暂未发布规则：前者的条目会跳转到不统一的第三方站点，后者目前重定向到 GayPornTube，但目标页结构无法读取。详细原因见 [候选网站与规则状态](./CANDIDATE_SITES.md)。


## 新增：男同 / BL 短剧官方频道规则

本轮新增 7 个独立规则，均通过 YouTube 官方 Atom RSS 获取公开上传，使用 YouTube 原站播放器，不抓取第三方搬运或付费媒体直链：

| 规则 | 官方频道 | 内容定位 |
|---|---|---|
| `strongberry_bl` | STRONGBERRY | 韩国男男 BL 网剧、短剧与剧集片段 |
| `oxin_bl` | Oxin Films | 菲律宾 BL 系列、迷你剧与公开剧集 |
| `dearstraight_bl` | Dear Straight People | 新加坡 Gay/BL 网剧、短片 |
| `gagaoolala_bl` | GagaOOLala 国际频道 | 亚洲 LGBTQ/BL 系列、微短剧与片段 |
| `gagaoolala_zh` | GagaOOLala 华语频道 | 华语男同/BL 系列、短剧与片段 |
| `mandee_bl` | Mandee Channel | 泰国 DMD / BL 系列与剧集 |
| `memindy_bl` | MeMindY Official | 泰国男男 BL 系列与公开剧集 |

这些是官方频道规则，不代表频道内每条上传都是完整短剧；RSS 只显示 YouTube 最近公开上传，标题过滤会漏掉标题没有 BL 关键词的作品。YouTube 会员专属内容不会被 RSS 收录。公开上传通常可免费观看，但频道/剧集也可能有会员剪辑、地区限制或其他平台付费版本。GagaOOLala 官方免费页同时列出完全免费、部分免费和仅首集免费作品，请以页面标记为准。

更多说明见官方频道与免费目录：
- [STRONGBERRY](https://www.youtube.com/@StrongberryKr)
- [Oxin Films](https://www.youtube.com/@OXINFILMS)
- [Dear Straight People](https://www.youtube.com/@DearStraightPeople)
- [GagaOOLala 免费目录](https://www.gagaoolala.com/en/free)
- [Mandee Channel](https://www.youtube.com/@MandeeWork)
- [MeMindY Official](https://www.youtube.com/@MeMindYOfficial)

规则已写入 `index.json`，共 37 条源；代码已提交并回读检查，尚未在 HentaiPark 客户端实机验证 RSS 列表与播放。

## 新增：Erodrama 18+ 男同短剧

- **Erodrama Gay**（`erodrama_gay18.js`）：接入官方 `/en/gay/` 男同/BL 短剧目录。站方页面明确说明仅面向 18+、所有角色均为成年人；并声明 Gay 专区公开剧集从第一集到当前已发布集数均免费、无需注册。规则读取公开目录和作品/单集页面，使用原站网页播放，不提取或伪造媒体直链。
- 该站内容包含 AI 制作的男男短剧，页面目前说明暂无字幕；剧集数量会持续变化，RSS/目录内容以原站更新为准。
- **已提交并登记**：新增 `erodrama_gay18.js`，已加入 `index.json`；当前共 38 条规则源。已确认代码写入和索引登记，尚未在 HentaiPark 客户端实机验证列表、详情和播放。
- 其他候选：GagaOOLala 官网确有 BL/Gay 与 18+ 分类，但当前自动读取页面只返回 Cookie 同意页，暂不发布未经验证的解析器；Dekkoo 和 Peccadillo Player 以订阅/租赁为主，且短片目录含不同年龄主题，需逐部核对分级与详情结构后再接入，不能统一标成免费 18+。

## 全仓库播放规则审计（2027-01-02）

本轮对当前索引中的 37 条规则进行了源码静态审查，核对了规则注册、列表入口、详情入口以及原生媒体解析或网页播放器入口。**静态审查不等于 HentaiPark 客户端实机播放测试**：本轮没有连接用户手机，也无法在客户端会话中逐条播放所有站点。

### 本轮修复
- `cam4_men.js`：修正默认性别筛选为 `male`。此前列表配置虽然显示男性主播，但请求回退值错误地使用 `female`，可能返回女性直播间。
- `gbot_taiwan.js`：网页播放器允许跳转至规则已声明的 `www.pubu.com.tw`，并校验最终跳转仍在站点白名单内。
- `juicy_asia_gv.js`、`gayerdar.js`：增加最终响应 URL 白名单校验，避免页面重定向后仍被当作原站作品。
- `index.json`：移除未经页面结构验证的 `hit-rehyzsazd` 占位规则。对应 JS 文件保留在仓库，但不再由订阅索引发布，避免客户端出现无法保证列表有效的空壳源。

### 37 条已登记规则的静态审查分组
| 分组 | 规则 |
|---|---|
| 成人视频/动画/短视频通用源（15） | `pornhub`, `xvideos`, `xhamster`, `spankbang`, `eporner`, `thumbzilla`, `rule34video`, `iwara`, `redgifs`, `porn91`, `ixxx`, `tubesafari`, `rouvideo`, `tikporn`, `fyptt` |
| 男性向成人视频目录（10） | `gayforit`, `icegay`, `justthegays`, `gayforfans`, `boyfriendtv`, `gayerdar`, `juicy_asia_gv`, `gbot_taiwan`, `gayfuckporn`, `xnxx_gay` |
| 男性主播直播（2） | `cam4_men`, `soop_men` |
| 官方 YouTube 同志/BL 频道（9） | `xiaolan_gay_shorts`, `chinese_gay_creators`, `strongberry_bl`, `oxin_bl`, `dearstraight_bl`, `gagaoolala_bl`, `gagaoolala_zh`, `mandee_bl`, `memindy_bl` |
| 明确 18+ Gay 短剧（1） | `erodrama_gay18` |

### 客户端验证边界与已知限制
- 37 条规则都保留各自声明的列表、详情及播放入口；播放方式分为原站网页播放器、原生 MP4/HLS/API 媒体解析、官方 YouTube 网页播放器或直播 HLS。
- YouTube RSS 仅包含官方频道近期公开上传；会员专属、下架、地区受限或标题未命中关键词的视频不会显示。YouTube 网页播放器还受客户端 WebView、地区和账号状态影响。
- Iwara、部分成人站点和直播服务可能要求登录、年龄确认、Cookie、地区可用性或临时授权；规则不会绕过这些限制。
- Gayerdar、JUICY ASIA、G-BOT 的完整作品可能收费；目录/预告可打开不代表完整影片免费。
- `cam4_men`、`soop_men` 是男性主播筛选，不代表主播性取向或内容一定是 Gay；房间互动/礼物可能收费。
- `erodrama_gay18` 官方 Gay 专区当前说明公开剧集免费、无需注册、仅限 18+，并声明所有角色均为成年人；实际网页播放仍需客户端验证。
- `hit-rehyzsazd.js` 仍在仓库作为未验证备份文件，但已从活动索引移除。

### 下一步实机测试
导入最新索引后，在 HentaiPark 中逐条测试：打开列表、打开详情、点播放、切换清晰度/章节、下一页、搜索。对需要登录/年龄确认/会员的站点，应在站点允许的正常流程内操作。若某条出现错误，请把源名称和错误截图发回；可据实际客户端报错继续修复。


完整检查记录见 [`AUDIT_REPORT.md`](./AUDIT_REPORT.md)，包含 37 条活动源的播放方式、已知限制和客户端实测待办。
