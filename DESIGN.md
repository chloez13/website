# Design: chloezheng.io

The site is styled as a search results page where Chloe is the top result. It should feel warm and playful.

## Colour
| Token | Hex | Job |
|---|---|---|
| `--yellow` | #FFC93C | hero and nav ground, light button on blue |
| `--ground` | #FFFBF3 | reading sections |
| `--surface` | #FFF1D6 | about band, chips |
| `--ink` | #1F1A15 | text, 2px outlines |
| `--ink-2` | #4A4038 | secondary text |
| `--blue` | #1650D8 | primary action, result titles, contact band |
| `--green` | #0E7A47 | URLs, outcomes, rank #1 |
| `--coral` | #FF6B4A | stickers, brand dot, portrait tile |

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
