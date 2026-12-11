# Dinesh S J’s portfolio

Use the Jenny Scott reference set to build a personal AI engineering portfolio. The primary design is the cream, espresso and amber version. Dark promotional previews and the moon control support a second theme. The materials show desktop page sequences. The narrow first image is a poster containing a desktop design. Several tall final images also contain desktop artboards. Frames 3 and 5 show mobile boards with a logo-and-menu capsule, centered portrait, paired CTAs and stacked education/experience cards. Use these for the mobile home layout. Interior-page breakpoints and animation timing require implementation judgment.

## Page map and content

Frame numbers below are one-based and follow the original filenames in SCREENSHOT_ANALYSIS.md. Route paths are proposed.

| Route | Frames | What to build and what to put there |
|---|---|---|
| Home / | 6–24 | Pill navigation, centered name and portrait hero, topic strip, expertise accordion, dark introduction, tools grid, two featured projects, education/experience columns, recognition, process, pricing slot, feedback, writing, contact, FAQ, footer. Use the content decisions below. |
| Expertise /expertise | 25–30 | Replace Services with Expertise. Use the centered page title and breadcrumb above the topic strip. Follow with numbered expandable rows, collaboration invitation, contact and footer. Use machine learning evaluation, time-series forecasting and LLM evaluation as draft topics supported by the project evidence. |
| Expertise detail /expertise/[slug] | 31–37 | Open with a wide clipped media panel. Follow with overview, capabilities checklist, two images, domain cards and practical benefits. For LLM evaluation explain dataset, prompt, label validation and error review. Link the Banking77 case study. Show a play control only for supplied video. |
| Projects /projects | 38–45 | Introduce the page, then alternate left/right project images against clipped white descriptions. Give each entry tags, a descriptive title, one-sentence problem and a round arrow. Start with the three projects in PROJECT_SHOWCASE.md. Use Load more only when additional entries exist. Finish with the shared invitation, form, FAQ and footer. |
| Case study /projects/[slug] | 46–55 | Main media, summary beside dark project facts, Challenge, Solution, implementation highlights, two evidence images, Impact, then two related projects and shared contact/footer. Use repo links, methods, measured results and limitations. Reserve the testimonial slot for approved feedback. |
| Writing /writing | 56–62 | Wide column of stacked editorial entries. Side column holds search, topic filters, recent writing and a portrait CTA. Populate with authored articles, dates, cover images and working links. Enable pagination only when needed. |
| Article /writing/[slug] | 63–70 | Title band, hero media, article headline and byline, section headings, contents links, diagrams or tables, author card and related writing. Use a comparison table when supported by the article. Follow with contact/footer. |
| About /about | 71–77 and shared sections | Lead with personal media, then two short cards for aims and approach. Continue with portrait/bio, process, recognition, feedback and contact invitation. Education and project evidence may fill suitable proof slots. |
| Feedback /testimonials | 78–84 | Use the title band and two-column quote cards when attributed feedback is supplied. Each entry needs approved wording, author and role. Include ratings only when supplied by the reviewer. Follow with contact/footer. |
| Contact /contact and FAQ /faq | 85–86 | Contact contains the shared form, contact panel, social links and a map-like section. Use a map only for an approved public location. FAQ has topic selection, an accordion and a contact prompt. Use real questions about project code, collaboration and reproducing results. |
| 404 and optional coming-soon screen | 87–88 | Build a branded 404 with amber circular zero and a working home link. The split portrait/countdown is a separate prelaunch design. Use it only for a real planned launch with a confirmed date and subscription flow. |

Frames 1–5 and 89 are presentation or theme references. Keep gallery overlays, outer laptop frames, viewer sidebars, scrollbars and watermarks out of the site.

## Content decisions

Use “I’m Dinesh S J” with the name in amber. Group the professional focus into one short line under it. Use an approved cutout portrait in the center, public profile links at left and short expertise tags at right. Place “View projects” and “Contact me” at the base of the portrait. Route the nav CTA to Contact. Preserve the hero space and focal point in draft while the portrait is pending.

Replace client-count counters with supported facts such as expected graduation year and project-specific facts with clear labels. Reserve recognition, pricing, star ratings and testimonials for verified content. When rates are unavailable, use the tier-card composition for “Explore my work” and “Discuss a project” if both have working destinations. Hide empty public sections and navigation entries. In private previews label those reference slots for the owner.

Reuse proven UI logic. Navigation tracks the current route. A project card opens its corresponding case study, a writing card opens its article and accordion triggers expose their expanded state. The topic strip can be static. Theme choice should persist if the second theme is included. On a small screen use a labeled menu and stack each image with its own text.

On Contact prioritize name, email and message. Translate the interest field into appropriate AI project topics. Treat country, telephone and budget as optional and show them only if useful to Dinesh's actual workflow. Connect a real delivery destination or an approved email link. Show success only after delivery is accepted. If newsletter delivery is unavailable, omit the signup in the public footer.

## Implementation

Keep an existing suitable stack. For a new project, a static-first framework such as Astro suits text-heavy pages and repeatable case studies. Use structured content for projects, writing, expertise and approved social links. Share the design tokens, header, footer, page intro, topic strip, project card, accordion, related-work card and contact form. Keep credentials out of client code. Set titles, summaries, canonical URLs and social previews after the domain is known. Optimize photographs responsively, reserve image dimensions and defer below-fold media. Verify the production build locally and follow the roadmap for release.

## Suggested labels in context

- **Hero role pill** — “AI engineering student.” **Subtitle** — “Machine learning, generative AI and LLM evaluation.” Keep the longer degree title for Education.
- **Home project cards** — “Can a forecast still be trusted when a sensor stops reporting?” leads into SensorGuard AI. “When do reviewers agree that a sidewalk is blocked?” leads into Access Obstacle Atlas. The Projects index also includes the Banking77 evaluation.
- **FAQ example** — “Where can I find the experiment setup?” Answer with links to the corresponding project README and the case study's methods section. “Which results use synthetic data?” Link the relevant SensorGuard and Access Obstacle Atlas experiments. Keep the answer specific to the reported experiments.
