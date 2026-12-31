# Header sections

Navigation for the top of the page: bars and pills, headers that shrink, hide or move to the bottom on phones, and menus that open over the whole page.

Most pages need a calm bar: Minimal, Split, Pills or Floating. On long pages Shrink or Auto-hide keep the header out of the way, and Bottom bar moves the links to a tab bar on phones. The full-screen menus (Reveal, Curve, Layers, Page drop, Page slide) suit sites with few links and a strong look.

All variants with live previews: https://tailuxkit.com/blocks/header

## Calm

### Minimal (`header-minimal`)

A plain marketing header: transparent background, thin bottom border, text links and a call to action. A line on the border glides to the link under the pointer, and on phones the menu unfolds below the bar.

- position is sticky by default. Set it to fixed to lay the header over the top of the page, or to static to let it scroll away.
- A sticky header only holds while its parent is on screen, so place it directly in the page wrapper.
- The phone menu is a native details element. Pick its icon with icon; menuLabel is what screen readers hear.
- Pass current with the href of the page you are on. That link is marked and gets aria-current="page".

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-minimal.json`

### Floating (`header-floating`)

A rounded, blurred pill header inset from the page edges. A highlight glides between the links, and on phones the pill itself grows into the menu while the icon turns into an X.

- position is sticky by default. Set it to fixed to lay the header over the top of the page, or to static to let it scroll away.
- A sticky header only holds while its parent is on screen, so place it directly in the page wrapper.
- The phone menu is a native details element. Pick its icon with icon and the word next to it with menuLabel; on very narrow screens only the icon stays.
- Pass current with the href of the page you are on. That link is filled and gets aria-current="page".
- The gliding highlight uses CSS anchor positioning. In browsers without it each link gets its own background.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-floating.json`

### Pills (`header-pills`)

A full-width header with the links grouped in one rounded pill in the middle. A filled segment glides to the link under the pointer and back to the current page. The call to action is a pill with an arrow on the right, and the phone menu grows out of its button.

- position is sticky by default. Set it to fixed to lay the header over the top of the page, or to static to let it scroll away.
- A sticky header only holds while its parent is on screen, so place it directly in the page wrapper.
- Pass current with the href of the page you are on. That link is filled and gets aria-current="page".
- The phone menu is a native details element. Pick its icon with icon; menuLabel is what screen readers hear.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-pills.json`

### Notch (`header-notch`)

A rounded header bar with a notch in its top edge that slides to the link under the pointer or with keyboard focus and back to the current page. The label rolls over on the way. Placed with CSS anchor positioning, no JavaScript.

- position is sticky by default. Set it to fixed to lay the header over the top of the page, or to static to let it scroll away.
- The notch needs CSS anchor positioning. In browsers without it the bar stays whole and the links only change color.
- The notch is painted in the page background color, so place the header on a plain background. To match another color, set --background on the header.
- Pass current with the href of the page you are on. The notch rests above that link, and it gets aria-current="page".
- The phone menu is a native details element. Pick its icon with icon; menuLabel is what screen readers hear.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-notch.json`

### Chain (`header-chain`)

A floating header made of round pills in a row: logo, links, language, call to action and an arrow. A gooey SVG filter melts them into one chain with soft necks between the pills. Set goo to false for the same shape without the filter. The menus are native details/summary.

- position is sticky by default. Set it to fixed to lay the header over the top of the page, or to static to let it scroll away.
- The block renders its own gooey filter with a unique id, so you do not have to place the Gooey component on the page yourself.
- glide moves the filled pill to the link under the pointer or with keyboard focus and back to the current page when you leave. Without JavaScript the current link keeps its own fill.
- merge starts with the pills apart and joins them over the first 200px of scrolling. With reduced motion they stay joined.
- The phone menu is a native details element. Pick its icon with icon; menuLabel is what screen readers hear.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-chain.json`

### Split (`header-split`)

A full-width header with the links on the left, the name in the middle and a text link plus a rounded button on the right. A thin line draws under a link as you point at it, and the phone menu is centered under the name.

- position is sticky by default. Set it to fixed to lay the header over the top of the page, or to static to let it scroll away.
- A sticky header only holds while its parent is on screen, so place it directly in the page wrapper.
- The name sits in the middle column, which grows with it. Long names leave less room for the links.
- The phone menu is a native details element. Pick its icon with icon; menuLabel is what screen readers hear.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-split.json`

