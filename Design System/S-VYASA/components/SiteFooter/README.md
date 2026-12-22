# SiteFooter

Solid `color-two` footer with an About column (white logo + justified paragraph), link columns, Font Awesome social icons and a legal row.

```jsx
<SiteFooter logo={whiteLogoUrl} />
<SiteFooter logo={whiteLogoUrl} columns={[{ title: 'Quick Links', links: ['Admissions', 'Apply Now'] }]} />
```

- Provide the white logo (`assets/Logos/svyasa-logo-white.svg`) — the colour mark disappears on indigo.
- Links are 15px white; on hover they turn `color-one` and indent 2px.
- The page must load Font Awesome 6 (`https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css`) for the social icons.
- Put a `CtaBand` right above it on marketing pages.
