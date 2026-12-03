# 2.4 continuation: accessibility and responsive assessment

## Source state inherited from the 23:28 export

The export already contained atomic background/foreground updates, a visible hero headline, persistent header motion toggle, modal portal with inert root, stable route shell, contact error focus, a two-tone focus treatment, and 12 logic tests. It included nine 2.4 screenshots but no dedicated accessibility report. Screenshots are prior-export evidence only.

| Finding | Continuation result | Evidence level |
|---|---|---|
| M01 | Atomic foreground and background retained. Decorative backdrop contrast still needs sampled-frame assessment. | Source and settled palette unit tests only |
| M02 | Essential headline visible without masked entrance; product no longer starts at zero opacity. | Source |
| M03 | Header motion toggle retained. | Source |
| M04 | Inert portal retained; layout-effect cleanup, focus restoration on same-route selection and desktop resize added. | Source; browser test pending |
| M05 | Stable motion wrapper retained; interrupted transition cleanup resets opacity/transform. | Source; state-preservation test pending |
| M06 | Hidden tabs enter paused CSS state; offscreen scroll policy and scoped section visibility added. CSS transitions respect pause. | Logic + source; browser pending |
| M07 | Route focus and scroll synchronization moved inside committed Suspense route; POP positions cached with bounded map; hash target focus supported. | Source; browser pending |
| M08 | Inherited motion report already has final 140/320/540ms, 2.2 degree and 210 stiffness values. Treat inherited verification statements as AI Studio's reported results. | Source cross-check |
| A01/A09 | Atomic palette changes and consistent black/white two-tone focus ring, forced-colors fallback. | Source + colour calculations; rendered contrast pending |
| A02–A04 | Existing roving tabindex, selected state and tab relationships retained. | Source; keyboard test pending |
| A05/A06 | Drawer isolation and age gate focus logic retained/improved. Underage choice now persists in session on reload. | Source + logic |
| A07 | Form errors associated with fields and invalid focus retained; max lengths added. | Source + logic |
| A08 | No authorised transcript or caption verification available. Existing summary is not described as an equivalent transcript. | External dependency |
| A10 | Persistent pause control and consistent hidden/offscreen policy. | Source + logic |
| A11/A12 | Scrollable drawer retained, route focus improved; sticky-header focus and narrow viewport rendering still need live verification. | Source only |
| D04 | Prior mobile composition retained; responsive product variants added. | Prior screenshots/source, not post-change visual test |
| T08 | Motion-value pointer tracking retained. | Source |

## Required browser checks

Run `npm run test:browser` after installing dependencies and launching local preview. Manually test 320–1920px layouts, mobile landscape, 200% zoom, text spacing, keyboard order, screen reader announcements, every directed flavour transition, pause/resume during animation, browser history, active focus visibility and contrast over decorative layers. Run axe-core against representative states; manual checks remain necessary.

No WCAG conformance or full browser pass is claimed.
