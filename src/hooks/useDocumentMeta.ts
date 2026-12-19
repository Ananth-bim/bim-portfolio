import { useEffect } from 'react';
import { profileConfig } from '../data/profile';

interface MetaOptions {
  title: string;
  description?: string;
  path?: string;
}

function setMetaTag(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function useDocumentMeta({ title, description, path = '' }: MetaOptions): void {
  useEffect(() => {
    const fullTitle = `${title} | ${profileConfig.professionalTitle}`;
    const resolvedDescription = description ?? profileConfig.site.defaultDescription;
    const normalizedBase = profileConfig.site.baseUrl.replace(/\/+$/, '');
    const normalizedPath = path.startsWith('/') ? path : path ? `/${path}` : '';
    const canonicalUrl = `${normalizedBase}${normalizedPath}`;

    document.title = fullTitle;
    setMetaTag('name', 'description', resolvedDescription);
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', resolvedDescription);
    setMetaTag('property', 'og:url', canonicalUrl);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, [title, description, path]);
}
