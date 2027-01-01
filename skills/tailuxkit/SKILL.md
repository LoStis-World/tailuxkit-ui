---
name: tailuxkit
description: Code style for Svelte 5 and Tailwind CSS 4 from the tailuxkit registry. Use when writing or reviewing Svelte 5 components, Tailwind 4 markup or CSS-driven UI, and when adding or changing tailuxkit items in a project. Covers $derived versus $effect, attachments, CSS before JavaScript, pseudo-elements instead of wrapper elements, accessibility, payload and how tailuxkit items expect to be used.
---

# tailuxkit code style

These are the rules the tailuxkit registry (https://tailuxkit.com) is written by. They apply to any Svelte 5 and Tailwind 4 project, with or without tailuxkit items. Each rule says why, so you can tell when a case falls outside it.

When a project has its own conventions, they win. Read nearby components first and match them.

## Svelte 5 reactivity

1. **`$derived` is the default for computed values.** It recalculates only when what it reads changes and cannot get out of sync. An `$effect` that writes state from other state runs a frame late and can loop.
2. **A value read once in the template is an inline expression.** `class={open ? 'rotate-45' : ''}` needs no `const x = $derived(...)`. Use `$derived` when a value is read in two or more places or is expensive to compute. One-off values such as an ID from `$props.id()` are plain `const`.
3. **Anything that needs a DOM node is an attachment (`{@attach}`).** Listeners, observers, measuring and lazily loaded fallbacks get the node, return their teardown and re-run only when the state they read changes. This keeps setup and cleanup next to the element they belong to.
4. **`$effect` is the last resort.** Use it to sync state into an imperative API that has no node to attach to, such as calling `showModal()` from a bound `open`. Never use it as a watcher that toggles other state. Every `$effect` needs a reason you could defend in review.
5. **Layout props are set once and become data attributes.** Props like `orientation`, `side` or `variant` go onto the root as `data-orientation={orientation}`, and the classes switch with `data-[orientation=vertical]:` or `group-data-[orientation=vertical]/name:`. No `$derived` flag and no class ternaries for them. CSS then does the switching, and the component carries less script.
6. **Use the platform helpers Svelte ships.** `on()` from `svelte/events` instead of `addEventListener`, `MediaQuery` and `svelte/reactivity/window` instead of your own resize or media listeners, `SvelteSet` and `SvelteMap` for reactive collections, `createSubscriber` for reactive wrappers around external sources. No `svelte/legacy` in new code.
7. **Share one listener per page.** When many instances react to scroll, pointer or resize, register callbacks with one module-level listener and one `requestAnimationFrame` loop instead of adding a listener per instance.
8. **No reactivity only for a demo.** If a playground needs to switch a prop at runtime, solve it in the demo (for example with `{#key}`), not in the component.
9. **Mix text and values in a quoted attribute, not in a template literal.** Svelte fills `{…}` inside a quoted attribute value, on elements and on component props: `style="{props.style}; color: {currentColor};"` and `id="tab-{uid}-{item.id}"` instead of `style={`${props.style}; color: ${currentColor};`}`. It reads like the HTML it produces. For one CSS property use `style:color={currentColor}` on an element. The same holds for `class` and any other attribute. Svelte prints `undefined` and `null` inside a quoted value as nothing, so no guard is needed. Keep a template literal only when the value contains a literal `{` or `}` (a regex in `pattern`), or when the attribute must be absent in some case (`aria-describedby={error ? … : undefined}`).
10. **Declaration tags instead of `{@const}`.** Svelte 5.63 deprecates `{@const x = y}`. Write `{const x = $derived(y)}`, which needs Svelte 5.56 or newer. In a project on an older Svelte 5, keep `{@const}`. Rule 2 still applies: a value read once stays inline.

## CSS before JavaScript

1. **Check what CSS can do before writing script.** `animation-timeline`, `@starting-style`, `:has()`, container queries, `<details>`, the Popover API, `<dialog>` with invoker commands (`command`, `commandfor`) and plain Tailwind variants cover most UI states. Behavior done in CSS needs no hydration and keeps working when JavaScript fails.
2. **Express states as Tailwind variants.** Hover, focus, open, checked and reduced motion have variants (`hover:`, `focus-visible:`, `open:`, `data-checked:`, `motion-reduce:`). Use JavaScript or an inline style only for values no selector can express, such as a pointer position passed as `style:--x`.
3. **When a CSS feature is not supported everywhere yet, load the fallback lazily.** Keep the CSS path in `@supports` or `supports-[...]:`. Put the JavaScript fallback in a sibling `*.svelte.ts` file and `import()` it from an attachment only when `!CSS.supports(...)`. Browsers with the CSS feature then download no fallback code.
4. **Optional JavaScript is lazy too.** When a prop turns on behavior that needs script, import that code only when the prop asks for it.

## Tailwind 4 markup

1. **Decoration is a pseudo-element.** A layer, line, dot, glow, overlay or hover bridge without content of its own goes on `::before` or `::after` of an element that already exists, not on an extra `div` or `span`. Fewer nodes means less to render, hydrate and style.
2. **Layout belongs to the parent.** A wrapper whose only job is spacing or alignment is replaced by `flex` or `grid` and `gap` on the parent, or by classes on the child. A margin can replace an empty spacer element.
3. **Extra elements are fine when they earn it:** the element needs children of its own, its own overflow, mask, clip or stacking context, is SVG, carries content (text, numbers), or has to sit outside its neighbor's box.
4. **Each element has two pseudo-elements.** When both are taken, check whether an existing child can hold the next layer before adding a node.
5. **Do not write `before:content-['']` or `after:content-['']`.** Every `before:` and `after:` utility in Tailwind 4 already sets `content: var(--tw-content)`, and `--tw-content` starts as an empty string. Use `content-[...]` only for real content such as `content-['→']` or `content-[attr(data-label)]`.
6. **Give pseudo-elements their border color.** In shadcn-style setups the base rule that sets `border-color` on every element does not reach `::before` and `::after`. Add `before:border-border` (or your token) when a pseudo-element has a border.
7. **Write class names out in full.** Tailwind finds classes by scanning source text, so a class built at runtime (`` `ease-${name}` ``) is never generated. Map values to complete class strings instead.
8. **Put class strings that contain single quotes in double quotes.** `"before:content-['→']"` inside a single-quoted JavaScript string breaks parsing.
9. **What Tailwind can express goes into the component as classes.** Layout, spacing, color, position, transforms, states, container queries and `calc()` with CSS variables all have a class or an arbitrary property (`[clip-path:...]`). Use a `tv()` recipe from `tailwind-variants` for components with variants. This holds for static styles that belong to an animated element, too: only the animation itself moves out. Use the named utility where there is one (`rotate-(--angle)`, `translate-y-[...]`, `scale-x-0`) and an arbitrary property only where there is none.
10. **What classes cannot express goes into a CSS file.** That is `@property`, `@keyframes`, scroll and view timelines, custom `@utility` rules, and styles for markup you do not write yourself. Put it where the project keeps its CSS: in a file of its own, imported by the main stylesheet, or directly in the main stylesheet. tailuxkit items ship such a file and its `@import`.
11. **No `<style>` block in a component** unless the user asks for one. It reaches only its own component, while a CSS file can be used anywhere.

## Accessibility

1. **Semantic HTML first.** `nav`, `figure` and `figcaption`, `dl`, `ol`, `blockquote`, native `form`, `button`, `details` and `dialog`. Use ARIA only where HTML has no element for the job.
2. **Every control has an accessible name, a visible `focus-visible` style and works by keyboard.**
3. **Decorative SVG and duplicated content are `aria-hidden`.**
4. **Motion respects `prefers-reduced-motion`.** Content that moves on its own for more than five seconds needs a pause control (WCAG 2.2.2). Endless motion is opt-in.
5. **Text meets WCAG AA contrast (4.5:1)** in every theme the component can appear in.
6. **Headings stay in order.**

## Payload and performance

1. **No runtime dependency without a reason.** Every package is an install step and bytes for the user. Svelte and the platform cover animation (`svelte/motion`, `svelte/transition`, the Web Animations API, CSS), observers (`IntersectionObserver`, `ResizeObserver`) and drag (`PointerEvent`).
2. **No layout shift.** Reserve space with `aspect-ratio` or fixed sizes. A web font shifts text too: give it a fallback `@font-face` on a local font with `size-adjust`, `ascent-override` and `descent-override` set to match. Controls whose label can change get a fixed width and `truncate`.
3. **Do not put a value that changes every frame on a large container.** An inherited custom property, such as a scroll progress on a whole section, makes the browser restyle everything inside it on each frame. Animate `transform`, `translate`, `scale`, `opacity` or `clip-path` with `@keyframes` on the element that moves, and tie it to a named `view-timeline` on the section. If the number has to be inherited, reset it on the content that does not read it (`*:[--progress:0]`).
4. **Nothing loads before it is visible:** no eager offscreen images, fonts or scripts. On long pages this also goes for markup. Build heavy toolbars, option lists and previews when they come close, and keep their height free until then.
5. **Server-render meaningful HTML:** real headings, links with a real `href`, `alt` on informative images and `alt=""` on decorative ones.
6. **Load the next page before the click.** Fetch its code when the pointer rests on a link.
7. **Measure on a production build.** The dev server loads single files and hides import cycles that only crash the built site.

## Using tailuxkit items

1. **Find and install items through the tailuxkit MCP server** at `https://tailuxkit.com/mcp` (tools `search-items`, `get-item`, `list-kits`) or the shadcn-svelte CLI. Items are copied into the project as source and can be edited there.
2. **Override styles with the `class` prop.** Classes are merged with `tailwind-merge`, so yours win.
3. **Target components through `data-tlxk`.** Every root carries `data-tlxk="<name>"` and parts carry `data-tlxk="<name>-<part>"`. These attributes stay stable when the classes change.
4. **Take spacing, colors, radius and fonts from the installed design kit or theme tokens.** Do not invent values next to them; a hard-coded color or radius breaks the moment the kit changes.
5. **Prefer items whose JavaScript level fits the task.** `none` runs on CSS alone, `fallback` loads script only in browsers missing a CSS feature, `enhance` works without script, `required` needs it.
6. **Install with the URL for your framework.** SvelteKit uses `/r/sveltekit/<name>.json`, Laravel `/r/<name>.json` and Astro `/r/astro/<name>.json`. They differ in where the CSS files land.
7. **In Astro, add a client directive only where script is needed.** Without one, a Svelte component arrives as HTML and CSS. `none` needs no directive, `fallback` and `enhance` take `client:visible` when you want the script, and `required` takes `client:load` at the top of the page and `client:visible` further down. Astro cannot pass functions to a component, so callbacks and components made of several parts go into one Svelte file. The [Astro guide](https://tailuxkit.com/docs/astro) covers the setup.
