# Visual acceptance criteria

Use the original PNGs named in SCREENSHOT_ANALYSIS.md. Treat the tolerances below as proposed implementation targets. Record the reference filename, route, viewport, theme, scroll anchor, control state and build version for each comparison.

## Compare like with like

1. Identify the inner website bounds. Exclude the surrounding gallery, side rails and presentation framing. Overview boards show several compositions at reduced scale. Use the detailed sequence for measurements and the boards for relationships across themes and screen sizes.
2. Render at the equivalent content width and align the same landmark vertically, such as the top of the first project card. Place the captures side by side and use a half-opacity overlay for geometry. Record the website width used to normalize pixel measurements.
3. After matching widths, target the main container and media width within 3% of the corresponding reference dimension. Keep major section gaps within 10% or 8 px, whichever is larger. Compare display-type height within 10% on equivalent text. Preserve hierarchy and readable wrapping when Dinesh’s text has a different length.
4. Sample the flat cream, espresso and amber areas away from text, texture or shadow. On equivalent flat surfaces, target a difference of at most 8 per RGB channel from the source swatch. Check accent placement and corner cuts separately. Exclude replacement photos, personal copy and browser overlays from automated pixel comparisons.
5. Save stable baselines after the initial comparison. Retest route and component changes with fonts loaded, motion paused and consistent content. Document deviations caused by accessibility, real content or owner decisions alongside the affected reference.

## Check the routes

| Views | Pass condition |
|---|---|
| Home and About | The portrait remains the hero focal point, the CTA is accessible, and the sequence of light and dark sections matches the relevant captures. Education, experience and recognition match approved evidence. |
| Expertise and its detail | The active row expands alongside the correct image or description. The detail sequence preserves hero media, checklist, paired images and supporting cards wherever real material exists. |
| Projects and case studies | At desktop width, successive index cards alternate their media side. Each project opens its own case study. Summary, evidence and results remain legible, including limitations and dataset scope. |
| Writing and articles | Desktop index and sidebar align. Enabled filters, contents links and pagination navigate to real material. On mobile the article and its figures are readable in document order. |
| Contact, FAQ and feedback | A disclosure can be opened and closed with the keyboard. The form identifies errors and reports success only when delivery is accepted. Published quotes and profiles have approved attribution. |
| Shared shell and special pages | Active navigation, breadcrumbs, footer and theme are consistent. The dark theme passes contrast checks when offered. Unknown routes lead to the branded 404 and its Home link works. Test the optional coming-soon screen only when enabled. |

## Check responsive and accessible operation

Test at 320, 390, 768 and 1280 CSS px and at the corresponding reference desktop width. Use the narrow overview compositions as a guide to stacking. At 320 px, the page body should fit without horizontal scrolling; allow a wide technical table its own labeled scroll area. Check menu operation, form labels, visible keyboard focus, meaningful link names and intentional image crops. Use at least 4.5:1 contrast for normal text and 3:1 for large text. Honor reduced motion for marquees and transitions. Record each check as passed, pending content, or needing a fix.
