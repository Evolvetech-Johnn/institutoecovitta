import { useEffect } from 'react';

interface SeoProps {
  title: string;
  description: string;
  ogImage?: string;
  url?: string;
}

export function useSeoMeta({ title, description, ogImage, url }: SeoProps) {
  useEffect(() => {
    // Update basic meta tags
    document.title = title;
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    // Update Open Graph tags
    const updateOgTag = (property: string, content: string) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    updateOgTag('og:title', title);
    updateOgTag('og:description', description);
    updateOgTag('og:type', 'website');
    
    if (ogImage) updateOgTag('og:image', ogImage);
    if (url) updateOgTag('og:url', url);

  }, [title, description, ogImage, url]);
}
