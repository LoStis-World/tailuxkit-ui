# Product sections

Products up close: labelled parts and color swatches, grids and listings, finishes, specs side by side, a bundle and the top of a product page.

A launch uses Showcase or Split, a catalogue Grid or Listings, and a product page Details with Reviews below. Specs compares products line by line; Bundle and Extras add to a purchase.

All variants with live previews: https://tailuxkit.com/blocks/product

## Calm

### Showcase (`product-showcase`)

A centered product launch: badge, name, buttons and rating above the product, labeled parts through Hotspots, color swatches that swap the picture with CSS, and the price. Ships with a drawn placeholder product.

- The color swatches are radio buttons that swap the picture with CSS, so they work without JavaScript.
- The labeled parts come from Hotspots. Give each color an image or pass a media snippet; without either the block draws a placeholder product. Each picture gets the product and color name as alt text.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/product-showcase.json`

### Split (`product-split`)

Text, specs, color swatches and price beside the product with labeled parts. The swatches swap the picture with radio buttons and CSS.

- The color swatches are radio buttons that swap the picture with CSS, without JavaScript.
- The labeled parts come from Hotspots and sit on the picture.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/product-split.json`

### Grid (`product-grid`)

A grid of product cards with picture, price, color dots and an optional tag. Each card is clickable through one link on the name. No JavaScript.

- Each card is clickable through one stretched link on the product name, so keep other links out of the card.
- The color dots are hidden from screen readers, which hear the number of colors instead.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/product-grid.json`

### Listings (`product-listings`)

A heading with a segmented filter on the right and a grid of listing cards below: a picture with an optional tag, the name as a link over the whole card, a detail line and the price. When you pick a category, the cards that stay glide to their new places. A button below links to the full list.

- Give each listing a category that matches the value of a filter. The filter with the value all shows every card. Up to eight filters.
- value is bindable, so you can read or set the chosen filter from outside.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/product-listings.json`

### Colors (`product-colors`)

One product in three colors: a large swatch per finish with its name, a sentence and a link. Your own pictures go in through the media snippet.

- Pass a media snippet to put your own picture in each swatch. It gets the item and its index.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/product-colors.json`

### Bundle (`product-bundle`)

Products that belong together joined by plus signs, with a summary of the separate price, the bundle price and the saving, and one button for all of them. No JavaScript.

- The separate total and the saving are added up from the item prices; the bundle price is a prop.
- The plus signs sit inside the items and are hidden from screen readers, so the list counts only the products.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/product-bundle.json`

### Extras (`product-extras`)

Delivery options and extras as choice cards beside a summary whose total follows the selection. A native form, added up with CSS counters.

- CSS counters add up the total, so prices have to be whole numbers and the sum shows no thousands separator.
- The total is only shown, not sent. Work out the real price on the server from the submitted values.
- To send the form yourself, pass onsubmit and processing.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/product-extras.json`

### Details (`product-details`)

A product page section: a large picture that stays in view, name, price, description and an add-to-cart button, then materials, size, shipping and care as an accordion. No JavaScript.

- The accordion uses details elements that share a name, so opening one closes the others in browsers that support it; older ones simply let several stay open.
- The picture is sticky from the md breakpoint while the text column scrolls.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/product-details.json`

### Reviews (`product-reviews`)

An average rating with stars and a bar per star level, next to a list of reviews with name, date, variant, stars, title and text. No JavaScript.

- distribution holds the share in percent for 5 down to 1 stars. Stars are hidden from screen readers; ratingLabel ({rating} out of 5 stars) is read instead.
- The block shows the reviews you pass. Loading, sorting and writing reviews are up to your app; all links to the full list.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/product-reviews.json`

## Playful

### Sizes (`product-sizes`)

Pick a size and the product grows or shrinks beside the buttons, with the measurements and price for that size below. A drawn lamp stands in until you pass your own picture as `media`. Radio buttons in a form and CSS, no JavaScript.

- Up to four sizes; the middle one is picked at the start. scale sets how big the drawing is for each size, from 0 to 1.
- The sizes are a radio group in a form that posts name (size) to action, so the choice reaches your cart without JavaScript.
- The drawing is decoration. Only the measurements of the picked size are shown and read; screen readers do not announce the change, so keep the price in the panel.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/product-sizes.json`

## Technical

### Specs (`product-specs`)

Products side by side on joined surfaces with picture, price and the same list of specs in the same order, so they can be compared line by line. No JavaScript.

- labels sets the spec names once; each product passes its values in the same order. A missing value shows a dash.
- Each product has its own link whose text names the product for screen readers.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/product-specs.json`
