"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TextInput, Button, SegmentedControl, ActionIcon, Progress } from "@mantine/core";
import { useIntersection } from "@mantine/hooks";
import { 
  IconStarFilled, IconStar, IconShoppingCart, IconHeart, 
  IconTruck, IconShieldCheck, IconRefresh, IconChevronRight, 
  IconCheck, IconMapPin, IconBrandWhatsapp, IconBrandTwitter, IconLink, Icon360,
  IconMinus, IconPlus, IconThumbUp
} from "@tabler/icons-react";
import { Product } from "@/types";
import { useCartStore } from "@/lib/store/cart";
import { useHistoryStore } from "@/lib/store/history";
import ProductCard from "@/components/ui/ProductCard";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";
import { products } from "@/lib/data/products";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);

  // States
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeColor, setActiveColor] = useState("Space Silver");
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);
  const [pinCode, setPinCode] = useState("");
  const [deliveryDate, setDeliveryDate] = useState<string | null>(null);

  // CRO Mocks (Isolated to client specifically via useEffect to prevent hydration mismatches)
  const [activeViewers, setActiveViewers] = useState(0);
  const [stockLeft, setStockLeft] = useState(0);
  const addViewedProduct = useHistoryStore((s) => s.addViewedProduct);

  useEffect(() => {
    setActiveViewers(Math.floor(Math.random() * 25) + 8);
    setStockLeft(Math.floor(Math.random() * 8) + 1);
    
    // Push the current product into the local history layout natively
    addViewedProduct(product.slug);
  }, [product.slug, addViewedProduct]);

  // Intersection logic for Sticky Bar
  const { ref: intersectionRef, entry } = useIntersection({
    threshold: 0,
  });
  // The sticky bar appears if we have scrolled past the main Add to cart button
  const showSticky = entry ? !entry.isIntersecting && entry.boundingClientRect.y < 0 : false;

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast.success(`${product.name} added to cart!`, {
      style: { background: "#002D72", color: "#fff", borderRadius: "12px", fontSize: "14px" },
      iconTheme: { primary: "#0096D6", secondary: "#fff" },
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/checkout");
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  const checkPinCode = () => {
    if (pinCode.length === 5 || pinCode.length === 6) {
      const date = new Date();
      date.setDate(date.getDate() + 3);
      setDeliveryDate(date.toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' }));
    } else {
      toast.error("Please enter a valid PIN code");
    }
  };

  const fullStars = Math.floor(product.rating);
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const reviewsMock = [
    { name: "Alex R.", date: "2 months ago", rating: 5, text: "Exceeded my expectations entirely. The build quality feels extremely premium in the hand and thermal management is exactly as advertised.", helpful: 12 },
    { name: "Jordan M.", date: "1 week ago", rating: 4, text: "Excellent device but the charger cord could be a bit longer. Otherwise faultless performance for daily operations.", helpful: 3 },
    { name: "Priya S.", date: "Yesterday", rating: 5, text: "Upgraded from a 3 year old model, the speed difference is absolutely night and day. Setup was seamless.", helpful: 0 },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb Map */}
      <div className="bg-hp-light-gray/40 border-b border-gray-100 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-[11px] font-semibold text-hp-gray uppercase tracking-widest">
            <Link href="/" className="hover:text-hp-blue transition-colors">Home</Link>
            <IconChevronRight size={12} />
            <Link href="/products" className="hover:text-hp-blue transition-colors">Products</Link>
            <IconChevronRight size={12} />
            <Link href={`/products?category=${product.category}`} className="hover:text-hp-blue transition-colors">{product.category}</Link>
            <IconChevronRight size={12} />
            <span className="text-hp-navy truncate max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* L: Image Gallery (55% = 7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4 relative">
            <div 
              className="relative aspect-[4/3] bg-hp-light-gray/30 rounded-2xl sm:rounded-3xl border border-gray-100 overflow-hidden shadow-sm cursor-zoom-in group"
              onMouseEnter={() => setIsZooming(true)}
              onMouseLeave={() => setIsZooming(false)}
              onMouseMove={(e) => {
                const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - left) / width) * 100;
                const y = ((e.clientY - top) / height) * 100;
                setZoomPosition({ x, y });
              }}
            >
              <motion.div
                className="w-full h-full relative"
                animate={{ scale: isZooming ? 1.6 : 1 }}
                style={{ transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%` }}
                transition={{ duration: 0.1, ease: 'linear' }}
              >
                <Image
                  src={product.images[selectedImage] || product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-8"
                  priority
                />
              </motion.div>

              {/* Decorative Visuals */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
                {product.badge && (
                  <div className={cn("px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide shadow-md uppercase", product.badge === "Sale" ? "bg-hp-warning text-white" : "bg-hp-blue text-white")}>
                    {product.badge}
                  </div>
                )}
                {discountPercent > 0 && <div className="px-3 py-1.5 bg-red-500 text-white text-xs font-bold rounded-lg shadow-md w-max">Save {discountPercent}%</div>}
              </div>
              <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1.5 text-xs font-bold text-hp-navy rounded-lg shadow-sm border border-white flex items-center gap-1.5 pointer-events-none">
                <Icon360 size={16} /> 360° View
              </div>
            </div>

            {/* Gallery Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
              {(product.images.length > 0 ? product.images : [product.image]).map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    "relative w-20 sm:w-24 aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all shrink-0 bg-hp-light-gray/30",
                    selectedImage === i ? "border-hp-blue shadow-md" : "border-transparent hover:border-hp-blue/40"
                  )}
                >
                  <Image src={img} alt={`${product.name} thumbnail`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* R: Product Info (45% = 5 cols) */}
          <div className="lg:col-span-5 flex flex-col">
            
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-hp-navy mb-3 leading-tight">
              {product.name}
            </h1>
            
            {/* Reviews Line */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => i < fullStars ? <IconStarFilled key={i} size={16} /> : <IconStar key={i} size={16} stroke={1.5} className="text-gray-200" />)}
              </div>
              <a href="#reviews" className="text-sm font-semibold text-hp-blue hover:underline">
                {product.rating} ({product.reviewCount} verified reviews)
              </a>
            </div>

            {/* Dynamic Social Proof */}
            {activeViewers > 0 && (
              <div className="flex items-center gap-2 mb-6 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-bold w-max border border-red-100 animate-pulse">
                🔥 {activeViewers} people are viewing this right now
              </div>
            )}

            {/* Price Block */}
            <div className="flex items-end gap-3 mb-6">
              <span className="text-3xl sm:text-4xl font-black text-hp-blue">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-hp-gray line-through decoration-hp-gray/50 font-medium pb-1.5">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            {/* Short Desc */}
            <p className="text-hp-dark/80 text-sm leading-relaxed mb-8 border-b border-gray-100 pb-8">
              {product.description}
            </p>

            {/* Selection Engine */}
            <div className="flex flex-col gap-6 mb-8">
              {/* Color Control */}
              <div>
                <span className="block text-sm font-bold text-hp-navy mb-2">Color Family: <span className="text-hp-gray font-medium">{activeColor}</span></span>
                <SegmentedControl 
                  value={activeColor} 
                  onChange={setActiveColor} 
                  data={[
                    { label: 'Space Silver', value: 'Space Silver' },
                    { label: 'Nightfall Black', value: 'Nightfall Black' },
                  ]}
                  color="blue"
                  radius="md"
                  fullWidth
                  className="font-semibold"
                />
              </div>

              {/* Urgency Stock Check */}
              {stockLeft > 0 && stockLeft < 5 && (
                <div className="text-sm font-bold text-red-500 flex items-center gap-2">
                  <span className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span></span>
                  Hurry! Only {stockLeft} left in stock.
                </div>
              )}

              {/* Quantity */}
              <div>
                <span className="block text-sm font-bold text-hp-navy mb-2">Quantity:</span>
                <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg w-max w-32">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 text-hp-gray hover:text-hp-blue transition-colors flex-1 flex justify-center"><IconMinus size={16} /></button>
                  <span className="font-bold text-hp-dark flex-1 text-center w-8">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 text-hp-gray hover:text-hp-blue transition-colors flex-1 flex justify-center"><IconPlus size={16} /></button>
                </div>
              </div>
            </div>

            {/* MAIN CTA BOUNDARY */}
            <div ref={intersectionRef} className="flex flex-col gap-3 mb-8">
              <Button onClick={handleAddToCart} size="xl" radius="md" color="#0096D6" leftSection={<IconShoppingCart size={20} />} className="font-bold text-base shadow-lg shadow-hp-blue/20 hover:scale-[1.02] transition-transform">
                Add to Cart
              </Button>
              <Button onClick={handleBuyNow} size="xl" radius="md" variant="outline" color="#002D72" className="border-2 font-bold text-base hover:bg-hp-light-gray transition-colors">
                Buy Now
              </Button>
            </div>

            {/* Trust Section */}
            <div className="grid grid-cols-2 gap-4 py-6 border-y border-gray-100 mb-8">
              <div className="flex items-center gap-3"><div className="p-2 bg-hp-light-blue text-hp-blue rounded-full"><IconTruck size={20} /></div><span className="text-xs font-bold text-hp-dark">Fast, Free Shipping</span></div>
              <div className="flex items-center gap-3"><div className="p-2 bg-hp-light-blue text-hp-blue rounded-full"><IconRefresh size={20} /></div><span className="text-xs font-bold text-hp-dark">30-Day Returns</span></div>
              <div className="flex items-center gap-3"><div className="p-2 bg-hp-light-blue text-hp-blue rounded-full"><IconShieldCheck size={20} /></div><span className="text-xs font-bold text-hp-dark">1-Year Warranty</span></div>
              <div className="flex items-center gap-3"><div className="p-2 bg-hp-light-blue text-hp-blue rounded-full"><IconCheck size={20} /></div><span className="text-xs font-bold text-hp-dark">Genuine HP</span></div>
            </div>

            {/* Delivery Estimator */}
            <div className="mb-8 bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-hp-navy flex items-center gap-2"><IconMapPin size={18} className="text-hp-blue" /> Delivery Estimator</span>
              </div>
              <div className="flex gap-2">
                <TextInput value={pinCode} onChange={(e) => setPinCode(e.target.value)} placeholder="Enter PIN code" radius="md" className="flex-1" maxLength={6} styles={{ input: { fontSize: '14px', fontWeight: 600 } }} />
                <Button onClick={checkPinCode} color="#002D72" radius="md" variant="light" className="font-bold">Check</Button>
              </div>
              {deliveryDate && <p className="mt-3 text-xs font-medium text-hp-success flex items-center gap-1.5"><IconCheck size={14} /> Item usually delivered by: <b>{deliveryDate}</b></p>}
            </div>

            {/* Sharing Array */}
            <div className="flex items-center gap-4 text-hp-gray">
              <span className="text-xs font-bold uppercase tracking-widest text-hp-navy">Share:</span>
              <ActionIcon variant="subtle" color="gray" radius="xl" component="a" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}`} target="_blank"><IconBrandTwitter size={20} /></ActionIcon>
              <ActionIcon variant="subtle" color="gray" radius="xl" component="a" href={`https://wa.me/?text=${encodeURIComponent(window.location.href)}`} target="_blank"><IconBrandWhatsapp size={20} /></ActionIcon>
              <ActionIcon variant="subtle" color="gray" radius="xl" onClick={handleCopyLink}><IconLink size={20} /></ActionIcon>
            </div>

          </div>
        </div>

        {/* ── Below Fold Accordions/Tabs ──────────────────────── */}
        <div className="mt-16 sm:mt-24">
          <Tabs defaultValue="specs" color="blue" radius="sm" classNames={{ list: "mb-8", tab: "font-bold text-sm sm:text-base px-6 py-4 data-[active]:text-hp-blue" }}>
            <Tabs.List>
              <Tabs.Tab value="specs">Specifications</Tabs.Tab>
              <Tabs.Tab value="box">In the Box</Tabs.Tab>
              <Tabs.Tab id="reviews" value="reviews">Reviews ({product.reviewCount})</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="specs" className="animate-fade-in">
              <div className="max-w-4xl bg-white border border-gray-100 rounded-2xl overflow-hidden">
                {product.specs?.map((spec, i) => (
                  <div key={i} className={cn("flex flex-col sm:flex-row p-4 sm:p-5 border-b border-gray-100 last:border-0", i % 2 === 0 ? "bg-gray-50/50" : "")}>
                    <div className="sm:w-1/3 font-bold text-hp-navy text-sm mb-1 sm:mb-0">{spec.label}</div>
                    <div className="sm:w-2/3 text-hp-dark text-sm leading-relaxed">{spec.value}</div>
                  </div>
                ))}
              </div>
            </Tabs.Panel>

            <Tabs.Panel value="box" className="animate-fade-in">
              <div className="max-w-4xl p-8 bg-gray-50 border border-gray-100 rounded-2xl">
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 font-semibold text-hp-dark"><div className="w-1.5 h-1.5 rounded-full bg-hp-blue" /> {product.name} Base Unit</li>
                  <li className="flex items-center gap-3 font-semibold text-hp-dark"><div className="w-1.5 h-1.5 rounded-full bg-hp-blue" /> Original HP Power Adaptor / Charging Cord</li>
                  <li className="flex items-center gap-3 font-semibold text-hp-dark"><div className="w-1.5 h-1.5 rounded-full bg-hp-blue" /> Standard Setup Guide & Documentation</li>
                  <li className="flex items-center gap-3 font-semibold text-hp-dark"><div className="w-1.5 h-1.5 rounded-full bg-hp-blue" /> Internal Battery Pack </li>
                </ul>
              </div>
            </Tabs.Panel>

            <Tabs.Panel value="reviews" className="animate-fade-in">
              <div className="max-w-4xl">
                <div className="flex items-center gap-8 mb-10 pb-10 border-b border-gray-100">
                  <div className="text-center">
                    <span className="text-6xl font-black text-hp-navy tracking-tighter">{product.rating}</span>
                    <div className="flex text-amber-400 justify-center my-2">
                       {[...Array(5)].map((_, i) => i < fullStars ? <IconStarFilled key={i} size={20} /> : <IconStar key={i} size={20} stroke={1.5} className="text-gray-200" />)}
                    </div>
                    <span className="text-sm font-semibold text-hp-gray">Based on {product.reviewCount} Ratings</span>
                  </div>
                  <div className="flex-1 hidden sm:flex flex-col gap-2">
                    {[5,4,3].map(row => (
                      <div key={row} className="flex items-center gap-3 text-xs font-bold text-hp-gray">
                        <span className="w-12 text-right">{row} Stars</span>
                        <Progress value={row === 5 ? 75 : row === 4 ? 20 : 5} color={row > 3 ? "green" : "orange"} className="flex-1" size="sm" />
                        <span className="w-8 text-right">{row === 5 ? '75%' : row === 4 ? '20%' : '5%'}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-8">
                  {reviewsMock.map((review, i) => (
                    <div key={i} className="pb-8 border-b border-gray-100 last:border-0">
                      <div className="flex justify-between items-start mb-3">
                         <div>
                            <span className="font-bold text-hp-navy mr-3">{review.name}</span>
                            <span className="text-xs text-hp-gray font-semibold px-2 py-0.5 bg-gray-100 rounded">Verified Buyer</span>
                         </div>
                         <span className="text-xs text-hp-gray">{review.date}</span>
                      </div>
                      <div className="flex text-amber-400 mb-3 gap-0.5">
                        {[...Array(5)].map((_, idx) => idx < review.rating ? <IconStarFilled key={idx} size={14} /> : <IconStar key={idx} size={14} stroke={1.5} className="text-gray-200" />)}
                      </div>
                      <p className="text-hp-dark text-sm leading-relaxed mb-4">{review.text}</p>
                      <button className="flex items-center gap-1.5 text-xs font-bold text-hp-gray hover:text-hp-blue transition-colors">
                        <IconThumbUp size={14} /> Helpful ({review.helpful})
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </Tabs.Panel>
          </Tabs>
        </div>

        {/* ── Related Products ───────────────────────────────── */}
        {relatedProducts.length > 0 && (
          <section className="mt-24">
            <h2 className="text-2xl sm:text-3xl font-black text-hp-navy mb-8 border-b border-gray-100 pb-4">
              You May Also Like
            </h2>
            <div className="flex overflow-x-auto gap-6 pb-8 scrollbar-hide snap-x">
              {relatedProducts.map((p, i) => (
                <div key={p.id} className="w-[85vw] sm:w-[350px] shrink-0 snap-center">
                  <ProductCard product={p} index={i} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Recently Viewed ───────────────────────────────── */}
        {useHistoryStore((s) => s.viewedSlugs).filter(slug => slug !== product.slug).length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl sm:text-3xl font-black text-hp-navy mb-8 border-b border-gray-100 pb-4">
              Recently Viewed
            </h2>
            <div className="flex overflow-x-auto gap-6 pb-8 scrollbar-hide snap-x">
              {useHistoryStore((s) => s.viewedSlugs)
                .filter((slug) => slug !== product.slug) // Exclude current hardware natively
                .map((slug) => products.find((p) => p.slug === slug))
                .filter(Boolean)
                .map((p: any, i: number) => (
                  <div key={p.id} className="w-[85vw] sm:w-[350px] shrink-0 snap-center">
                    <ProductCard product={p} index={i} />
                  </div>
                ))}
            </div>
          </section>
        )}
      </div>

      {/* ── Sticky Add to Cart Footer ──────────────────────── */}
      <AnimatePresence>
        {showSticky && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-4 flex items-center justify-between"
          >
            <div className="max-w-7xl mx-auto w-full flex items-center justify-between px-4 sm:px-6 lg:px-8">
              {/* Context Block */}
              <div className="hidden sm:flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-lg bg-gray-50 overflow-hidden border border-gray-200">
                  <Image src={product.image} alt={product.name} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-hp-navy line-clamp-1 max-w-sm">{product.name}</h4>
                  <span className="font-black text-hp-blue">₹{product.price.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* Action Array */}
              <div className="flex items-center gap-4 w-full sm:w-auto justify-end">
                <span className="font-black text-hp-blue sm:hidden text-lg">₹{product.price.toLocaleString("en-IN")}</span>
                <Button onClick={handleAddToCart} size="lg" radius="md" color="#0096D6" leftSection={<IconShoppingCart size={18} />} className="font-bold sm:min-w-[200px] shadow-lg shadow-hp-blue/20 w-full sm:w-auto">
                  Add to Cart
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
