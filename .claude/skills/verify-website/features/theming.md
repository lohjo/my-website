# Theming

## Sub-features

- Three-way switcher in the footer: system, dark, light. `components/theme`
  renders it and `next-themes` stores the choice.
- The choice persists in `localStorage` under the key `theme`.
- `system` follows the operating system setting live.
- Themes are CSS custom properties on a `class` attribute, defined in
  `styles/main.css` with Radix colour scales.

## How to get to it (user POV)

Scroll to the footer of any page. Three small icon buttons sit on the right:
a monitor, a moon and a sun. The active one is shaded.

## Driving it

Needs a browser, because the switcher is a client component that renders
nothing until mounted.

```js
// node, with a globally installed playwright
const { chromium } = require("playwright");
const browser = await chromium.launch({ channel: "chrome" });
for (const scheme of ["light", "dark"]) {
  const page = await browser.newPage({ colorScheme: scheme, viewport: { width: 1280, height: 900 } });
  await page.goto("http://127.0.0.1:3187/", { waitUntil: "networkidle" });
  await page.screenshot({ path: `home-${scheme}.png`, fullPage: true });
}
await browser.close();
```

To drive the buttons rather than the OS setting, click
`page.getByRole("button", { name: "dark" })` and read
`document.documentElement.className`.

## Gotchas

- `AppThemeSwitcher` returns `null` before `useEffect` runs, so the footer has
  no switcher in the server HTML. Asserting on `curl` output will not find it.
- The theme class lands on `<html>` after hydration. A screenshot taken before
  the page settles can catch the wrong theme. Wait for network idle.
- Setting Playwright's `colorScheme` only drives the `system` option. If a
  previous step clicked `light` or `dark`, the stored preference wins, and it
  persists across navigations in the same context.
- Light and dark are tuned separately rather than inverted, so a colour change
  has to be checked in both.
