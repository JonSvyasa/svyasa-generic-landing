# SiteHeader

Two-tier header for every page: a 12px white utility bar on `color-two` above a white logo bar with 14px/500 nav links and an orange CONTACT US pill.

```jsx
<SiteHeader logo={logoUrl} active="Programs" />
<SiteHeader logo={logoUrl} navItems={[{ label: 'Programs', href: '/programs' }]} ctaLabel="APPLY NOW" />
```

- Provide the colour logo (`assets/Logos/svyasa-logo.svg`) as `logo`; never the white one here.
- Links turn `color-one` on hover; the `active` item stays orange.
- Keep the utility bar to short, title-case links. CTAs stay ALL-CAPS.
- The header carries `shadow-site`; the page provides width and stickiness.
