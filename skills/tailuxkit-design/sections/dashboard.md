# Dashboard sections

Parts of an app or admin area: a frame with a sidebar in five looks, metrics with trends, a chart with periods, busy hours, a table with bulk actions, activity, open tasks and an empty state.

Shell is the frame of the app; the other blocks go inside it. Put one Metrics block at the top, a Chart below it when the trend matters, and a Table for records. Activity and Open tasks fit side by side, Busy hours suits places with visitors, and every list needs an Empty state. Show only figures somebody acts on.

All variants with live previews: https://tailuxkit.com/blocks/dashboard

## Calm

### Activity (`dashboard-activity`)

What happened, by day. A line shows how far you have read, and several actions of the same kind fold into one entry.

- Mark new entries with unseen. The line appears after the last one.
- more holds further items of the same action. They open below the entry.
- Names and titles are shown as text, so entries written by users cannot add markup.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/dashboard-activity.json`

### Open tasks (`dashboard-tasks`)

Tasks with the time they take. The bar above is the whole list, each part as long as its task, and it fills as you tick things off.

- done holds the ids of finished tasks and can be bound. onchange tells you about each change, so you can save it.
- The groups appear in the order of the tasks.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/dashboard-tasks.json`

### Empty state (`dashboard-empty`)

A list that has nothing in it yet. The first row is the button that fills it, and pale rows below show what it will look like.

- Use the column names of the real list, so nothing jumps once the first entry is there.
- Use the actions snippet when the button has to open a dialog or send a form.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/dashboard-empty.json`

## Technical

### Shell (`dashboard-shell`)

The frame of an app, built on the shadcn sidebar. Five looks change how the sidebar sits and how the current page is marked, and on phones it becomes a menu.

- look is inset, floating, rail, joined or line. With joined the current link runs into the page with rounded corners, rail starts narrow, and floating lifts the sidebar off the edge.
- Set current on the item of the open page. In a single page app the marker glides to it, because the sidebar stays in place.
- icon takes the path of a 24 by 24 icon. Use the icon snippet for your own icon components.
- The block contains the h1 and the main element, so use it once per page and pass the page as children.
- Built on the shadcn sidebar, so Ctrl+B or Cmd+B opens and closes it, and its state is kept in the sidebar_state cookie. Read the cookie on the server and pass it as open.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/dashboard-shell.json`

### Metrics (`dashboard-metrics`)

One large figure with its curve and smaller ones beside it. Each shows the trend, the time before as a dotted line and the change in words.

- The first metric gets the large cell, so put the one that matters most first.
- Set good to down for figures that should fall, such as overdue items. It decides the color of the change, and the words say it as well.
- Every curve is scaled to its own values, so heights cannot be compared between metrics.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/dashboard-metrics.json`

### Chart (`dashboard-chart`)

A curve over a day, a week or a year. When the period changes, the line bends into its new shape. Every value can be read with the mouse, a finger or the arrow keys.

- The large number is the sum of all values in the period. Pass totals such as loans or visits, not averages.
- previous draws the time before as a dotted line. It needs as many values as the period itself.
- In browsers that cannot animate the path of a curve, the line changes at once.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/dashboard-chart.json`

### Busy hours (`dashboard-hours`)

The week as a grid of dots, one per hour. The bigger the dot, the more happens, and the busiest hour stands out.

- It is a real table: screen readers read the number in every cell, and the mouse shows it.
- 0 means closed and is left out of the quietest hour.
- Give every row as many values as there are hours.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/dashboard-hours.json`

### Table (`dashboard-table`)

A table for records: search, filter by status, sort by column and act on several rows at once. A click with Shift selects everything in between.

- An action only gets the selected rows that are visible. Rows hidden by the search or the filter stay out of it.
- onaction gives you the ids. Check on the server again that the person may change these records.
- Search and sorting work on the rows you pass. For large tables, load pages from the server and put the page links into the footer snippet.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/dashboard-table.json`
