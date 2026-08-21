# Design QA — Lingoruna Elara mobile episodes

- Source visual truth: `C:\Users\polud\.codex\codex-remote-attachments\01a0254e-ab50-7712-93f4-d9630c76032c\D3C93663-E636-4580-89EF-C0A4DECF6537\1-Фото-1.jpg`
- Implementation screenshot: `design-implementation.png`
- Combined comparison: `design-comparison.jpg`
- Viewport: 390 × 844 CSS px, device scale factor 1
- Source pixels: 853 × 1280; path panel crop: 203 × 385, normalized to 390 × 740
- Implementation pixels: 390 × 844; visible comparison normalized to 390 × 740
- State: student path / episode list after interface language Russian and learning language English

## Full-view comparison evidence

The implementation preserves the source hierarchy: deep navy mobile canvas, violet/cyan/orange glow, illustrated planetary journey, strong white headings, compact progress information, rounded bordered cards, and persistent five-item bottom navigation. The chosen product change—episodes represented by cards under the illustrated season map—is intentional and matches the user request to split the experience into episodes and cards.

## Focused region comparison evidence

Focused comparison was performed on the source's “Путь ученика” phone and the implementation's “Эпизоды Элары” screen. Typography, card borders, progress treatment, image sharpness, dark palette, labels and bottom-navigation density were readable at the normalized size. The generated planet route and UI copy remain separate, so text is crisp and localizable.

## Required fidelity surfaces

- Fonts and typography: bold rounded system weights approximate the source hierarchy; headings and compact uppercase metadata remain legible without clipping.
- Spacing and layout rhythm: 20 px outer margins, 12–16 px card spacing and 22–24 px radii closely match the source's dense mobile rhythm.
- Colors and tokens: midnight navy base with electric cyan, violet and warm coral/orange accents matches the reference direction; contrast is sufficient.
- Image quality and asset fidelity: dedicated high-resolution city, planet-route and room artwork is used; no placeholder imagery is present in the primary screens.
- Copy and content: dual language choice, season/episode names, lesson types, progress and lock states are explicit and consistent.

## Comparison history

### Iteration 1

- [P2] Planet journey artwork was cropped into a shallow banner and did not carry enough of the source's planetary-map emphasis.
- Fix: increased the illustrated season region from 285 px to 420 px and reduced the dark overlay.
- Post-fix evidence: `design-implementation.png` and `design-comparison.jpg` show a substantially larger illustrated map region while retaining the first episode card above the navigation.

### Iteration 2

- No actionable P0/P1/P2 issues remain.

## Follow-up polish

- [P3] A custom display font could move the wordmark and large headings even closer to the reference.
- [P3] Additional character poses for gifting and dialogue would add variety without changing the working flow.

## Interaction checks

- Start → interface language → learning language → city → episodes → lesson.
- Episode lock states and current-episode action.
- Browser console checked: no errors or warnings.
- TypeScript and static Expo web export passed.

final result: passed
