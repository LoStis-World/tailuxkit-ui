import type { Snippet } from 'svelte';
import Root from './seo.svelte';

type SeoProps = {
    title?: string;
    siteName?: string;
    separator?: string;
    description?: string;
    url?: string;
    image?: string;
    imageAlt?: string;
    type?: string;
    locale?: string;
    twitterSite?: string;
    keywords?: string;
    noindex?: boolean;
    jsonLd?: Record<string, unknown> | Record<string, unknown>[];
    children?: Snippet;
};

export { Root, Root as Seo, type SeoProps };
export default Root;
