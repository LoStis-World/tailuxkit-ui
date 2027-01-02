# Comments sections

Discussions on curved lines or as piles of cards, notes beside a text, a wall for short messages, letters, a drawer next to an article, and a question with its solution.

Thread is the default and the one for long discussions. Stack suits short answers below a post or a product, because replies stay folded until somebody wants them. Margin is for people who work on a text together. Wall collects short messages for an occasion and Letters long ones worth reading; neither is for discussions. Drawer keeps comments next to an article without taking space from it. Answer is for help and support, where one reply solves the question. All of them need a server that stores and checks what is sent.

All variants with live previews: https://tailuxkit.com/blocks/comments

## Calm

### Thread (`comments-thread`)

Replies hang on curved lines that run from avatar to avatar. Point at a reply and the path back to the first comment lights up. Every branch folds away.

- onsend gets the text and the comment it answers, or null. Save it there and return the saved comment. When it throws, the text stays in the field with a message.
- The comment with the most votes is highlighted. Pass its id to highlight to pick one yourself, or false for none.
- After three levels, deeper replies stay at the same depth and name the person they answer. levels changes that.
- Text is printed as plain text. For formatted comments, pass a body snippet and only print HTML your server has cleaned.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comments-thread.json`

### Margin (`comments-margin`)

Comments beside the passage they are about. Point at one and both light up. On narrow screens a comment opens below its paragraph.

- quote has to match the words in the text exactly. A comment whose words are gone moves below the last paragraph.
- onsend and onresolve report replies and resolved comments. Save them there.
- Selecting text to start a new comment is not included.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comments-margin.json`

### Letters (`comments-letters`)

Comments set like letters to a magazine, without cards. The name stays beside its text while you read and the next one takes its place.

- Made for long texts. With one or two lines per comment the names have no room to stay.
- Set --letters-top to the height of a sticky header, so the names stop below it.
- Readers cannot reply. Replies you pass in, such as an answer from the editors, stand below the letter.
- New letters go to the end, above the field.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comments-letters.json`

### Drawer (`comments-drawer`)

A slim bar below the article with the latest comment. It opens a panel at the side, or from the bottom on phones, and the article stays readable next to it.

- Put the article inside the block. The bar then stays at the bottom of the screen while somebody reads it.
- The bar shows the first comment of the list, so pass the newest one first.
- On wide screens the article moves aside for the panel. aside={false} turns that off, for pages where the article is not centered.
- The panel is a native popover: Escape or a click outside closes it.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comments-drawer.json`

### Answer (`comments-answer`)

A question and its answers. The one that solved it moves up and joins the question as one card.

- canAccept shows the button that picks the solution. Pass true only for the person who asked, and check it on the server as well.
- accepted holds the id of the solution or null and can be bound. onaccept gets the answer, or null when it is undone.
- Answers keep the order you pass. Sort them by votes on the server if you want that.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comments-answer.json`

## Playful

### Stack (`comments-stack`)

Replies lie under their comment like a pile of cards, with only the edges showing. A click deals them out.

- onsend gets the text and the comment it answers, or null. Save it there and return the saved comment. When it throws, the text stays in the field with a message.
- The comment with the most votes is highlighted. Pass its id to highlight to pick one yourself, or false for none.
- Replies to replies are shown in one row, so it suits short answers. For long discussions use Thread.
- open holds the ids of the open piles and can be bound.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comments-stack.json`

### Wall (`comments-wall`)

Comments as tiles that fill every row. A long one gets a wide card, a few words become a small note, and the writing field is a tile of its own.

- It shows no replies. For discussions use Thread or Stack.
- Comments up to short characters (32 by default) become small notes. They are grouped, so a note can move a little ahead of its place in the order.
- onsend gets the text. Save it there and return the saved comment. When it throws, the text stays in the field with a message.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comments-wall.json`
