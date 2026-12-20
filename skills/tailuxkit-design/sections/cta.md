# Call to action sections

The section that asks for the click: banners, a newsletter sign-up, key figures, a typed headline, an app download, a customer quote and a checklist.

Banner is the strongest close, Split the quietest. Quote lets a customer make the case, Checklist lists what is included, and Cards offer several ways to start.

All variants with live previews: https://tailuxkit.com/blocks/cta

## Calm

### Split (`cta-split`)

Headline and description on the left, buttons on the right, in a bordered card that stacks on small screens. Texts and links are props; actions is a snippet.

- The text and the buttons sit side by side on wide screens and stack on small ones.
- Pass an actions snippet to replace both buttons with your own.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-split.json`

### Newsletter (`cta-newsletter`)

A newsletter sign-up: headline, an email field and a submit button in a native form that works without JavaScript. Action, method and all texts are props.

- The field sits in a native form with type email, autocomplete and required, so it works without JavaScript.
- Set action, method and name to match your newsletter service. The label is visually hidden but read by screen readers.
- error shows a message under the field and marks it invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-newsletter.json`

### Quote (`cta-quote`)

A customer quote in large type with the person underneath, followed by a short heading and two buttons. Lets someone else make the case. No JavaScript.

- The quote is a figure with blockquote and figcaption; without photo the figcaption shows the initials you pass.
- Either button can be left out by passing null.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-quote.json`

### Checklist (`cta-checklist`)

A card with the offer and a button on one side and a list of what is included on the other, each line with a check. No JavaScript.

- The included items are a list under their own small heading, so the checks are decoration only.
- The button sits at the bottom of the left column from the md breakpoint, level with the end of the list.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-checklist.json`

### Cards (`cta-cards`)

Two or three cards side by side, each a way to get started with its own button. One card can be featured and is filled with the primary color. No JavaScript.

- A featured card takes the primary color and a secondary button so the button still stands out. Keep the descriptions to a line or two so the buttons line up.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-cards.json`

## Bold

### Banner (`cta-banner`)

A full panel in the primary color with a centered headline, description and two buttons. Texts and links are props; actions is a snippet.

- The panel uses your primary color, so check the contrast of primary-foreground in both themes.
- Pass an actions snippet to replace both buttons with your own.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-banner.json`

### Stats (`cta-stats`)

A dark panel with the heading and two buttons, and a row of three key figures along the bottom edge.

- The panel uses the foreground color, so it is dark in light mode and light in dark mode on purpose.
- The figures are a description list, so each value is read together with its label.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-stats.json`

### Typed (`cta-type`)

A dark card with a small avatar badge, a headline whose last words are typed out one after another and two actions. The typing runs once and stops on the last phrase.

- The typing runs once and ends on the last entry of words. With reduced motion only that last entry shows.
- Screen readers hear the full headline with the last entry, not the typing.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-type.json`

## Playful

### Tab (`cta-tab`)

A dark panel with a tab cut into its top edge, where a short label sits on the page background. Below it a heading, a line of text and two buttons. Built on the Section Tab utility, no JavaScript.

- The tab size comes from --tab-w, --tab-h and --tab-r on the section; the label reads the same variables, so change them in one place.
- The panel stays dark in both themes. The opening is a mask, so the page background has to be the color you want in the tab.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-tab.json`

## Technical

### App (`cta-app`)

A dark panel that asks people to get the app: heading, store buttons and a rating on one side, a phone drawn from plain elements showing a flashcard on the other. No JavaScript.

- The phone and its flashcard are built from divs and hidden from screen readers; change the card text with the card prop.
- store picks the icon on each button, apple or google. The stars are decoration, the rating text is read out.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-app.json`
