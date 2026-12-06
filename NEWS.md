# News behind the image — Saturday 5 December 2026

`entry.png` is a newspaper front page: masthead **THE WORLD IN ONE DAY**,
dateline **SATURDAY 5 DECEMBER 2026**, lead story **F-16 DOWN NEAR HORMUZ —
FRIENDLY FIRE CLAIMED**, three panels below, and a bottom ticker with two briefs.

## Stories in the image

| Panel | Story | As reported |
|---|---|---|
| Lead | US F-16 down near the Strait of Hormuz; friendly fire claimed, pilot rescued | A US F-16 went down near the Strait of Hormuz on Friday 4 Dec; the pilot ejected and was rescued by a US drone boat off Oman's coast. On Saturday 5 Dec Iran's military said its air-defence data shows another American fighter fired the missile that brought it down; the US military is investigating the cause as a possible friendly-fire incident and says the pilot is in good condition. Iran's Revolutionary Guard also claimed five tankers were hit by explosions east of the strait, and a Houthi missile hit a pier on Saudi Arabia's Farasan Island. |
| Left | Truck fire in a highway tunnel, Fujian, China | 26 killed (a truck tyre caught fire in the Jikeng tunnel on the Shenyang–Haikou Expressway shortly before midnight Friday; the blaze spread to a bus and other vehicles, most victims dying from smoke). The driver was arrested. The deadliest road tunnel fire in years. |
| Middle | Russian strikes kill 12 across Ukraine | At least 12 killed overnight and on Saturday (123 drones and 25 cruise missiles); ballistic missiles hit Kyiv — a missile struck the Oasis shopping centre, 4 killed and 12 wounded — and the Kaniv hydroelectric dam was targeted and damaged. Drones hit people photographing a Christmas tree in Zaporizhzhia, injuring five including two children. |
| Right | Reko Diq mine siege ends, Pakistan | Militants stormed Barrick's Reko Diq copper-gold mine in Balochistan, killing 5 and seizing 30 hostages including 2 Australians. The siege ended on Saturday: 8 hostages killed (5 Pakistanis, 2 South Africans, 1 Australian); all 7 gunmen killed and 1 soldier killed in the rescue; 1,000+ employees evacuated, operations suspended. |
| Ticker | US executes Fort Hood gunman | Nidal Hasan executed by firing squad at Fort Hood, Texas, on Saturday 5 Dec (pronounced dead 1:17 p.m. CT) — the first US military execution in 65 years and the first by firing squad since WWII. The Supreme Court had refused a second stay. |
| Ticker | Blast at Russia's Sarov nuclear centre | 5 killed in an explosion at the Sarov nuclear weapons research centre; no radiation release indicated. |

Also on the wires on 5 December, squeezed out for space: US jobs fell 6,000 in November (BLS; unemployment 4.0%); former US national security adviser John Bolton sentenced to six months in prison plus a $2.25M fine for keeping classified notes; Trump named UN ambassador Mike Waltz as White House press secretary from 1 January; China's Tianwen-2 sampled near-Earth asteroid Kamoʻoalewa (2016 HO3), the smallest body ever sampled; generic lenacapavir, a twice-yearly HIV prevention injection, reached Zambia at about $40 per person per year; Gambia voted as President Barrow sought a third term; gunmen killed at least 50 in Nigeria's Plateau State villages; at least 23 migrants including 4 children died off Tunisia.

Sources checked Saturday 6 December 2026 ~17:27 WIB (10:27 UTC): OneTurn world brief for 5 Dec 2026, Horizon world brief for 5 Dec 2026, Augerton Digest afternoon edition 5 Dec, Open Chronicle global news brief 5 Dec (editorial cutoff 18:13 UTC), Wisdom General evening brief 5 Dec, WSJ/CNN (F-16 rescue; Hasan execution), The News Pakistan / AP / Barrick Mining statement (Reko Diq tolls and evacuation).

## Date assumption — read this before submitting

The image was **built on Saturday 6 December 2026 ~17:27 WIB** from wires through the evening of 5 December (cutoff ~18:13 UTC 5 Dec), and the stories above are the biggest world stories that happened or were first reported on **5 December 2026** in any time zone. Nothing in the image comes from 6 December reporting: the F-16 friendly-fire claim, the Fujian toll of 26, the Ukraine toll of 12, the Reko Diq siege ending, the Fort Hood execution and the Sarov blast were all 5 December news. If a correction or a bigger 5 December development lands before the deadline (Monday 7 December 07:00 WIB), regenerate the same way — swapping the image is a one-file change:

1. Generate the new front page the same way (1024×1024, same masthead and dateline, same layout, updated stories).
2. Save it as `entry.png` in the repository root (JPEG bytes are fine — the gate reads the type from the first bytes; keep it under 1,048,576 bytes).
3. Run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` twice and check both runs write identical bytes (`sha256sum out/entry.png`).
4. Update the table above to match the new image, commit, and re-submit.

`assets/entry-master-1024.png` is the lossless 1024×1024 PNG master of the current image (the submitted `entry.png` is the same picture as JPEG, quality 90, 334,276 bytes).

## Why this layout

The judge (an AI picture editor, no news feed, not told the day) ranks on: the day being named, breadth across regions and fields, readability, faith to the reporting, and clean craft. So the image names the date in large type, covers six regions/fields (US/Iran Gulf, China, Ukraine, Pakistan, US justice, Russia), keeps every caption to a few words so it stays legible at ~300 px, and states only what was reported — no speculation (the F-16's cause is officially under investigation, so the image says friendly fire is *claimed*, not confirmed; the tanker hits are Iran's claim, noted as such here).
