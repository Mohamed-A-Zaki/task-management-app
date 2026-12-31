# Shape and elevation

Prefer borders for stationary surfaces. Reserve [shadows](tokens.md#shape-and-elevation) for floating content.

| Surface | Radius | Elevation |
|---|---|---|
| Tags and checkboxes | radius-sm | Flat |
| Buttons and fields | radius-md | Flat |
| Cards | radius-lg | shadow-sm only while lifted |
| Dropdowns and popovers | As defined by the control | shadow-md |
| Modals | radius-lg | shadow-lg |
| Avatars | radius-full | Flat |

Apply the [stacking order](tokens.md#layout-and-component-tokens) from sticky content through drawers, modals and popovers to toasts. Preserve visible focus across layers.
