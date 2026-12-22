# CtaBand

Photo-background band with a 31px white heading and pill CTAs, rounded `radius-band`, padded `band-pad-sm`; it sits directly above `SiteFooter`.

```jsx
<CtaBand image={footerBgUrl} heading="Be a part of S-VYASA">
  <Button variant="one" fill>Apply now for Global City Campus</Button>
  <Button variant="one" fill>Apply now for Prashanti Campus</Button>
</CtaBand>
```

- Provide `footer-cta-bg.webp` (or a darkened campus photo) so white text stays legible.
- Children are the CTAs: orange `Button`s, at most three.
- The page provides the horizontal inset (the site uses 40px).
