import { tv, type VariantProps } from 'tailwind-variants';

export const surface = tv({
    base: 'ring-0 transition-[box-shadow,background-color,border-color,color,translate,filter] duration-[calc(200ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring motion-reduce:transition-none',
    variants: {
        material: {
            elevated:
                'border-transparent bg-card text-card-foreground shadow-[0_1px_2px_oklch(0_0_0/0.06),0_calc(var(--surface-depth)*2)_calc(var(--surface-depth)*6)_calc(var(--surface-depth)*-3)_oklch(0_0_0/0.3)] hover:bg-card dark:bg-card dark:hover:bg-card surface-on:bg-muted surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-[inset_0_1px_3px_oklch(0_0_0/0.15)]',
            soft: 'border-transparent bg-muted text-foreground shadow-none hover:bg-muted surface-hover:bg-[color-mix(in_oklab,var(--muted),var(--foreground)_6%)] dark:bg-muted dark:hover:bg-muted surface-on:bg-[color-mix(in_oklab,var(--primary)_16%,var(--muted))] surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-none',
            glass: 'border border-foreground/15 bg-foreground/5 text-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.18),0_8px_24px_-12px_oklch(0_0_0/0.35)] backdrop-blur-md backdrop-saturate-150 hover:bg-foreground/5 surface-hover:bg-foreground/10 dark:bg-foreground/5 dark:hover:bg-foreground/5 surface-on:bg-foreground/15 surface-on:text-foreground surface-on:shadow-[inset_0_1px_3px_oklch(0_0_0/0.2)]',
            glow: 'border border-[color-mix(in_oklab,var(--primary)_22%,var(--border))] bg-card text-card-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.06),0_0_calc(var(--surface-depth)*5)_calc(var(--surface-depth)*-1)_color-mix(in_oklab,var(--primary)_24%,transparent),0_0_calc(var(--surface-depth)*14)_calc(var(--surface-depth)*-2)_color-mix(in_oklab,var(--primary)_16%,transparent)] hover:bg-card surface-hover:shadow-[inset_0_1px_0_oklch(1_0_0/0.06),0_0_calc(var(--surface-depth)*6)_calc(var(--surface-depth)*-1)_color-mix(in_oklab,var(--primary)_34%,transparent),0_0_calc(var(--surface-depth)*18)_calc(var(--surface-depth)*-2)_color-mix(in_oklab,var(--primary)_22%,transparent)] dark:bg-card dark:hover:bg-card surface-on:border-[color-mix(in_oklab,var(--primary)_55%,var(--border))] surface-on:bg-card surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-[inset_0_1px_0_oklch(1_0_0/0.06),0_0_calc(var(--surface-depth)*6)_calc(var(--surface-depth)*-1)_color-mix(in_oklab,var(--primary)_40%,transparent),0_0_calc(var(--surface-depth)*18)_calc(var(--surface-depth)*-2)_color-mix(in_oklab,var(--primary)_26%,transparent)]',
            spotlight:
                'border border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] bg-card bg-[radial-gradient(120%_80%_at_50%_0%,color-mix(in_oklab,var(--primary)_16%,transparent),transparent_60%),linear-gradient(90deg,transparent_12%,color-mix(in_oklab,var(--primary),white_45%)_50%,transparent_88%)] bg-size-[100%_100%,100%_1px] bg-no-repeat text-card-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.07),0_calc(var(--surface-depth)*3)_calc(var(--surface-depth)*6)_calc(var(--surface-depth)*-3.5)_oklch(0_0_0/0.6)] hover:bg-card dark:bg-card dark:hover:bg-card surface-hover:border-[color-mix(in_oklab,var(--primary)_40%,transparent)] surface-on:border-[color-mix(in_oklab,var(--primary)_55%,transparent)] surface-on:bg-[radial-gradient(120%_80%_at_50%_0%,color-mix(in_oklab,var(--primary)_28%,transparent),transparent_65%),linear-gradient(90deg,transparent_12%,color-mix(in_oklab,var(--primary),white_45%)_50%,transparent_88%)] surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-[inset_0_1px_0_oklch(1_0_0/0.07),0_0_24px_-8px_color-mix(in_oklab,var(--primary)_60%,transparent)]',
            tactile:
                'border border-[oklch(from_var(--background)_calc(l_-_0.16)_c_h)] bg-linear-to-b from-[oklch(from_var(--card)_calc(l_+_0.03)_c_h)] to-[oklch(from_var(--card)_calc(l_-_0.03)_c_h)] text-card-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.3),0_1px_2px_oklch(0_0_0/0.15),0_calc(var(--surface-depth)*1.2)_calc(var(--surface-depth)*3)_calc(var(--surface-depth)*-1.5)_oklch(0_0_0/0.3)] surface-hover:brightness-[1.03] surface-press:translate-y-px motion-reduce:surface-press:translate-y-0 surface-on:from-[oklch(from_var(--card)_calc(l_-_0.05)_c_h)] surface-on:to-[oklch(from_var(--card)_calc(l_-_0.01)_c_h)] surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-[inset_0_2px_4px_oklch(0_0_0/0.18)]',
            neobrutal:
                '[--nb-line:oklch(from_var(--foreground)_calc(l_-_max(0,l_-_0.5)_*_0.8)_c_h)] [--nb-shadow:oklch(from_var(--foreground)_calc(l_-_max(0,l_-_0.5)_*_1.9)_c_h)] border-2 border-[var(--nb-line)] bg-card text-card-foreground shadow-[calc(var(--surface-depth)*0.75)_calc(var(--surface-depth)*0.75)_0_var(--nb-shadow)] hover:bg-card surface-press:translate-x-[calc(var(--surface-depth)*0.75)] surface-press:translate-y-[calc(var(--surface-depth)*0.75)] surface-press:shadow-none motion-reduce:surface-press:translate-x-0 motion-reduce:surface-press:translate-y-0 dark:bg-card dark:hover:bg-card surface-on:translate-x-[calc(var(--surface-depth)*0.75)] surface-on:translate-y-[calc(var(--surface-depth)*0.75)] surface-on:bg-muted surface-on:text-foreground surface-on:shadow-none',
            neumorph:
                'border border-transparent bg-background text-foreground [--neu-hi:oklch(from_var(--background)_calc(l_+_0.03_+_l_*_0.045)_c_h)] [--neu-lo:oklch(from_var(--background)_calc(l_-_0.15)_c_h)] shadow-[calc(var(--surface-depth)*-1)_calc(var(--surface-depth)*-1)_calc(var(--surface-depth)*2.5)_var(--neu-hi),var(--surface-depth)_var(--surface-depth)_calc(var(--surface-depth)*3)_var(--neu-lo)] hover:bg-background surface-hover:shadow-[calc(var(--surface-depth)*-0.7)_calc(var(--surface-depth)*-0.7)_calc(var(--surface-depth)*1.5)_var(--neu-hi),calc(var(--surface-depth)*0.7)_calc(var(--surface-depth)*0.7)_calc(var(--surface-depth)*1.8)_var(--neu-lo)] surface-press:shadow-[inset_calc(var(--surface-depth)*0.6)_calc(var(--surface-depth)*0.6)_calc(var(--surface-depth)*1.2)_var(--neu-lo),inset_calc(var(--surface-depth)*-0.6)_calc(var(--surface-depth)*-0.6)_calc(var(--surface-depth)*1.2)_var(--neu-hi)] dark:bg-background dark:hover:bg-background surface-on:bg-background surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-[inset_calc(var(--surface-depth)*0.6)_calc(var(--surface-depth)*0.6)_calc(var(--surface-depth)*1.2)_var(--neu-lo),inset_calc(var(--surface-depth)*-0.6)_calc(var(--surface-depth)*-0.6)_calc(var(--surface-depth)*1.2)_var(--neu-hi)]',
            bezel: '[--bz-hi:oklch(from_var(--card)_calc(l_+_0.04_+_(1_-_l)_*_0.07)_c_h)] [--bz-lo:oklch(from_var(--card)_calc(l_-_0.07)_c_h)] [--bz-rim:oklch(from_var(--card)_1_0_0_/_calc(0.3_+_l_*_0.45))] [--bz-face:oklch(from_var(--card)_calc(l_-_0.012_-_(1_-_l)_*_0.035)_c_h)] [--bz-shade:oklch(from_var(--card)_0_0_0_/_calc(0.42_-_l_*_0.3))] [--bz-edge:oklch(from_var(--card)_0_0_0_/_calc(0.5_-_l_*_0.42))] [--bz-drop:oklch(from_var(--card)_0_0_0_/_calc(0.6_-_l_*_0.42))] border-[5px] border-transparent bg-[linear-gradient(var(--bz-face),var(--bz-face)),linear-gradient(var(--bz-rim)_0_1px,var(--bz-hi)_1px,var(--bz-lo))] [background-clip:padding-box,border-box] [background-origin:border-box] text-card-foreground shadow-[0_0_0_1px_var(--bz-edge),inset_0_calc(var(--surface-depth)*0.6)_calc(var(--surface-depth)*1.4)_calc(var(--surface-depth)*-0.4)_var(--bz-shade),inset_0_-1px_0_oklch(1_0_0/0.06),0_calc(var(--surface-depth)*2.5)_calc(var(--surface-depth)*5)_calc(var(--surface-depth)*-1.5)_var(--bz-drop),0_1px_2px_var(--bz-edge)] hover:bg-[linear-gradient(var(--bz-face),var(--bz-face)),linear-gradient(var(--bz-rim)_0_1px,var(--bz-hi)_1px,var(--bz-lo))] surface-press:translate-y-px surface-press:shadow-[0_0_0_1px_var(--bz-edge),inset_0_calc(var(--surface-depth)*0.6)_calc(var(--surface-depth)*1.4)_calc(var(--surface-depth)*-0.4)_var(--bz-shade),inset_0_-1px_0_oklch(1_0_0/0.06),0_1px_2px_var(--bz-drop)] motion-reduce:surface-press:translate-y-0 surface-on:bg-[linear-gradient(color-mix(in_oklab,var(--primary),white_14%),var(--primary)),linear-gradient(var(--bz-rim)_0_1px,var(--bz-hi)_1px,var(--bz-lo))] surface-on:text-primary-foreground surface-on:shadow-[0_0_0_1px_var(--bz-edge),inset_0_0_0_1px_color-mix(in_oklab,var(--primary),white_30%),inset_0_1px_0_oklch(1_0_0/0.3),0_0_calc(var(--surface-depth)*4)_calc(var(--surface-depth)*-0.5)_color-mix(in_oklab,var(--primary)_60%,transparent),0_calc(var(--surface-depth)*2.5)_calc(var(--surface-depth)*5)_calc(var(--surface-depth)*-1.5)_var(--bz-drop),0_1px_2px_var(--bz-edge)]',
            console:
                'border border-black/60 bg-linear-to-b from-[color-mix(in_oklab,var(--card),white_5%)] to-card text-card-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.09),0_calc(var(--surface-depth)*0.8)_0_-1px_color-mix(in_oklab,var(--card),black_40%),0_calc(var(--surface-depth)*4)_calc(var(--surface-depth)*8)_calc(var(--surface-depth)*-4)_oklch(0_0_0/0.8)] surface-hover:from-[color-mix(in_oklab,var(--card),white_8%)] surface-on:border-[color-mix(in_oklab,var(--primary),black_30%)] surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-[inset_0_1px_0_oklch(1_0_0/0.09),0_0_0_1px_color-mix(in_oklab,var(--primary)_40%,transparent),0_0_18px_-4px_color-mix(in_oklab,var(--primary)_60%,transparent)]',
            stacked:
                'border border-[color-mix(in_oklab,var(--foreground)_12%,transparent)] bg-card text-card-foreground shadow-[0_var(--surface-depth)_0_calc(var(--surface-depth)*-0.5)_var(--card),0_var(--surface-depth)_0_calc(var(--surface-depth)*-0.5_+_1px)_color-mix(in_oklab,var(--foreground)_14%,transparent),0_calc(var(--surface-depth)*2)_0_calc(var(--surface-depth)*-1)_var(--card),0_calc(var(--surface-depth)*2)_0_calc(var(--surface-depth)*-1_+_1px)_color-mix(in_oklab,var(--foreground)_9%,transparent)] hover:bg-card surface-hover:-translate-y-0.5 surface-press:translate-y-[calc(var(--surface-depth)*0.5)] surface-press:shadow-[0_calc(var(--surface-depth)*0.5)_0_calc(var(--surface-depth)*-0.25)_var(--card),0_calc(var(--surface-depth)*0.5)_0_calc(var(--surface-depth)*-0.25_+_1px)_color-mix(in_oklab,var(--foreground)_14%,transparent)] motion-reduce:surface-hover:translate-y-0 motion-reduce:surface-press:translate-y-0 dark:bg-card dark:hover:bg-card surface-on:translate-y-[calc(var(--surface-depth)*0.5)] surface-on:bg-muted surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-[0_calc(var(--surface-depth)*0.5)_0_calc(var(--surface-depth)*-0.25)_var(--card),0_calc(var(--surface-depth)*0.5)_0_calc(var(--surface-depth)*-0.25_+_1px)_color-mix(in_oklab,var(--foreground)_14%,transparent)]',
            blueprint:
                'border border-[color-mix(in_oklab,var(--primary)_35%,transparent)] bg-card bg-[linear-gradient(color-mix(in_oklab,var(--primary)_9%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_oklab,var(--primary)_9%,transparent)_1px,transparent_1px)] bg-size-[22px_22px] bg-center text-card-foreground shadow-none hover:bg-card surface-hover:border-[color-mix(in_oklab,var(--primary)_60%,transparent)] dark:bg-card dark:hover:bg-card surface-on:border-primary surface-on:bg-[color-mix(in_oklab,var(--primary)_10%,var(--card))] surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-none',
            frosted:
                'border border-[oklch(from_var(--card)_1_0_0_/_calc(l_*_0.3_+_0.04))] bg-[color-mix(in_oklab,var(--card)_62%,transparent)] bg-(image:--surface-noise) bg-size-[160px] text-card-foreground shadow-[inset_0_1px_0_oklch(from_var(--card)_1_0_0_/_calc(l_*_l_*_0.4)),0_calc(var(--surface-depth)*3)_calc(var(--surface-depth)*8)_calc(var(--surface-depth)*-4)_oklch(0_0_0/0.25)] backdrop-blur-xl backdrop-saturate-125 hover:bg-[color-mix(in_oklab,var(--card)_62%,transparent)] dark:bg-[color-mix(in_oklab,var(--card)_62%,transparent)] dark:hover:bg-[color-mix(in_oklab,var(--card)_62%,transparent)] surface-hover:bg-[color-mix(in_oklab,var(--card)_76%,transparent)] surface-on:bg-[color-mix(in_oklab,var(--primary)_22%,var(--card))] surface-on:text-[var(--primary-text,var(--primary))]',
            milled: 'border border-[oklch(from_var(--background)_calc(l_-_0.18)_c_h)] bg-card bg-[repeating-linear-gradient(90deg,oklch(1_0_0/0.07)_0_1px,transparent_1px_2px,oklch(0_0_0/0.06)_2px_3px),linear-gradient(oklch(from_var(--card)_calc(l_+_0.04)_c_h),oklch(from_var(--card)_calc(l_-_0.04)_c_h))] text-card-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.45),inset_0_-1px_0_oklch(0_0_0/0.12),0_1px_2px_oklch(0_0_0/0.2),0_calc(var(--surface-depth)*1.5)_calc(var(--surface-depth)*3)_calc(var(--surface-depth)*-1.5)_oklch(0_0_0/0.3)] hover:bg-card dark:bg-card dark:hover:bg-card surface-hover:brightness-[1.04] surface-press:translate-y-px motion-reduce:surface-press:translate-y-0 surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-[inset_0_2px_4px_oklch(0_0_0/0.22),inset_0_-1px_0_oklch(1_0_0/0.2)]',
            paper: 'border-transparent bg-[oklch(from_var(--card)_calc(l_+_0.005)_calc(c_*_(1_-_l)_+_0.02_*_l_*_l)_calc(h_*_(1_-_l_*_l)_+_85_*_l_*_l))] bg-(image:--surface-noise) bg-size-[160px] text-card-foreground shadow-[0_1px_1px_oklch(0_0_0/0.08),0_calc(var(--surface-depth)*2)_calc(var(--surface-depth)*3)_calc(var(--surface-depth)*-2)_oklch(0_0_0/0.22),0_calc(var(--surface-depth)*0.5)_0_calc(var(--surface-depth)*-0.25)_oklch(from_var(--card)_calc(l_-_0.05)_c_h)] hover:bg-[oklch(from_var(--card)_calc(l_+_0.005)_calc(c_*_(1_-_l)_+_0.02_*_l_*_l)_calc(h_*_(1_-_l_*_l)_+_85_*_l_*_l))] dark:bg-[oklch(from_var(--card)_calc(l_+_0.005)_calc(c_*_(1_-_l)_+_0.02_*_l_*_l)_calc(h_*_(1_-_l_*_l)_+_85_*_l_*_l))] dark:hover:bg-[oklch(from_var(--card)_calc(l_+_0.005)_calc(c_*_(1_-_l)_+_0.02_*_l_*_l)_calc(h_*_(1_-_l_*_l)_+_85_*_l_*_l))] surface-hover:-translate-y-px surface-press:translate-y-0 motion-reduce:surface-hover:translate-y-0 surface-on:bg-[oklch(from_var(--card)_calc(l_-_0.03)_calc(c_*_(1_-_l)_+_0.02_*_l_*_l)_calc(h_*_(1_-_l_*_l)_+_85_*_l_*_l))] surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-[inset_0_1px_2px_oklch(0_0_0/0.12)]',
            retro: '[--surface-dark:oklch(from_var(--card)_calc(l_-_0.45)_c_h)] [--surface-light:oklch(from_var(--card)_calc(l_+_0.16)_c_h)] [--surface-shade:oklch(from_var(--card)_calc(l_-_0.16)_c_h)] border border-[var(--surface-light)] border-r-[var(--surface-dark)] border-b-[var(--surface-dark)] dark:border-[var(--surface-light)] dark:border-r-[var(--surface-dark)] dark:border-b-[var(--surface-dark)] bg-card hover:bg-card dark:bg-card dark:hover:bg-card text-card-foreground shadow-[inset_-1px_-1px_0_var(--surface-shade)] surface-press:border-[var(--surface-dark)] surface-press:border-r-[var(--surface-light)] surface-press:border-b-[var(--surface-light)] surface-press:shadow-[inset_1px_1px_0_var(--surface-shade)] surface-on:border-[var(--surface-dark)] surface-on:border-r-[var(--surface-light)] surface-on:border-b-[var(--surface-light)] surface-on:shadow-[inset_1px_1px_0_var(--surface-shade)] surface-on:text-[var(--primary-text,var(--primary))]',
            gloss: 'border border-[oklch(from_var(--card)_calc(l_-_0.14)_c_h)] bg-card hover:bg-card dark:bg-card dark:hover:bg-card bg-[linear-gradient(oklch(from_var(--card)_calc(l_+_0.07)_c_h)_0%,_oklch(from_var(--card)_calc(l_+_0.02)_c_h)_min(50%,var(--surface-reflection,1.25rem)),_oklch(from_var(--card)_calc(l_-_0.035)_c_h)_min(50%,var(--surface-reflection,1.25rem)),_oklch(from_var(--card)_calc(l_+_0.015)_c_h)_100%)] text-card-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.5),0_1px_2px_oklch(0_0_0/0.18),0_calc(var(--surface-depth)*1.5)_calc(var(--surface-depth)*3)_calc(var(--surface-depth)*-1.5)_oklch(0_0_0/0.35)] dark:shadow-[inset_0_1px_0_oklch(1_0_0/0.14),0_1px_2px_oklch(0_0_0/0.4)] surface-hover:brightness-[1.03] surface-press:brightness-95 surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-[inset_0_2px_5px_oklch(0_0_0/0.25)]',
            stitched:
                '[--surface-ink:oklch(from_var(--card-foreground)_calc(l_-_max(0,l_-_0.5)_*_0.75)_c_h)] border border-dashed border-[color-mix(in_oklab,var(--surface-ink)_55%,var(--card))] dark:border-[color-mix(in_oklab,var(--surface-ink)_55%,var(--card))] bg-card hover:bg-card dark:bg-card dark:hover:bg-card bg-[repeating-linear-gradient(45deg,color-mix(in_oklab,currentColor_5%,transparent)_0_1px,transparent_1px_4px),repeating-linear-gradient(-45deg,color-mix(in_oklab,currentColor_5%,transparent)_0_1px,transparent_1px_4px)] text-card-foreground shadow-[0_0_0_calc(var(--surface-depth)*0.75_+_1px)_var(--card),0_calc(var(--surface-depth)*1.5)_calc(var(--surface-depth)*3)_0_oklch(0_0_0/0.22)] surface-hover:border-foreground surface-press:translate-y-px motion-reduce:surface-press:translate-y-0 surface-on:border-primary surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-[0_0_0_calc(var(--surface-depth)*0.75_+_1px)_var(--card),inset_0_1px_4px_oklch(0_0_0/0.18)]',
            engraved:
                '[--surface-ink:oklch(from_var(--card-foreground)_calc(l_-_max(0,l_-_0.5)_*_0.75)_c_h)] border border-[color-mix(in_oklab,var(--surface-ink)_55%,var(--card))] dark:border-[color-mix(in_oklab,var(--surface-ink)_55%,var(--card))] bg-card hover:bg-card dark:bg-card dark:hover:bg-card text-card-foreground shadow-[inset_0_0_0_calc(var(--surface-depth)*0.5_+_1px)_var(--card),inset_0_0_0_calc(var(--surface-depth)*0.5_+_2px)_color-mix(in_oklab,var(--surface-ink)_55%,var(--card))] surface-hover:bg-[color-mix(in_oklab,var(--card),var(--foreground)_5%)] surface-press:bg-[color-mix(in_oklab,var(--card),var(--foreground)_9%)] surface-on:border-primary surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-[inset_0_0_0_calc(var(--surface-depth)*0.5_+_1px)_var(--card),inset_0_0_0_calc(var(--surface-depth)*0.5_+_2px)_var(--primary)]',
        },
        level: {
            raised: '',
            flat: '',
            inset: '',
        },
        tone: {
            neutral: '',
            accent: '',
            tint: '',
        },
        strength: {
            sm: '[--surface-depth:2px]',
            md: '[--surface-depth:4px]',
            lg: '[--surface-depth:8px]',
        },
    },
    compoundVariants: [
        {
            level: 'flat',
            class: 'border-transparent bg-transparent bg-none shadow-none hover:bg-transparent surface-hover:shadow-none surface-press:translate-x-0 surface-press:translate-y-0 surface-press:shadow-none dark:bg-transparent dark:hover:bg-transparent data-active:bg-transparent dark:data-active:border-transparent dark:data-active:bg-transparent',
        },
        { material: 'bezel', strength: 'sm', class: 'border-[3px]' },
        { material: 'bezel', strength: 'lg', class: 'border-[9px]' },
        {
            material: 'gloss',
            strength: 'lg',
            class: '[--surface-reflection:0.75rem]',
        },

        {
            material: 'elevated',
            level: 'inset',
            class: 'border-input bg-background shadow-[inset_0_1px_2px_oklch(0_0_0/0.08)] hover:bg-background dark:bg-background dark:hover:bg-background surface-on:border-primary surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-none',
        },
        {
            material: 'elevated',
            level: 'flat',
            class: 'data-active:bg-card dark:data-active:bg-card surface-on:bg-card surface-on:text-foreground surface-on:shadow-[0_1px_2px_oklch(0_0_0/0.08),0_4px_12px_-6px_oklch(0_0_0/0.25)]',
        },
        {
            material: 'elevated',
            tone: 'accent',
            class: 'border-transparent bg-primary text-primary-foreground shadow-[0_1px_2px_oklch(0_0_0/0.1),0_8px_20px_-10px_color-mix(in_oklab,var(--primary)_60%,transparent)] hover:bg-primary surface-hover:brightness-110 dark:bg-primary dark:hover:bg-primary surface-on:bg-[color-mix(in_oklab,var(--primary),black_12%)] surface-on:text-primary-foreground surface-on:shadow-[inset_0_2px_4px_oklch(0_0_0/0.25)]',
        },

        {
            material: 'soft',
            level: 'inset',
            class: 'border-input bg-background shadow-[inset_0_1px_2px_oklch(0_0_0/0.08)] hover:bg-background dark:bg-background dark:hover:bg-background surface-on:border-primary surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-none',
        },
        {
            material: 'soft',
            level: 'flat',
            class: 'data-active:bg-card dark:data-active:bg-card surface-on:bg-card surface-on:text-foreground surface-on:shadow-[0_1px_2px_oklch(0_0_0/0.12)]',
        },
        {
            material: 'soft',
            tone: 'accent',
            class: 'border-transparent bg-primary text-primary-foreground hover:bg-primary surface-hover:brightness-110 dark:bg-primary dark:hover:bg-primary surface-on:bg-[color-mix(in_oklab,var(--primary),black_12%)] surface-on:text-primary-foreground',
        },

        {
            material: 'glass',
            level: 'inset',
            class: 'border-input bg-foreground/5 shadow-[inset_0_1px_3px_oklch(0_0_0/0.18)] hover:bg-foreground/5 focus-visible:bg-foreground/10 dark:hover:bg-foreground/5 surface-on:border-primary surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-none',
        },
        {
            material: 'glass',
            level: 'flat',
            class: 'data-active:bg-foreground/10 dark:data-active:bg-foreground/10 surface-on:bg-foreground/10 surface-on:text-foreground surface-on:shadow-[inset_0_1px_0_oklch(1_0_0/0.18)]',
        },
        {
            material: 'glass',
            tone: 'accent',
            class: 'border-[color-mix(in_oklab,var(--primary),white_30%)] bg-[color-mix(in_oklab,var(--primary)_88%,transparent)] text-primary-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.3),0_8px_24px_-12px_color-mix(in_oklab,var(--primary)_60%,transparent)] hover:bg-[color-mix(in_oklab,var(--primary)_88%,transparent)] surface-hover:bg-primary dark:bg-[color-mix(in_oklab,var(--primary)_88%,transparent)] dark:hover:bg-[color-mix(in_oklab,var(--primary)_88%,transparent)] surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-[inset_0_2px_4px_oklch(0_0_0/0.25)]',
        },

        {
            material: 'glow',
            level: 'inset',
            class: 'border-input bg-background shadow-none hover:bg-background surface-hover:shadow-none focus-visible:border-primary focus-visible:shadow-[0_0_0_1px_var(--primary),0_0_18px_-2px_color-mix(in_oklab,var(--primary)_60%,transparent)] dark:bg-background dark:hover:bg-background surface-on:border-primary surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-[0_0_14px_-2px_color-mix(in_oklab,var(--primary)_70%,transparent)]',
        },
        {
            material: 'glow',
            level: 'flat',
            class: 'data-active:bg-card dark:data-active:bg-card surface-on:border-[color-mix(in_oklab,var(--primary)_50%,transparent)] surface-on:bg-card surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-[0_0_16px_-4px_color-mix(in_oklab,var(--primary)_60%,transparent)]',
        },
        {
            material: 'glow',
            tone: 'accent',
            class: 'border-transparent bg-primary text-primary-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.25),0_0_14px_-3px_color-mix(in_oklab,var(--primary)_60%,transparent),0_0_36px_-8px_color-mix(in_oklab,var(--primary)_45%,transparent)] hover:bg-primary surface-hover:shadow-[inset_0_1px_0_oklch(1_0_0/0.25),0_0_18px_-3px_color-mix(in_oklab,var(--primary)_70%,transparent),0_0_48px_-8px_color-mix(in_oklab,var(--primary)_55%,transparent)] dark:bg-primary dark:hover:bg-primary surface-on:border-transparent surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-[inset_0_1px_0_oklch(1_0_0/0.25),0_0_18px_-3px_color-mix(in_oklab,var(--primary)_70%,transparent),0_0_48px_-8px_color-mix(in_oklab,var(--primary)_55%,transparent)]',
        },

        {
            material: 'spotlight',
            level: 'inset',
            class: 'border-input bg-background bg-none shadow-[inset_0_1px_2px_oklch(0_0_0/0.2)] hover:bg-background focus-visible:border-primary dark:bg-background dark:hover:bg-background surface-on:border-primary surface-on:bg-primary surface-on:bg-none surface-on:text-primary-foreground surface-on:shadow-none',
        },
        {
            material: 'spotlight',
            level: 'flat',
            class: 'data-active:bg-card dark:data-active:bg-card surface-on:border-[color-mix(in_oklab,var(--foreground)_12%,transparent)] surface-on:bg-card surface-on:bg-none surface-on:text-foreground surface-on:shadow-[inset_0_1px_0_oklch(1_0_0/0.08)]',
        },
        {
            material: 'spotlight',
            tone: 'accent',
            class: 'border-[color-mix(in_oklab,var(--primary),white_25%)] bg-primary bg-none text-primary-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.3),0_10px_30px_-12px_color-mix(in_oklab,var(--primary)_70%,transparent)] hover:bg-primary surface-hover:brightness-110 dark:bg-primary dark:hover:bg-primary surface-on:bg-[color-mix(in_oklab,var(--primary),black_12%)] surface-on:bg-none surface-on:text-primary-foreground surface-on:shadow-[inset_0_2px_4px_oklch(0_0_0/0.3)]',
        },

        {
            material: 'tactile',
            level: 'inset',
            class: 'border-input bg-[oklch(from_var(--background)_calc(l_-_0.03)_c_h)] bg-none shadow-[inset_0_2px_4px_oklch(0_0_0/0.12)] hover:bg-[oklch(from_var(--background)_calc(l_-_0.03)_c_h)] surface-hover:brightness-100 surface-press:translate-y-0 dark:bg-[oklch(from_var(--background)_calc(l_-_0.03)_c_h)] dark:hover:bg-[oklch(from_var(--background)_calc(l_-_0.03)_c_h)] surface-on:border-primary surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-none',
        },
        {
            material: 'tactile',
            level: 'flat',
            class: 'surface-hover:brightness-100 surface-on:border-[oklch(from_var(--background)_calc(l_-_0.16)_c_h)] surface-on:bg-linear-to-b surface-on:from-[oklch(from_var(--card)_calc(l_+_0.03)_c_h)] surface-on:to-[oklch(from_var(--card)_calc(l_-_0.03)_c_h)] surface-on:text-foreground surface-on:shadow-[inset_0_1px_0_oklch(1_0_0/0.3),0_1px_2px_oklch(0_0_0/0.15)]',
        },
        {
            material: 'tactile',
            tone: 'accent',
            class: 'border-[color-mix(in_oklab,var(--primary),black_25%)] from-[color-mix(in_oklab,var(--primary),white_16%)] to-primary text-primary-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.28),0_1px_2px_oklch(0_0_0/0.2),0_6px_14px_-6px_color-mix(in_oklab,var(--primary)_70%,transparent)] surface-hover:brightness-110 surface-on:from-[color-mix(in_oklab,var(--primary),black_8%)] surface-on:to-primary surface-on:text-primary-foreground surface-on:shadow-[inset_0_2px_4px_oklch(0_0_0/0.3)]',
        },

        {
            material: 'neobrutal',
            level: 'inset',
            class: 'border-2 border-[var(--nb-line)] bg-background shadow-[inset_calc(var(--surface-depth)*0.5)_calc(var(--surface-depth)*0.5)_0_color-mix(in_oklab,var(--foreground)_15%,transparent)] hover:bg-background surface-press:translate-x-0 surface-press:translate-y-0 dark:bg-background dark:hover:bg-background surface-on:translate-x-0 surface-on:translate-y-0 surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-none',
        },
        {
            material: 'neobrutal',
            level: 'flat',
            class: 'border-2 data-active:bg-card dark:data-active:bg-card surface-on:translate-x-0 surface-on:translate-y-0 surface-on:border-[var(--nb-line)] surface-on:bg-card surface-on:text-foreground surface-on:shadow-[2px_2px_0_var(--nb-shadow)]',
        },
        {
            material: 'neobrutal',
            tone: 'accent',
            class: 'bg-primary text-primary-foreground hover:bg-primary dark:bg-primary dark:hover:bg-primary surface-on:bg-[color-mix(in_oklab,var(--primary),black_15%)] surface-on:text-primary-foreground',
        },

        {
            material: 'neumorph',
            level: 'inset',
            class: 'border-transparent [&:where(input,textarea,select)]:border-b-input [&:where([role=checkbox],[role=radio],[role=switch])]:border-input shadow-[inset_calc(var(--surface-depth)*0.6)_calc(var(--surface-depth)*0.6)_calc(var(--surface-depth)*1.2)_var(--neu-lo),inset_calc(var(--surface-depth)*-0.6)_calc(var(--surface-depth)*-0.6)_calc(var(--surface-depth)*1.2)_var(--neu-hi)] surface-hover:shadow-[inset_calc(var(--surface-depth)*0.6)_calc(var(--surface-depth)*0.6)_calc(var(--surface-depth)*1.2)_var(--neu-lo),inset_calc(var(--surface-depth)*-0.6)_calc(var(--surface-depth)*-0.6)_calc(var(--surface-depth)*1.2)_var(--neu-hi)] surface-on:border-primary surface-on:bg-primary surface-on:text-primary-foreground',
        },
        {
            material: 'neumorph',
            level: 'flat',
            class: 'data-active:bg-background dark:data-active:bg-background surface-on:border-transparent surface-on:bg-background surface-on:text-foreground surface-on:shadow-[calc(var(--surface-depth)*-1)_calc(var(--surface-depth)*-1)_calc(var(--surface-depth)*2)_var(--neu-hi),var(--surface-depth)_var(--surface-depth)_calc(var(--surface-depth)*2.4)_var(--neu-lo)]',
        },
        {
            material: 'neumorph',
            tone: 'accent',
            class: 'border-[color-mix(in_oklab,var(--primary),black_12%)] bg-primary text-primary-foreground hover:bg-primary dark:bg-primary dark:hover:bg-primary surface-press:shadow-[inset_calc(var(--surface-depth)*0.6)_calc(var(--surface-depth)*0.6)_calc(var(--surface-depth)*1.2)_color-mix(in_oklab,var(--primary),black_35%),inset_calc(var(--surface-depth)*-0.6)_calc(var(--surface-depth)*-0.6)_calc(var(--surface-depth)*1.2)_color-mix(in_oklab,var(--primary),white_18%)] surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-[inset_calc(var(--surface-depth)*0.6)_calc(var(--surface-depth)*0.6)_calc(var(--surface-depth)*1.2)_color-mix(in_oklab,var(--primary),black_35%),inset_calc(var(--surface-depth)*-0.6)_calc(var(--surface-depth)*-0.6)_calc(var(--surface-depth)*1.2)_color-mix(in_oklab,var(--primary),white_18%)]',
        },

        {
            material: 'bezel',
            level: 'inset',
            class: '[--bz-face:oklch(from_var(--background)_calc(l_-_0.03)_c_h)] text-foreground shadow-[0_0_0_1px_var(--bz-edge),inset_0_calc(var(--surface-depth)*0.8)_calc(var(--surface-depth)*1.8)_calc(var(--surface-depth)*-0.4)_var(--bz-shade),inset_0_-1px_0_oklch(1_0_0/0.06),0_1px_0_var(--bz-rim)] surface-press:translate-y-0 focus-visible:shadow-[0_0_0_1px_var(--bz-edge),inset_0_0_0_1px_var(--primary),inset_0_calc(var(--surface-depth)*0.8)_calc(var(--surface-depth)*1.8)_calc(var(--surface-depth)*-0.4)_var(--bz-shade),0_0_calc(var(--surface-depth)*4)_calc(var(--surface-depth)*-0.5)_color-mix(in_oklab,var(--primary)_50%,transparent)]',
        },
        {
            material: 'bezel',
            level: 'flat',
            class: 'surface-on:bg-[linear-gradient(color-mix(in_oklab,var(--primary),white_14%),var(--primary)),linear-gradient(var(--bz-rim)_0_1px,var(--bz-hi)_1px,var(--bz-lo))] surface-on:text-primary-foreground surface-on:shadow-[0_0_0_1px_var(--bz-edge),inset_0_0_0_1px_color-mix(in_oklab,var(--primary),white_30%),inset_0_1px_0_oklch(1_0_0/0.3),0_0_calc(var(--surface-depth)*4)_calc(var(--surface-depth)*-0.5)_color-mix(in_oklab,var(--primary)_60%,transparent),0_calc(var(--surface-depth)*2.5)_calc(var(--surface-depth)*5)_calc(var(--surface-depth)*-1.5)_var(--bz-drop),0_1px_2px_var(--bz-edge)]',
        },
        {
            material: 'bezel',
            tone: 'accent',
            class: 'bg-[linear-gradient(color-mix(in_oklab,var(--primary),white_14%),var(--primary)),linear-gradient(var(--bz-rim)_0_1px,var(--bz-hi)_1px,var(--bz-lo))] text-primary-foreground shadow-[0_0_0_1px_var(--bz-edge),inset_0_0_0_1px_color-mix(in_oklab,var(--primary),white_30%),inset_0_1px_0_oklch(1_0_0/0.3),0_calc(var(--surface-depth)*2.5)_calc(var(--surface-depth)*5)_calc(var(--surface-depth)*-1.5)_var(--bz-drop),0_1px_2px_var(--bz-edge)] hover:bg-[linear-gradient(color-mix(in_oklab,var(--primary),white_14%),var(--primary)),linear-gradient(var(--bz-rim)_0_1px,var(--bz-hi)_1px,var(--bz-lo))] surface-hover:shadow-[0_0_0_1px_var(--bz-edge),inset_0_0_0_1px_color-mix(in_oklab,var(--primary),white_30%),inset_0_1px_0_oklch(1_0_0/0.3),0_0_calc(var(--surface-depth)*4)_calc(var(--surface-depth)*-0.5)_color-mix(in_oklab,var(--primary)_60%,transparent),0_calc(var(--surface-depth)*2.5)_calc(var(--surface-depth)*5)_calc(var(--surface-depth)*-1.5)_var(--bz-drop),0_1px_2px_var(--bz-edge)]',
        },

        {
            material: 'console',
            level: 'inset',
            class: 'border-input bg-[oklch(from_var(--background)_calc(l_-_0.12)_c_h)] bg-none shadow-[inset_0_2px_5px_oklch(0_0_0/0.55),0_1px_0_oklch(1_0_0/0.07)] hover:bg-[oklch(from_var(--background)_calc(l_-_0.12)_c_h)] focus-visible:border-primary focus-visible:shadow-[inset_0_2px_5px_oklch(0_0_0/0.55),0_0_0_1px_var(--primary),0_0_18px_-4px_var(--primary)] dark:bg-[oklch(from_var(--background)_calc(l_-_0.12)_c_h)] dark:hover:bg-[oklch(from_var(--background)_calc(l_-_0.12)_c_h)] surface-on:border-primary surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-[0_0_12px_-2px_var(--primary)]',
        },
        {
            material: 'console',
            level: 'flat',
            class: 'data-active:bg-[oklch(from_var(--background)_calc(l_-_0.1)_c_h)] dark:data-active:bg-[oklch(from_var(--background)_calc(l_-_0.1)_c_h)] surface-on:bg-[oklch(from_var(--background)_calc(l_-_0.1)_c_h)] surface-on:text-[var(--primary-text,var(--primary))] surface-on:shadow-[inset_0_1px_3px_oklch(0_0_0/0.5)] surface-on:[text-shadow:0_0_8px_color-mix(in_oklab,currentColor_55%,transparent)]',
        },
        {
            material: 'console',
            tone: 'accent',
            class: 'border-[color-mix(in_oklab,var(--primary),black_45%)] from-[color-mix(in_oklab,var(--primary),white_10%)] to-primary text-primary-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.3),inset_0_-2px_0_oklch(0_0_0/0.2),0_0_0_3px_oklch(0_0_0/0.35),0_10px_24px_-8px_color-mix(in_oklab,var(--primary)_75%,transparent)] surface-hover:from-[color-mix(in_oklab,var(--primary),white_16%)] surface-press:translate-y-px motion-reduce:surface-press:translate-y-0 surface-on:border-[color-mix(in_oklab,var(--primary),black_45%)] surface-on:text-primary-foreground surface-on:shadow-[inset_0_2px_6px_oklch(0_0_0/0.35),0_0_0_3px_oklch(0_0_0/0.35),0_4px_14px_-6px_color-mix(in_oklab,var(--primary)_75%,transparent)]',
        },

        {
            material: 'stacked',
            level: 'inset',
            class: 'border-input bg-background shadow-[inset_0_1px_2px_oklch(0_0_0/0.08)] hover:bg-background surface-hover:translate-y-0 surface-press:translate-y-0 surface-press:shadow-[inset_0_1px_2px_oklch(0_0_0/0.08)] dark:bg-background dark:hover:bg-background surface-on:translate-y-0 surface-on:border-primary surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-none',
        },
        {
            material: 'stacked',
            level: 'flat',
            class: 'data-active:bg-card dark:data-active:bg-card surface-on:translate-y-0 surface-on:border-[color-mix(in_oklab,var(--foreground)_12%,transparent)] surface-on:bg-card surface-on:text-foreground surface-on:shadow-[0_3px_0_-1.5px_var(--card),0_3px_0_-0.5px_color-mix(in_oklab,var(--foreground)_14%,transparent)]',
        },
        {
            material: 'stacked',
            tone: 'accent',
            class: 'border-[color-mix(in_oklab,var(--primary),black_20%)] bg-primary text-primary-foreground shadow-[0_var(--surface-depth)_0_calc(var(--surface-depth)*-0.5)_color-mix(in_oklab,var(--primary),black_25%),0_calc(var(--surface-depth)*2)_0_calc(var(--surface-depth)*-1)_color-mix(in_oklab,var(--primary),black_45%)] hover:bg-primary dark:bg-primary dark:hover:bg-primary surface-press:shadow-[0_calc(var(--surface-depth)*0.5)_0_calc(var(--surface-depth)*-0.25)_color-mix(in_oklab,var(--primary),black_25%)] surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-[0_calc(var(--surface-depth)*0.5)_0_calc(var(--surface-depth)*-0.25)_color-mix(in_oklab,var(--primary),black_25%)]',
        },
        {
            material: 'blueprint',
            level: 'inset',
            class: 'border-input bg-background bg-none hover:bg-background focus-visible:border-primary dark:bg-background dark:hover:bg-background surface-on:border-primary surface-on:bg-primary surface-on:text-primary-foreground',
        },
        {
            material: 'blueprint',
            level: 'flat',
            class: 'data-active:bg-[color-mix(in_oklab,var(--primary)_10%,var(--card))] dark:data-active:bg-[color-mix(in_oklab,var(--primary)_10%,var(--card))] surface-on:border-[color-mix(in_oklab,var(--primary)_50%,transparent)] surface-on:text-[var(--primary-text,var(--primary))]',
        },
        {
            material: 'blueprint',
            tone: 'accent',
            class: 'border-primary bg-primary bg-none text-primary-foreground hover:bg-primary surface-hover:brightness-110 dark:bg-primary dark:hover:bg-primary surface-on:bg-[color-mix(in_oklab,var(--primary),black_12%)] surface-on:text-primary-foreground',
        },

        {
            material: 'frosted',
            level: 'inset',
            class: 'border-input bg-[color-mix(in_oklab,var(--background)_60%,transparent)] shadow-[inset_0_1px_3px_oklch(0_0_0/0.15)] hover:bg-[color-mix(in_oklab,var(--background)_60%,transparent)] dark:bg-[color-mix(in_oklab,var(--background)_60%,transparent)] dark:hover:bg-[color-mix(in_oklab,var(--background)_60%,transparent)] surface-on:border-primary surface-on:bg-primary surface-on:bg-none surface-on:text-primary-foreground surface-on:shadow-none',
        },
        {
            material: 'frosted',
            level: 'flat',
            class: 'data-active:bg-[color-mix(in_oklab,var(--card)_62%,transparent)] dark:data-active:bg-[color-mix(in_oklab,var(--card)_62%,transparent)] surface-on:bg-[color-mix(in_oklab,var(--card)_70%,transparent)] surface-on:text-foreground surface-on:shadow-[inset_0_1px_0_oklch(from_var(--card)_1_0_0_/_calc(l_*_l_*_0.35))]',
        },
        {
            material: 'frosted',
            tone: 'accent',
            class: 'border-[color-mix(in_oklab,var(--primary),white_35%)] bg-[color-mix(in_oklab,var(--primary)_82%,transparent)] text-primary-foreground hover:bg-[color-mix(in_oklab,var(--primary)_82%,transparent)] dark:bg-[color-mix(in_oklab,var(--primary)_82%,transparent)] dark:hover:bg-[color-mix(in_oklab,var(--primary)_82%,transparent)] surface-hover:bg-primary surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-[inset_0_2px_4px_oklch(0_0_0/0.25)]',
        },

        {
            material: 'milled',
            level: 'inset',
            class: 'border-input bg-[oklch(from_var(--background)_calc(l_-_0.04)_c_h)] bg-none shadow-[inset_0_2px_4px_oklch(0_0_0/0.18),0_1px_0_oklch(1_0_0/0.4)] hover:bg-[oklch(from_var(--background)_calc(l_-_0.04)_c_h)] dark:bg-[oklch(from_var(--background)_calc(l_-_0.04)_c_h)] dark:hover:bg-[oklch(from_var(--background)_calc(l_-_0.04)_c_h)] surface-press:translate-y-0 surface-on:border-primary surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-[inset_0_1px_2px_oklch(0_0_0/0.25)]',
        },
        {
            material: 'milled',
            level: 'flat',
            class: 'surface-hover:brightness-100 data-active:bg-card dark:data-active:bg-card surface-on:border-[oklch(from_var(--background)_calc(l_-_0.18)_c_h)] surface-on:bg-[repeating-linear-gradient(90deg,oklch(1_0_0/0.07)_0_1px,transparent_1px_2px,oklch(0_0_0/0.06)_2px_3px),linear-gradient(oklch(from_var(--card)_calc(l_+_0.04)_c_h),oklch(from_var(--card)_calc(l_-_0.04)_c_h))] surface-on:text-foreground surface-on:shadow-[inset_0_1px_0_oklch(1_0_0/0.45),0_1px_2px_oklch(0_0_0/0.2)]',
        },
        {
            material: 'milled',
            tone: 'accent',
            class: 'border-[color-mix(in_oklab,var(--primary),black_30%)] bg-primary bg-[repeating-linear-gradient(90deg,oklch(1_0_0/0.09)_0_1px,transparent_1px_2px,oklch(0_0_0/0.09)_2px_3px),linear-gradient(color-mix(in_oklab,var(--primary),white_14%),color-mix(in_oklab,var(--primary),black_10%))] text-primary-foreground hover:bg-primary dark:bg-primary dark:hover:bg-primary surface-on:text-primary-foreground surface-on:shadow-[inset_0_2px_4px_oklch(0_0_0/0.3)]',
        },

        {
            material: 'paper',
            level: 'inset',
            class: 'border-input bg-[oklch(from_var(--background)_calc(l_+_0.01)_c_h)] bg-none shadow-[inset_0_1px_2px_oklch(0_0_0/0.1)] hover:bg-[oklch(from_var(--background)_calc(l_+_0.01)_c_h)] dark:bg-[oklch(from_var(--background)_calc(l_+_0.01)_c_h)] dark:hover:bg-[oklch(from_var(--background)_calc(l_+_0.01)_c_h)] surface-hover:translate-y-0 surface-on:border-primary surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-none',
        },
        {
            material: 'paper',
            level: 'flat',
            class: 'data-active:bg-[oklch(from_var(--card)_calc(l_+_0.005)_calc(c_*_(1_-_l)_+_0.02_*_l_*_l)_calc(h_*_(1_-_l_*_l)_+_85_*_l_*_l))] dark:data-active:bg-[oklch(from_var(--card)_calc(l_+_0.005)_calc(c_*_(1_-_l)_+_0.02_*_l_*_l)_calc(h_*_(1_-_l_*_l)_+_85_*_l_*_l))] surface-on:bg-[oklch(from_var(--card)_calc(l_+_0.005)_calc(c_*_(1_-_l)_+_0.02_*_l_*_l)_calc(h_*_(1_-_l_*_l)_+_85_*_l_*_l))] surface-on:text-foreground surface-on:shadow-[0_1px_2px_oklch(0_0_0/0.12)]',
        },
        {
            material: 'paper',
            tone: 'accent',
            class: 'bg-primary text-primary-foreground hover:bg-primary dark:bg-primary dark:hover:bg-primary surface-on:bg-[color-mix(in_oklab,var(--primary),black_12%)] surface-on:text-primary-foreground',
        },

        {
            material: 'retro',
            level: 'inset',
            class: 'border-[var(--surface-dark)] border-r-[var(--input)] border-b-[var(--input)] dark:border-[var(--surface-dark)] dark:border-r-[var(--input)] dark:border-b-[var(--input)] bg-background hover:bg-background dark:bg-background dark:hover:bg-background shadow-[inset_1px_1px_0_var(--surface-shade)] surface-press:border-[var(--surface-dark)] surface-press:border-r-[var(--input)] surface-press:border-b-[var(--input)] surface-on:border-primary surface-on:border-r-primary surface-on:border-b-primary surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-none',
        },
        {
            material: 'retro',
            level: 'flat',
            class: 'border-transparent dark:border-transparent dark:surface-on:border-[var(--surface-light)] dark:surface-on:border-r-[var(--surface-dark)] dark:surface-on:border-b-[var(--surface-dark)] border-r-transparent border-b-transparent dark:border-r-transparent dark:border-b-transparent data-active:bg-card dark:data-active:bg-card surface-on:border-[var(--surface-light)] surface-on:border-r-[var(--surface-dark)] surface-on:border-b-[var(--surface-dark)] surface-on:bg-card surface-on:text-foreground surface-on:shadow-[inset_-1px_-1px_0_var(--surface-shade)]',
        },
        {
            material: 'retro',
            tone: 'accent',
            class: '[--surface-dark:oklch(from_var(--primary)_calc(l_-_0.45)_c_h)] [--surface-light:oklch(from_var(--primary)_calc(l_+_0.16)_c_h)] [--surface-shade:oklch(from_var(--primary)_calc(l_-_0.16)_c_h)] bg-primary hover:bg-primary dark:bg-primary dark:hover:bg-primary text-primary-foreground surface-on:text-primary-foreground',
        },
        {
            material: 'gloss',
            level: 'inset',
            class: 'border-input bg-background hover:bg-background dark:bg-background dark:hover:bg-background bg-none shadow-[inset_0_1px_3px_oklch(0_0_0/0.16)] dark:shadow-[inset_0_1px_3px_oklch(0_0_0/0.4)] surface-hover:brightness-100 surface-on:border-primary surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-[inset_0_1px_0_oklch(1_0_0/0.3)]',
        },
        {
            material: 'gloss',
            level: 'flat',
            class: 'dark:shadow-none border-transparent dark:border-transparent surface-hover:brightness-100 data-active:bg-card dark:data-active:bg-card surface-on:border-[oklch(from_var(--card)_calc(l_-_0.14)_c_h)] surface-on:bg-[linear-gradient(oklch(from_var(--card)_calc(l_+_0.07)_c_h)_0%,_oklch(from_var(--card)_calc(l_+_0.02)_c_h)_min(50%,var(--surface-reflection,1.25rem)),_oklch(from_var(--card)_calc(l_-_0.035)_c_h)_min(50%,var(--surface-reflection,1.25rem)),_oklch(from_var(--card)_calc(l_+_0.015)_c_h)_100%)] surface-on:text-foreground surface-on:shadow-[0_1px_2px_oklch(0_0_0/0.2)]',
        },
        {
            material: 'gloss',
            tone: 'accent',
            class: 'border-[oklch(from_var(--primary)_calc(l_-_0.12)_c_h)] bg-primary hover:bg-primary dark:bg-primary dark:hover:bg-primary bg-[linear-gradient(oklch(from_var(--primary)_calc(l_+_0.05)_c_h)_0%,_oklch(from_var(--primary)_calc(l_+_0.01)_c_h)_min(50%,var(--surface-reflection,1.25rem)),_oklch(from_var(--primary)_calc(l_-_0.04)_c_h)_min(50%,var(--surface-reflection,1.25rem)),_oklch(from_var(--primary)_calc(l_+_0)_c_h)_100%)] text-primary-foreground surface-on:text-primary-foreground',
        },
        {
            material: 'stitched',
            level: 'inset',
            class: 'border-solid border-input dark:border-input bg-background hover:bg-background dark:bg-background dark:hover:bg-background bg-none shadow-[inset_0_1px_3px_oklch(0_0_0/0.14)] surface-hover:border-input surface-press:translate-y-0 surface-on:border-primary surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-none',
        },
        {
            material: 'stitched',
            level: 'flat',
            class: 'border-transparent dark:border-transparent dark:surface-on:border-[color-mix(in_oklab,var(--surface-ink)_55%,var(--card))] surface-hover:border-transparent data-active:bg-card dark:data-active:bg-card surface-on:border-[color-mix(in_oklab,var(--surface-ink)_55%,var(--card))] surface-on:bg-card surface-on:text-foreground surface-on:shadow-none',
        },
        {
            material: 'stitched',
            tone: 'accent',
            class: 'border-[color-mix(in_oklab,var(--primary-foreground)_65%,var(--primary))] dark:border-[color-mix(in_oklab,var(--primary-foreground)_65%,var(--primary))] bg-primary hover:bg-primary dark:bg-primary dark:hover:bg-primary text-primary-foreground shadow-[0_0_0_calc(var(--surface-depth)*0.75_+_1px)_var(--primary),0_calc(var(--surface-depth)*1.5)_calc(var(--surface-depth)*3)_0_oklch(0_0_0/0.22)] surface-hover:border-primary-foreground surface-on:border-primary-foreground surface-on:text-primary-foreground surface-on:shadow-[0_0_0_calc(var(--surface-depth)*0.75_+_1px)_var(--primary),inset_0_1px_4px_oklch(0_0_0/0.3)]',
        },
        {
            material: 'engraved',
            level: 'inset',
            class: 'border-input dark:border-input bg-background hover:bg-background dark:bg-background dark:hover:bg-background shadow-none surface-on:border-primary surface-on:bg-primary surface-on:text-primary-foreground surface-on:shadow-none',
        },
        {
            material: 'engraved',
            level: 'flat',
            class: 'border-transparent dark:border-transparent dark:surface-on:border-[color-mix(in_oklab,var(--surface-ink)_55%,var(--card))] data-active:bg-card dark:data-active:bg-card surface-on:border-[color-mix(in_oklab,var(--surface-ink)_55%,var(--card))] surface-on:bg-card surface-on:text-foreground surface-on:shadow-none',
        },
        {
            material: 'engraved',
            tone: 'accent',
            class: 'border-primary dark:border-primary bg-primary hover:bg-primary dark:bg-primary dark:hover:bg-primary text-primary-foreground shadow-[inset_0_0_0_calc(var(--surface-depth)*0.5_+_1px)_var(--primary),inset_0_0_0_calc(var(--surface-depth)*0.5_+_2px)_color-mix(in_oklab,var(--primary-foreground)_65%,var(--primary))] surface-hover:bg-[color-mix(in_oklab,var(--primary),var(--primary-foreground)_10%)] surface-press:bg-[color-mix(in_oklab,var(--primary),black_10%)] surface-on:text-primary-foreground surface-on:shadow-[inset_0_0_0_calc(var(--surface-depth)*0.5_+_1px)_var(--primary),inset_0_0_0_calc(var(--surface-depth)*0.5_+_2px)_var(--primary-foreground)]',
        },

        {
            tone: 'tint',
            class: 'border-[color-mix(in_oklab,var(--primary)_30%,transparent)] bg-[color-mix(in_oklab,var(--primary)_14%,transparent)] bg-none text-[var(--primary-text,var(--primary))] hover:bg-[color-mix(in_oklab,var(--primary)_14%,transparent)] surface-hover:bg-[color-mix(in_oklab,var(--primary)_20%,transparent)] dark:bg-[color-mix(in_oklab,var(--primary)_14%,transparent)] dark:hover:bg-[color-mix(in_oklab,var(--primary)_14%,transparent)]',
        },
        {
            material: 'retro',
            tone: 'tint',
            class: 'dark:border-[color-mix(in_oklab,var(--primary)_30%,transparent)] border-r-[color-mix(in_oklab,var(--primary)_30%,transparent)] border-b-[color-mix(in_oklab,var(--primary)_30%,transparent)] dark:border-r-[color-mix(in_oklab,var(--primary)_30%,transparent)] dark:border-b-[color-mix(in_oklab,var(--primary)_30%,transparent)] shadow-none',
        },
        {
            material: ['gloss', 'stitched', 'engraved'],
            tone: 'tint',
            class: 'shadow-none dark:shadow-none dark:border-[color-mix(in_oklab,var(--primary)_30%,transparent)]',
        },
    ],
    defaultVariants: {
        material: 'elevated',
        level: 'raised',
        tone: 'neutral',
        strength: 'md',
    },
});

export type SurfaceProps = VariantProps<typeof surface>;

export type SurfaceMaterial = NonNullable<SurfaceProps['material']>;

export const surfaceMaterials: SurfaceMaterial[] = [
    'elevated',
    'soft',
    'glass',
    'glow',
    'spotlight',
    'tactile',
    'neobrutal',
    'neumorph',
    'bezel',
    'console',
    'stacked',
    'blueprint',
    'frosted',
    'milled',
    'paper',
    'retro',
    'gloss',
    'stitched',
    'engraved',
];
