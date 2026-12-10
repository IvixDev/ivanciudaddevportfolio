import { describe, expect, it } from 'vitest';
import { ogImageMeta, seoMapper } from './seo.helper';

describe('ogImageMeta', () => {
    it('declares the real size and type of the share image', () => {
        expect(ogImageMeta('https://www.ivanciudad.com/og-trayectoria.jpg')).toEqual({ type: 'image/jpeg', width: 1200, height: 630 });
        expect(ogImageMeta('https://www.ivanciudad.com/ivan-japon.webp')).toEqual({ type: 'image/webp', width: 1000, height: 1000 });
    });

    it('declares nothing for an unknown image instead of a made-up size', () => {
        expect(ogImageMeta('https://www.ivanciudad.com/unknown.png')).toEqual({});
    });
});

describe('seoMapper', () => {
    it('uses the image metadata and keeps one canonical', () => {
        const seo = seoMapper('Title', 'Description', 'https://www.ivanciudad.com/en', 'https://www.ivanciudad.com/og-trayectoria.jpg', 'Alt', undefined, 'en');
        expect(seo.canonical).toBe('https://www.ivanciudad.com/en');
        expect(seo.openGraph.image).toEqual({ alt: 'Alt', type: 'image/jpeg', width: 1200, height: 630 });
        expect(seo.openGraph.optional?.locale).toBe('en_US');
    });
});
