import { useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

/**
 * SEOHead: Dynamically injects and synchronizes page title, Open Graph cards,
 * Twitter preview cards, canonical URLs, and Schema.org JSON-LD structured data into the document <head>.
 */
export default function SEOHead() {
  const { settings, profile } = usePortfolio();

  useEffect(() => {
    // 1. Update Document Title
    const titleText = settings.seoTitle || `${profile.name} — ${profile.role}`;
    document.title = titleText;

    // 2. Canonical & Absolute URL resolution
    const currentOrigin = window.location.origin;
    const currentUrl = currentOrigin + window.location.pathname;

    // Resolve absolute image URL for Open Graph & Twitter crawlers
    const rawImage = settings.ogImage || '/assets/images/og_social_preview_1791012895485.jpg';
    const absoluteImageUrl = rawImage.startsWith('http')
      ? rawImage
      : `${currentOrigin}${rawImage.startsWith('/') ? '' : '/'}${rawImage}`;

    const descriptionText =
      settings.seoDescription ||
      `Portfolio of ${profile.name} — ${profile.role} building modern web applications and SAP ABAP S/4HANA enterprise solutions.`;

    // Helper: update or insert a <meta> tag
    const setMetaTag = (attributeName: 'name' | 'property', key: string, content: string) => {
      let element = document.querySelector(`meta[${attributeName}="${key}"]`) as HTMLMetaElement | null;
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attributeName, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Standard Meta
    setMetaTag('name', 'description', descriptionText);
    setMetaTag('name', 'author', profile.name);
    setMetaTag('name', 'robots', 'index, follow, max-image-preview:large');

    // Open Graph / Facebook / LinkedIn / WhatsApp / Slack
    setMetaTag('property', 'og:type', 'profile');
    setMetaTag('property', 'og:title', titleText);
    setMetaTag('property', 'og:description', descriptionText);
    setMetaTag('property', 'og:url', currentUrl);
    setMetaTag('property', 'og:site_name', `${profile.name} Portfolio`);
    setMetaTag('property', 'og:image', absoluteImageUrl);
    setMetaTag('property', 'og:image:secure_url', absoluteImageUrl);
    setMetaTag('property', 'og:image:type', 'image/jpeg');
    setMetaTag('property', 'og:image:width', '1200');
    setMetaTag('property', 'og:image:height', '630');
    setMetaTag('property', 'og:image:alt', `${profile.name} — Web Developer & SAP ABAP Developer`);
    setMetaTag('property', 'og:locale', 'en_US');

    // Twitter / X Social Share Card
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', titleText);
    setMetaTag('name', 'twitter:description', descriptionText);
    setMetaTag('name', 'twitter:image', absoluteImageUrl);
    setMetaTag('name', 'twitter:image:alt', `${profile.name} Portfolio Social Card`);
    setMetaTag('name', 'twitter:creator', '@itsabhay004');

    // Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', currentUrl);

    // Schema.org Structured Data (JSON-LD)
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${currentUrl}#website`,
          url: currentUrl,
          name: `${profile.name} Portfolio`,
          description: descriptionText,
          inLanguage: 'en-US',
          publisher: {
            '@id': `${currentUrl}#abhay-sonone`,
          },
        },
        {
          '@type': 'ProfilePage',
          '@id': `${currentUrl}#profile`,
          url: currentUrl,
          name: titleText,
          description: descriptionText,
          inLanguage: 'en-US',
          isPartOf: {
            '@id': `${currentUrl}#website`,
          },
          mainEntity: {
            '@id': `${currentUrl}#abhay-sonone`,
          },
        },
        {
          '@type': 'Person',
          '@id': `${currentUrl}#abhay-sonone`,
          name: profile.name,
          jobTitle: profile.role,
          description: profile.bio,
          image: absoluteImageUrl,
          email: profile.email,
          url: currentOrigin,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Palghar',
            addressRegion: 'Maharashtra',
            addressCountry: 'IN',
          },
          alumniOf: {
            '@type': 'EducationalOrganization',
            name: profile.college,
          },
          sameAs: [
            profile.github,
            profile.linkedin,
            profile.youtube,
          ].filter(Boolean),
          knowsAbout: [
            'Web Development',
            'React',
            'TypeScript',
            'SAP ABAP',
            'S/4HANA',
            'ABAP Cloud',
            'RAP (RESTful Application Programming)',
            'Core Data Services (CDS)',
            'Full-Stack Architecture',
            'Node.js',
            'Tailwind CSS',
          ],
        },
      ],
    };

    let scriptTag = document.getElementById('schema-jsonld') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.getElementById('schema-jsonld-static') as HTMLScriptElement | null;
    }
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'schema-jsonld';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(structuredData);
  }, [settings.seoTitle, settings.seoDescription, settings.ogImage, profile]);

  return null;
}
