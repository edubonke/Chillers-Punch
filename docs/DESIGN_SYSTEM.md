# Chillers Universe — retained design system

The continuation preserves the 2.2 visual identity and 2.3 motion architecture. No new logo, packaging, or generic redesign was introduced. See `src/index.css`, `src/data/chillersData.ts`, `src/components/FlavourEnvironmentBackdrop.tsx`, `src/motion/motionTokens.ts` for authoritative implementation.

| Product | Base | Accent | Environment |
|---|---|---|---|
| Peach & Mango | #E8561A | #F7C61F | Tropical sunburst and cyan ribbons |
| Ice Citrus Twist | #135796 | #7CD0F4 | Crystalline facets |
| Mzansi Sunrise | #C81D34 | #F7798E | Sunset horizon and palm silhouettes |
| Tequila Sunrise Zero | #EAECEF | #D92038 | Silver and diagonal graphic motifs |

Typography: Barlow Condensed display; Plus Jakarta Sans body; JetBrains Mono specification text. Existing Google Fonts delivery remains pending licensed local assets. Native system fallbacks are retained.

Motion durations: 140ms button, 200ms micro, 320ms component, 540ms flavour, 720ms scene, 220ms page. Pointer limits ±12px X, ±8px Y, ±2.2 degrees; spring stiffness 210. Continuous decorative motion is governed by shared session/OS/visibility policy.

Focus treatment: black/white two-tone outline with forced-colors fallback. Essential theme colours update together; decorative movement is independent. Rendered contrast must still be tested. Responsive packaging derivatives at 240 and 360 pixels supplement the unchanged 600px source files.
