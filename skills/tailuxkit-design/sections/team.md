# Team sections

The people behind the product: photo cards, a list, a founder quote, a roster, departments, open roles, time zones and a spotlight.

Grid fits a small team, List and Departments a large one, and Founder puts a founder's quote first. Hiring adds open roles. Roster and Names set the team in large type.

All variants with live previews: https://tailuxkit.com/blocks/team

## Calm

### Grid (`team-grid`)

Large portraits with name, role and one line about each person. On wide screens the middle column sits lower than its neighbors. Without a photo, the card shows initials on a soft color.

- Without a photo the card shows the initials of the name on a soft color.
- Photos are cropped to 4:5, and to a square on phones, so keep faces away from the edges.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/team-grid.json`

### List (`team-list`)

A heading beside a two-column list of round avatars, names and roles. The hiring link takes the last seat as an empty circle with a plus. Fits bigger teams.

- The compact two-column list fits larger teams. link adds the empty seat at the end; pass null to hide it.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/team-list.json`

### Founder (`team-founder`)

A founder portrait and quote joined on one surface, with overlapping avatars of the team and a link to the full team page. No JavaScript.

- The quote is a figure with a blockquote, so screen readers know who said it.
- The overlapping avatars carry each name as hidden text for screen readers.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/team-founder.json`

### Departments (`team-departments`)

The team grouped by department, joined on one surface: each part has its name, a sentence about what it owns and its people with portrait or initials. No JavaScript.

- The departments share the width equally from the md breakpoint, so two to four of them fit best.
- Long names and roles wrap inside their column.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/team-departments.json`

### Hiring (`team-hiring`)

A careers section: heading, a row of team avatars and a few figures on one side, the open roles as linked cards with team and place on the other. Color spreads from the arrow over the card you point at. No JavaScript.

- Each open role is one stretched link, so the whole card is clickable. The number next to the list title counts the roles.
- The figures are a description list with the label first in the markup; the avatars are decoration and hidden from screen readers.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/team-hiring.json`

### Spotlight (`team-spotlight`)

One person at a time in a large portrait with name, role, a short story and a few facts, and a row of small portraits to switch between people. The next portrait wipes in from the left. Radio buttons and CSS, no JavaScript.

- The small portraits are radio buttons with the name as hidden text, so arrow keys switch people and screen readers hear who is selected.
- Without a photo the portrait is a flat grey field. Pass photo for each person.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/team-spotlight.json`

## Bold

### Roster (`team-roster`)

Names as a list, each with a role. On wide screens the portrait of the name you point at or tab to rises over the one before it; without photos it shows initials. Pure CSS.

- The portrait swap is CSS only and starts at the lg breakpoint. Below it every row shows a small round portrait instead.
- Give a member an href to make the whole row a link; the link is what keyboard users tab to. The portraits are decoration and hidden from screen readers.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/team-roster.json`

### Names (`team-names`)

The team as credits: every name in one flowing line, each with a small role beside it and a slash between people. On phones every person gets a line. With a photo, a round portrait pops up above the name you point at. No JavaScript.

- It is a list, so screen readers announce the number of people. The slashes are generated content with empty alt text and are not read.
- photo is optional. With a mouse it pops up on hover, and on keyboard focus when the name is a link. On touch screens it sits small in front of the name. Names with href become links. Keep roles to a word or two so the line stays readable.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/team-names.json`

## Playful

### Faces (`team-faces`)

A wall of square portraits, black and white until you point at one; then it turns to color and the name and role slide up. A tile at the end links to the full team. No JavaScript.

- Names and roles are always in the page and always visible on touch screens; they are only hidden visually on devices that can hover. Portraits have empty alt because the name is right beside them.
- With href the name becomes a link that covers the tile and shows its caption on keyboard focus. Without a photo the tile shows initials on a soft color.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/team-faces.json`

## Technical

### Time zones (`team-timezones`)

A day chart for a team in several time zones: every city gets a bar with its working hours, converted to the time of the visitor. A line marks the current time and can be dragged to see who is at work.

- The places are sorted from east to west, so you can pass them in any order. Offsets can be fractions such as 5.5.
- Give a place a timeZone such as Europe/Lisbon to follow daylight saving time. The offset alone is a fixed number.
- All places share the same working hours, set with start and end.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/team-timezones.json`
