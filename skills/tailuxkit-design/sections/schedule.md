# Schedule sections

When things happen: opening hours that know whether you are open, a weekly timetable, the programme of an event and a year of seasons.

Pick by the data: opening hours (Hours), weekly classes (Week), the programme of an event (Program) or offers across the year (Season).

All variants with live previews: https://tailuxkit.com/blocks/schedule

## Technical

### Hours (`schedule-hours`)

Opening hours as a week of bars. Every day shows its times and where they sit in the day, today is highlighted with a marker at the current time, and a line says whether the place is open right now.

- Pass seven days starting with Monday. The current time is read in timeZone, so a visitor abroad sees whether you are open where you are.
- A day can have several spans, for example with a lunch break. A span that ends before it starts runs past midnight.
- Give an exception a from date, and a to date if it lasts longer. On those days the status shows its hours instead of open or closed.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/schedule-hours.json`

### Week (`schedule-week`)

A weekly timetable with a row per day and a filter for the kind of class. Classes that do not match fold away, and days without a match say so instead of staying blank.

- The filter is a native radio group and CSS, so it works without JavaScript and with the arrow keys.
- The filter covers the first six kinds. The kind is also written on every card, so the mark is not the only hint.
- The sessions of a day are sorted by time, so pass times with a leading zero.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/schedule-week.json`

### Program (`schedule-program`)

The program of an event with a column per room and the time running down the side. A session that lasts longer is taller, and one without a room spans every column. On phones it becomes one list in order of time.

- Columns and rows come from the sessions: every room gets a column, every start and end a line.
- Two sessions in the same room must not overlap, they would land on top of each other.
- Times need a leading zero, such as 09:00. They are sorted as text.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/schedule-program.json`

### Season (`schedule-season`)

Twelve months across the top and a bar for when each offer runs. The current month is marked and everything running now takes the accent color.

- Months are numbers from 1 to 12. An offer from 12 to 3 runs over the new year and gets two bars.
- The month comes from the clock of the visitor.
- The row of months sticks to the top of its container while you scroll. Give it a top offset if your header is sticky.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/schedule-season.json`
