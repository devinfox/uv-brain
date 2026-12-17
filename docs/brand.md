# UVBrain public website design guide

The page should feel like a short, useful introduction for a parent. Lead with
one clear benefit, give the reader a question to try, and make the team easy to
reach. Use concrete examples. Avoid claims about results without evidence.

## Identity

Use the original vector Logo from [Logo.tsx](../components/ui/Logo.tsx).
The light lockup uses deep lime for UV and Ink for Brain. Keep the clear area
around the mark at least as wide as the glowing node. At 32px and below the
mark simplifies automatically. Keep it at least 24px tall.
The simplified browser icon lives in [app/icon.svg](../app/icon.svg).

Hanken Grotesk is the body, control and navigation family. Use Fraunces for
the main headline only. Both families are local variable WOFF2 files. Keep the
headline balanced at 36–60px, body at 16–18px and supporting text at 14px
or larger. Reserve the 12px uppercase style for short category labels.

## Color

Use the semantic names in [globals.css](../app/globals.css). Keep the full page
on Paper. The white sample card is the only raised visual focus and has a flat
border. The headline accent and selected answer use Ultraviolet. Reserve the
spectrum for the logo. Cosmos is available in the shared tokens for other
contexts and is unused here.

| Purpose | Token | Paper value |
| --- | --- | --- |
| Page | ground | #F4F3FA |
| Card | surface | #FFFFFF |
| Headings | ink | #191325 |
| Supporting copy | ink-muted | #544C6E |
| Active answer, links | brand | #5B3CE4 |
| Text on active answer | on-brand | #FFFFFF |
| Unshaded parts, hover | accent-soft | #ECE7FB |
| Dividers | line | #E0DDED |
| Control outlines | line-strong | #CBC7DC |

## Layout

Use PageContainer and Stack from [PageLayout.tsx](../components/ui/PageLayout.tsx).
Use the spacing tokens for 4, 8, 12, 16, 20, 24, 32, 40, 48 and 64px. Keep
responsive gutters of 20–48px and a section gap of 32–48px. The exercise uses
Card with flat elevation, 20–24px padding, 20px corners and 14px control radii.

| Order | Wide screens | Small screens |
| --- | --- | --- |
| Header | Logo, About and Contact | Keep links visible, allow wrapping |
| Main | Headline and explanation beside the question | Intro above question |
| Information | About and Contact side by side | About followed by Contact |
| Footer | Copyright and sample privacy disclosure | Allow wrapping |

## Interaction checks

- Keep links for navigation, native buttons for answers and details for privacy.
- Give every control a target at least 44px tall with visible keyboard focus.
- Announce feedback politely. Explain the answer in words and expose selection
  with aria-pressed. Every answer can be revised without a reset.
- Check 320px and 390px phones, 768px tablets, 1440px desktops and 200% zoom.
  Verify that the email wraps, the bar has six equal parts and feedback is readable.
- Keep the sample local. Avoid analytics, accounts, tracking and external embeds.
- Use explicit var() in arbitrary Tailwind values. Use the existing palette and
  type families for any additions.

## Reference screens

These images show the production build at [1280px on desktop](previews/desktop.png)
and [390px on mobile](previews/mobile.png). The mobile view shows correct-answer
feedback and the expanded sample privacy note.
