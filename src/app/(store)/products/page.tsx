import { Suspense } from "react";
import ProductsClient from "./ProductsClient";
import { Skeleton } from "@mantine/core";

export const metadata = {
  title: "HP Laptops, Printers & Accessories | Buy Online",
  description: "Explore the newest HP electronics including premium Spectre laptops, fast OfficeJet printers, and robust OMEN gaming equipment. Secure payments and free shipping available.",
};

export default function ProductsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.hp.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Products",
        "item": "https://www.hp.com/products"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-20 flex flex-col md:flex-row gap-8">
          <div className="hidden lg:block w-72 shrink-0">
            <Skeleton height={500} radius="xl" />
          </div>
          <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
             <Skeleton height={380} radius="xl" />
             <Skeleton height={380} radius="xl" />
             <Skeleton height={380} radius="xl" />
          </div>
        </div>
      }>
        <ProductsClient />
      </Suspense>
    </>
  );
}
