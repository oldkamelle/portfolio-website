import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection, reference } from "astro:content";

// helpers
const multilingualStringSchema = z.object({
    sq: z.string(),
    en: z.string()
});

const artworkSchema = z.object({
    img_url: z.string(),
    alt: multilingualStringSchema,
    is_marked_for_portfolio: z.boolean().default(false)
});


// collections
const pages = defineCollection({
    loader: glob({base: './src/content/pages', pattern: '**/*.md'})
});

const tags = defineCollection({
    loader: file("src/data/tags.json"),
    schema: multilingualStringSchema
});

const artworkDescriptions = defineCollection({
    loader: glob({base: './src/content/artworkDescriptions', pattern: '**/*.md'}),
});

const artworks = defineCollection({
    loader: glob({base: "./src/content/artworks", pattern: "**/*.*"}),
    schema: z.object({
        title: multilingualStringSchema,
        description: z.object({
            "sq": reference("artworkDescriptions"),
            "en": reference("artworkDescriptions")
        }).optional(),
        artworks: z.array(artworkSchema),
        created_at: z.coerce.date(),
        tags: z.array(reference("tags"))
    })
});

const writings = defineCollection({
    loader: glob({base: "./src/content/writings", pattern: "**/*.md"}),
});

const writingMetadatas = defineCollection({
    loader: glob({base: "./src/content/writingMetadatas", pattern: "**/*.json"}),
    schema: z.object({
        title: multilingualStringSchema,
        tags: z.array(reference("tags")),
        bodies: z.object({
            sq: reference("writings"),
            en: reference("writings")
        })
    })
});

export const collections = { 
    pages, 
    tags, 
    artworkDescriptions,
    artworks, 
    writings, 
    writingMetadatas 
};