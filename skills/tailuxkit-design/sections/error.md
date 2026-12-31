# Error page sections

What visitors see when something goes wrong: a centered message, text beside a picture, huge status codes, popular pages, maintenance, a single line, technical details, an offline page and four playful canvas variants.

Centered is the default. Links and Search help on a 404, Maintenance covers a 503, Log a 500 with details for support, Offline a lost connection and Moved an old address. Minimal fits inside an app layout. Particles, Contour, Morph and Scratch are for brands with a playful voice; they draw on a canvas and stay readable without JavaScript.

All variants with live previews: https://tailuxkit.com/blocks/error

## Calm

### Centered (`error-centered`)

The status code on flip-board tiles that drop in one after another, a large headline, a short description and two buttons, all centered. Texts and links are props; actions is a snippet.

- The block renders the page's only h1, so do not add another heading level one on an error page.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/error-centered.json`

### Split (`error-split`)

Status, headline, description and buttons on the left, a picture on the right. Without a media snippet it shows a grid of tiles; the one with the status code has slipped out of its place and slides back under the pointer. Texts and links are props; actions is a snippet.

- The block renders the page's only h1. Without a media snippet it shows a grid of tiles, which is decoration and hidden from screen readers.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/error-split.json`

### Links (`error-links`)

Headline and description, a search form that submits without JavaScript, and popular pages with short descriptions as joined tiles. Texts and links are props; actions is a snippet.

- The search is a GET form with role="search" and works without JavaScript. Set search.action to your search page.
- The block renders the page's only h1.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/error-links.json`

### Maintenance (`error-maintenance`)

A page for 503 and planned downtime on two joined surfaces: headline, description and a link to a status page on one, the expected time back set large on the other. Texts and links are props; actions is a snippet.

- The expected time back sits in a time element; back.datetime takes a duration such as PT30M.
- Set secondary to add a second button; it is empty by default.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/error-maintenance.json`

### Minimal (`error-minimal`)

Status code, a short headline and one line of text side by side, with a single text link back. For apps that keep their own layout. Texts and links are props; actions is a snippet.

- For apps that keep their own layout around the error. The block renders the page's only h1.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/error-minimal.json`

### Offline (`error-offline`)

A page for lost connections: a crossed-out signal icon, a reassuring line, a short list of things to check and a retry button. No JavaScript.

- Meant as the offline fallback page of a service worker; the block itself does not detect the connection.
- The retry link has an empty href by default, which reloads the current page.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/error-offline.json`

### Search (`error-search`)

A not-found page that leads with a search field, with a few suggested pages below it. The search is a plain GET form. No JavaScript.

- The form has role search and sends queryName (default q) to action. Point action at your search page.
- Suggestions are a list of links under their own label.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/error-search.json`

### Moved (`error-moved`)

A page for an address that has moved: the old path is struck out, the new one appears below it in your primary color, with a button that leads there. No JavaScript.

- This page does not redirect. Send a real 301 from the server where you can and use this for cases where you cannot, or as the body of the redirect response.
- from and to are shown in a description list; the button links to to.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/error-moved.json`

### Contour (`error-contour`)

The status code drawn as a contour map beside the headline, description and buttons. Texts and links are props; actions is a snippet.

- The status code is real text in front of the lines and hidden from screen readers, so the title has to say what went wrong.
- The lines rise once and then only move with the pointer. With reduced motion the finished map stands still. They take the primary color of your kit.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/error-contour.json`

## Bold

### Wordmark (`error-wordmark`)

The status code as huge type across the full width, with the headline, description and buttons in a row below it. Texts and links are props; actions is a snippet.

- The huge status code is hidden from screen readers, so the title has to say what went wrong.
- The block renders the page's only h1.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/error-wordmark.json`

### Particles (`error-particles`)

The status code as a large cloud of dots that scatters under the pointer and settles again, with the headline, description and buttons below it. Texts and links are props; actions is a snippet.

- The status code stays real text under the canvas but is hidden from screen readers, so the title has to say what went wrong.
- One gust passes through the numbers when they first come into view. After that the dots only move with the pointer. With reduced motion the code is plain text.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/error-particles.json`

## Playful

### Morph (`error-morph`)

The status code as a cloud of dots that turns into a house while the pointer rests on the home button or the button has focus. Texts and links are props; actions is a snippet.

- The morph follows hover and keyboard focus on the primary button. Touch screens have no hover, so there the numbers stay.
- When you pass actions, nothing triggers the morph and the numbers stay.
- With reduced motion the dots switch to the house without flying.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/error-morph.json`

### Scratch (`error-scratch`)

A scratch card with the way home under it, below the headline and description. A plain link under the card leads home without the game. Texts and links are props; prizeContent replaces what is under the card.

- Keep the fallback link: it is the way home without JavaScript, and the quick one for anyone who does not want to play.
- The card has its own button to reveal it without scratching, so it works with the keyboard (WCAG 2.5.7).

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/error-scratch.json`

## Technical

### Log (`error-log`)

A 500 page with a dark panel of technical details such as request ID and time, so people can quote them to support, plus buttons to retry or get help. No JavaScript.

- The details are a description list; each value can be selected with one click so it is easy to copy.
- The retry link has an empty href by default, which reloads the current page.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/error-log.json`
