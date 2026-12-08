import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { products } from '../../../../../data/products';
import { translations } from '../../../../../data/translations';
import { SUPPORTED_LANGS, isValidLanguage } from '../../../../../lib/i18n-routing';
import { buildLocalizedMetadata } from '../../../../../lib/seo';
import { ProductDetailClient } from './ProductDetailClient';

export function generateStaticParams() {
  return SUPPORTED_LANGS.flatMap((lang) =>
    products.map((product) => ({ lang, id: product.id }))
  );
}

export function generateMetadata({
  params,
}: {
  params: { lang: string; id: string };
}): Metadata {
  if (!isValidLanguage(params.lang)) return {};
  const product = products.find((p) => p.id === params.id);
  if (!product) return {};
  const t = translations[params.lang];
  return buildLocalizedMetadata({
    lang: params.lang,
    pathWithoutLang: `/bazaar/${product.id}`,
    title: `${product.name[params.lang]} - ${t.shop.title} | ${t.footer.brandName}`,
    description: product.description[params.lang],
  });
}

export default function ProductPage({
  params,
}: {
  params: { lang: string; id: string };
}) {
  if (!isValidLanguage(params.lang)) {
    notFound();
  }
  const product = products.find((p) => p.id === params.id);
  if (!product) {
    notFound();
  }
  return <ProductDetailClient product={product} />;
}
