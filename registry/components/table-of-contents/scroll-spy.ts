export function scrollSpy(nav: HTMLElement): () => void {
    let frame = 0;

    function update(): void {
        frame = 0;

        const links = [
            ...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'),
        ];
        const atEnd =
            window.scrollY > 0 &&
            window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 2;
        let current = links[0];

        for (const link of links) {
            const target = document.getElementById(
                decodeURIComponent(link.hash.slice(1)),
            );

            if (!target) {
                continue;
            }

            const offset = parseFloat(getComputedStyle(target).scrollMarginTop);

            if (atEnd || target.getBoundingClientRect().top <= offset + 1) {
                current = link;
            }
        }

        for (const link of links) {
            if (link === current) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        }
    }

    function schedule(): void {
        frame ||= requestAnimationFrame(update);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();

    return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
    };
}
