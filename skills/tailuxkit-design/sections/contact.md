# Contact sections

How to reach you: forms, a form written as a sentence, contact cards, offices, a booking form, a big email address and the people to write to.

Split is the default form with details beside it. Cards, People and Offices sort contact by channel, person or place; Booking schedules a call, Mail is enough when an email address will do, and FAQ answers common questions before someone writes.

All variants with live previews: https://tailuxkit.com/blocks/contact

## Calm

### Split (`contact-split`)

Heading and contact details as a quiet list on one side, with email and phone as links, and a native form with visible labels on the other. No JavaScript.

- The form is native with visible labels and works without JavaScript. Set action and method for your endpoint.
- Email and phone in details become mailto and tel links.
- errors takes one message per field name and marks the field invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-split.json`

### Cards (`contact-cards`)

One speech bubble per contact channel with the question a visitor might have, and below it who answers, with the address as a link. On hover the bubble fills with the primary color from its tail. No JavaScript.

- Write description as something a visitor would say, because it stands in the speech bubble.
- The link covers the whole channel, so the bubble is clickable too.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-cards.json`

### Offices (`contact-offices`)

One row per location with city, address, opening hours, the current local time, and phone and email as links, marked up with address.

- Each office is marked up with address, and phone and email become tel and mailto links.
- timeZone takes a name such as Europe/Oslo and shows the current time there. Leave it out to hide the time.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-offices.json`

### Booking (`contact-booking`)

A native form to book a call: a week as a calendar grid where each free time is one tap, taken times are crossed out and the chosen slot slides to its new place, with an email field below and a short pitch beside it. Radio buttons, no JavaScript.

- Every slot is a radio button in one required group called slot, and its value is the day and the time, such as 2027-03-09T10:30. List booked times in taken; checking real availability on submit is up to your backend.
- value preselects a slot. Pass an empty string to start without one, and the browser asks for a time before the form is sent.
- The slide uses CSS anchor positioning. In browsers without anchor-scope the chosen slot is filled in place.
- errors takes one message per field name and marks the field invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-booking.json`

### Next steps (`contact-next`)

A native contact form next to the steps that follow after you send it. Once every field is filled in, a line runs down the steps. No JavaScript.

- The steps are an ordered list; line and dots are decoration.
- The line reacts to form:valid, so it follows the same rules as the browser check before sending.
- errors takes one message per field name and marks the field invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-next.json`

### People (`contact-people`)

One portrait per person to contact, with what they handle, what to ask them about, and their email and phone as links. Without a photo it shows initials. No JavaScript.

- Email and phone are mailto and tel links; spaces are removed from the phone number in the link but kept in the text.
- Without photo each person gets their initials on a flat grey area.
- role is the heading of each entry, because visitors look for a topic before a name.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-people.json`

### FAQ (`contact-faq`)

The questions people ask most, followed by a contact form for everything that is not on the list. The questions open and close with native details elements. No JavaScript.

- The form posts to action with name, email and message fields; method defaults to post. Labels are real label elements.
- The answers open with a height transition where the browser supports interpolate-size and simply appear elsewhere.
- errors takes one message per field name and marks the field invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-faq.json`

## Bold

### Mail (`contact-mail`)

The email address as one huge link that fills the width at any length, with a line that draws in under it on hover, and below it a note, the phone number and social links. No form, no JavaScript.

- The font size follows from the number of characters and the width of the block. A long address in a very wide font may break onto a second line.
- The line draws in with a transition and appears at once with reduced motion.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-mail.json`

## Playful

### Sentence (`contact-sentence`)

A contact form written as one sentence: name, company and email fill gaps in the text, and the topic is a row of chips with a surface that slides to the chosen one. A native form with contact details below it.

- The gaps in the sentence are real form fields with their own labels, so screen readers announce each one.
- The topic chips are radio buttons; topics sets the choices. The slide uses CSS anchor positioning, and without anchor-scope the chosen chip is filled in place.
- errors takes one message per field name and marks the field invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-sentence.json`

### Map (`contact-map`)

A drawn map with a pin beside the address, opening hours, a phone number and a link for directions. The way to the pin draws itself as you scroll. The map is plain SVG, no map service and no JavaScript.

- The map is a decorative drawing, not your real surroundings, and hidden from screen readers; the address, hours and links carry the information. It loads nothing from a map provider, so directions should link to the map service of your choice.
- The way draws with a scroll-driven animation. Without support, or with reduced motion, it is there from the start.
- Hours are a description list with days and times. phone becomes a tel: link.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/contact-map.json`
