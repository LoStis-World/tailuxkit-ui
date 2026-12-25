# Sign in sections

Log in and sign up screens: cards with providers, email and password, passkey first, identifier first, a split screen, a log-in or sign-up switch, sign-up with a strength meter and a code confirmation.

Card is the default log-in. Passkey first leads with passkeys, Identifier first asks for the email before the password, and Split adds a panel with a quote or picture. Sign up and Code cover registration and the emailed code.

All variants with live previews: https://tailuxkit.com/blocks/auth

## Calm

### Card (`auth-card`)

A centered log-in card: buttons for other sign-in providers, email and password with a show button, a forgotten-password link, a "keep me logged in" checkbox and an optional passkey button. A native form; texts, links and the form target are props.

- The block renders the page's only h1. The form posts email, password and remember to action; errors takes one message per field and processing disables the button.
- The passkey button only shows when you pass onpasskey, which starts your WebAuthn sign-in. The email field has autocomplete="username webauthn" for passkey autofill.
- Provider buttons are links. Pass providerIcon to put a logo in front of the label.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/auth-card.json`

### Identifier first (`auth-identifier`)

A two-step log-in card: the first step asks only for the email, the second shows it with a change link and asks for the password. A step bar shows where you are. A native form; texts, links and both form targets are props.

- The block renders the page's only h1. step and email are bindable; the second step sends email, password and remember to action.
- On the second step the email sits in a read-only field with autocomplete="username", so password managers know which account the password belongs to.
- Without JavaScript and without identifierAction, the first step posts the email alone to action. Your server then has to answer with the password step.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/auth-identifier.json`

### Passkey first (`auth-passkey`)

A log-in card that leads with one large passkey button. Provider links and email with password sit below in a native details element that opens with a click. A native form; texts, links and the form target are props.

- The block renders the page's only h1. onpasskey starts your WebAuthn sign-in; pass passkeyError to show why it failed, in a polite live region under the button.
- open is bindable, so you can open the other ways yourself, for example when the server returns a password error. The email field has autocomplete="username webauthn".
- The details panel grows with interpolate-size where the browser supports it and opens at once elsewhere or with reduced motion.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/auth-passkey.json`

### Split (`auth-split`)

A two-column log-in screen: the form on one side, a panel with a customer quote on the other. The panel takes a picture, a video or your own markup; without one it fills with the primary color. A native form; texts, links and the form target are props.

- The block renders the page's only h1. The form posts email, password and remember to action; errors takes one message per field and processing disables the button.
- The panel shows from the lg breakpoint up. Pass image and imageAlt, or a media snippet for a picture element or video; a dark gradient keeps the quote readable over it.
- Set quote to null for a panel without text. Without a picture and without a quote the panel is left out and the form stands alone.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/auth-split.json`

### Log in or sign up (`auth-switch`)

One card with a segmented control that switches between a log-in form and a sign-up form. The switch is pure CSS on radio buttons, so it works without JavaScript. Texts, links and both form targets are props.

- The block renders the page's only h1. mode is bindable; set it to register when the server returns sign-up errors so the right form shows.
- errors takes one message per field name, as Laravel returns them, and shows them in the form that mode points to.
- The sign-up password field has autocomplete="new-password", the log-in field current-password, so password managers fill and save the right one.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/auth-switch.json`

### Sign up (`auth-register`)

A sign-up card with name, email and password, a live password strength meter with rules, a required terms checkbox and provider links. A native form; texts, links, rules and the form target are props.

- The block renders the page's only h1. The form posts name, email, password and terms to action; errors takes one message per field.
- The meter counts the name and email as known words, so a password made of them scores low. rules takes a label and a test function each.
- minLength sets minlength on the password field. If you change it, change the label of the first rule too, or pass your own rules.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/auth-register.json`

### Code (`auth-code`)

A confirmation card that asks for the code from an email, with the otp-input component, a button to send a new code and a link to use another email. A ring turns around the icon while the code is checked, and a check mark confirms it. Two native forms; texts, length and both targets are props.

- The block renders the page's only h1. The code form posts code to action; error shows under the field and processing disables the button.
- Set processing while the server checks the code: it also hides the last error, so a second wrong code shakes the field again. Set verified before you redirect to show the check mark.
- The resend button is a second form that posts to resendAction. Set resendAction to null to hide it, and pass resendStatus to announce the result in a polite live region.
- The code field has autocomplete="one-time-code" and inputmode="numeric", so phones offer the code from a text message.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/auth-code.json`
