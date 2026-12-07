import React, { useEffect } from 'react';
import { AURA_SERVICES } from '../data/auraData';

interface SEOHeadProps {
  activeTab: string;
  serviceSlug?: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ activeTab, serviceSlug }) => {
  useEffect(() => {
    let title = 'Aura Artistry | Premier 3D Digital Art, AI SaaS & Game Dev Studio';
    let description = 'Pioneering 3D environments, Discord bots, AI SaaS platforms, VTuber rigging, Unreal Engine 5 games, and stream overlays for next-generation creators.';
    let keywords = '3D art studio, Discord bots, AI SaaS, VTuber rigging, stream overlays, Unreal Engine 5, comic book art, WebGL 3D';
    let canonical = 'https://auraartistry.com/';

    const currentService = serviceSlug ? AURA_SERVICES.find(s => s.slug === serviceSlug) : null;

    if (activeTab === 'services' && currentService) {
      title = `${currentService.title} | Aura Artistry Studio Services`;
      description = currentService.description || currentService.heroCopy;
      keywords = `${currentService.title}, ${currentService.category}, studio services, Aura Artistry`;
      canonical = `https://auraartistry.com/services/${currentService.slug}`;
    } else if (activeTab === 'services') {
      title = `Studio Services Directory | Aura Artistry`;
      description = `Browse all 16 custom studio services including 3D web design, Discord bots, AI SaaS platforms, and VTuber rigging.`;
      canonical = `https://auraartistry.com/services`;
    } else if (activeTab === 'about') {
      title = 'About Studio & Team | Aura Artistry 3D Engineering';
      description = 'Meet the elite 3D artists, game developers, AI prompt engineers, and creative directors behind Aura Artistry Studio.';
      canonical = 'https://auraartistry.com/about';
    } else if (activeTab === 'pricing') {
      title = 'Studio Pricing & Service Rate Map | Aura Artistry';
      description = 'Transparent tier packages for 3D art, Discord bot automation, AI SaaS development, VTuber rigging, and mobile games.';
      canonical = 'https://auraartistry.com/pricing';
    } else if (activeTab === 'shop') {
      title = '3D Digital Marketplace & Asset Vault | Aura Artistry';
      description = 'Browse and download premium 3D models, Blender shaders, stream HUD templates, VTuber avatars, and motion assets.';
      canonical = 'https://auraartistry.com/shop';
    } else if (activeTab === 'kits') {
      title = 'All-In-One Studio Asset Kits & Bundles | Aura Artistry';
      description = 'Complete studio creator bundles combining 3D scenes, audio reactive HUDs, VTuber models, and branding suites.';
      canonical = 'https://auraartistry.com/kits';
    } else if (activeTab === 'contact') {
      title = 'Commission Studio & Contact Team | Aura Artistry';
      description = 'Send a direct commission brief or custom order request to our 3D art directors and full-stack software engineers.';
      canonical = 'https://auraartistry.com/contact';
    }

    // Update Document Title
    document.title = title;

    // Helper to update meta tag content
    const setMetaTag = (selector: string, attrName: string, attrVal: string, content: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonical);
    setMetaTag('meta[property="twitter:title"]', 'property', 'twitter:title', title);
    setMetaTag('meta[property="twitter:description"]', 'property', 'twitter:description', description);

    // Update Canonical Link
    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonical);

    // Inject JSON-LD Schema
    const schemaId = 'aura-jsonld-schema';
    let scriptEl = document.getElementById(schemaId) as HTMLScriptElement;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const jsonLdData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': 'https://auraartistry.com/#organization',
          'name': 'Aura Artistry Studio',
          'url': 'https://auraartistry.com/',
          'logo': 'https://auraartistry.com/logo.png',
          'description': 'Premier 3D Digital Art, AI SaaS & Game Development Studio.',
          'sameAs': [
            'https://x.com/auraartistry',
            'https://discord.com/users/751613643136827512',
            'https://youtube.com/auraartistry'
          ]
        },
        {
          '@type': 'WebSite',
          '@id': 'https://auraartistry.com/#website',
          'url': 'https://auraartistry.com/',
          'name': 'Aura Artistry Studio',
          'publisher': { '@id': 'https://auraartistry.com/#organization' }
        },
        {
          '@type': 'ProfessionalService',
          'name': 'Aura Artistry Creative & Software Studio',
          'image': 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
          'priceRange': '$$$',
          'address': {
            '@type': 'PostalAddress',
            'addressCountry': 'US'
          },
          'hasOfferCatalog': {
            '@type': 'OfferCatalog',
            'name': 'Aura Artistry Digital Services Catalog',
            'itemListElement': AURA_SERVICES.slice(0, 8).map((srv, idx) => ({
              '@type': 'Offer',
              'itemOffered': {
                '@type': 'Service',
                'name': srv.title,
                'description': srv.description
              },
              'position': idx + 1
            }))
          }
        },
        {
          '@type': 'BreadcrumbList',
          'itemListElement': [
            {
              '@type': 'ListItem',
              'position': 1,
              'name': 'Home',
              'item': 'https://auraartistry.com/'
            },
            {
              '@type': 'ListItem',
              'position': 2,
              'name': activeTab.toUpperCase(),
              'item': canonical
            }
          ]
        }
      ]
    };

    scriptEl.textContent = JSON.stringify(jsonLdData);
  }, [activeTab, serviceSlug]);

  return null;
};
