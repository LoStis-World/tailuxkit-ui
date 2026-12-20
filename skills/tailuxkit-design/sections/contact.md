# Contact sections

How to reach you: forms, a form written as a sentence, contact cards, offices, a booking form, a big email address and the people to write to.

Split is the default form with details beside it. Cards, People and Offices sort contact by channel, person or place; Booking schedules a call, Mail is enough when an email address will do, and FAQ answers common questions before someone writes.

All variants with live previews: https://tailuxkit.com/blocks/contact

## Calm

### Split (`contact-split`)

Heading and contact details on one side, with email and phone as links, and a native form with visible labels on the other. No JavaScript.

- The form is native with visible labels and works without JavaScript. Set action and method for your endpoint.
- Email and phone in details become mailto and tel links.
- errors takes one message per field name and marks the field invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-split.json`

### Cards (`contact-cards`)

A centered heading above one card per contact channel, such as sales, support and press, each with a short note and a link.

- Each channel is its own card with a note and a link, so pass one entry per team you want to reach.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-cards.json`

### Offices (`contact-offices`)

Locations side by side with address, opening hours, phone and email as links, marked up with address. No JavaScript.

- Each office is marked up with address, and phone and email become tel and mailto links.
- Offices sit side by side on wide screens and stack on phones.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-offices.json`

### Booking (`contact-booking`)

A native form to book a call: days as calendar tiles, times as chips and an email field, beside a short pitch with a few facts. Radio buttons, no JavaScript.

- Days and times are required radio groups, so the browser asks for both before the form is sent. The form only sends the choice; checking real availability is up to your backend.
- Each group is a fieldset with a visible legend, and the chosen tile is filled with the primary color.
- errors takes one message per field name and marks the field invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-booking.json`

### Next steps (`contact-next`)

A native contact form joined to a panel that lists what happens after you send it, as numbered steps. No JavaScript.

- The steps are an ordered list; the number circles are decoration and hidden from screen readers.
- Form and steps share one rounded frame, side by side from the lg breakpoint and stacked below it.
- errors takes one message per field name and marks the field invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-next.json`

### People (`contact-people`)

One card per person to contact, with portrait or initials, role, what to ask them about, and their email and phone as links. No JavaScript.

- Email and phone are mailto and tel links; spaces are removed from the phone number in the link but kept in the text.
- Without photo each card shows the initials of the name on a flat grey circle.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-people.json`

### FAQ (`contact-faq`)

A contact form next to the questions people ask most, so they can find the answer before they write. The questions open and close with native details elements. No JavaScript.

- The form posts to action with name, email and message fields; method defaults to post. Labels are real label elements.
- The answers open with a height transition where the browser supports interpolate-size and simply appear elsewhere.
- errors takes one message per field name and marks the field invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-faq.json`

## Bold

### Mail (`contact-mail`)

The email address as one huge link with an underline that draws in on hover, and a line below with a note, the phone number and social links. No form, no JavaScript.

- A long address may break at any character, but only when it does not fit on one line.
- The underline grows with a background-size transition and appears at once with reduced motion.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-mail.json`

## Playful

### Sentence (`contact-sentence`)

A contact form written as one sentence: name, company and email fill gaps in the text, the topic is a row of chips. A native form with contact details beside it.

- The gaps in the sentence are real form fields with their own hidden labels, so screen readers announce each one.
- The topic chips are radio buttons; topics sets the choices.
- errors takes one message per field name and marks the field invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-sentence.json`

### Map (`contact-map`)

A drawn map with a pin next to the address, opening hours, a phone number and a link for directions. The map is plain CSS, no map service and no JavaScript.

- The map is decoration and hidden from screen readers; the address, hours and links carry the information. It loads nothing from a map provider, so directions should link to the map service of your choice.
- Hours are a description list with days and times. phone becomes a tel: link.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-map.json`
