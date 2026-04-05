"use client";

import Link from "next/link";
import { Accordion, TextInput, Button } from "@mantine/core";
import {
  IconBrandTwitter,
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandYoutube,
  IconMail,
  IconPhone,
  IconMapPin,
  IconArrowRight
} from "@tabler/icons-react";

const footerLinks = {
  shop: [
    { label: "Laptops", href: "/products?category=laptops" },
    { label: "Printers", href: "/products?category=printers" },
    { label: "Monitors", href: "/products?category=monitors" },
    { label: "Accessories", href: "/products?category=accessories" },
    { label: "Deals", href: "/products?sort=newest" },
  ],
  support: [
    { label: "Contact Us", href: "#" },
    { label: "Track Order", href: "#" },
    { label: "Returns", href: "#" },
    { label: "Warranty", href: "#" },
    { label: "FAQs", href: "#" },
  ],
  company: [
    { label: "About North Star", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Sustainability", href: "#" },
    { label: "Investor Relations", href: "#" },
  ],
};

const socialLinks = [
  { icon: IconBrandLinkedin, href: "#", label: "LinkedIn" },
  { icon: IconBrandTwitter, href: "#", label: "Twitter" },
  { icon: IconBrandFacebook, href: "#", label: "Facebook" },
  { icon: IconBrandYoutube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-[#002D72] text-white mt-auto">
      
      {/* Newsletter */}
      <div className="border-b border-white/10">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
               <div>
                  <h3 className="text-xl sm:text-2xl font-black mb-2">Subscribe to North Star Updates</h3>
                  <p className="text-white/70 text-sm font-medium max-w-md">Stay in the loop with the latest news, exclusive deals, and technology tips from the North Star ecosystem.</p>
               </div>
               <div className="flex w-full lg:w-auto gap-2">
                  <TextInput
                    placeholder="Enter your email address"
                    classNames={{ input: "bg-white/10 border-white/20 text-white placeholder:text-white/40 h-12 w-full lg:w-[350px] font-medium" }}
                  />
                  <Button color="#00B4D8" className="h-12 px-6 font-bold uppercase tracking-wider text-xs shadow-lg" rightSection={<IconArrowRight size={16} />}>
                     Subscribe
                  </Button>
               </div>
            </div>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        {/* Desktop Layout Matrix (hidden on mobile) */}
        <div className="hidden md:grid grid-cols-4 gap-8">
          
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#0096D6] flex items-center justify-center">
                <span className="text-white font-bold text-lg tracking-tight">NS</span>
              </div>
              <span className="text-white font-bold text-xl tracking-tight">North Star</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 font-medium">Creating technology that makes life better for everyone, everywhere.</p>
            <div className="flex items-center gap-3">
               {socialLinks.map((social) => (
                 <a key={social.label} href={social.href} className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#00B4D8] flex items-center justify-center text-white/50 hover:text-white transition-all">
                    <social.icon size={16} />
                 </a>
               ))}
            </div>
          </div>

          <div>
             <h4 className="font-bold text-sm tracking-wider uppercase mb-6">Shop</h4>
             <ul className="space-y-4">
                {footerLinks.shop.map(link => (
                  <li key={link.label}><Link href={link.href} className="text-sm text-white/60 font-medium hover:text-[#00B4D8] transition-colors">{link.label}</Link></li>
                ))}
             </ul>
          </div>
          <div>
             <h4 className="font-bold text-sm tracking-wider uppercase mb-6">Support</h4>
             <ul className="space-y-4">
                {footerLinks.support.map(link => (
                  <li key={link.label}><Link href={link.href} className="text-sm text-white/60 font-medium hover:text-[#00B4D8] transition-colors">{link.label}</Link></li>
                ))}
             </ul>
          </div>
          <div>
             <h4 className="font-bold text-sm tracking-wider uppercase mb-6">Company</h4>
             <ul className="space-y-4">
                {footerLinks.company.map(link => (
                  <li key={link.label}><Link href={link.href} className="text-sm text-white/60 font-medium hover:text-[#00B4D8] transition-colors">{link.label}</Link></li>
                ))}
             </ul>
          </div>
        </div>

        {/* Mobile Layout Accordion (hidden on desktop) */}
        <div className="md:hidden flex flex-col gap-8">
           
           <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#0096D6] flex items-center justify-center">
                <span className="text-white font-bold text-lg tracking-tight">NS</span>
              </div>
              <span className="text-white font-bold text-xl tracking-tight">North Star</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 font-medium">Creating technology that makes life better for everyone, everywhere.</p>
           </div>

           <Accordion variant="separated" styles={{ item: { backgroundColor: 'transparent', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.1)' }, control: { padding: '16px 0', ':hover': { backgroundColor: 'transparent' } }, label: { color: 'white', fontWeight: 700, textTransform: 'uppercase', fontSize: '13px', letterSpacing: '0.05em' } }}>
              <Accordion.Item value="shop">
                 <Accordion.Control>Shop</Accordion.Control>
                 <Accordion.Panel>
                    <ul className="space-y-4 pt-2">
                       {footerLinks.shop.map(link => (
                          <li key={link.label}><Link href={link.href} className="text-sm text-white/60 font-medium">{link.label}</Link></li>
                       ))}
                    </ul>
                 </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item value="support">
                 <Accordion.Control>Support</Accordion.Control>
                 <Accordion.Panel>
                    <ul className="space-y-4 pt-2">
                       {footerLinks.support.map(link => (
                          <li key={link.label}><Link href={link.href} className="text-sm text-white/60 font-medium">{link.label}</Link></li>
                       ))}
                    </ul>
                 </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item value="company">
                 <Accordion.Control>Company</Accordion.Control>
                 <Accordion.Panel>
                    <ul className="space-y-4 pt-2">
                       {footerLinks.company.map(link => (
                          <li key={link.label}><Link href={link.href} className="text-sm text-white/60 font-medium">{link.label}</Link></li>
                       ))}
                    </ul>
                 </Accordion.Panel>
              </Accordion.Item>
           </Accordion>

            <div className="flex items-center gap-4 border-b border-white/5 pb-8">
               {socialLinks.map((social) => (
                 <a key={social.label} href={social.href} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-[#00B4D8] transition-all">
                    <social.icon size={20} />
                 </a>
               ))}
            </div>
        </div>
      </div>

      {/* Trust & Copyright Strip */}
      <div className="border-t border-white/10 bg-black/20">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
             <div className="flex items-center gap-4 text-[11px] font-semibold text-white/40 uppercase tracking-widest text-center md:text-left">
                <span>© {new Date().getFullYear()} North Star Inc.</span>
             </div>
             
             <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-xs font-semibold text-white/60">
                 <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                 <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
                 <a href="#" className="hover:text-white transition-colors">Sitemap</a>
             </div>
         </div>
      </div>
    </footer>
  );
}
