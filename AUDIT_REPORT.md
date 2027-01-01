# HentaiPark Gay sources — audit report

Audit date: 2027-01-02

## Current result

- Active index: `index.json`
- Active source count: **35**
- JSON parse: passed
- Duplicate source keys: none
- Missing indexed JS files: none
- All 35 indexed JS files fetched individually; each contains `Park.register`, a feed handler, a detail handler and a playback handler (`videos` or `webVideo`). This is a static presence check, not execution of those handlers.
- This is a repository/index/source-code review. No HentaiPark Android client session was available, so it does **not** prove live reachability or playback on the user's device.

## Changes made in this pass

| File / source | Change | Reason |
|---|---|---|
| `index.json` | Removed `cam4_men` and `soop_men` from active sources | Both filters identify male broadcasters/gender, not gay orientation or gay-themed rooms. |
| `strongberry_bl.js` | `category: recording`, version `0.1.1` | A BL drama/series archive is recorded VOD, not a vertical short-video feed. |
| `oxin_bl.js` | `category: recording`, version `0.1.1` | Same classification correction. |
| `dearstraight_bl.js` | `category: recording`, version `0.1.1` | Same classification correction. |
| `gagaoolala_bl.js` | `category: recording`, version `0.1.1` | Same classification correction. |
| `gagaoolala_zh.js` | `category: recording`, version `0.1.1` | Same classification correction. |
| `mandee_bl.js` | `category: recording`, version `0.1.1` | Same classification correction. |
| `memindy_bl.js` | `category: recording`, version `0.1.1` | Same classification correction. |

The two removed live-source JS files remain in the repository but are not referenced by `index.json`.

## Important playback limitations

- The seven YouTube BL rules use official channel Atom RSS for recent public uploads and `webVideo` for YouTube page playback. RSS is not a full historical catalog; membership-only content is not included.
- HentaiPark's official API documentation states that a source implementing only `webVideo` opens an in-app web page rather than native media playback. Android web playback requires a recent Android System WebView. These sources do not provide native download or precise resume support.
- The YouTube detail handlers may show a generic video title after opening a video ID; the source still routes to the original YouTube watch page. This is a metadata limitation, not proof that the video itself is playable.
- Gay video sites may mix free, preview, member-only and paid works. A visible directory entry does not guarantee free full playback.
- General adult platforms are not Gay-only; their results must not be described as exclusively gay.
- CAM4/SOOP male-broadcaster filters cannot determine sexual orientation. They are intentionally excluded from the active Gay index.
- `hit-rehyzsazd.js` remains an unpublished backup because its page structure and usable video behavior have not been confirmed.

## Client-side regression checklist

1. Update the repository in HentaiPark and confirm the index shows 35 active sources.
2. Open the seven BL drama sources under the recorded-video category and confirm the latest public entries appear.
3. Open one item, confirm the detail page and YouTube player load, then play for at least 30 seconds.
4. Test a second item and confirm the source does not return an empty directory.
5. For Gay adult sources, distinguish free full episodes from previews, login-gated and paid works.
6. If a source fails, capture its exact source name and HentaiPark error screen. This is needed to distinguish parser defects from WebView, region, login, site outage or network restrictions.
