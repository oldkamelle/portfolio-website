import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection, reference } from "astro:content";

const multilingualStringSchema = z.object({
    sq: z.string(),
    en: z.string()
});

const pages = defineCollection({
    loader: glob({base: './src/content/pages', pattern: '**/*.md'})
});

const tags = defineCollection({
    loader: file("src/data/tags.json"),
    schema: multilingualStringSchema
});

const artworks = defineCollection({
    loader: glob({base: "./src/content/artworks", pattern: "**/*.*"}),
    schema: z.object({
        img_url: z.string(),
        is_marked_for_portfolio: z.boolean().default(false)
    })
});

const artPieces = defineCollection({
    loader: glob({base: "./src/content/artPieces", pattern: "**/*.*"}),
    schema: z.object({
        title: multilingualStringSchema,
        description: multilingualStringSchema,
        artworks: z.array(reference("artworks")),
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
    artworks, 
    artPieces, 
    writings, 
    writingMetadatas 
};