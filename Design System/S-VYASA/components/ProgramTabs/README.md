# ProgramTabs

Program browser: uppercase 14px tabs over a black hairline (the active tab orange with a 2px orange underline) and a wrap of 13px pill links with `color-grey` borders that turn orange on hover.

```jsx
<ProgramTabs />
<ProgramTabs programs={{ UNDERGRADUATE: ['Bachelor of Computer Applications (BCA)'], 'Ph.D': ['Ph.D - Yoga'] }} />
```

- Provide `programs` as tab name → list of program names (or `{label, href}`); defaults to the site's lists.
- Spell program names in full with the abbreviation in parentheses.
- Put a `SectionHeading` ("Programs" / "What's Your Interest?") above it and Apply / Explore buttons below.
