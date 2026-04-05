import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/lib/data/products";
import ProductDetailClient from "./ProductDetailClient";
import type { Metadata } from 'next';

// Dynamic Metadata generation mapping perfectly to the slug
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.name} | Buy ${product.name} Online | HP Store`,
    description: product.description,
    openGraph: {
      title: `${product.name} - HP Official Store`,
      images: [product.image],
      url: `https://www.hp.com/products/${product.slug}`,
      type: "website",
    }
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  
  if (!product) {
    notFound();
  }

  // Generate 4 related hardware configurations mechanically
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Construct official Schema.org JSON-LD structured layout payload
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "image": product.images || [product.image],
    "description": product.description,
    "sku": product.sku || product.id,
    "brand": {
      "@type": "Brand",
      "name": "HP"
    },
    "offers": {
      "@type": "Offer",
      "url": `https://www.hp.com/products/${product.slug}`,
      "priceCurrency": "USD",
      "price": product.price,
      "priceValidUntil": "2026-12-31",
      "availability": product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "itemCondition": "https://schema.org/NewCondition"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": product.rating,
      "reviewCount": product.reviewCount
    }
  };

  return (
    <>
      {/* Inject Structured Server data into the DOM head seamlessly */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Transfer visual control and interactivity mapping to the Client */}
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
    </>
  );
}
