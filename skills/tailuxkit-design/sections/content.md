# Content sections

Sections that are about the words: an article with notes in the margin, a newspaper page, an interview, a letter, a how-to, code explained line by line, code beside its result, a quote, key facts and a changelog.

For pages where the text is the point. Article holds a long read, Newspaper a short story, Text and picture or Round picture a few paragraphs, and Facts sums it up. Interview and Quote mark let somebody else speak, and Letter speaks for you. How-to leads through a task. Walkthrough, Code and result and Files explain code to developers, and Changelog lists releases.

All variants with live previews: https://tailuxkit.com/blocks/content

## Calm

### Article (`content-article`)

A long text that is pleasant to read: a large first letter, a table of contents that follows along, notes in the margin and a small square that marks the end.

- Separate paragraphs with an empty line. For HTML from a CMS or Markdown, pass it as children: it is styled by rich-text and replaces the sections.
- Each note is anchored to the first paragraph of its section. On narrow screens the number opens it under the line.
- The table of contents appears from two sections on and sticks below 6rem, so a sticky header has room.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/content-article.json`

### Newspaper (`content-columns`)

A text set like a newspaper page: a masthead, a large headline and columns with thin lines between them. The picture and a quote sit inside the columns.

- The browser splits the text into one, two or three columns by the width of the page.
- Columns are for short texts. In a long one people have to scroll back up for every column, so use Article there.
- Long words are hyphenated in the language of the page. Set lang on the html element.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/content-columns.json`

### Interview (`content-interview`)

A conversation to read: a portrait, questions on the left and answers on the right. Each question stays in place until its answer ends.

- highlight is a sentence from the answer, word for word. It is set large at the place where it was said, so nothing is repeated.
- An empty line starts a new paragraph in an answer.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/content-interview.json`

### How-to (`content-guide`)

Instructions people follow with dirty hands: what to have ready, how long it takes, and steps to tick off. A line grows from step to step.

- done holds the numbers of the finished steps, counted from 0. Bind it to save them.
- Give a step a hint for the mistake most people make there.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/content-guide.json`

### Text and picture (`content-picture`)

A tall picture that stays beside the text while you read, with its caption cut into the corner, and a few figures below the text.

- side puts the picture on the left or the right. On phones it always comes first.
- The caption takes the background color of the page. On a colored section, set --background there.
- Without image the frame is flat gray.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/content-picture.json`

### Letter (`content-letter`)

A personal letter on a sheet of paper, for a note from the founders, an apology or a thank you.

- Put your real signature into the signature snippet, as an SVG or a picture with an alt text.
- Write it like a letter to one person. Lists and buttons look wrong on the paper.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/content-letter.json`

### Facts (`content-facts`)

The short version of a long text: one clear sentence on the left, and the facts behind it on the right.

- The block is an aside with a heading, so it can stand between the sections of an article.
- Leave out detail, source or link and their space closes up.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/content-facts.json`

## Bold

### Round picture (`content-wrap`)

Two columns of text that bend around a round picture in the middle.

- start is the left column and end the right one. Give both about the same length, and enough lines to reach below the picture.
- Pictures with their subject in the middle work best, because the corners are cut off.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/content-wrap.json`

### Quote mark (`content-quote`)

One large quote beside a picture that is cut into the shape of a quotation mark.

- The picture is clipped by an SVG path, so nothing outside the mark can be seen. Pictures with their subject in the middle work best.
- Without image the mark is flat gray.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/content-quote.json`

## Technical

### Walkthrough (`content-walkthrough`)

Code that explains itself: the file stays in place while the steps scroll past, and a band glides to the lines each step talks about.

- lines takes a number or a range such as 2-5, counted from 1.
- Import the file with ?shiki to get real syntax colors, made while you build. A plain string works too and is shown in one color.
- Long files scroll inside their frame, and the lines of the current step are moved to its middle.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/content-walkthrough.json`

### Code and result (`content-result`)

Code and what it turns into, on top of each other in one window. Drag the line between them.

- Import the file with ?shiki to get real syntax colors, made while you build. A plain string works too and is shown in one color.
- The result is a snippet or a picture. Code is only shown and never run.
- The slider lies over both halves, so buttons inside the result cannot be clicked.
- The frame is as tall as the code. Keep lines short: on phones long lines are cut off at the edge.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/content-result.json`

### Files (`content-files`)

A small project to look through: pick a file on the left, and read on the right what it does and what is in it.

- Import the file with ?shiki to get real syntax colors, made while you build. A plain string works too and is shown in one color.
- path sorts files into folders. Keep files of one folder next to each other in the list.
- The window is as tall as the longest file, so the page does not jump when you change files.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/content-files.json`

### Changelog (`content-changelog`)

Releases as a list that stays short: the latest one is open, older ones unfold. Every change says whether it is new, better or fixed.

- Each release is a native details element, so the search of the browser finds text in closed ones where that is supported.
- The first release in the list is the open one, so pass the newest first.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/content-changelog.json`
