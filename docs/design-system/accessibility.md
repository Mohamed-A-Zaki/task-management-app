# Accessibility

Apply [WCAG 2.1 AA](../tdrs/TDR-033-wcag-aa.md) and the [inclusive-use checks](../prds/PRD-236-inclusive-use.md). Use [focus-outline and offset](tokens.md#layout-and-component-tokens) on keyboard focus. Never suppress the ring. Every action needs a keyboard path. Verify focus order, modal containment, Escape and focus return.

Announce important live updates with aria-live="polite". Keep field labels visible and associate validation messages with their fields. Pair color with a label or icon. Verify touch-min targets and keyboard alternatives to dragging.

Review [contrast evidence](colors.md#contrast-evidence) separately from rendered checks. Record keyboard, assistive technology, reduced motion, narrow-screen reflow and mixed-script results across both languages and themes under the [quality matrix](../QUALITY.md). Token checks do not establish interface conformance.
