import type { InfoSeoProps } from "../types/types"
import type { Lang } from "../i18n/utils"

const OG_LOCALES = { es: "es_ES", en: "en_US" } as const satisfies Record<Lang, string>

/** Tamaño y tipo reales de las imágenes de `public/` que se usan como og:image (se declaran tal cual). */
const OG_IMAGES = {
  "og-trayectoria.jpg": { type: "image/jpeg", width: 1200, height: 630 },
  "proyectos-buscaminas.webp": { type: "image/webp", width: 884, height: 762 },
  "ivan-japon.webp": { type: "image/webp", width: 1000, height: 1000 },
} as const

/** Metadatos de una og:image a partir de su URL; vacío si la imagen no está en la tabla. */
export const ogImageMeta = (image: string) => {
  const file = image.split("/").pop() ?? ""
  return Object.entries(OG_IMAGES).find(([name]) => name === file)?.[1] ?? {}
}

export const seoMapper = (title: string, description: string, url: string, image: string, imageAlt?: string, canonical?: string, lang: Lang = "es"): InfoSeoProps => {
  const imgAlt = imageAlt ?? title;
  return {
    title,
    description,
    canonical: canonical ?? url,
    openGraph: {
      basic: {
        title,
        type: "website",
        image,
        url,
      },
      optional: {
        description,
        locale: OG_LOCALES[lang],
        localeAlternate: [OG_LOCALES[lang === "es" ? "en" : "es"]],
        siteName: "Iván Ciudad Portfolio",
      },
      image: {
        alt: imgAlt,
        ...ogImageMeta(image),
      }
    },
    twitter: {
      title,
      description,
      image,
      card: "summary_large_image",
    },
    extend: {
      link: [],
      meta: [
        { name: "twitter:image:alt", content: imgAlt },
        { name: "theme-color", content: "#0B1120" }
      ],
    },
  }
}