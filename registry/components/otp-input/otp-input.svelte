<script lang="ts" module>
    import type { HTMLInputAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type OtpInputProps = WithElementRef<
        Omit<HTMLInputAttributes, 'type' | 'children' | 'files' | 'maxlength'>,
        HTMLInputElement
    > & {
        length?: number;
        /** Sends the surrounding form once the last digit is in. On by default. */
        autosubmit?: boolean;
        /** Runs once each time the last digit is typed or a full code is pasted. */
        oncomplete?: (code: string, input: HTMLInputElement) => void;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        value = $bindable(),
        length = 6,
        autosubmit = true,
        oncomplete,
        oninput,
        onpaste,
        class: className,
        ...restProps
    }: OtpInputProps = $props();

    const invalid = $derived(
        ['true', true].includes(restProps['aria-invalid'] ?? false),
    );

    let completed = '';

    function check(input: HTMLInputElement) {
        const code = input.value;
        // The field's own pattern decides, so codes with letters work too.
        const full = code.length === length && !input.validity.patternMismatch;

        if (full && code !== completed) {
            oncomplete?.(code, input);

            if (autosubmit) {
                input.form?.requestSubmit();
            }
        }

        completed = full ? code : '';
    }

    function reject(field: HTMLElement) {
        if (!invalid) {
            return;
        }

        const rejected = completed;
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const shake = field.animate(
            still
                ? null
                : { translate: ['0', '-8px', '7px', '-5px', '3px', '0'] },
            { duration: 400, easing: 'ease-out' },
        );

        shake.onfinish = () => {
            if (rejected && rejected === completed) {
                value = '';
                completed = '';
                ref?.focus();
            }
        };

        return () => shake.cancel();
    }

    function paste(
        event: ClipboardEvent & { currentTarget: HTMLInputElement },
    ) {
        onpaste?.(event);

        const input = event.currentTarget;
        const text = event.clipboardData?.getData('text') ?? '';
        const code = text.replace(/[\s-]/g, '').slice(0, length);

        if (code !== text) {
            event.preventDefault();
            value = code;
            input.value = code;
            check(input);
        }
    }
</script>

<div
    {@attach reject}
    data-tlxk="otp-input"
    style:--otp-length={length}
    class={cn(
        'group/otp @container relative h-[1.9em] w-(--otp-width) max-w-[min(100%,var(--otp-width))] overflow-clip text-2xl [overflow-clip-margin:4px] [--otp-cell:1.75em] [--otp-gap:0.35em] [--otp-width:calc(var(--otp-length)*var(--otp-cell)+(var(--otp-length)-1)*var(--otp-gap))] [--otp-fit:calc((100cqi-(var(--otp-length)-1)*var(--otp-gap))/var(--otp-length))]',
        className,
    )}
>
    <span
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 flex gap-(--otp-gap)"
    >
        {#each { length }, cell (cell)}
            <span
                data-tlxk="otp-input-cell"
                class="h-full w-(--otp-fit) shrink-0 rounded-xl border border-input bg-card dark:bg-input/30 transition-[border-color,box-shadow] group-has-focus-visible/otp:border-ring group-has-focus-visible/otp:ring-[3px] group-has-focus-visible/otp:ring-ring/50 group-has-aria-invalid/otp:border-destructive group-has-aria-invalid/otp:ring-destructive/20 group-has-disabled/otp:opacity-50"
            ></span>
        {/each}
    </span>
    <input
        bind:this={ref}
        bind:value
        type="text"
        inputmode="numeric"
        autocomplete="one-time-code"
        pattern={`[0-9]{${length}}`}
        spellcheck="false"
        {...restProps}
        maxlength={length}
        onpaste={paste}
        oninput={(event) => {
            oninput?.(event);
            check(event.currentTarget);
        }}
        class="absolute inset-y-0 left-0 w-[calc(var(--otp-length)*(var(--otp-fit)+var(--otp-gap))+var(--otp-fit))] bg-transparent ps-[calc((var(--otp-fit)-1ch)/2)] text-[length:inherit] font-mono font-medium tracking-[calc(var(--otp-fit)+var(--otp-gap)-1ch)] caret-primary outline-none disabled:cursor-not-allowed"
    />
</div>
