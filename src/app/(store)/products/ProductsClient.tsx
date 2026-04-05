"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { 
  Accordion, Checkbox, RangeSlider, Switch, Drawer, 
  Select, ActionIcon, Skeleton, Button, Group 
} from "@mantine/core";
import { 
  IconFilter, IconLayoutGrid, IconList, IconSearch 
} from "@tabler/icons-react";
import { products } from "@/lib/data/products";
import ProductCard from "@/components/ui/ProductCard";
import { AnimatePresence, motion } from "framer-motion";


type SortOption = "featured" | "price-asc" | "price-desc" | "rating" | "newest";

export default function ProductsClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // URL States initialization
  const [categories, setCategories] = useState<string[]>(searchParams.get("category")?.split(",") || []);
  const [priceRange, setPriceRange] = useState<[number, number]>([
    Number(searchParams.get("minPrice") || 0),
    Number(searchParams.get("maxPrice") || 200000)
  ]);
  const [brands, setBrands] = useState<string[]>(searchParams.get("brands")?.split(",") || []);
  const [ratings, setRatings] = useState<string[]>(searchParams.get("ratings")?.split(",") || []);
  const [inStockOnly, setInStockOnly] = useState(searchParams.get("inStock") === "true");
  const [sortBy, setSortBy] = useState<SortOption>((searchParams.get("sort") as SortOption) || "featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // UI States
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Sync to URL
  const updateUrl = (params: Record<string, string | null>) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    Object.entries(params).forEach(([key, value]) => {
      if (!value) current.delete(key);
      else current.set(key, value);
    });
    router.push(`${pathname}?${current.toString()}`, { scroll: false });
  };

  const syncUrl = () => {
    updateUrl({
      category: categories.length > 0 ? categories.join(",") : null,
      minPrice: priceRange[0] > 0 ? priceRange[0].toString() : null,
      maxPrice: priceRange[1] < 200000 ? priceRange[1].toString() : null,
      brands: brands.length > 0 ? brands.join(",") : null,
      ratings: ratings.length > 0 ? ratings.join(",") : null,
      inStock: inStockOnly ? "true" : null,
      sort: sortBy !== "featured" ? sortBy : null,
    });
  };

  // Only trigger sync after initial load and actual user changes. (Handled via handlers instead of strict useEffect to prevent loops)

  useEffect(() => {
    // Artificial loading state for UI polish requested
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, [searchParams]);

  const toggleCategory = (cat: string) => {
    setCategories(p => p.includes(cat) ? p.filter(c => c !== cat) : [...p, cat]);
  };
  const toggleBrand = (brand: string) => {
    setBrands(p => p.includes(brand) ? p.filter(b => b !== brand) : [...p, brand]);
  };
  const toggleRating = (rate: string) => {
    setRatings(p => p.includes(rate) ? p.filter(r => r !== rate) : [...p, rate]);
  };
  const clearFilters = () => {
    setCategories([]);
    setBrands([]);
    setRatings([]);
    setPriceRange([0, 200000]);
    setInStockOnly(false);
    router.push(pathname, { scroll: false });
  };

  // Debounced URL updates for RangeSlider
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const handler = setTimeout(() => syncUrl(), 400);
    return () => clearTimeout(handler);
  }, [categories, priceRange, brands, ratings, inStockOnly, sortBy]);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Category
    if (categories.length > 0) {
      filtered = filtered.filter(p => categories.includes(p.category));
    }
    // Price
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    // Brand (Match against name)
    if (brands.length > 0) {
      filtered = filtered.filter(p => brands.some(brand => p.name.toLowerCase().includes(brand.toLowerCase())));
    }
    // Rating
    if (ratings.length > 0) {
      filtered = filtered.filter(p => ratings.some(r => Math.floor(p.rating) >= parseInt(r)));
    }
    // In Stock
    if (inStockOnly) {
      filtered = filtered.filter(p => p.inStock);
    }
    
    // Sort
    switch (sortBy) {
      case "price-asc": filtered.sort((a, b) => a.price - b.price); break;
      case "price-desc": filtered.sort((a, b) => b.price - a.price); break;
      case "rating": filtered.sort((a, b) => b.rating - a.rating); break;
      case "newest": filtered.sort((a, b) => (b.badge === "New" ? 1 : 0) - (a.badge === "New" ? 1 : 0)); break;
    }
    
    return filtered;
  }, [categories, priceRange, brands, ratings, inStockOnly, sortBy]);

  const SidebarContent = () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h3 className="font-black text-hp-navy text-lg flex items-center gap-2">
          <IconFilter size={20} /> Filters
        </h3>
        <button onClick={clearFilters} className="text-xs font-bold text-hp-blue hover:underline">
          Clear All
        </button>
      </div>

      <Accordion multiple defaultValue={["category", "price", "brand", "availability", "rating"]} styles={{ control: { padding: '12px 0', '&:hover': { backgroundColor: 'transparent' } }, item: { borderBottom: '1px solid #f1f5f9' }, label: { fontWeight: 700, color: '#002D72' }}}>
        
        <Accordion.Item value="category">
          <Accordion.Control>Category</Accordion.Control>
          <Accordion.Panel>
            <div className="flex flex-col gap-3">
              {['laptops', 'printers', 'monitors', 'accessories'].map(cat => (
                <Checkbox key={cat} checked={categories.includes(cat)} onChange={() => toggleCategory(cat)} label={<span className="capitalize">{cat}</span>} color="#0096D6" size="sm" />
              ))}
            </div>
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value="price">
          <Accordion.Control>Price Range</Accordion.Control>
          <Accordion.Panel>
            <div className="py-2 px-1">
              <RangeSlider min={0} max={200000} step={5000} value={priceRange} onChange={setPriceRange} color="#0096D6" label={(value) => `₹${value.toLocaleString("en-IN")}`} />
              <div className="flex justify-between items-center mt-4 text-xs font-medium text-hp-gray">
                <span>₹{priceRange[0].toLocaleString("en-IN")}</span>
                <span>₹{priceRange[1].toLocaleString("en-IN")}</span>
              </div>
            </div>
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value="brand">
          <Accordion.Control>Brand Series</Accordion.Control>
          <Accordion.Panel>
            <div className="flex flex-col gap-3">
              {['Spectre', 'OMEN', 'Envy', 'Pavilion', 'EliteBook', 'OfficeJet', 'LaserJet'].map(brand => (
                <Checkbox key={brand} checked={brands.includes(brand)} onChange={() => toggleBrand(brand)} label={brand} color="#0096D6" size="sm" />
              ))}
            </div>
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value="rating">
          <Accordion.Control>Rating</Accordion.Control>
          <Accordion.Panel>
            <div className="flex flex-col gap-3">
              {[4, 3].map(rate => (
                <Checkbox key={rate} checked={ratings.includes(rate.toString())} onChange={() => toggleRating(rate.toString())} label={`${rate} Stars & Up`} color="#0096D6" size="sm" />
              ))}
            </div>
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value="availability">
          <Accordion.Control>Availability</Accordion.Control>
          <Accordion.Panel>
            <Switch label="In Stock Only" checked={inStockOnly} onChange={(event) => setInStockOnly(event.currentTarget.checked)} color="#0096D6" size="sm" />
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-20">
      
      <div className="flex items-center gap-2 text-sm text-hp-gray mb-8">
        <span className="hover:text-hp-blue cursor-pointer">Home</span>
        <span>•</span>
        <span className="text-hp-navy font-bold">Products</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-72 shrink-0 relative">
          <div className="sticky top-28 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <SidebarContent />
          </div>
        </aside>

        {/* Mobile Drawer */}
        <Drawer opened={drawerOpen} onClose={() => setDrawerOpen(false)} title="Filters" padding="md" size="md">
          <SidebarContent />
        </Drawer>

        {/* Main Content */}
        <div className="flex-1">
          {/* Top Bar Navigation */}
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            
            <div className="flex items-center gap-4">
              <Button leftSection={<IconFilter size={16} />} variant="light" color="gray" onClick={() => setDrawerOpen(true)} className="lg:hidden shrink-0">
                Filters
              </Button>
              <h1 className="font-bold text-hp-navy uppercase tracking-widest text-sm">
                Showing {filteredProducts.length} Results
              </h1>
            </div>

            <div className="flex items-center gap-4 align-end self-end sm:self-auto w-full sm:w-auto">
              <Select
                value={sortBy}
                onChange={(v) => setSortBy(v as SortOption)}
                data={[
                  { value: 'featured', label: 'Featured' },
                  { value: 'newest', label: 'Newest Arrivals' },
                  { value: 'price-asc', label: 'Price: Low to High' },
                  { value: 'price-desc', label: 'Price: High to Low' },
                  { value: 'rating', label: 'Highest Rated' },
                ]}
                className="w-full sm:w-48"
              />
              
              <Group gap={8} className="hidden sm:flex border border-gray-200 rounded-lg p-1 bg-gray-50">
                <ActionIcon variant={viewMode === 'grid' ? "filled" : "transparent"} color={viewMode === 'grid' ? "blue" : "gray"} onClick={() => setViewMode('grid')}>
                  <IconLayoutGrid size={18} />
                </ActionIcon>
                <ActionIcon variant={viewMode === 'list' ? "filled" : "transparent"} color={viewMode === 'list' ? "blue" : "gray"} onClick={() => setViewMode('list')}>
                  <IconList size={18} />
                </ActionIcon>
              </Group>
            </div>
          </div>

          {/* Product Grid */}
          <div className="">
            {isLoading ? (
              <div className={viewMode === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6" : "flex flex-col gap-6"}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} height={viewMode === 'grid' ? 380 : 220} radius="xl" animate />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <motion.div layout className={viewMode === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 relative" : "flex flex-col gap-6"}>
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} viewMode={viewMode} />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-20 px-4 text-center">
                <div className="w-48 h-48 bg-hp-light-blue rounded-full flex items-center justify-center mb-6">
                  <IconSearch size={64} className="text-hp-blue opacity-50" />
                </div>
                <h3 className="text-2xl font-black text-hp-navy mb-3">No products found</h3>
                <p className="text-hp-gray max-w-md mb-8">We couldn&apos;t find any products matching your current filters. Try adjusting them or clear your filters to see all products.</p>
                <Button onClick={clearFilters} color="blue" size="md" radius="xl" className="font-bold">
                  Clear All Filters
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
