import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
}

export function useDocumentMeta({ title, description }: PageMetaOptions) {
  useEffect(() => {
    document.title = `${title} | Prince Dr. Adetoyi Ezekiel Olabode`;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', `${title} | Prince Dr. Adetoyi Ezekiel Olabode`);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', `${title} | Prince Dr. Adetoyi Ezekiel Olabode`);
    setMeta('meta[name="twitter:description"]', description);
  }, [title, description]);
}
