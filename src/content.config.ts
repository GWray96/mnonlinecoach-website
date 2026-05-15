import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(120),
      description: z.string().max(200),
      category: z.enum(['NUTRITION', 'TRAINING', 'MINDSET', 'RESULTS', 'GUIDES']),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      hero: image().optional(),
      heroAlt: z.string().optional(),
      author: z.string().default('Maciej Nowicki'),
      tags: z.array(z.string()).default([]),
      readingTime: z.number().optional(),
      draft: z.boolean().default(false),
      featured: z.boolean().default(false),
      relatedCalculators: z.array(z.string()).default([]),
      relatedGoals: z.array(z.string()).default([]),
      faq: z
        .array(z.object({ q: z.string(), a: z.string() }))
        .optional(),
    }),
});

const resources = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/resources' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(120),
      description: z.string().max(200),
      type: z.enum(['pdf', 'cheatsheet', 'template', 'guide', 'checklist']),
      pdfPath: z.string(),
      gated: z.boolean().default(true),
      heroImage: image().optional(),
      ctaService: z.enum(['challenge', 'coaching', 'community', 'calculator']).default('challenge'),
      tags: z.array(z.string()).default([]),
      publishedAt: z.coerce.date(),
      draft: z.boolean().default(false),
    }),
});

const locations = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/locations' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().optional(),
    metaDescription: z.string(),
    areaType: z.enum(['city', 'suburb', 'region', 'online-city']),
    parentSlug: z.string().optional(),
    city: z.string(),
    region: z.string().default('South Yorkshire'),
    country: z.string().default('United Kingdom'),
    postcodes: z.array(z.string()).default([]),
    lat: z.number().optional(),
    lng: z.number().optional(),
    isOnline: z.boolean().default(false),
    serviceFocus: z.string(),
    landmarks: z.array(z.string()).default([]),
    nearbySlugs: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    introBody: z.string(),
    publishedAt: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const goals = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/goals' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().optional(),
    metaDescription: z.string(),
    primaryGoal: z.enum(['fat-loss', 'muscle', 'recomp', 'cut', 'bulk', 'consistency']),
    targetAudience: z.enum(['men', 'women', 'over-40', 'beginners', 'busy-parents', 'general']).default('general'),
    tactic: z.string(),
    relatedCalcSlugs: z.array(z.string()).default([]),
    relatedBlogSlugs: z.array(z.string()).default([]),
    relatedResourceSlugs: z.array(z.string()).default([]),
    timeframe: z.string().optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    publishedAt: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const calculators = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/calculators' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().optional(),
    metaDescription: z.string(),
    h1: z.string(),
    calcType: z.enum(['tdee', 'bmr', 'macro', 'protein', 'calorie-deficit', 'body-fat']),
    description: z.string(),
    externalUrl: z.string().url(),
    primaryKeyword: z.string(),
    secondaryKeywords: z.array(z.string()).default([]),
    monthlySearches: z.number().optional(),
    useCases: z.array(z.string()).default([]),
    inputsExplainer: z.array(z.object({ label: z.string(), explanation: z.string() })).default([]),
    commonMistakes: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    relatedCalcSlugs: z.array(z.string()).default([]),
    relatedBlogSlugs: z.array(z.string()).default([]),
    order: z.number().default(0),
    publishedAt: z.coerce.date(),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    metaDescription: z.string(),
    tagline: z.string(),
    priceLabel: z.string(),
    priceAmount: z.number().optional(),
    duration: z.string(),
    summary: z.string(),
    includes: z.array(z.string()),
    whoItsFor: z.array(z.string()),
    whoItsNotFor: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    primaryCta: z.object({ label: z.string(), href: z.string() }),
    secondaryCta: z.object({ label: z.string(), href: z.string() }).optional(),
    order: z.number().default(0),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/testimonials' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      age: z.number().optional(),
      occupation: z.string().optional(),
      location: z.string().optional(),
      quote: z.string(),
      result: z.string(),
      beforeImage: image().optional(),
      afterImage: image().optional(),
      services: z.array(z.enum(['challenge', '1-to-1', 'community'])).default(['challenge']),
      dateCompleted: z.string().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(0),
    }),
});

const faq = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/faq' }),
  schema: z.object({
    topic: z.string(),
    order: z.number().default(0),
    questions: z.array(z.object({ q: z.string(), a: z.string() })),
    appearsOn: z.array(z.string()).default(['general']),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/case-studies' }),
  schema: ({ image }) =>
    z.object({
      // Identity
      name: z.string(),
      pseudonym: z.boolean().default(false),
      age: z.number().optional(),
      occupation: z.string().optional(),
      location: z.string().optional(),
      permissionConfirmed: z.boolean(),

      // The headline result (used on cards + meta)
      headline: z.string(), // e.g. "Down 11kg in 28 days"
      service: z.enum(['challenge', '1-to-1', 'both']),
      duration: z.string(), // e.g. "28 days", "12 weeks"

      // Starting point
      startWeight: z.string().optional(), // "102 kg"
      startBodyFat: z.string().optional(),
      trainingHistory: z.string().optional(),
      triedBefore: z.string().optional(),

      // End point
      endWeight: z.string().optional(),
      endBodyFat: z.string().optional(),
      totalChange: z.string(), // "-11 kg"
      nonScaleWins: z.array(z.string()).default([]),

      // Quotes (their voice)
      quotePrimary: z.string(),
      quoteAdvice: z.string().optional(),
      quoteDifference: z.string().optional(),

      // Honest stuff
      hardestPart: z.string().optional(),
      surprises: z.string().optional(),
      stillStruggling: z.string().optional(),

      // Images — provide EITHER (beforeImage + afterImage) OR compositeImage
      beforeImage: image().optional(),
      afterImage: image().optional(),
      compositeImage: image().optional(),
      progressImages: z.array(image()).default([]),
      heroPosition: z.enum(['before-after', 'after-only', 'composite']).default('before-after'),

      // Cross-references
      relatedGoals: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      order: z.number().default(0),

      // Meta
      publishedAt: z.coerce.date(),
      draft: z.boolean().default(false),
    }),
});

const glossary = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/glossary' }),
  schema: z.object({
    term: z.string(),
    abbreviation: z.string().optional(),
    shortDefinition: z.string().max(400),
    metaTitle: z.string().optional(),
    metaDescription: z.string(),
    primaryKeyword: z.string(),
    relatedKeywords: z.array(z.string()).default([]),
    category: z.enum(['nutrition', 'training', 'recovery', 'method', 'physiology', 'measurement']),
    alphabetLetter: z.string().length(1),
    relatedCalcSlugs: z.array(z.string()).default([]),
    relatedBlogSlugs: z.array(z.string()).default([]),
    relatedGoalSlugs: z.array(z.string()).default([]),
    relatedGlossarySlugs: z.array(z.string()).default([]),
    ctaService: z.enum(['challenge', 'coaching', 'community', 'calculator']).default('community'),
    monthlySearches: z.number().optional(),
    keywordDifficulty: z.number().optional(),
    publishedAt: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, resources, locations, goals, calculators, services, testimonials, faq, caseStudies, glossary };
