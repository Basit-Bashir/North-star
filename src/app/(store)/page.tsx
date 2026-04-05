"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  IconArrowRight,
  IconShieldCheck,
  IconHeadset,
  IconRefresh,
  IconAward,
  IconClockPlay,
  IconStarFilled,
  IconShoppingCartPlus
} from "@tabler/icons-react";
import { categories, products, getFeaturedProducts } from "@/lib/data/products";
import ProductCard from "@/components/ui/ProductCard";
import { useCartStore } from "@/lib/store/cart";
import { Carousel } from "@mantine/carousel";
import "@mantine/carousel/styles.css";
import dynamic from "next/dynamic";



const HoverEffect = dynamic(() => import("@/components/ui/card-hover-effect").then(mod => mod.HoverEffect), { ssr: false });

const features = [
  { icon: IconShieldCheck, title: "Original HP Products", description: "100% authentic devices" },
  { icon: IconAward, title: "1-Year Warranty", description: "Official manufacturer warranty" },
  { icon: IconRefresh, title: "Easy Returns", description: "30-day hassle-free returns" },
  { icon: IconHeadset, title: "24/7 Support", description: "Expert help anytime" },
];

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Graphic Designer",
    text: "The HP Spectre x360 completely transformed my workflow. The color accuracy on the OLED screen is unmatched for design work.",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "IT Director",
    text: "We deployed 50 HP EliteBooks across our sales team. The build quality and enterprise security features are exceptional.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Student",
    text: "My HP Envy printer is a lifesaver. Instant Ink means I never run out right before a deadline. Highly recommend!",
    rating: 4,
  },
  {
    name: "Marcus Johnson",
    role: "Software Engineer",
    text: "The OMEN gaming monitor is incredibly smooth. 240Hz refresh rate makes a massive difference in competitive play.",
    rating: 5,
  }
];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const [timeLeft, setTimeLeft] = useState(86400); // 24 hours in seconds
  const addItem = useCartStore(s => s.addItem);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 86400));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (time: number) => {
    const h = Math.floor(time / 3600);
    const m = Math.floor((time % 3600) / 60);
    const s = time % 60;
    return `${h.toString().padStart(2, "0")}h : ${m.toString().padStart(2, "0")}m : ${s.toString().padStart(2, "0")}s`;
  };

  // Convert categories structure to fit HoverEffect
  const categoryCards = categories.map((cat) => {
    const categoryImages: Record<string, string> = {
      laptops: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80",
      printers: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=600&q=80",
      monitors: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80",
      accessories: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80",
    };
    return {
      title: cat.label,
      description: "Explore collection",
      link: `/products?category=${cat.slug}`,
      image: categoryImages[cat.slug],
      count: cat.count,
    };
  });

  // Deal Mock Items
  const dealItems = products.filter(p => p.badge === 'Sale').slice(0, 2);

  return (
    <div className="overflow-hidden">
      {/* ── Hero Section — FUNURI Editorial Style ────────── */}
      <section className="relative min-h-[92vh] overflow-hidden" style={{ backgroundColor: '#f0f4f1' }}>

        {/* ── Giant Background Text ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none w-full text-center"
        >
          <span
            className="font-heading text-[8rem] sm:text-[12rem] lg:text-[16rem] xl:text-[20rem] font-bold leading-none tracking-tighter"
            style={{ color: 'rgba(0, 45, 114, 0.04)' }}
          >
            laptops
          </span>
        </motion.div>

        {/* ── Decorative Dots ── */}
        <motion.div
          className="absolute top-28 left-[48%] w-4 h-4 rounded-full bg-hp-navy hidden lg:block"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: "spring" }}
        />
        <motion.div
          className="absolute top-44 right-[12%] w-3 h-3 rounded-full bg-hp-navy hidden lg:block"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.0, type: "spring" }}
        />
        <motion.div
          className="absolute bottom-32 left-[8%] w-3.5 h-3.5 rounded-full bg-hp-navy/60 hidden lg:block"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.2, type: "spring" }}
        />

        {/* ── Main Content Grid ── */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 lg:pt-12 lg:pb-8 min-h-[92vh] flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center w-full">

            {/* ── LEFT COLUMN: Hero Product Image + Text ── */}
            <div className="lg:col-span-6 xl:col-span-7 relative">
              {/* Editorial Headline */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="mb-6 lg:mb-8"
              >
                <h1 className="font-heading text-[2.5rem] sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold text-hp-navy leading-[1.12] tracking-tight">
                  <span className="italic">Elevate Your Setup</span> with High-Performance, Sleek,{" "}
                  <span className="relative inline-block">
                    and Modern
                    <motion.span
                      className="absolute -bottom-1 left-0 h-[4px] bg-gradient-to-r from-hp-cyan to-hp-blue rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 0.8, delay: 1.0, ease: "easeOut" }}
                    />
                  </span>{" "}
                  Tech
                </h1>
              </motion.div>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-hp-gray text-base sm:text-lg max-w-md mb-8 leading-relaxed"
              >
                Explore our latest collections and find the perfect device to complement your workspace.
              </motion.p>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <Link
                  href="/products"
                  className="group inline-flex items-center gap-3 pl-7 pr-2 py-2 bg-hp-navy text-white font-semibold text-sm rounded-full hover:bg-hp-navy/90 hover:shadow-xl hover:shadow-hp-navy/15 transition-all duration-300"
                >
                  Shop Now
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
                    <IconArrowRight size={18} />
                  </span>
                </Link>
              </motion.div>

              {/* ── Hero Laptop Image (Overlapping) ── */}
              <motion.div
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                className="relative mt-8 lg:mt-0 lg:absolute lg:-right-16 xl:-right-8 lg:top-1/2 lg:-translate-y-[40%] z-20 w-full lg:w-[110%] max-w-xl lg:max-w-none"
              >
                <motion.div
                  animate={{ y: [-6, 6, -6] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  {/* <Image
                    src="https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=1000&q=80"
                    alt="HP Spectre Laptop"
                    width={700}
                    height={467}
                    className="w-full h-auto drop-shadow-[0_30px_60px_rgba(0,45,114,0.25)]"
                    priority
                  /> */}
                </motion.div>
              </motion.div>
            </div>

            {/* ── RIGHT COLUMN: Bento Grid ── */}
            <div className="lg:col-span-6 xl:col-span-5 hidden lg:flex flex-col gap-4 relative z-10">
              {/* Social Proof Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, type: "spring" }}
                className="self-end flex items-center gap-3 bg-white rounded-full pl-1.5 pr-5 py-1.5 shadow-lg shadow-hp-navy/5 mb-2"
              >
                <div className="flex -space-x-2">
                  {[
                    "from-hp-cyan to-hp-blue",
                    "from-hp-blue to-hp-navy",
                    "from-hp-navy to-hp-cyan",
                  ].map((gradient, i) => (
                    <div key={i} className={`w-8 h-8 rounded-full bg-gradient-to-br ${gradient} border-2 border-white flex items-center justify-center text-white text-[10px] font-bold`}>
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm font-semibold text-hp-navy whitespace-nowrap">15k+ Customers</span>
              </motion.div>

              {/* Bento Grid Images */}
              <div className="grid grid-cols-2 gap-4 h-[420px]">
                {/* Large Card - Top Left */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="relative rounded-3xl overflow-hidden row-span-2 group cursor-pointer"
                  style={{ backgroundColor: '#e8ede9' }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80"
                    alt="Laptop workspace"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-hp-navy/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    <span className="text-sm font-semibold text-white bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full">Laptops</span>
                  </div>
                </motion.div>

                {/* Small Card - Top Right */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="relative rounded-3xl overflow-hidden group cursor-pointer"
                  style={{ backgroundColor: '#dde4df' }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80"
                    alt="Monitor setup"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-hp-navy/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    <span className="text-xs font-semibold text-white bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full">Monitors</span>
                  </div>
                </motion.div>

                {/* Small Card - Bottom Right */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.6 }}
                  className="relative rounded-3xl overflow-hidden group cursor-pointer"
                  style={{ backgroundColor: '#e3e8e4' }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=600&q=80"
                    alt="Printer setup"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-hp-navy/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    <span className="text-xs font-semibold text-white bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full">Printers</span>
                  </div>
                </motion.div>
              </div>

              {/* Stats Row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.6 }}
                className="flex items-center justify-between bg-white rounded-2xl px-6 py-4 shadow-sm"
              >
                <div className="text-center">
                  <div className="font-heading text-2xl font-bold text-hp-navy">200+</div>
                  <div className="text-xs text-hp-gray font-medium">Products</div>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center">
                  <div className="font-heading text-2xl font-bold text-hp-navy">24/7</div>
                  <div className="text-xs text-hp-gray font-medium">Support</div>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center">
                  <div className="font-heading text-2xl font-bold text-hp-navy">30-Day</div>
                  <div className="text-xs text-hp-gray font-medium">Returns</div>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center flex flex-col items-center">
                  <div className="flex gap-0.5 text-yellow-400 mb-0.5">
                    {[...Array(5)].map((_, i) => <IconStarFilled key={i} size={14} />)}
                  </div>
                  <div className="text-xs text-hp-gray font-medium">4.9 Rating</div>
                </div>
              </motion.div>
            </div>

            {/* ── MOBILE: Stats + Social ── */}
            <div className="lg:hidden flex flex-col gap-4 mt-8">
              <div className="flex items-center gap-3 justify-center">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-hp-cyan to-hp-navy border-2 border-white flex items-center justify-center text-white text-[10px] font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm font-semibold text-hp-navy">15k+ Customers</span>
              </div>
              <div className="flex items-center justify-center gap-8 bg-white rounded-2xl px-6 py-4 shadow-sm">
                <div className="text-center">
                  <div className="font-heading text-xl font-bold text-hp-navy">200+</div>
                  <div className="text-xs text-hp-gray">Products</div>
                </div>
                <div className="w-px h-8 bg-gray-200" />
                <div className="text-center">
                  <div className="font-heading text-xl font-bold text-hp-navy">24/7</div>
                  <div className="text-xs text-hp-gray">Support</div>
                </div>
                <div className="w-px h-8 bg-gray-200" />
                <div className="text-center flex flex-col items-center">
                  <div className="flex gap-0.5 text-yellow-400">
                    {[...Array(5)].map((_, i) => <IconStarFilled key={i} size={12} />)}
                  </div>
                  <div className="text-xs text-hp-gray">4.9 Rating</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Trust Signals (Below Nav) ────────────────────── */}
      <section className="bg-white border-b border-gray-100 relative z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3 sm:gap-4 p-2 rounded-xl hover:bg-hp-light-gray transition-colors cursor-default"
              >
                <div className="w-12 h-12 rounded-full bg-hp-light-blue flex items-center justify-center text-hp-blue flex-shrink-0">
                  <feature.icon size={24} stroke={1.5} />
                </div>
                <div className="text-center sm:text-left">
                  <p className="font-bold text-sm text-hp-dark leading-tight">{feature.title}</p>
                  <p className="text-xs text-hp-gray mt-1">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Shop By Category ──────────────────────────────── */}
      <section className="py-20 bg-zinc-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-6">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-hp-navy mb-3">Shop by Category</h2>
            <p className="text-hp-gray text-lg max-w-xl mx-auto">Explore our extensive range of high-quality electronics tailored for you.</p>
          </motion.div>

          <HoverEffect items={categoryCards} />
        </div>
      </section>

      {/* ── Deals Banner ──────────────────────────────────── */}
      <section className="py-20 bg-hp-gradient relative overflow-hidden">
        {/* Dynamic Background pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-hp-warning text-white rounded-full text-xs font-bold mb-6 shadow-lg shadow-hp-warning/20">
                <IconClockPlay size={16} /> Flash Sale Ending Soon!
              </div>
              <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Limited Time <br /> <span className="text-hp-cyan">Special Offers</span>
              </h2>
              <div className="flex gap-4 items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 w-max mb-8">
                <div className="text-center">
                  <div className="text-3xl font-black text-white mb-1">{formatTime(timeLeft).split(' : ')[0]}</div>
                  <div className="text-xs text-white/70 uppercase tracking-wider font-semibold">Hours</div>
                </div>
                <div className="text-2xl text-white/50 font-light">:</div>
                <div className="text-center">
                  <div className="text-3xl font-black text-white mb-1">{formatTime(timeLeft).split(' : ')[1]}</div>
                  <div className="text-xs text-white/70 uppercase tracking-wider font-semibold">Minutes</div>
                </div>
                <div className="text-2xl text-white/50 font-light">:</div>
                <div className="text-center">
                  <div className="text-3xl font-black text-white mb-1">{formatTime(timeLeft).split(' : ')[2]}</div>
                  <div className="text-xs text-white/70 uppercase tracking-wider font-semibold">Seconds</div>
                </div>
              </div>
              <Link href="/products" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-hp-navy font-bold rounded-xl hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all hover:-translate-y-1">
                Shop Deals
                <IconArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid sm:grid-cols-2 gap-6">
              {dealItems.map((product) => (
                <div key={product.id} className="bg-white rounded-2xl p-4 shadow-xl relative overflow-hidden group">
                  <div className="absolute top-4 left-4 z-10 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    25% OFF
                  </div>
                  <div className="relative aspect-square w-full mb-4 bg-hp-light-gray rounded-xl overflow-hidden">
                    <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <h3 className="font-bold text-hp-navy line-clamp-1 mb-1">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-black text-red-500">₹{product.price.toLocaleString("en-IN")}</span>
                    <span className="text-sm text-hp-gray line-through">₹{Math.round(product.price * 1.25).toLocaleString("en-IN")}</span>
                  </div>
                  <button
                    onClick={(e) => { e.preventDefault(); addItem(product); }}
                    className="w-full py-2.5 bg-hp-light-blue hover:bg-hp-blue text-hp-blue hover:text-white rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2"
                  >
                    <IconShoppingCartPlus size={16} /> Add to Cart
                  </button>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Featured Best Sellers (Carousel) ───────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-hp-navy mb-3">Best Sellers</h2>
              <p className="text-hp-gray text-lg">Top rated products loved by thousands of customers.</p>
            </div>
            <Link href="/products" className="inline-flex items-center gap-2 text-hp-blue font-bold hover:gap-3 transition-all shrink-0">
              View All Products <IconArrowRight size={18} />
            </Link>
          </motion.div>

          <Carousel
            withIndicators
            height="100%"
            slideSize={{ base: '100%', sm: '50%', md: '33.333333%', lg: '25%' }}
            slideGap="md"
            loop
            align="start"
            styles={{
              indicator: { width: 12, height: 4, transition: 'width 250ms ease', '&[data-active]': { width: 40, backgroundColor: '#0096D6' } },
              control: { padding: 4, backgroundColor: '#fff', border: '1px solid #eee', color: '#0096D6', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', '&:hover': { backgroundColor: '#E8F4FB' } }
            }}
            className="pb-12"
          >
            {featuredProducts.map((product, i) => (
              <Carousel.Slide key={product.id} className="h-auto">
                <ProductCard product={product} index={i} />
              </Carousel.Slide>
            ))}
          </Carousel>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────── */}
      <section className="py-20 bg-zinc-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-hp-navy mb-3">Loved by Professionals</h2>
            <p className="text-hp-gray text-lg max-w-xl mx-auto">Don&apos;t just take our word for it. Hear from those who power their world with HP.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4 text-yellow-400">
                    {[...Array(review.rating)].map((_, j) => <IconStarFilled key={j} size={16} />)}
                  </div>
                  <p className="text-hp-dark text-sm/relaxed mb-6 italic">&quot;{review.text}&quot;</p>
                </div>
                <div>
                  <div className="font-bold text-hp-navy">{review.name}</div>
                  <div className="text-xs text-hp-gray font-medium uppercase tracking-wider">{review.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
