# RibbonButton

Tab-shaped 16px/500 button with a white 2px border and `shadow-cta`: on the hero it hangs from the top edge (ADMISSIONS in indigo, APPLY NOW in orange); the red `alert` variant is for the fixed Apply / Fee ribbons on a bottom edge.

```jsx
<RibbonButton variant="two">ADMISSIONS</RibbonButton>
<RibbonButton variant="one">APPLY NOW</RibbonButton>
<RibbonButton variant="alert" edge="bottom">FEE PAYMENT</RibbonButton>
```

- Labels are ALL-CAPS imperatives.
- Use `color-alert-red` (`alert`) only for these fixed Apply / Fee ribbons, never elsewhere.
- The page positions it (absolute on the hero, fixed on the viewport edge).
- White text on the orange `one` variant is 2.3:1 — the site's own pairing; keep labels at 16px/500.
