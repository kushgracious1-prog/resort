import React from "react";

export function JsonLdSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Kyma Bay Resort & Spa",
    "description": "Boutique 42-suite resort on the Náxima Coast in the Aegean Sea. Sun-warmed hospitality shaped by three generations of family stewardship.",
    "url": "https://kymabayresort.com",
    "telephone": "+30 22840 91000",
    "email": "stay@kymabayresort.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Náxima Coastal Road",
      "addressLocality": "Náxima",
      "addressRegion": "Aegean Islands",
      "addressCountry": "GR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 37.085,
      "longitude": 25.15
    },
    "priceRange": "€380 - €2100",
    "starRating": {
      "@type": "Rating",
      "ratingValue": "5"
    },
    "amenityFeature": [
      {
        "@type": "LocationFeatureSpecification",
        "name": "Thalassotherapy Spa",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Taverna Náxima & Wine Bar",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Private Swimming Cove",
        "value": true
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
