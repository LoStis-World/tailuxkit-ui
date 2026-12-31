# Call to action sections

The section that asks for the click: banners, a newsletter sign-up, key figures, a typed headline, an app download, a customer quote, a countdown and one giant button.

Banner is the strongest close, Split the quietest. Quote lets a customer make the case, Checklist lists what is included, and Cards offer several ways to start. Giant is one huge button, Countdown needs a real end date, Prompt asks for a request in the visitor's words, and Lamp is a playful extra.

All variants with live previews: https://tailuxkit.com/blocks/cta

## Calm

### Split (`cta-split`)

Two tiles side by side: a very large headline with a description and a quiet second link, and the main link as one large tile in the primary color whose arrow flies on when you point at it. Texts and links are props; actions is a snippet that replaces the link tile. No JavaScript.

- The whole colored tile is the main link, so there is a large area to click or tap.
- Pass an actions snippet to show your own buttons in a bordered tile instead. The second link is then left out too.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-split.json`

### Newsletter (`cta-newsletter`)

A newsletter sign-up with a very large headline and the email field as one long line in big type. The line fills with the primary color when the field gets focus. A native form that works without JavaScript; action, method and all texts are props.

- The field sits in a native form with type email, autocomplete and required, so it works without JavaScript.
- Set action, method and name to match your newsletter service. The label is visually hidden but read by screen readers.
- error shows a message under the field and marks it invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-newsletter.json`

### Quote (`cta-quote`)

A customer quote across the full width in very large type whose words darken one after another as you scroll. The person stands below it, followed by a short heading and two buttons. No JavaScript.

- The quote is a figure with blockquote and figcaption; without photo the figcaption shows the initials you pass.
- Either button can be left out by passing null.
- Before a word darkens it already shows at half strength, so the quote can be read at any time.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-quote.json`

### Checklist (`cta-checklist`)

The offer and a button stay on one side while a list of what is included scrolls past. Each check draws itself and its line darkens as you reach it. No JavaScript.

- The included items are a list under their own small heading, so the checks are decoration only.
- From the lg breakpoint the offer and the button stay in view while the list scrolls. Without scroll animations every line shows checked.
- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-checklist.json`

### Cards (`cta-cards`)

Two or three large cards, each a way to get started with its own button. They lie on top of each other like a deck and spread out side by side as you scroll. One card can be featured and is filled with the primary color. No JavaScript.

- A featured card takes the primary color and a secondary button so the button still stands out. Keep the descriptions to a line or two so the buttons line up.
- The cards only spread out from the md breakpoint. On small screens they simply stand below each other.
- Set effect to one of the Action Button effects, such as swap, to give every button here the same hover effect. An effect set on a single button wins.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-cards.json`

## Bold

### Banner (`cta-banner`)

A large panel in the primary color that opens from a small rounded shape as you scroll to it, with a very large centered headline, description and two buttons. Texts and links are props; actions is a snippet.

- The panel uses your primary color, so check the contrast of primary-foreground in both themes.
- Pass an actions snippet to replace both buttons with your own.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-banner.json`

### Stats (`cta-stats`)

A dark panel with the heading and two buttons above three key figures in huge type that slide up into place as you scroll. No JavaScript.

- The panel uses the foreground color, so it is dark in light mode and light in dark mode on purpose.
- The figures are a description list, so each value is read together with its label.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-stats.json`

### Typed (`cta-type`)

A dark card with a small avatar badge, a headline whose last words are typed out one after another and two actions. The typing runs once and stops on the last phrase.

- The typing runs once and ends on the last entry of words. With reduced motion only that last entry shows.
- Screen readers hear the full headline with the last entry, not the typing.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-type.json`

### Countdown (`cta-countdown`)

Days, hours and minutes until an offer ends in huge numbers, with the end date written out and a button. When the time is up, the block says so and hides the button.

- Set until to the real end as an ISO date with a time zone. Do not restart it for every visitor.
- The numbers change once a minute; there are no seconds, so nothing ticks while people read.
- Once the time is up, endedTitle and endedDescription take over and the button is gone.
- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect. An effect set on the link itself wins.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-countdown.json`

### Giant (`cta-giant`)

One button as wide as the page, with its label in huge type. The circle around the arrow grows and fills the button when you point at it. No JavaScript.

- Keep the label to two to four words. It is the heading of the section and the link text at once.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-giant.json`

## Playful

### Tab (`cta-tab`)

A dark panel with a tab cut into its top edge, where a short label sits on the page background. Below it a heading, a line of text and two buttons. Built on the Section Tab utility, no JavaScript.

- The tab size comes from --tab-w, --tab-h and --tab-r on the section; the label reads the same variables, so change them in one place.
- The panel stays dark in both themes. The opening is a mask, so the page background has to be the color you want in the tab.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-tab.json`

### Lamp (`cta-lamp`)

A dark panel with a lamp and a cord. Pulling the cord turns the light on and changes the heading. The button works either way.

- The button and the description are readable with the light off, so nobody has to pull the cord.
- The room keeps its own colors in every kit. lit is bindable, so you can start with the light on.
- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect. An effect set on the link itself wins.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-lamp.json`

## Technical

### App (`cta-app`)

A dark panel that asks people to get the app: a very large headline, store buttons and a rating on one side, and a phone that rises from the bottom edge as you scroll on the other. The phone is drawn from plain elements and shows a flashcard. No JavaScript.

- The phone and its flashcard are built from divs and hidden from screen readers; change the card text with the card prop.
- store picks the icon on each button, apple or google. The stars are decoration, the rating text is read out.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-app.json`

### Prompt (`cta-prompt`)

A question with a large text field below it, and a few example requests as links. A native form, no JavaScript.

- The form is native: set action, method and name to fit your server, or pass onsubmit and processing.
- Point each example at a page that starts with that request filled in.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/cta-prompt.json`
