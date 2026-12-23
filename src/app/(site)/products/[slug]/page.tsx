import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductSkeleton } from "@/components/products/ProductSkeleton";
import { ProductInfo } from "@/components/products/ProductInfo";
import { ProductDetails } from "@/components/products/ProductDetails";
import { RecentlyViewed, RecordView } from "@/components/products/RecentlyViewed";
import { RelatedProducts } from "@/components/products/RelatedProducts";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { baseOpenGraph } from "@/lib/share";
import { siteConfig } from "@/config/site";
import { getProductBySlug, products, shopFilters } from "@/data/products";
import { jsonLdString } from "@/lib/utils";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };

  const title = `${product.name} | ${product.category}`;
  const description = `${product.shortDescription} ${product.size}, $${product.price}.`;
  const url = `/products/${product.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...baseOpenGraph,
      title: `${product.name} | ${siteConfig.shortName}`,
      description,
      url,
      images: [{ url: product.image.src, alt: product.image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | ${siteConfig.shortName}`,
      description,
      images: [product.image.src],
    },
    other: {
      "product:price:amount": product.price.toFixed(2),
      "product:price:currency": siteConfig.currency,
    },
  };
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  // URL data is read inside Suspense so the shared App Shell stays URL-independent.
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: Pick<PageProps<"/products/[slug]">, "params">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const url = `${siteConfig.url}/products/${product.slug}`;
  const filter = product.filters[0];
  const filterLabel = shopFilters.find((f) => f.id === filter)?.label;

  /** Only real catalogue data: no ratings or reviews are ever included. */
  const productJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}#product`,
        name: product.name,
        description: product.shortDescription,
        sku: product.id,
        category: product.category,
        image: [product.image, ...product.gallery].map((img) => `${siteConfig.url}${img.src}`),
        url,
        brand: { "@type": "Brand", name: siteConfig.name },
        offers: {
          "@type": "Offer",
          url,
          price: product.price.toFixed(2),
          priceCurrency: siteConfig.currency,
          itemCondition: "https://schema.org/NewCondition",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Shop", item: `${siteConfig.url}/shop` },
          { "@type": "ListItem", position: 3, name: product.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(productJsonLd) }}
      />
      <RecordView slug={product.slug} />

      <div className="wrap pt-4 pb-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            ...(filterLabel && filter
              ? [{ label: filterLabel, href: `/shop?category=${filter}` }]
              : []),
            { label: product.name },
          ]}
        />

        <div className="mt-5 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <ProductGallery
            images={[product.image, ...product.gallery]}
            name={product.name}
            className="lg:sticky lg:top-24 lg:col-span-6"
          />
          <div className="lg:col-span-6 lg:pt-4">
            <ProductInfo product={product} />
          </div>
        </div>
      </div>

      <ProductDetails product={product} />
      <RelatedProducts slug={product.slug} />
      <RecentlyViewed currentSlug={product.slug} />
    </>
  );
}

