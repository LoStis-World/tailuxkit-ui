# FAQ sections

Questions and answers: an accordion, columns, topics, chat bubbles, an index beside the answers, cards, large rows and a search field.

An accordion (Centered or Split) is the default. When there are few questions, Columns or Rows show every answer at once. Many questions need Topics or Tabs, long answers an Index, and terms a Glossary. Search filters a long list as you type.

All variants with live previews: https://tailuxkit.com/blocks/faq

## Calm

### Centered (`faq-centered`)

A centered heading above an accordion of questions and answers. Built on the Accordion, so answers open without JavaScript.

- Built on the Accordion, so answers open and close without JavaScript.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-centered.json`

### Split (`faq-split`)

Heading, description and a contact link on the left, the questions as separate accordion cards on the right. Opens without JavaScript.

- Each question is its own accordion card and opens without JavaScript.
- contact adds a link under the heading for questions the list does not answer.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-split.json`

### Columns (`faq-columns`)

Questions and answers all visible in two columns, marked up as a description list. No JavaScript.

- All answers are visible at once. The list is a description list, so each answer is read together with its question.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-columns.json`

### Topics (`faq-topics`)

Questions grouped by topic. A row of topic buttons switches the list below, and each question opens in an Accordion. Radio buttons and CSS, no JavaScript.

- The topic buttons are radio buttons, so arrow keys move between topics and the switch works without JavaScript.
- Each topic shows how many questions it holds. The questions inside open with the Accordion.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-topics.json`

### Index (`faq-index`)

A numbered list of questions that stays beside the answers on wide screens. Each question jumps to its answer, and the answer you jumped to is highlighted. No JavaScript.

- The questions are anchor links to the answers, so every answer has its own address you can share.
- The index is a labelled nav that stays in place from the lg breakpoint. The answer you jump to gets its heading in your primary color through :target.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-index.json`

### Cards (`faq-cards`)

Questions as numbered cards in a grid that open in place to show the answer, closed by a card in your primary color that leads to a person. Native details elements, no JavaScript.

- Each card is a details element and opens without JavaScript. The grid aligns cards to the top, so an open card does not stretch its neighbours.
- Set contact to null to remove the closing card.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-cards.json`

### Tabs (`faq-tabs`)

Questions sorted under topic tabs, with one topic open at a time and each answer opening on its own. Tabs are radio buttons, answers are details elements. No JavaScript.

- The tabs are a radio group named by label, so arrow keys move between topics. They are not ARIA tabs, which would need JavaScript for the keyboard pattern.
- The answers open with a height transition where the browser supports interpolate-size and simply appear elsewhere.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-tabs.json`

### Glossary (`faq-glossary`)

Terms and short definitions sorted A to Z and grouped by first letter, with a row of letters that stays at the top and jumps to each group. No JavaScript.

- Pass the terms in any order; the block sorts them and builds the letters from the first character of each term. Only letters that have terms get a link.
- Each group is a description list under an h3 with the letter. The letter row is a nav named by lettersLabel and sticks to the top of the screen while the section scrolls.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-glossary.json`

## Bold

### Rows (`faq-rows`)

A few questions set large in numbered rows, each with its answer beside it. Everything is visible, marked up as a description list. No JavaScript.

- The questions are set large and always open, so the block suits a short list. For long lists use an accordion block.
- The rows are a description list, so each answer is read together with its question. The numbers are hidden from screen readers.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-rows.json`

## Playful

### Chat (`faq-chat`)

Questions as chat bubbles: tap one and the answer appears below it as a reply from your support team, with a link to write to a person at the end. Native details elements, no JavaScript.

- Each question is a details element, so it opens and closes without JavaScript and several answers can be open at once.
- Screen readers hear the agent name before each answer; the initials in the avatar are hidden from them.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-chat.json`

## Technical

### Search (`faq-search`)

Questions with a large search field above them. The list narrows as you type, in questions and answers.

- The search looks at questions and answers and wants every word to match. It runs in the browser on the items you pass.
- query is bindable, so you can fill the field from a link. The number of matches is announced to screen readers.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/faq-search.json`
