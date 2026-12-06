# News behind the image — Sunday 6 December 2026

`entry.png` is a newspaper front page: masthead **THE WORLD IN ONE DAY**,
dateline **SUNDAY 6 DECEMBER 2026**, lead story **F-16 DOWN NEAR HORMUZ —
FRIENDLY FIRE PROBED**, three panels below, and a bottom ticker with two briefs.

## Stories in the image

| Panel | Story | As reported |
|---|---|---|
| Lead | US F-16 down near the Strait of Hormuz; friendly fire probed, pilot safe | A US F-16 went down near the Strait of Hormuz on Friday 4 Dec; the pilot ejected and was rescued by the Saronic Corsair drone boat off Oman's coast. By Saturday 5 Dec the US military was investigating the downing as a possible friendly-fire incident — sources familiar with the initial review say another American fighter is believed to have fired the missile, and Iran claims the same. CENTCOM says the cause is under investigation and the pilot is in good condition. |
| Left | Russian missile hits the Oasis shopping centre, Kyiv | At least 4 people killed, 12 wounded, Friday evening 5 Dec. |
| Middle | Truck fire in a highway tunnel, Fujian, China | 26 killed (toll confirmed; a truck tyre caught fire in the Jikeng tunnel shortly before midnight Friday). |
| Right | Reko Diq mine rescue ends, Pakistan | 8 hostages killed (5 Pakistanis, 2 South Africans, 1 Australian); all 7 gunmen killed and 1 soldier killed in the rescue; 1,000+ employees evacuated, operations suspended. |
| Ticker | US executes Fort Hood gunman | Nidal Hasan executed by firing squad at Fort Hood, Texas, on Saturday 5 Dec (pronounced dead 1:17 p.m. CT) — the first US military execution in 65 years and the first by firing squad since WWII. |
| Ticker | Planet passes 2°C | November 2026 averaged 2.05°C above the 1850–1900 pre-industrial baseline (Copernicus) — the first month on record past the Paris Agreement's upper threshold. |

Dropped from the first version to make room for the execution: US jobs fell 6,000 in November (BLS) — still true, but the firing-squad execution is the bigger 6 December story.

Sources checked 6 Dec 2026 ~12:55 WIB (05:55 UTC): WSJ (F-16 rescue; Hasan execution), CNN (friendly-fire probe; Reko Diq; Hasan), Air & Space Forces Magazine (friendly fire believed; 1:14 p.m. firing), The Times (F-16 probe; Hasan), USA Today (F-16 rescue; Hasan), The News Pakistan / AP / Barrick Mining statement (Reko Diq tolls and evacuation), Jist Feed world news 6 Dec 2026 (tunnel toll 26; Kyiv mall), Copernicus (November 2.05°C).

## Date assumption — read this before submitting

The image was **refreshed on Sunday 6 December 2026 ~12:55 WIB** from wires through ~05:55 UTC, replacing the first version built on Saturday 5 December ~20:00 WIB. The stories above are the biggest world stories reported on 5–6 December — the day's news as the wires had it at refresh time, and the events the competition counts are those that happened or were first reported on 6 December in any time zone.

**Refresh done.** The lead (friendly-fire probe), the Reko Diq outcome (8 dead, rescue over), the confirmed tunnel toll (26), and the Fort Hood execution (Saturday 5 Dec) are all overnight developments that postdate the first version. If a bigger story breaks before the deadline (Monday 8 December 07:00 WIB), regenerate the same way — swapping the image is a one-file change:

1. Generate the new front page the same way (1024×1024, same masthead and dateline, same layout, updated stories).
2. Save it as `entry.png` in the repository root (JPEG bytes are fine — the gate reads the type from the first bytes; keep it under 1,048,576 bytes).
3. Run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` twice and check both runs write identical bytes (`sha256sum out/entry.png`).
4. Update the table above to match the new image, commit, and re-submit.

`assets/entry-master-1024.png` is the lossless 1024×1024 PNG master of the current image (the submitted `entry.png` is the same picture as JPEG, quality 90, 271,839 bytes).

## Why this layout

The judge (an AI picture editor, no news feed, not told the day) ranks on: the day being named, breadth across regions and fields, readability, faith to the reporting, and clean craft. So the image names the date in large type, covers five regions/fields (US/Iran, Ukraine, China, Pakistan, US justice + climate), keeps every caption to a few words so it stays legible at ~300 px, and states only what was reported — no speculation (the F-16's cause is officially under investigation, so the image says only that friendly fire is being probed, not that it is confirmed).
