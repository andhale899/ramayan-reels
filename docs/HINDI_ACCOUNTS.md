# Hindi accounts (reserved, empty until month 2)

Pankaj decided (2026-12-06) that Hindi versions of the reels go on SEPARATE accounts from month 2.
The names are reserved now and the accounts stay empty of posts until then. No passwords or codes here: Pankaj signs in himself.

Display name on both: **रामायण | Ramayan Retold** (Pankaj picked it: Hindi script for Hindi viewers, English keeps the brand searchable).

## YouTube

| setting | value | set |
|---|---|---|
| Owner | Second channel (Brand Account) under the same Google account as the English channel (andhale998). No new email. | 2026-12-06 |
| Channel | https://www.youtube.com/@ramayanretoldhindi (id `UChUBWQw9a-ZUILid1BQTYmg`) | 2026-12-06 |
| Handle | `@ramayanretoldhindi`. Pankaj picked `@ramayan.retold.hindi`, but YouTube said "isn't available" both at creation and in Studio, though no channel uses it. Retry later (2 handle changes per 14 days). | 2026-12-06 |
| Picture | `assets/brand/profile-picture.png` badge | 2026-12-06 |
| Banner | `assets/brand/youtube-banner.js` (same English banner) | 2026-12-06 |
| Description | दादी-नानी ने सोते समय सुनाई थी। हम 60 सेकंड में सुनाते हैं। 🏹 / पूरी रामायण, शुरू से, एपिसोड दर एपिसोड। / English: @ramayan.retold | 2026-12-06 |

Switch channels at https://www.youtube.com/channel_switcher. After working on the Hindi channel, switch back to the English one so Studio defaults to it.

## Instagram

| setting | value | set |
|---|---|---|
| Handle | `@ramayan.retold.hindi` (Instagram id 17841437058880569) | 2026-12-06 |
| How | Pankaj created it in the Instagram app (signed in as @ramayan.retold: Profile → ☰ → Add account → Create new account). Same Meta account as the English one (andhale998 Google email), so it appears in the web account switcher. The website alone can't create it. | 2026-12-06 |
| Name | रामायण \| Ramayan Retold (set in Accounts Center; 2 changes per 14 days) | 2026-12-06 |
| Bio | 🏹 वाल्मीकि की रामायण, 60 सेकंड में। हर दिन नए एपिसोड के लिए फ़ॉलो करें 👇 (Hindi version of the English bio, so both accounts match. NOT YET APPLIED: on 2026-12-22 the live profile had an empty bio and no display name, and the account was logged out in Browser 1) | 2026-12-22 |
| Picture | badge from `assets/brand/profile-picture.js` | 2026-12-06 |
| Account type | left as created (not switched to Creator yet). Switch to Creator before the first post in month 2. | |

After working on the Hindi account in Chrome, switch back to @ramayan.retold (top right "Switch").

## Notes for agents
- Free as of 2026-12-06 on Instagram: ramayan.retold.hindi, ramayanretold.hindi, ramayan.retold.hi, ramayan_retold_hindi. Taken: @ramayan.hindi.
- Check Instagram handles by fetching `https://www.instagram.com/<name>/` from an instagram.com tab: a title with "(@name)" means taken, a bare "Instagram" title means free. The `web_profile_info` API returned 404 for every name, so it is not reliable.
- Claude in Chrome CAN upload generated images: draw the canvas in the page with the brand script, `toBlob`, put the File in a `DataTransfer`, set it on the `input[type=file]` and dispatch `change`. That is how the Hindi channel's picture and full-size banner went up.
- Don't post on these accounts before month 2 without Pankaj's OK.
