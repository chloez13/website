# Design: chloezheng.io

The site is an editorial, restrained layout inspired by the look and feel of cgc.global (inspiration only: no code, copy or images taken). Its idea is a search results page where Chloe ranks first, drawn in hairlines.

## Colour
The palette comes from Chloe's reference image. Dark text sits on blush, white and light grey; peach, terracotta and cool grey are colour plates and carry no body text.

| Token | Hex | Job |
|---|---|---|
| `--blush` | #F9EEEB | page and nav ground |
| `--white` | #FFFFFF | approach band |
| `--peach` | #E7B8A1 | hero plate, project plate |
| `--terracotta` | #D28660 | project and about plates (white line art only) |
| `--grey-cool` | #C4C8CB | project plate |
| `--terracotta-deep` | #AD5E3A | accent on white |
| `--terracotta-deeper` | #934C2D | small italic accents on blush (5.6:1) |
| `--ink` | #433A36 | text, 1px hairlines |
| `--ink-2` | #6B605B | secondary text |
| `--night` | #2B2320 | footer ground |

## Type
- Hanken Grotesk: weight 300 for display, 400 for body, 500 for small uppercase labels and links. Labels are 12px with 0.08em tracking.
- EB Garamond italic for small accents: the nav tagline, category labels, numerals and the placeholder notes.
- Display headings use tight leading (0.96) and -0.035em tracking.

## Rules
- Square corners everywhere. No shadows, no outlines on cards, and no buttons: actions are underlined uppercase text links with an arrow.
- 1px charcoal hairlines separate sections. The page has a 24px outer margin (16px on phones), and colour plates run edge to edge.
- Project plates are 4:5 colour fields holding fine line drawings with a 1.1px stroke.
- Motion: the search query types itself, then chloezheng.io climbs to first place (1.4s ease). Links draw their underline on hover, and a plate's drawing scales to 1.04. Under reduced motion, the page shows the final state.
