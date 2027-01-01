import { mount, unmount } from 'svelte';
import type { Attachment } from 'svelte/attachments';
import { observer } from '@/lib/observer.js';
import TextMotion, { type TextMotionEffect } from './text-motion.svelte';

export type TextMotionParts = {
    title?: TextMotionEffect;
    headings?: TextMotionEffect;
    text?: TextMotionEffect;
};

type Piece = { node: Text; slot: HTMLElement; view: object };

const TARGETS: Record<keyof TextMotionParts, string> = {
    title: ':is(h1, h2).font-heading',
    headings: '.font-heading:not(h1, h2, :is(h1, h2).font-heading *)',
    text: 'p:not(.font-heading, .font-heading *)',
};
const LETTERS: TextMotionEffect[] = ['rise', 'close', 'drop', 'wave'];
const STEPS: Record<TextMotionEffect, number> = {
    bar: 0,
    rise: 40,
    punch: 120,
    close: 0,
    drop: 60,
    focus: 110,
    wave: 34,
    echo: 80,
    fill: 0,
};
const LONGEST = 1400;
const GROUP = '[data-tlxk="text-motion-group"], [data-text-motion-group]';

function textsIn(element: HTMLElement): Text[] {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const texts: Text[] = [];

    while (walker.nextNode()) {
        const node = walker.currentNode as Text;

        if (node.data.trim() && !node.parentElement?.closest('.sr-only')) {
            texts.push(node);
        }
    }

    return texts;
}

function canPlay(element: HTMLElement, root: HTMLElement): boolean {
    const group = element.closest(GROUP);

    return (
        (!group || group.contains(root)) &&
        !element.closest('[aria-hidden="true"], [inert]') &&
        !element.querySelector('[data-tlxk]') &&
        textsIn(element).length > 0
    );
}

function play(
    element: HTMLElement,
    wanted: TextMotionEffect,
    by: 'letters' | 'words',
): () => void {
    const texts = textsIn(element);
    const effect = wanted === 'fill' && texts.length > 1 ? 'rise' : wanted;
    const sizes = texts.map(({ data }) =>
        by === 'letters' && LETTERS.includes(effect)
            ? data.replace(/\s+/g, '').length
            : data.trim().split(/\s+/).length,
    );
    const count = sizes.reduce((total, size) => total + size, 0);
    const step = Math.min(STEPS[effect], LONGEST / count);
    let pieces: Piece[] = [];
    let start = 0;

    texts.forEach((node, t) => {
        const text = node.data;
        const slot = document.createElement('span');

        node.after(slot);
        node.data = '';
        slot.append(/^\s/.test(text) ? ' ' : '');
        pieces.push({
            node,
            slot,
            view: mount(TextMotion, {
                target: slot,
                props: {
                    text: text.trim(),
                    effect,
                    by,
                    trigger: 'load',
                    step,
                    delay: start * step,
                    class: texts.length > 1 ? 'inline' : undefined,
                },
            }),
        });
        slot.append(/\s$/.test(text) ? ' ' : '');
        slot.dataset.text = text;
        start += sizes[t];
    });

    function drop({ node, slot, view }: Piece) {
        if (!node.data) {
            node.data = slot.dataset.text ?? '';
        }

        void unmount(view);
        slot.remove();
    }

    const changes = new MutationObserver(() => {
        pieces = pieces.filter((piece) => {
            if (!piece.node.data && piece.node.isConnected) {
                return true;
            }

            drop(piece);

            return false;
        });
    });

    changes.observe(element, {
        characterData: true,
        childList: true,
        subtree: true,
    });

    return () => {
        changes.disconnect();
        pieces.forEach(drop);
    };
}

export function animateTexts(parts: TextMotionParts): Attachment<HTMLElement> {
    return (root) => {
        const playing: (() => void)[] = [];
        const waiting = new Map<Element, () => void>();

        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
            for (const part of Object.keys(
                TARGETS,
            ) as (keyof TextMotionParts)[]) {
                const effect = parts[part];

                if (!effect) {
                    continue;
                }

                for (const element of root.querySelectorAll<HTMLElement>(
                    TARGETS[part],
                )) {
                    if (canPlay(element, root)) {
                        element.dataset.textMotion = 'wait';
                        waiting.set(element, () =>
                            playing.push(
                                play(
                                    element,
                                    effect,
                                    part === 'text' ? 'words' : 'letters',
                                ),
                            ),
                        );
                    }
                }
            }
        }

        root.dataset.ready = '';

        function show(element: Element) {
            if (element instanceof HTMLElement) {
                delete element.dataset.textMotion;
            }
        }

        const stop = observer({
            elements: [...waiting.keys()],
            options: { threshold: 0.4 },
            callback: (element, isIntersecting) => {
                if (isIntersecting) {
                    show(element);
                    waiting.get(element)?.();
                }
            },
        });

        if (!stop) {
            [...waiting.keys()].forEach(show);
        }

        return () => {
            stop?.();
            [...waiting.keys()].forEach(show);
            playing.forEach((end) => end());
        };
    };
}