### Shrink (`header-shrink`)

A sticky header that starts tall and transparent and shrinks to a compact bar with background and shadow over the first stretch of scrolling. Built on Page Scroll; mobile menu without JavaScript.

- position is sticky by default. Set it to fixed to lay the header over the top of the page.
- range sets how far you scroll before the header reaches its compact size. The default is 240px.
- Height, logo, background, border and shadow all follow one Page Scroll value, so they always change together.
- The phone menu is a native details element. Pick its icon with icon; menuLabel is what screen readers hear.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-shrink.json`

### Auto-hide (`header-autohide`)

A sticky header that hides while you scroll down past a threshold and returns when you scroll up or tab into it. CSS scroll-state queries read the scroll direction; a short script takes over in browsers without them.

- position is sticky by default. Set it to fixed to lay the header over the top of the page.
- The header only hides after you scroll past threshold, 800px by default, and comes back as soon as you scroll up.
- It also comes back while a link inside it has keyboard focus or the menu is open.
- Chrome 133 to 143 know scroll-state but not the scroll direction, so there the header simply stays visible.
- The phone menu is a native details element. Pick its icon with icon; menuLabel is what screen readers hear.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-autohide.json`

### Bottom bar (`header-bottom`)

A header whose links become a tab bar with icons at the bottom of the screen on phones, and a normal text navigation on wide screens. Marks the current page. No JavaScript.

- position is sticky by default. Set it to fixed to lay the header over the top of the page, or to static to let it scroll away.
- On phones the links sit in a fixed bar at the bottom. Give the page bottom padding so the bar does not cover the last content.
- Mark the page you are on with current: true on its link. That tab is highlighted and gets aria-current="page".

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-bottom.json`

### Mega menu (`header-mega`)

A bar whose menu items share one panel. When you move from item to item, the panel glides along and changes its size to fit the next set of links. On phones the items become a list that folds open.

- Opens on hover and on click. A click keeps the panel open; Escape, a click outside or tabbing out closes it.
- An item with links gets a panel, an item with only an href is a plain link. More than three links go into two columns.
- The phone menu is a native details element. Pick its icon with icon; menuLabel is what screen readers hear.

JavaScript: required. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-mega.json`

### Side drawer (`header-drawer`)

A slim bar whose menu slides in from the left or the right as a narrow panel, with links in your heading font. Built on a native dialog that opens without JavaScript; the page behind it dims and stops scrolling.

- position is sticky by default. Set it to fixed to lay the header over the top of the page, or to static to let it scroll away.
- side opens the panel from the left or the right. The page behind dims and stops scrolling while it is open.
- The menu is a modal dialog, so focus moves into it and returns to the menu button when it closes.
- Pick the menu icon with icon. It turns into an X when the menu is open.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-drawer.json`

### Push-down (`header-push`)

A dark bar whose menu opens into columns of grouped links and pushes the page down as it opens. Built on details and summary, animated with grid rows, so it needs no JavaScript to open.

- position is sticky by default. Set it to fixed to lay the header over the top of the page, or to static to let it scroll away.
- The menu is a details element in the page flow, so the content below moves down as it opens instead of being covered.
- The open animation runs on grid rows, which also works outside Chromium.
- Pick the menu icon with icon. It turns into an X when the menu is open.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-push.json`

## Bold

### Bold (`header-bold`)

A solid, high-contrast header. A block in the page color glides through the full height of the bar to the link under the pointer, and on phones the menu unfolds with large links in your heading font.

