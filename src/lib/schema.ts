import { SITE } from './site';

type WithContext<T> = T & { '@context': 'https://schema.org' };

export function organizationSchema(): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    alternateName: SITE.shortName,
    url: SITE.url,
    logo: `${SITE.url}/images/og/logo.png`,
    image: `${SITE.url}${SITE.founder.image}`,
    description: SITE.description,
    founder: {
      '@type': 'Person',
      name: SITE.founder.name,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.location.city,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.countryCode,
      postalCode: SITE.location.postcode,
    },
    sameAs: Object.values(SITE.socials),
  };
}

export function websiteSchema(): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    publisher: { '@id': `${SITE.url}/#organization` },
    inLanguage: 'en-GB',
  };
}

export function localBusinessSchema(opts: {
  url?: string;
  areaServed?: string[];
  pageTitle?: string;
} = {}): WithContext<Record<string, unknown>> {
  const url = opts.url || SITE.url;
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'HealthClub', 'SportsActivityLocation'],
    '@id': `${url}#localbusiness`,
    name: SITE.name,
    description: opts.pageTitle || SITE.description,
    url,
    image: `${SITE.url}${SITE.founder.image}`,
    telephone: SITE.contact.telephone,
    email: SITE.contact.email,
    priceRange: '££',
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.location.city,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.countryCode,
      postalCode: SITE.location.postcode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.location.lat,
      longitude: SITE.location.lng,
    },
    areaServed: (opts.areaServed && opts.areaServed.length > 0
      ? opts.areaServed
      : ['Sheffield', 'South Yorkshire', 'United Kingdom']
    ).map((name) => ({ '@type': 'City', name })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '06:00',
        closes: '20:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday'],
        opens: '08:00',
        closes: '14:00',
      },
    ],
    sameAs: Object.values(SITE.socials),
  };
}

export function personSchema(): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE.url}/about#maciej`,
    name: SITE.founder.name,
    givenName: SITE.founder.firstName,
    jobTitle: SITE.founder.role,
    description: SITE.founder.bio,
    image: `${SITE.url}${SITE.founder.image}`,
    url: `${SITE.url}/about`,
    worksFor: { '@id': `${SITE.url}/#organization` },
    knowsAbout: [...SITE.founder.knowsAbout],
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.location.city,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.countryCode,
    },
    sameAs: Object.values(SITE.socials),
  };
}

export function articleSchema(opts: {
  title: string;
  description: string;
  url: string;
  image?: string;
  publishedAt: string | Date;
  updatedAt?: string | Date;
  author?: string;
  section?: string;
}): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    image: opts.image ? `${SITE.url}${opts.image.startsWith('/') ? '' : '/'}${opts.image}` : `${SITE.url}${SITE.defaultOgImage}`,
    datePublished: new Date(opts.publishedAt).toISOString(),
    dateModified: new Date(opts.updatedAt || opts.publishedAt).toISOString(),
    author: {
      '@type': 'Person',
      name: opts.author || SITE.founder.name,
      url: `${SITE.url}/about`,
    },
    publisher: { '@id': `${SITE.url}/#organization` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': opts.url },
    articleSection: opts.section,
  };
}

export function faqPageSchema(items: { q: string; a: string }[]): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  url: string;
  priceCurrency?: string;
  price?: string;
  priceSpecification?: { price: number; priceCurrency?: string; billingDuration?: string };
  serviceType?: string;
}): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    provider: { '@id': `${SITE.url}/#organization` },
    serviceType: opts.serviceType || 'Online Fitness Coaching',
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
    audience: { '@type': 'PeopleAudience', audienceType: 'Working men 30-50' },
    ...(opts.price && {
      offers: {
        '@type': 'Offer',
        price: opts.price,
        priceCurrency: opts.priceCurrency || 'GBP',
        availability: 'https://schema.org/InStock',
        ...(opts.priceSpecification && {
          priceSpecification: {
            '@type': 'PriceSpecification',
            price: opts.priceSpecification.price,
            priceCurrency: opts.priceSpecification.priceCurrency || 'GBP',
            ...(opts.priceSpecification.billingDuration && { billingDuration: opts.priceSpecification.billingDuration }),
          },
        }),
      },
    }),
  };
}

export function howToSchema(opts: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
  totalTime?: string;
}): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: opts.name,
    description: opts.description,
    totalTime: opts.totalTime,
    step: opts.steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function definedTermSchema(opts: {
  name: string;
  description: string;
  url: string;
  alternateName?: string;
  termCode?: string;
  inDefinedTermSet?: string;
}): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    ...(opts.alternateName && { alternateName: opts.alternateName }),
    ...(opts.termCode && { termCode: opts.termCode }),
    ...(opts.inDefinedTermSet && { inDefinedTermSet: opts.inDefinedTermSet }),
  };
}

export function definedTermSetSchema(opts: {
  name: string;
  description: string;
  url: string;
  hasDefinedTerm: { name: string; description: string; url: string }[];
}): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    hasDefinedTerm: opts.hasDefinedTerm.map((t) => ({
      '@type': 'DefinedTerm',
      name: t.name,
      description: t.description,
      url: t.url,
    })),
  };
}

export function webApplicationSchema(opts: {
  name: string;
  description: string;
  url: string;
  applicationCategory?: string;
}): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    applicationCategory: opts.applicationCategory || 'HealthApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'GBP',
    },
  };
}
