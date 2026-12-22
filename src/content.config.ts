import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Encadré « En bref » affiché en tête d'article (src/components/EnBref.astro)
const enBref = z.object({ texte: z.string(), source: z.string().optional() }).optional();

const manuel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/manuel' }),
  schema: z.object({
    title: z.string(),
    seo_title: z.string().optional(),
    description: z.string(),
    date: z.date(),
    updated: z.date().optional(),
    tags: z.array(z.string()),
    image: z.string().optional(),
    image_alt: z.string().optional(),
    en_bref: enBref,
    rubrique: z.string().optional(),
    checklist: z.string().optional(),
    // Lien vers un modèle à imprimer (page du site), affiché en bouton dans la colonne de droite
    modele: z.string().optional(),
  })
});

const cantine = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/cantine' }),
  schema: z.object({
    title: z.string(),
    seo_title: z.string().optional(),
    description: z.string(),
    date: z.date(),
    updated: z.date().optional(),
    tags: z.array(z.string()),
    image: z.string().optional(),
    image_alt: z.string().optional(),
    en_bref: enBref,
    recette_png: z.string().optional(),
    temps_prep: z.string().optional(),
    temps_cuisson: z.string().optional(),
    personnes: z.number().optional(),
    difficulte: z.string().optional(),
    energie: z.string().optional(),
    conservation: z.string().optional(),
    // Données structurées Recipe (extraits enrichis Google) — durées au format ISO 8601 (ex. PT15M)
    prepTime: z.string().regex(/^PT(\d+H)?(\d+M)?$/).optional(),
    cookTime: z.string().regex(/^PT(\d+H)?(\d+M)?$/).optional(),
    totalTime: z.string().regex(/^PT(\d+H)?(\d+M)?$/).optional(),
    recipeYield: z.string().optional(),
    recipeCategory: z.string().optional(),
    recipeCuisine: z.string().optional(),
    recipeIngredient: z.array(z.string()).optional(),
    recipeInstructions: z.array(z.string()).optional(),
    keywords: z.array(z.string()).optional(),
  })
});

const atelier = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/atelier' }),
  schema: z.object({
    title: z.string(),
    seo_title: z.string().optional(),
    description: z.string(),
    date: z.date(),
    updated: z.date().optional(),
    tags: z.array(z.string()),
    image: z.string().optional(),
    image_alt: z.string().optional(),
    en_bref: enBref,
    fiche_png: z.string().optional(),
    difficulte: z.string().optional(),
    duree: z.string().optional(),
    materiel: z.string().optional(),
  })
});

const radar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/radar' }),
  schema: z.object({
    title: z.string(),
    seo_title: z.string().optional(),
    description: z.string(),
    date: z.date(),
    updated: z.date().optional(),
    tags: z.array(z.string()),
    image: z.string().optional(),
    image_alt: z.string().optional(),
    en_bref: enBref,
    source: z.string().optional(),
    source_url: z.string().optional(),
  })
});

export const collections = { manuel, cantine, atelier, radar };