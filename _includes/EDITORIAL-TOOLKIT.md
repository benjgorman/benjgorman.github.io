# Editorial toolkit (illustrated notebook posts)

Reusable pieces for posts styled like "Behind the Frogs". Not published: files in `_includes/` are never output by Jekyll.

## Where things live

| Piece | File |
|---|---|
| Generic doodle symbols (arrows, rings, squiggle, burst, sparkle) | `_includes/doodles.html` |
| Frog-specific artwork (doodle frogs, pad, reeds, the Three Frogs hero) | `_includes/frog-hero.html` |
| Styling: paper, tape, torn edges, annotations, per-section layouts | `assets/css/_frog-post.scss` |
| Post markup | `_posts/…` |

## Using the doodles in a new post

1. In the post's front matter add `doodles: true`. The layout then includes `doodles.html` once, above the article. Without it, `<use href="#…">` shows nothing.
2. Add `article_class: frog-post` so the toolkit styles apply (see "Styling" below).
3. Draw a symbol with `<use>`. Colour comes from `currentColor`, so set `color` on the SVG:

```html
<svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-curl"/></svg>
```

Mark decorative SVGs `aria-hidden="true"`.

## Symbols in `doodles.html`

| id | Looks like | Notes |
|---|---|---|
| `fp-arr-curl` | curled arrow | pairs with `.fp-arr` (3.6rem x 2.8rem, blue) |
| `fp-arr-flat` | flat, wavy arrow | same |
| `fp-arr-down` | arrow pointing down | same; give it a narrow width |
| `fp-ring` | wobbly red-pen circle | stretches to its box (`preserveAspectRatio="none"`); use `.fp-ring-r` and set `left/top/width/height` |
| `fp-squig` | underline squiggle | stretches to its box; give it a width and a small height |
| `fp-burst` | three short rays | sparkle of emphasis |
| `fp-spark` | four-point sparkle | solid fill |

Sizing and positioning are plain CSS on your own class. For example `.my-ring { left: 42%; top: 14%; width: 17%; height: 72%; }`. Look at `.fp-ring-spark` or `.fp-hero-under` in the SCSS for working examples.

## Adding a new generic doodle

Add a `<symbol id="fp-…" viewBox="…">` to `doodles.html`. Draw with `stroke="currentColor"`, `fill="none"`, round line caps and a stroke width near 3. Keep an `fp-` id prefix. If it only makes sense in one article, put it in that article's include instead.

## Styling

All the paper, tape, torn-edge and annotation classes (`.fp-paper`, `.fp-tape`, `.fp-anno`, `.fp-margin`, `.fp-tear-*`) are written in `_frog-post.scss`, scoped under `.frog-post`. At the moment the doodles are reusable on their own, but the styling is shared by giving a post `article_class: frog-post`. Split the generic classes into their own partial if you ever want a second visual identity that reuses only the symbols.

Keep section markup free of blank lines, or Markdown will split the HTML block.
