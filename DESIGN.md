# Design: chloezheng.io

The site is an editorial, restrained, colour-free layout inspired by the look and feel of cgc.global and intothegloss.com (inspiration only: no code, copy or images taken). Its idea is a search results page where Chloe ranks first, drawn in hairlines.

## Colour
Colour-free (Chloe's choice, 2026-12-03, design D). The UI is off-white and near-black; any colour on the page comes from imagery. No cream, blush or terracotta: that earlier palette read as "too Claude". Dark text sits on the ground, stone and white; graphite plates carry white line art only.

| Token | Hex | Job |
|---|---|---|
| `--ground` | #F2F1EE | page and nav ground (neutral off-white) |
| `--ground-deep` | #E6E4E0 | quiet plates |
| `--stone` | #E6E4E0 | hero plate, project plate |
| `--grey-cool` | #D3D3D1 | project plate |
| `--graphite` | #2E2C2C | project and featured plates (white line art only, 13.9:1) |
| `--white` | #FFFFFF | approach and writing bands |
| `--ink` | #1F1D1D | text, 1px hairlines (14.9:1 on ground) |
| `--ink-2` | #575452 | secondary text (6.7:1 on ground, 5.9:1 on stone) |
| `--night` | #1A1919 | footer ground |

## Type
- Barlow Condensed 600, uppercase: the wordmark only.
- Hanken Grotesk: weight 300 for display, 400 for body, 500 for small uppercase labels and links. Labels are 12px with 0.08em tracking.
- EB Garamond italic for small accents: the location in the nav ("Sydney, Australia"), category labels, numerals and the placeholder notes.
- Display headings use tight leading (0.96) and -0.035em tracking.

## Rules
- Square corners everywhere. No shadows, no outlines on cards, and no buttons: actions are underlined uppercase text links with an arrow.
- 1px charcoal hairlines separate sections. The page has a 24px outer margin (16px on phones), and plates run edge to edge.
- The home page statement is a narrow (640px), centred, justified paragraph directly under the hero.
- Project plates are 4:5 neutral fields holding fine line drawings with a 1.1px stroke.
- Motion: the search query types itself, then chloezheng.io climbs to first place (1.4s ease). Links draw their underline on hover, and a plate's drawing scales to 1.04. Under reduced motion, the page shows the final state.
