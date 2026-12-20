# Design

How the frontend should look, and where each piece lives. The code is the source of truth for exact values and props; read the linked file before using a component.

## Where things are

| Need | File |
| --- | --- |
| Colors, font, `desktop` breakpoint, answer spacing, focus ring | [`resources/css/app.css`](../resources/css/app.css) |
| Page shell with the collapsible sidebar | [`layouts/AppLayout.tsx`](../resources/js/layouts/AppLayout.tsx) |
| Button: `primary`, `highlight`, `outline` | [`components/Button.tsx`](../resources/js/components/Button.tsx) |
| White bordered panel | [`components/Card.tsx`](../resources/js/components/Card.tsx) |
| Labeled input with its error | [`components/TextField.tsx`](../resources/js/components/TextField.tsx) |
| Status label: `neutral`, `active`, `right`, `wrong` | [`components/StatusLabel.tsx`](../resources/js/components/StatusLabel.tsx) |
| Answers for single choice, multiple choice, and true/false | [`components/AnswerOptions.tsx`](../resources/js/components/AnswerOptions.tsx) |
| Logo (stand-in until there is a real one) | [`components/Logo.tsx`](../resources/js/components/Logo.tsx) |
| Screens to copy | [`mockup.html`](../.scratch/training-platform/design/mockup.html) |

Import with the `@/` alias, for example `@/components/Button`.

## Colors

Use the Tailwind token (`bg-primary`, `text-muted`), never a hex value in a component.

| Token | Use for |
| --- | --- |
| `primary` | Sidebar, main buttons, progress |
| `primary-deep` | Hover on primary, text on yellow |
| `primary-tint`, `primary-soft` | Selected items and quiet labels; secondary text on violet |
| `highlight` | What matters now: Continue, the current step, the user's own leaderboard row |
| `right`, `wrong` (and `-tint`) | Only right/pass and wrong/fail, always with words beside them |
| `ink`, `muted` | Main text; secondary text |
| `ground`, `line`, `edge` | Page background; card borders; borders of inputs and answers |

## Rules

- **Shapes:** large rounded corners and visible 2px borders. No shadows or gradients.
- **Buttons:** at most one `highlight` button per screen.
- **Font:** Overpass sits high in its line, so buttons and labels have slightly more padding on top than below.
- **Sidebar:** remembers in the browser whether it is collapsed, and becomes a top bar below 768px. Add links to the `links` array in `AppLayout.tsx`.
- **Answers:** one column, then two from the `desktop` breakpoint (960px). Each is at most 440px wide, and the gap grows with the screen from 16px to 40px.
- **Wrong first try:** show only that it was wrong and the penalty. See [taking an exercise](overview.md#taking-an-exercise).

## Not built yet

- The sidebar links to `/exercises` and `/leaderboard`, which do not exist yet.
- The Exercises, Question, Result, and Leaderboard screens, including their step progress bar, score bar, answer feedback panel, and leaderboard rows, exist only in the mockup.
- Matching questions, the correction round, and the admin screens have not been designed. `AnswerOptions` can already disable ruled-out choices through `disabledIds`.

When you add a shared component, add it to the table above.
