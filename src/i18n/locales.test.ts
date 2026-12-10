import { describe, expect, it } from 'vitest';
import es from './locales/es.json';
import en from './locales/en.json';

type Node = string | number | boolean | null | undefined | readonly Node[] | { readonly [key: string]: Node };

/** Rutas de todas las claves de objeto (los índices de listas se omiten: las listas pueden tener otro orden). */
function keyPaths(node: Node, prefix = ''): string[] {
    if (Array.isArray(node)) return node.flatMap((item) => keyPaths(item, `${prefix}[]`));
    if (node === null || node === undefined || typeof node !== 'object') return [];
    return Object.entries(node).flatMap(([key, value]) => {
        const path = prefix ? `${prefix}.${key}` : key;
        return [path, ...keyPaths(value, path)];
    });
}

describe('locales', () => {
    it('es and en have the same keys', () => {
        const esKeys = [...new Set(keyPaths(es))].sort();
        const enKeys = [...new Set(keyPaths(en))].sort();
        expect(enKeys).toEqual(esKeys);
    });

    it('keep the projects count in plain words, with its placeholder', () => {
        for (const messages of [es, en]) {
            for (const template of [messages.projects.count, messages.projects.count_one]) {
                expect(template).toContain('{count}');
                expect(template).not.toMatch(/~\//);
            }
        }
    });
});
