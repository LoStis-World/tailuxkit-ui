# Newsletter sections

Sign-ups for a newsletter: next to a preview of the latest issue, as a small box between paragraphs of an article, or on top of the archive of past issues, as a postcard, or with topics to tick.

Pick by place: Inline sits between paragraphs of an article, Issue and Archive belong on the newsletter page, and Topics fits several lists to choose from.

All variants with live previews: https://tailuxkit.com/blocks/newsletter

## Calm

### Issue (`newsletter-issue`)

A sign-up next to the latest issue as a letter that rises out of an envelope while you scroll to it: number, date, title, a few topics and a link to read it. CSS only.

- The form is a native form with an email field, so it works without JavaScript. Set action, method and name for your newsletter service.
- Set issue to null to show the form alone. Without href the letter is not a link.
- error shows a message under the field and marks it invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.
- The letter moves where the browser supports animation-timeline and the visitor allows motion. Everywhere else it is out of the envelope from the start.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/newsletter-issue.json`

### Inline (`newsletter-inline`)

A small sign-up box to place between paragraphs of an article. It looks like an envelope, and its flap opens when the field has focus. It is an aside, so it reads as one to screen readers too.

- The title is a paragraph, not a heading, so the box does not break the heading order of the article around it.
- The open flap reaches above the box, so keep the margin around it.
- error shows a message under the field and marks it invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/newsletter-inline.json`

### Archive (`newsletter-archive`)

A newsletter landing page: name, a sign-up form and a numbered list of past issues with their dates. A surface marks the latest issue and glides to the one you point at. Each row is one link.

- Past issues are an ordered list. The whole row is clickable and gets a focus ring when its link has keyboard focus.
- Dates are time elements; pass datetime so machines can read them.
- error shows a message under the field and marks it invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/newsletter-archive.json`

### Topics (`newsletter-topics`)

A newsletter sign-up where people tick the topics they want, and a large number rolls on to show how many emails a month that makes. Checkbox cards and an email field in a native form.

- The topics arrive as topics[], which Laravel reads as an array. Change it with topicsName.
- Without a topic the browser stops the form and shows emptyLabel.
- error shows a message under the field and marks it invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/newsletter-topics.json`

## Playful

### Postcard (`newsletter-postcard`)

A newsletter sign-up as a postcard: a message on the left, a stamp, a postmark and the address line with the email field on the right. A native form, no JavaScript.

- The form is a native form with an email field, so it works without JavaScript. Set action, method and name for your newsletter service.
- Pass your own picture or icon in the stamp snippet. Stamp and postmark are decoration and hidden from screen readers.
- error shows a message under the field and marks it invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/newsletter-postcard.json`
