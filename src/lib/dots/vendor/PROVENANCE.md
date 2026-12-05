# Vendored: zerowing "dots" hardware controls (M-319)

Four standalone web components from the **dots** pack by **zerowing**
(Muhammadali), downloaded from https://zerowing.in/dots/ on
**2026-12-05** as the pack's own "Download all 11 (.zip)" archive
(`te-hardware-11/`). Only the four controls Bloom uses are vendored:

| File | Element | Bloom surface |
| --- | --- | --- |
| `te-shredder.js` | `<te-shredder>` | Destructive confirms (Profile body data, Cycle record) |
| `te-daybreak.js` | `<te-daybreak>` | Settings Appearance: the Daybreak theme flip |
| `te-stepper.js` | `<te-stepper>` | Vendored with the pack; **not placed** (see the M-319 registry row) |
| `te-download.js` | `<te-download>` | Plan-building wait; doctor-report print preparation |

The files are vendored **unchanged** (byte-identical to the download;
verify against the archive by checksum). Bloom wraps them in
`src/components/dots/DotsControls.tsx` and never edits their internals.
The pack's built-in Web Audio SFX are muted at runtime through the
pack's own documented switch (`window.__TE_MUTE`), because Bloom's own
sound layer owns audio in the app.

## Licence

**The dots pack states no licence anywhere** — not on the download
page, not in the archive's README, and not in the component file
headers (checked 2026-12-05). The same author's glass library, which
Bloom also vendors, **is** MIT licensed (Copyright (c) 2026 zerowing;
see `src/lib/glass/vendor/LICENSE.txt`).

**Owner decision, 2026-12-05 — ship it.** The hold was lifted by
the product owner in his own words: "Do the dots it's open source
they are just presenting it no need for license or anything." He
treats the pack as open source, as presented by its author, and
directed the ship on that basis. The decision is recorded here
alongside the factual note, not instead of it: the pack still states
no licence, and the glass library's MIT licence is still not treated
as covering it. The ship rests on the owner's direction.
