
'use client';
import React from 'react';

function mapCondition(c?: string) {
  if (!c) return undefined;
  const v = c.toLowerCase();
  if (v.includes('neu')) return 'https://schema.org/NewCondition';
  if (v.includes('wie neu')) return 'https://schema.org/UsedCondition';
  if (v.includes('gut')) return 'https://schema.org/UsedCondition';
  return 'https://schema.org/UsedCondition';
}

export default function StructuredData({ data }: { data: any }){
  const offer: any = data?.price ? {
    '@type': 'Offer',
    priceCurrency: 'EUR',
    price: String(data.price),
    availability: 'https://schema.org/InStock',
  } : undefined;
  if (data?.available_from) offer.availabilityStarts = data.available_from;
  if (data?.available_to) offer.availabilityEnds = data.available_to;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: data?.title,
    description: data?.description || '',
    category: data?.category_id || undefined,
    itemCondition: mapCondition(data?.condition),
    offers: offer,
    url: typeof window !== 'undefined' ? window.location.href : undefined,
    image: Array.isArray(data?.listing_images) ? data.listing_images.map((i:any)=> i.url) : undefined
  };
  return (<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />);
}
