# UI building blocks

Shared pieces every home-page section is built from. Colour tokens live in `tailwind.config.mjs`.

| Component | Use it for | Key props |
|---|---|---|
| `Section` | Every page section. One container (`max-w-6xl`) and one vertical rhythm, so all headings share a left edge. Narrow text *inside* it. | `id`, `tone`: `light` \| `white` \| `dark` |
| `SectionHeading` | The h2 + accent bar + optional intro. Bar is navy on light, lime on dark. | `title`, `intro`, `tone` |
| `SubLabel` | Any sub-section label (small uppercase). | `as`: `h3` \| `h4` \| `p`, `tone` |
| `Card` | Any content box. Static: no hover lift or shadow. | `tone`, `padding`: `md` (default) \| `sm` |
| `Tag` | Pills. The colour says what it is. | `variant`: `neutral` \| `brand` \| `zest`, `tone`, `size` |
| `ListItem` | Bulleted lines (lime dash). Put inside a `<ul>`. | `tone` |
| `Flag` | Small drawn country flag (emoji flags render as letters on Windows). Decorative; keep the country name in text. | `code`: `ve` \| `us` \| `ie` \| `de` |
| `CardTitle` | The title inside any card. One size; `size="sm"` for dense cards (Skills). | `as`, `tone`, `size` |
| `TextLink` | Every "go somewhere" link: profiles, gallery, project sites. Bottom-left of its card. | `href`, `tone`, `external` |

## Colour roles

- **brand** (navy): engineering, primary actions, heading bar on light surfaces.
- **zest** (lime): current / now / live, heading bar on dark surfaces.
- **night** (deep navy): the dark band. Skills (engineer) and Beyond the Code (person) use it so both get the same stage. Text on night uses `white`, `night-soft` or `night-muted`, never stone.
- **stone**: all neutrals on light surfaces. For text that carries information, use `stone-500` or darker.

## Rules of thumb

- Only links and buttons get hover states.
- Display type is Space Grotesk 700 only (the family has no heavier weight); body is Inter 400/500/600.
- Prose is 14px or larger; 12px is for metadata (tags, locations, link labels).
- Anything tappable gets a 44px hit area (`min-h-11`).
