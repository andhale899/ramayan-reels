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
| Handle | `@ramayan.retold.hindi` (free on 2026-12-06) | pending: Pankaj creates it in the phone app |
| How | Instagram app, signed in as @ramayan.retold: Profile → ☰ → Add account → Create new account. Shares the same login info. The website can't do this (it only offers "Log in to an existing account"). | |
| Name, bio, picture | Name above; badge `assets/brand/profile-picture.png`; short Hindi bio like the YouTube description | pending |

## Notes for agents
- Free as of 2026-12-06 on Instagram: ramayan.retold.hindi, ramayanretold.hindi, ramayan.retold.hi, ramayan_retold_hindi. Taken: @ramayan.hindi.
- Check Instagram handles by fetching `https://www.instagram.com/<name>/` from an instagram.com tab: a title with "(@name)" means taken, a bare "Instagram" title means free. The `web_profile_info` API returned 404 for every name, so it is not reliable.
- Claude in Chrome CAN upload generated images: draw the canvas in the page with the brand script, `toBlob`, put the File in a `DataTransfer`, set it on the `input[type=file]` and dispatch `change`. That is how the Hindi channel's picture and full-size banner went up.
- Don't post on these accounts before month 2 without Pankaj's OK.
