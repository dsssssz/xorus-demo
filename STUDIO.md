# XORUS — редакционная версия

`studio.html` is a comparison build of the synthetic GitHub Pages demo. It keeps the original entry point and uses its browser-local demo data. The production repository, access, and payment mode are unchanged.

- [Linear: interface refresh](https://linear.app/now/behind-the-latest-design-refresh) — navigation recedes; use text alignment, separators and contrast before adding a component.
- [Upwork: sending an offer](https://support.upwork.com/hc/en-us/articles/211063618-How-to-send-an-offer-from-a-job-post) — separate the invitation to work from the active order and expose the response deadline.
- [GOV.UK: check answers](https://design-system.service.gov.uk/patterns/check-answers/) — use scannable rows for terms before an action.
- [Jakub Krehel: interface skills](https://github.com/jakubkrehel/skills) — reference for motion and interaction polish. Use short transitions, no motion required to understand an action, and respect reduced-motion preferences.

XORUS implementation: original SVG artwork, no third-party UI snippets. The catalog prioritizes task title, budget, format and deadline; an offer prioritizes amount, recipient, time and the next action. No decoration inside workflow forms. Keep 44px key controls, test 320 and 390px mobile widths, and run through the workflow, not just the landing page.

## Motion and browsing iteration

[Skiper Minimal Card Expand](https://skiper-ui.com/v1/skiper23) inspired the reversible transition from a task to its details; the demo uses native browser transitions and no third-party code. [Apple tab bar and sheet guidance](https://developer.apple.com/design/human-interface-guidelines/tab-bars) informed persistent labelled navigation. [Baymard's applied-filter overview](https://baymard.com/research-articles/how-to-design-applied-filters) informed removable filters above results. The showcase artwork is original demo material, not work from actual users. Existing order and review data remain local.

## Account and profile

[Linear My Issues](https://linear.app/docs/my-issues) and [Linear profile settings](https://linear.app/docs/profile) inform the separation of work from profile controls. The compact visible numbers draw on the [Fiverr dashboard](https://help.fiverr.com/hc/en-us/articles/360011653458-Freelancer-dashboard-for-web-and-mobile-app), without adding analytics or sales badges. Account rows prioritize the next action for the current role. Demo profile edits and appropriate role scopes are unchanged; parent view has no chat links.
