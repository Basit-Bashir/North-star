"use client";

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Spotlight } from '@mantine/spotlight';
import { IconSearch } from '@tabler/icons-react';
import { products } from '@/lib/data/products';
import Image from 'next/image';
import '@mantine/spotlight/styles.css';

export function GlobalSearch() {
  const router = useRouter();

  const actions = useMemo(() => {
    return products.map((product) => ({
      id: product.id,
      label: product.name,
      description: product.category.charAt(0).toUpperCase() + product.category.slice(1),
      onClick: () => router.push(`/products/${product.slug}`),
      leftSection: (
        <div className="relative w-10 h-10 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>
      ),
    }));
  }, [router]);

  return (
    <Spotlight
      actions={actions}
      nothingFound="No products found..."
      highlightQuery
      searchProps={{
        leftSection: <IconSearch size={20} stroke={1.5} />,
        placeholder: 'Search for laptops, printers...',
      }}
      styles={{
        action: { padding: '10px 12px' },
      }}
    />
  );
}
