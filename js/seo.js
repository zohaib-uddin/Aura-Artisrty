/* introduced by prompt sixteen */
// Aura Artistry — SEO Manager & Dynamic JSON-LD Structured Data Injector

import { seoMeta, organizationSchema } from './data.js';

export function initSEOEngine() {
  const path = window.location.pathname.toLowerCase();
  let matchedKey = 'home';

  if (path.includes('shop')) matchedKey = 'shop';
  else if (path.includes('kits')) matchedKey = 'kits';
  else if (path.includes('drops')) matchedKey = 'drops';
  else if (path.includes('custom-order')) matchedKey = 'custom-order';
  else if (path.includes('portal')) matchedKey = 'portal';
  else if (path.includes('stories')) matchedKey = 'stories';
  else if (path.includes('comic-reader')) matchedKey = 'comic-reader';
  else if (path.includes('vip')) matchedKey = 'vip';
  else if (path.includes('help')) matchedKey = 'help';
  else if (path.includes('affiliates')) matchedKey = 'affiliates';
  else if (path.includes('privacy')) matchedKey = 'privacy';
  else if (path.includes('terms')) matchedKey = 'terms';
  else if (path.includes('sitemap')) matchedKey = 'sitemap';
  else if (path.includes('404')) matchedKey = '404';

  const meta = seoMeta[matchedKey] || seoMeta['home'];

  // 1. Set Title
  document.title = meta.title;

  // 2. Set/Update Meta Description
  setMetaTag('description', meta.description);

  // 3. Open Graph Tags
  setMetaTag('og:title', meta.title, 'property');
  setMetaTag('og:description', meta.description, 'property');
  setMetaTag('og:image', meta.ogImage, 'property');
  setMetaTag('og:type', meta.type || 'website', 'property');
  setMetaTag('og:url', window.location.href, 'property');

  // 4. Twitter Card Tags
  setMetaTag('twitter:card', 'summary_large_image');
  setMetaTag('twitter:title', meta.title);
  setMetaTag('twitter:description', meta.description);
  setMetaTag('twitter:image', meta.ogImage);

  // 5. Inject JSON-LD
  injectJSONLD(matchedKey, meta);
}

function setMetaTag(nameOrProperty, content, attrType = 'name') {
  let element = document.querySelector(`meta[${attrType}="${nameOrProperty}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrType, nameOrProperty);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function injectJSONLD(pageKey, meta) {
  // Remove any existing JSON-LD script injected by Aura
  const oldScript = document.getElementById('aura-json-ld');
  if (oldScript) oldScript.remove();

  const schemas = [];

  // Always include Organization & WebSite on home
  if (pageKey === 'home') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      'name': organizationSchema.name,
      'url': window.location.origin,
      'logo': `${window.location.origin}/assets/logo.png`,
      'sameAs': organizationSchema.sameAs,
      'contactPoint': organizationSchema.contactPoint
    });

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      'name': organizationSchema.name,
      'url': window.location.origin,
      'potentialAction': {
        '@type': 'SearchAction',
        'target': `${window.location.origin}/pages/shop.html?q={search_term_string}`,
        'query-input': 'required name=search_term_string'
      }
    });
  }

  // BreadcrumbList for subpages
  if (pageKey !== 'home') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Home',
          'item': `${window.location.origin}/index.html`
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': meta.title.replace('Aura Artistry | ', ''),
          'item': window.location.href
        }
      ]
    });
  }

  // Service with OfferCatalog on custom-order
  if (pageKey === 'custom-order') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      'name': 'Aura Artistry Custom 3D & VTuber Production Studio',
      'provider': {
        '@type': 'Organization',
        'name': organizationSchema.name
      },
      'serviceType': '3D Avatar Modeling, VTuber Rigging, Motion Overlay Studio',
      'hasOfferCatalog': {
        '@type': 'OfferCatalog',
        'name': 'Aura Artistry Custom Services',
        'itemListElement': [
          {
            '@type': 'Offer',
            'itemOffered': {
              '@type': 'Service',
              'name': '3D PFP & Bust Modeling'
            },
            'price': '180.00',
            'priceCurrency': 'USD'
          },
          {
            '@type': 'Offer',
            'itemOffered': {
              '@type': 'Service',
              'name': 'Full-Body VTuber Rigging'
            },
            'price': '450.00',
            'priceCurrency': 'USD'
          }
        ]
      }
    });
  }

  // Product Catalog on shop
  if (pageKey === 'shop') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      'name': 'Aura Artistry 3D Store Digital Asset Catalog',
      'numberOfItems': 24
    });
  }

  // FAQPage on help
  if (pageKey === 'help') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'How do commercial IP rights work for 3D assets?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'All Aura Artistry products include 100% full commercial monetization rights for streaming, merchandise, games, and VTubing.'
          }
        },
        {
          '@type': 'Question',
          'name': 'What file formats are delivered?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'We deliver VRM, FBX, OBJ, Unity Packages with PhysBones, and 4K PBR texture maps.'
          }
        }
      ]
    });
  }

  // CreativeWork on comic-reader & portfolio
  if (pageKey === 'comic-reader' || pageKey === 'stories') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      'name': 'Aura Chronicles: Issue #1 - The Neon Spark',
      'author': {
        '@type': 'Organization',
        'name': organizationSchema.name
      },
      'genre': 'Cyberpunk Cyber-Comic',
      'description': 'Interactive motion reader featuring 3D foil covers and voice synthesis.'
    });
  }

  if (schemas.length > 0) {
    const script = document.createElement('script');
    script.id = 'aura-json-ld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schemas.length === 1 ? schemas[0] : schemas, null, 2);
    document.head.appendChild(script);
  }
}
