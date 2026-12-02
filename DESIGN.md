# Design: chloezheng.io

The site is styled as a search results page where Chloe is the top result. It should feel warm and playful.

## Colour
Palette from Chloe's reference image (blush, peach, terracotta, white, light grey, cool grey). Contrast follows that image's guide: dark text on blush, white and light grey; white text only on terracotta.

| Token | Hex | Job |
|---|---|---|
| `--blush` | #F9EEEB | hero and nav ground, chips, placeholder tag |
| `--white` | #FFFFFF | page ground, cards |
| `--grey-light` | #F2F2F2 | about band, card bars |
| `--peach` | #E7B8A1 | stickers, portrait tile, illustration grounds (no body text on it) |
| `--grey-cool` | #C4C8CB | illustration grounds and bars (no body text on it) |
| `--terracotta` | #D28660 | shapes and fills only: white text on it is 2.9:1 |
| `--terracotta-deep` | #AD5E3A | buttons, contact band, h1, outcome lines: white on it is 4.7:1 |
| `--terracotta-deeper` | #934C2D | button hover, placeholder tag text |
| `--ink` | #433A36 | text, 2px outlines (11:1 on white) |
| `--ink-2` | #6B605B | secondary text (5.3:1 or more on every light ground) |

## Type
- Bricolage Grotesque, weight 600, for headings, with tight tracking (-0.02 to -0.035em).
- Rethink Sans, weights 400 and 500, for body text, set at 17px with a line height of 1.6.

## Components
- **Search bar:** a pill with a 2px ink outline and a soft shadow.
- **Result and project cards:** white, 2px ink outline, radius 16 to 24px, soft offset-blur shadow.
- **Buttons:** pills 48px high. They lift 2px on hover and press down on click.
- **Stickers:** round coral or white pills.
- **Placeholder tag:** a dashed coral pill. Remove it once the real content is in.

## Motion
There is one authored moment. When the page loads, the search query types itself, then chloezheng.io climbs from third to first in the results stack and the "Top spot" sticker pops in. Under reduced motion, the stack shows its final state straight away.