- position is sticky by default. Set it to fixed to lay the header over the top of the page, or to static to let it scroll away.
- A sticky header only holds while its parent is on screen, so place it directly in the page wrapper.
- The phone menu is a native details element. Pick its icon with icon; menuLabel is what screen readers hear.
- Pass current with the href of the page you are on. That link is marked and gets aria-current="page".

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-bold.json`

### Reveal (`header-reveal`)

A full-screen opener with one mark that reveals large navigation links when clicked, while the page below pulls in on hover. Built on details and summary; a small script adds closing with Escape or an outside click. Pass children for your own hero content.

- The header is sticky. Set position to static to let it scroll away with the page.
- The opener is a details element. The smooth open uses interpolate-size, so browsers without it open the menu at once.
- Pass children to replace the built-in hero below the opener.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-reveal.json`

### Curve (`header-curve`)

A slim bar with a menu button that opens a full-screen menu. The panel drops in from the top with a round lower edge that flattens as it lands. Built on a native dialog that opens without JavaScript; long menus scroll inside the panel.

- position is sticky by default. Set it to fixed to lay the header over the top of the page, or to static to let it scroll away.
- The menu is a modal dialog opened through invoker commands. The script only adds the scroll lock, closing after a link click and a fallback for browsers without invoker commands.
- Long menus scroll inside the panel, not the page behind it.
- Pick the menu icon with icon. It turns into an X when the menu is open.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-curve.json`

### Layers (`header-layers`)

A slim bar whose menu drops from the top in three layers: two colored sheets, then the menu on top of them. Built on a native dialog that opens without JavaScript; the page behind it dims and stops scrolling.

- Set --layer-1 and --layer-2 on the header to pick the colors of the two sheets. Without them both come from your primary color.
- position is sticky by default. Set it to fixed to lay the header over the top of the page, or to static to let it scroll away.
- The menu is as tall as its content. A long list of links scrolls inside it, not the page behind it.
- Pick the menu icon with icon. It turns into an X when the menu is open.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-layers.json`

## Playful

### Morph (`header-morph`)

A floating pill that grows into the menu panel when clicked, at the top, at the bottom or in the top right corner. Built on the Popover API, so it opens and closes without JavaScript; the panel scrolls when it is taller than the window.

- The menu is a popover, so Escape and a click outside close it natively. The page behind stays visible.
- position puts the pill at the top, at the bottom or in the top right corner; the panel grows out of that spot.
- Set images and give links an image to show a picture beside the link you hover, on wider screens only.
- Pick the menu icon with icon. It turns into an X when the menu is open.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-morph.json`

### Page drop (`header-drop`)

A page wrapper whose menu button shrinks the page and lets it sink while tall colored category cards drop in from the top. Built on a native dialog that opens without JavaScript; the page scroll is locked while it is open.

- The header is sticky. Set position to static to let it scroll away with the page.
- The block wraps your page: pass it as children, because the page itself shrinks and sinks when the menu opens.
- A click on the shrunken page closes the menu again. Without JavaScript the page shrinks around its top instead of where you are.
- Set --drop-card-1 to --drop-card-4 on the block to change the card colors. The text on the cards stays white, so pick dark colors. A fifth card starts again with the first color.
- Pick the menu icon with icon. It turns into an X when the menu is open.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-drop.json`

### Page slide (`header-slide`)

A page wrapper whose menu button slides the page to the side and uncovers a dark menu underneath, with a picture that changes as you hover the links. Built on a native dialog that opens without JavaScript; the page scroll is locked while it is open.

- The header is sticky. Set position to static to let it scroll away with the page.
- The block wraps your page: pass it as children, because the page slides aside to uncover the menu.
- The picture swap on hover is CSS only and starts on large screens; smaller screens show the links alone.
- side sets which way the page slides. A click on the visible page edge closes the menu.
- Set --slide-menu on the block to change the color of the menu. The text on it stays white, so pick a dark color.
- Pick the menu icon with icon. It turns into an X when the menu is open.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/header-slide.json`
