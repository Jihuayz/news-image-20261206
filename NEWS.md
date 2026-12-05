# News behind the image — Sunday 6 December 2026

`entry.png` is a newspaper front page: masthead **THE WORLD IN ONE DAY**,
dateline **SUNDAY 6 DECEMBER 2026**, lead story **F-16 DOWN NEAR HORMUZ —
PILOT RESCUED**, three panels below, and a bottom ticker with two briefs.

## Stories in the image

| Panel | Story | As reported |
|---|---|---|
| Lead | US F-16 crashes near the Strait of Hormuz; pilot rescued | A US F-16 went down near the Strait of Hormuz on Friday 5 Dec; the pilot ejected and was rescued by a US drone boat off Oman's coast. Cause unknown. |
| Left | Russian missile hits the Oasis shopping centre, Kyiv | At least 4 people killed, 12 wounded, Friday evening 5 Dec. |
| Middle | Truck fire in a highway tunnel, Fujian, China | At least 22 killed; Chinese state media put the toll at 26. |
| Right | Militants take hostages at the Reko Diq copper-gold mine, Pakistan | 30 hostages, including at least 2 Australians. |
| Ticker | Planet passes 2°C | November 2026 averaged 2.05°C above the 1850–1900 pre-industrial baseline (Copernicus) — the first month on record past the Paris Agreement's upper threshold. |
| Ticker | US jobs fall 6,000 | US nonfarm payrolls fell 6,000 in November (BLS), against expectations of ~86,000–90,000 gains; a Fed rate hike is expected. |

Sources checked 5 Dec 2026 ~20:00 WIB (13:00 UTC): Horizon world news
5 Dec 2026, Meskerem Morning Brief 5 Dec 2026, Nexus Europa 5 Dec 2026,
Clearview Politics Chief's Brief 5 Dec 2026, Inshorts world news 5 Dec 2026,
SimpleLife.news daily news 5 Dec 2026.

## Date assumption — read this before submitting

The image was built on **Saturday 5 December 2026 ~20:00 WIB**, before the
competition day (Sunday 6 December) had happened. The stories above are the
biggest world stories reported on 5 December, leading into 6 December — the
day's news as the wires had it when the image was made, and the events the
competition counts are those that happened or were first reported on
6 December in any time zone.

**Refresh before submitting.** On the morning of Sunday 6 December, re-check
the wires for what actually happened on 6 December (overnight developments,
new casualties figures, any bigger story that broke after 13:00 UTC on
5 Dec), and regenerate the image if the day's news has moved on. Swapping
the image is a one-file change:

1. Generate the new front page the same way (1024×1024, same masthead and
   dateline, same layout, updated stories).
2. Save it as `entry.png` in the repository root (JPEG bytes are fine — the
   gate reads the type from the first bytes; keep it under 1,048,576 bytes).
3. Run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` twice and check
   both runs write identical bytes (`sha256sum out/entry.png`).
4. Update the table above to match the new image, commit, and re-submit.

`assets/entry-master-1024.png` is the lossless 1024×1024 PNG master of the
current image (the submitted `entry.png` is the same picture as JPEG, quality
90, 312,834 bytes).

## Why this layout

The judge (an AI picture editor, no news feed, not told the day) ranks on:
the day being named, breadth across regions and fields, readability, faith
to the reporting, and clean craft. So the image names the date in large type,
covers five regions/fields (US/Iran, Ukraine, China, Pakistan, climate +
US economy), keeps every caption to a few words so it stays legible at
~300 px, and states only what was reported — no speculation (the F-16's cause
is unknown, so the image says only that it went down and the pilot was
rescued).
