# Profile sections

Pages about one person: a wide cover, a portrait inside the name, a card with links, works, followers and a calendar of active days. Plus the account side: edit the profile, privacy, sign-in and notifications.

Header with Works or an Activity calendar makes a public profile; Portrait puts one person first and suits a name worth showing large. Link card is a page of its own for a bio link, Followers lists people. Edit profile, Privacy, Sign-in and devices and Notifications belong in the account area and need a server behind them.

All variants with live previews: https://tailuxkit.com/blocks/profile

## Calm

### Header (`profile-header`)

The top of a profile: a wide cover picture with a round cutout for the portrait, name, bio, figures, actions and tabs.

- The cutout is a real hole in the cover, so it fits any page background.
- width set to full takes the cover from one edge of the browser to the other. The text below keeps its width.
- The name is the h1 of the page. The tabs are links; set current on the open one.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/profile-header.json`

### Link card (`profile-links`)

One card with everything somebody wants to share: a picture, a few links and a button that saves the contact to the phone.

- Links are only shown when they start with http, https, mailto or tel, or point to your own site. Others are left out, so links written by users cannot run code.
- The contact file is built from contact without a server. Everybody who opens the page can read what is in it.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/profile-links.json`

### Works (`profile-works`)

What somebody has made, next to a few words about them. The first work is pinned and large, and the text stays in view while you scroll.

- The first work is the pinned one. Set pinnedLabel to an empty text to leave out the label.
- The text sticks 3rem below the top. With a sticky header, raise lg:top-12 in the block.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/profile-works.json`

### Followers (`profile-people`)

Followers and the people somebody follows, in one list with a search. A person you unfollow stays in place until you switch the list, so a wrong click is easy to undo.

- onfollow gets the person and the new state. Save it there. To go back after an error, pass people again.
- The row links to the profile, and the button lies above that link.
- The list is filtered in the browser. For very long lists, load and search on the server.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/profile-people.json`

### Edit profile (`profile-edit`)

The form behind a profile: portrait, cover, details, topics and social links, with a card that shows the result while you type. Pictures are cropped and recolored before they are sent.

- The check of picture type and size in the browser is only for convenience. Check both again on the server.
- Put hidden fields such as the CSRF token into the fields snippet.
- Set networks to the services you support. A pasted profile address is cut down to the name, and the form sends only that name as social[key].
- The editor is loaded when somebody picks a picture. The form then sends the edited file as picture or cover, and remove_picture or remove_cover when one was removed.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/profile-edit.json`

### Privacy (`profile-privacy`)

Who sees which part of a profile. A card beside the form shows the profile as a stranger, a follower or you would see it.

- List levels from the widest circle to the smallest. Somebody in a smaller circle also sees what the wider ones see.
- A part without a valid value counts as the smallest circle, so nothing becomes public by mistake.
- The card is only a preview. Leave hidden parts out of the page on the server.
- Fields are sent as visibility[key]. Change the name with fieldName.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/profile-privacy.json`

### Sign-in and devices (`profile-security`)

How safe an account is: what is set up, what is missing, and every device that is logged in. An unusual place is marked, and logging out asks once more.

- onlogout gets the ids of the devices. Ask for the password on the server before you end sessions.
- Use an id that is not the session id itself, because it is part of the page.
- While processing holds a value, all log out buttons are disabled.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/profile-security.json`

### Notifications (`profile-notifications`)

Topics by channel in one table. The last row adds up how many messages a week your choice means, before you save it.

- Every checked box is sent as notifications[] with topic:channel as its value. Accept only known values on the server.
- always locks a topic for a channel. It is shown with a lock and not sent.
- For saving at once, use onchange and set saveLabel to null.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/profile-notifications.json`

## Bold

### Portrait (`profile-portrait`)

A name in very large letters with the portrait in the middle of it. Where the letters cross the picture they turn white. Facts and links follow below.

- The size of the name follows its length, so short and long names both fill the width.
- With cutout, pass a picture with a transparent background. The person then stands in front of the name.
- Links are only shown when they start with http, https, mailto or tel, or point to your own site. Others are left out, so links written by users cannot run code.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/profile-portrait.json`

## Playful

### Activity calendar (`profile-activity`)

A year of days. Active days that follow each other grow together into one shape, so a good run is visible at a glance.

- values holds one number per day from start on, 0 for a day without activity. The darkest tone is the highest value.
- In narrow places only the last 20 weeks are shown. The figures still count the whole year.
- The arrow keys go through the days and read each one out.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/profile-activity.json`
