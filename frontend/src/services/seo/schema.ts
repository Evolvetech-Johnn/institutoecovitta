export function getLocalBusinessSchema(tenantInfo: any = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness", // or HairSalon if it were the Barbearia
    "name": tenantInfo.name || "Instituto Ecovitta",
    "image": tenantInfo.image || "https://institutoecovitta.org.br/assets/logoecovita.png",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": tenantInfo.streetAddress || "Endereço Principal",
      "addressLocality": tenantInfo.city || "Cidade",
      "addressRegion": tenantInfo.region || "Estado",
      "addressCountry": "BR"
    },
    "telephone": tenantInfo.telephone || "+55 00 0000-0000",
    "url": tenantInfo.url || "https://institutoecovitta.org.br"
  };
}
