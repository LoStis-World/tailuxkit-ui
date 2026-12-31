# FAQ sections

Questions and answers: an accordion, columns, topics, chat bubbles, an index beside the answers, cards, large rows and a search field.

An accordion (Centered or Split) is the default. When there are few questions, Columns or Rows show every answer at once. Many questions need Topics or Tabs, long answers an Index, and terms a Glossary. Search filters a long list as you type.

All variants with live previews: https://tailuxkit.com/blocks/faq

## Calm

### Centered (`faq-centered`)

A large centered heading above large centered questions. One answer is open at a time, starting with the first, and the other questions fade to a quieter color. Built on the Accordion, so answers open without JavaScript.

- Built on the Accordion, so answers open and close without JavaScript.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-centered.json`

### Split (`faq-split`)

Large heading and a contact link that stay in view on the left, the questions on the right. The open answer sits on a raised card, the others are plain rows. Opens without JavaScript.

- One answer is open at a time, starting with the first. It opens without JavaScript.
- contact adds a link under the heading for questions the list does not answer.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-split.json`

### Columns (`faq-columns`)

Questions and answers all visible in two columns like an open book, with a fine line between them, marked up as a description list. No JavaScript.

- All answers are visible at once. The list is a description list, so each answer is read together with its question.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-columns.json`

### Topics (`faq-topics`)

Questions grouped by topic. The topics are a list in large type on the left, the questions of the chosen one open in an Accordion on the right. Radio buttons and CSS, no JavaScript.

- The topic buttons are radio buttons, so arrow keys move between topics and the switch works without JavaScript.
- Each topic shows how many questions it holds. The questions inside open with the Accordion.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-topics.json`

### Index (`faq-index`)

A list of questions that stays beside the answers on wide screens. A marker follows the answer you are reading, and each question jumps to its answer. No JavaScript.

- The questions are anchor links to the answers, so every answer has its own address you can share.
- The index is a labelled nav that stays in place from the lg breakpoint. The marker uses CSS timeline-scope; browsers without it show the list without the marker.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-index.json`

### Cards (`faq-cards`)

Questions as tall cards in a grid. Opening one slides the question up and the answer takes its place. The last card is in your primary color and leads to a person. Native details elements, no JavaScript.

- Each card is a details element and opens without JavaScript. The grid aligns cards to the top, so an open card does not stretch its neighbours.
- Set contact to null to remove the closing card.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-cards.json`

### Tabs (`faq-tabs`)

Questions sorted into folders: the chosen topic tab joins the panel below it, with one topic open at a time. Tabs are radio buttons, answers are details elements. No JavaScript.

- The tabs are a radio group named by label, so arrow keys move between topics. They are not ARIA tabs, which would need JavaScript for the keyboard pattern.
- The answers open with a height transition where the browser supports interpolate-size and simply appear elsewhere.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-tabs.json`

### Glossary (`faq-glossary`)

Terms and short definitions sorted A to Z. A very large letter stays beside its terms while you read them, and a row of letters at the top jumps to each group. No JavaScript.

- Pass the terms in any order; the block sorts them and builds the letters from the first character of each term. Only letters that have terms get a link.
- Each group is a description list under an h3 with the letter. The letter row is a nav named by lettersLabel and sticks to the top of the screen while the section scrolls.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-glossary.json`

## Bold

### Rows (`faq-rows`)

A few questions set very large in rows, each with its answer beside it. The line above a question draws itself and the question darkens as you reach it. Marked up as a description list, no JavaScript.

- The questions are set large and always open, so the block suits a short list. For long lists use an accordion block.
- The scroll effect needs animation-timeline. Without it, or with reduced motion, the lines and questions are simply there.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-rows.json`

## Playful

### Chat (`faq-chat`)

Questions as chat bubbles: tap one and the answer appears below it as a reply from your support team, with a link to write to a person at the end. Native details elements, no JavaScript.

- Each question is a details element, so it opens and closes without JavaScript and several answers can be open at once.
- Screen readers hear the agent name before each answer; the initials in the avatar are hidden from them.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-chat.json`

## Technical

### Search (`faq-search`)

Questions with a large search field above them. The list narrows as you type, in questions and answers, and the matching words are marked.

- The search looks at questions and answers and wants every word to match. It runs in the browser on the items you pass.
- query is bindable, so you can fill the field from a link. The number of matches is announced to screen readers.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-search.json`
