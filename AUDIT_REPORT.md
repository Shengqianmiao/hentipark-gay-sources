# HentaiPark Gay sources — playback audit

Audit date: 2027-01-02

## Scope and result

- Active index: `index.json`
- Active source count: **37**
- JSON parse: passed
- Duplicate source keys: none
- Missing referenced JS files: none
- Every indexed source file was fetched and reviewed for its registration and playback route.
- **Important:** no HentaiPark Android client session was available in this audit. Therefore this is a source-code/configuration audit, not proof that every website is reachable or every item plays on the user's device.

## Repairs made

| File | Change | Why |
|---|---|---|
| `cam4_men.js` | Default and fallback gender changed to `male` | The UI was configured for male rooms, but the request fallback used female. |
| `gbot_taiwan.js` | Added `www.pubu.com.tw` to web navigation/frame domains; validate final redirect host | Some catalog entries can resolve to the declared Pubu domain. |
| `juicy_asia_gv.js` | Validate final redirect host | Reject unexpected redirects away from the declared site/CDN hosts. |
| `gayerdar.js` | Validate final redirect host | Reject unexpected redirects away from the declared site hosts. |
| `index.json` | Removed `hit-rehyzsazd` from active sources | It was an unverified generic placeholder with no confirmed page selectors or reliable playback behavior. Its JS file remains in the repo as an unpublished backup. |

## Active sources

All rows below have a source registration and an implemented playback path in code. Client playback remains **pending real-device verification**.

| Group | Source key | Playback approach | Important limitation |
|---|---|---|---|
| General adult | `pornhub` | Native media variants | Age gate, login, region and media availability may vary. |
| General adult | `xvideos` | Native media variants | Page/API changes and regional restrictions may affect playback. |
| General adult | `xhamster` | Native media variants | CDN/player data may change; age/region restrictions may apply. |
| General adult | `spankbang` | Native MP4 extraction | Site age confirmation/browser session may be required. |
| General adult | `eporner` | API + native MP4 | API/media endpoints can change. |
| General adult | `thumbzilla` | Native MP4 | Age verification or regional access may block pages. |
| Animation | `rule34video` | Native MP4 variants | Third-party animation content; source availability varies. |
| Animation | `iwara` | Authenticated API + native media | Login may be required for some feeds; account/session required for subscriptions. |
| Short video | `redgifs` | Temporary API token + MP4 | Token/API availability and content restrictions may vary. |
| General adult | `porn91` | Native MP4 | Site age confirmation, anti-bot and regional restrictions may apply. |
| Aggregator | `ixxx` | Native extraction for supported upstreams; web fallback | Third-party hosts differ; not every indexed video has a supported media parser. |
| Aggregator | `tubesafari` | Native extraction for supported upstreams; web fallback | Third-party hosts differ; not every indexed video has a supported media parser. |
| General adult | `rouvideo` | Native HLS | Page/player payload format can change. |
| Short video | `tikporn` | Native media route | Site page data and media availability can change. |
| Short video | `fyptt` | Native MP4/HLS from embedded player | Embedded player or CDN may be unavailable for some posts. |
| Gay adult | `gayforit` | Original-site web player | Some content may require membership; listing/search paths need live confirmation. |
| Gay adult | `icegay` | Original-site web player | Original-site routes/selectors may change. |
| Gay adult | `justthegays` | Original-site embed/web player | Embed route and site access need client verification. |
| Gay adult | `gayforfans` | Original-site web player | Original-site routes/selectors may change. |
| Gay adult | `boyfriendtv` | Original-site web player | Locked/member-only videos are filtered; free access varies by item. |
| Gay adult | `gayerdar` | Original-site web player | Free/Coin/VIP/SVIP mixed; not all episodes are free. |
| Gay adult | `juicy_asia_gv` | Original-site web player | Public previews may be available; full works may be paid. |
| Gay adult | `gbot_taiwan` | Original-site product/preview page | Mostly paid catalog; preview page is not proof of free full playback. |
| Gay adult | `gayfuckporn` | Original-site web player | Title filter removes obvious age/student ambiguity; it cannot independently verify performer age. |
| Gay adult | `xnxx_gay` | Original-site web player | Gay category/search selectors have not been verified in the HentaiPark client. |
| Live | `cam4_men` | Native HLS | Male broadcaster filter does not imply broadcaster orientation; room interactions may cost money. |
| Live | `soop_men` | Native HLS | Requires an active public stream and valid platform assignment token; not all rooms are free. |
| Gay/BL channel | `xiaolan_gay_shorts` | Official YouTube RSS + YouTube web player | Only recent public uploads; YouTube availability/region restrictions apply. |
| Gay/BL channel | `chinese_gay_creators` | Official YouTube RSS + YouTube web player | Aggregates several channels; RSS is recent-upload only, not a complete archive. |
| BL channel | `strongberry_bl` | Official YouTube RSS + YouTube web player | Public uploads only; membership-only videos do not appear in RSS. |
| BL channel | `oxin_bl` | Official YouTube RSS + YouTube web player | Public uploads only; some content may be member-exclusive. |
| BL channel | `dearstraight_bl` | Official YouTube RSS + YouTube web player | Public uploads only; title filtering may miss episodes with generic titles. |
| BL channel | `gagaoolala_bl` | Official YouTube RSS + YouTube web player | YouTube clips/public uploads only; this is not the full GagaOOLala catalog. |
| BL channel | `gagaoolala_zh` | Official YouTube RSS + YouTube web player | YouTube clips/public uploads only; this is not the full GagaOOLala catalog. |
| BL channel | `mandee_bl` | Official YouTube RSS + YouTube web player | Channel includes mixed content; allowlist/title matching can omit some episodes. |
| BL channel | `memindy_bl` | Official YouTube RSS + YouTube web player | Channel includes mixed content; allowlist/title matching can omit some episodes. |
| 18+ Gay drama | `erodrama_gay18` | Original-site web player | Official Gay section states 18+ and free browser episodes; no subtitles stated by site. Client WebView playback still needs testing. |

## Not published in index

- `hit-rehyzsazd.js`: kept as a backup file only. The page structure and media behavior were not confirmed, so it was removed from the active subscription index.

## What still needs HentaiPark client testing

For each source, import the current index and test:
1. Feed opens and displays items.
2. Detail page opens for an item.
3. Play starts and continues for at least 30 seconds.
4. HLS/MP4 quality selection works where applicable.
5. Pagination/search work where implemented.
6. Login/age verification/region restrictions are reported clearly rather than treated as parser failures.

If a source fails, capture the source name and the exact HentaiPark error screen. That runtime evidence is required to distinguish a parser bug from a site outage, blocked network, account requirement, or region restriction.
