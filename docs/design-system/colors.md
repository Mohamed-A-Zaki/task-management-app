# Color roles

Use stone neutrals for content, teal for actions and amber for emphasis. Avoid gradients. Use [semantic tokens](tokens.md#semantic-colors) in both themes. Keep border decorative, input for field boundaries and ring for focus. Use foreground on selected rows. Muted text on dark selected fails normal text contrast. Use highlight as a fill with highlight-foreground.

## Domain mapping

| Meaning | Role | Lucide icon plus visible label |
|---|---|---|
|  Priority Urgent  |  destructive  |  `flag` + الاسم  |
|  Priority High  |  warning  |  `flag` + الاسم  |
|  Priority Normal  |  info  |  `flag` + الاسم  |
|  Priority Low  |  muted-foreground  |  `flag` + الاسم  |
|  Status Not started  |  muted-foreground  |  `circle-dashed`  |
|  Status Active  |  info  |  `circle-dot`  |
|  Status Done  |  success  |  `circle-check`  |
|  Status Closed  |  primary  |  `circle-check-big`  |
|  Status badge / Priority flag  |  أيقونة + نص + لون  |  |

Store only the [named color](tokens.md#named-user-colors) for spaces, tags, statuses and field choices. Default to stone. Use chart tokens in numeric order with a legend and tooltip. Do not rely on hue alone.

## Contrast evidence

Computed from the approved sRGB swatches using WCAG relative luminance. Thresholds apply before rounding. These are token checks only.

| Pair | Light | Dark | Minimum |
|---|---|---|---|
| foreground / card | 17.49 | 15.89 | 4.5 |
| muted-foreground / card | 7.63 | 6.88 | 4.5 |
| primary / card | 5.47 | 9.31 | 4.5 |
| input / card | 3.73 | 3.61 | 3 |
| ring / card | 5.47 | 9.31 | 3 |
| success / card | 5.02 | 9.95 | 4.5 |
| warning / card | 5.02 | 10.39 | 4.5 |
| destructive / card | 6.47 | 6.27 | 4.5 |
| info / card | 6.70 | 6.82 | 4.5 |
| foreground / background | 16.74 | 17.29 | 4.5 |
| muted-foreground / background | 7.30 | 7.48 | 4.5 |
| foreground / selected | 15.52 | 8.69 | 4.5 |
| primary-foreground / primary-hover | 7.58 | 9.78 | 4.5 |
| primary-foreground / primary | 5.47 | 7.77 | 4.5 |
| highlight-foreground / highlight | 8.14 | 10.48 | 4.5 |
| success-foreground / success | 5.02 | 10.82 | 4.5 |
| warning-foreground / warning | 5.02 | 11.30 | 4.5 |
| destructive-foreground / destructive | 6.47 | 6.82 | 4.5 |
| info-foreground / info | 6.70 | 7.42 | 4.5 |

All 20 named color pairs pass normal text contrast. Lowest ratio: 6.37:1.
