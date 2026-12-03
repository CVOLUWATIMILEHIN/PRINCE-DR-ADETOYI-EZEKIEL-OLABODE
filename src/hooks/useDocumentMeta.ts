import { useEffect } from 'react';
import { EXECUTIVE_IDENTITY } from '../data/profile';

interface PageMetaOptions {
  title: string;
  description: string;
}

const DEFAULT_OG_IMAGE_PATH = '/images/og-adetoyi-olabode.jpg';

export function useDocumentMeta({ title, description }: PageMetaOptions) {
  useEffect(() => {
    const pathname = window.location.pathname || '/';
    const canonicalUrl = `${window.location.origin}${pathname === '/' ? '/' : pathname.replace(/\/+$/, '')}`;
    const absoluteOgImage = `${window.location.origin}${DEFAULT_OG_IMAGE_PATH}`;

    const fullTitle =
      pathname === '/'
        ? `${EXECUTIVE_IDENTITY.fullName} – Executive Portfolio`
        : `${title} | ${EXECUTIVE_IDENTITY.fullName}`;

    document.title = fullTitle;

    const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteOgImage);
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteOgImage);
  }, [title, description]);
}
