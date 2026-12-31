# Blog sections

Article teasers: cards, a featured article, lists, large headlines, a topic filter, a series, a sideways rail and a magazine front.

Cards is the default and Featured leads with one article. List and Headlines are text first, Filter helps with many topics, Series and Timeline keep an order, and Rail fits the end of an article.

All variants with live previews: https://tailuxkit.com/blocks/blog

## Calm

### Cards (`blog-cards`)

A grid of article cards with picture, category, date, title, excerpt and author. The whole card is clickable through one link on the title.

- Each card is clickable through one stretched link on the title, so keep other links out of the card.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/blog-cards.json`

### Featured (`blog-featured`)

One featured article with a large picture and excerpt beside a short list of recent articles. Each item is clickable through one link on its title.

- The featured article and each recent one are clickable through one link on their title.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/blog-featured.json`

### List (`blog-list`)

A plain article list with the date in its own column, category, title and excerpt. Each row is one link on the title. No JavaScript.

- Each row is one link on the title, and the date is a time element. From the sm breakpoint the date sits in its own column.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/blog-list.json`

### Filter (`blog-filter`)

Article cards with a segmented topic filter above them, built from the categories of the posts. When you pick a topic, the cards that stay glide to their new places. The filter works without JavaScript.

- The topics come from the category of each post, in the order they first appear, after All. At most seven topics are used.
- The filter is a group of radio buttons, so arrow keys move between topics.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/blog-filter.json`

### Series (`blog-series`)

A multi-part series: the title and a progress line on one side, the numbered parts on a vertical line on the other. Parts without a link show when they come out. No JavaScript.

- A part with href counts as published and becomes a link; a part without one shows its status and stays plain text.
- The intro column is sticky from the lg breakpoint, so it stays in view while the parts scroll past.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/blog-series.json`

### Timeline (`blog-timeline`)

Articles grouped by month along a vertical line, each with its date, reading time and title. The month stays beside its articles as you scroll. No JavaScript.

- Months are an ordered list with an h3 each; articles are links inside a nested list. The month label is sticky from sm.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/blog-timeline.json`

### Quote (`blog-quote`)

One article introduced by a large quote from it, with the person quoted, the article title as a link and a tall picture beside it. No JavaScript.

- The article title links and its link covers the quote as well. Pass media for the picture; without it the block shows a flat gray placeholder.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/blog-quote.json`

### Rail (`blog-rail`)

A row of article cards that runs to the edge of the screen, for the end of an article or a crowded home page. Grab it with the mouse, swipe it or use the arrow buttons; it comes to rest on a card.

- The arrow buttons sit beside the heading from the sm breakpoint up. On phones the row is swiped.
- A click on a card opens it; pulling the row over a card does not.
- Without image each card shows a flat gray picture field.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/blog-rail.json`

### Video (`blog-video`)

A large video with its title and summary beside a list of more clips, like the video section of a news site. Picking a clip plays it in the large player.

- It uses the native video element with its own controls. Nothing loads before someone presses play or picks a clip.
- clips take src, poster and captions. captions is a path to a WebVTT file; set captionsLang and captionsLabel to match.
- Without src the large picture links to href, for videos that live on another page.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/blog-video.json`

## Bold

### Headlines (`blog-headlines`)

Article titles as a plain list, each with category, date and reading time, and a round arrow that fills on hover while the other rows step back. No pictures, no JavaScript.

- The list is an ordered list, so screen readers announce the position of each article.
- Each row is one stretched link on the title. The arrow circle is hidden below the sm breakpoint.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/blog-headlines.json`

### Mosaic (`blog-mosaic`)

One large lead story and four small ones in tiles of different colors, two rows of four on wide screens. Only the lead takes a picture. No JavaScript.

- Only the first post can carry an image; it sits behind the text with a dark gradient so the white title stays readable.
- The small tiles cycle through muted, primary, card and foreground surfaces.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/blog-mosaic.json`
