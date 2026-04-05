"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Stepper, TextInput, Select, Radio, Button } from "@mantine/core";
import { useCartStore } from "@/lib/store/cart";
import { 
  IconCheck, IconMapPin, IconCreditCard, IconTruckDelivery, IconShieldCheck, 
  IconUser, IconMail, IconPhone, IconBuilding, IconBuildingSkyscraper, IconReceipt2,
  IconQrcode
} from "@tabler/icons-react";

import { cn } from "@/lib/utils";

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", 
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", 
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", 
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi"
];

export default function CheckoutClient() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  
  const [mounted, setMounted] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  
  // Forms
  const [deliveryType, setDeliveryType] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('upi');

  // Order Details explicitly cached locally before clearing cart
  const [finalOrder, setFinalOrder] = useState<{ number: number; items: typeof items; total: number; deliveryDate: string } | null>(null);

  useEffect(() => setMounted(true), []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (activeStep === 2 && items.length > 0) {
      const orderSubtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
      const deliveryFee = deliveryType === 'express' ? 199 : 0;
      const orderTotal = orderSubtotal + deliveryFee + (orderSubtotal * 0.18);
      
      const orderNumber = Math.floor(10000000 + Math.random() * 90000000);
      
      const date = new Date();
      date.setDate(date.getDate() + (deliveryType === 'express' ? 1 : 4));

      setFinalOrder({
        number: orderNumber,
        items: [...items],
        total: orderTotal,
        deliveryDate: date.toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' })
      });
      clearCart();
    }
  }, [activeStep]);

  if (!mounted) return <div className="min-h-screen bg-hp-light-gray/50" />;

  // Prevent accessing checkout exactly when there are no items natively except if actively processing Step 3 locally
  if (items.length === 0 && activeStep < 2) {
    router.push('/cart');
    return null;
  }

  const subtotal = activeStep === 2 && finalOrder ? finalOrder.items.reduce((acc: number, item: { product: { price: number }; quantity: number }) => acc + item.product.price * item.quantity, 0) : items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryStr = deliveryType === 'express' ? 199 : 0;
  const gst = subtotal * 0.18;
  const total = subtotal + deliveryStr + gst;

  const handleNext = () => setActiveStep((current) => (current < 3 ? current + 1 : current));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        
        {/* Main Content Area */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          
          <Stepper active={activeStep} color="#0096D6" size="sm" classNames={{ stepIcon: 'border-2', separator: 'bg-gray-200' }}>
            <Stepper.Step label="Delivery" description="Contact info" icon={<IconMapPin size={18} />} completedIcon={<IconCheck size={18} />} />
            <Stepper.Step label="Payment" description="Billing & Cards" icon={<IconCreditCard size={18} />} completedIcon={<IconCheck size={18} />} />
            <Stepper.Step label="Confirmation" description="Order Placed" icon={<IconCheck size={18} />} />
          </Stepper>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              
              {/* STEP 1: CONTACT & DELIVERY */}
              {activeStep === 0 && (
                <div className="flex flex-col gap-8 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
                  
                  <div>
                    <h2 className="text-xl font-black text-hp-navy mb-4 border-b border-gray-100 pb-2">Contact Details</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <TextInput label="Full Name" placeholder="John Doe" required autoComplete="name" leftSection={<IconUser size={16} className="text-gray-400" />} />
                      <TextInput label="Phone Number" placeholder="+91" required autoComplete="tel" leftSection={<IconPhone size={16} className="text-gray-400" />} />
                      <TextInput className="sm:col-span-2" label="Email Address" placeholder="alex@example.com" required autoComplete="email" leftSection={<IconMail size={16} className="text-gray-400" />} />
                    </div>
                  </div>

                  <div>
                    <h2 className="text-xl font-black text-hp-navy mb-4 border-b border-gray-100 pb-2">Shipping Address</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <TextInput className="sm:col-span-2" label="Address Line 1" placeholder="Flat / House / Building" required autoComplete="address-line1" leftSection={<IconBuilding size={16} className="text-gray-400" />} />
                      <TextInput className="sm:col-span-2" label="Address Line 2 (Optional)" placeholder="Street, Sector, Area" autoComplete="address-line2" />
                      <TextInput label="City" placeholder="Mumbai" required autoComplete="address-level2" leftSection={<IconBuildingSkyscraper size={16} className="text-gray-400" />} />
                      <TextInput label="PIN Code" placeholder="400001" required autoComplete="postal-code" maxLength={6} type="number" />
                      <Select className="sm:col-span-2" label="State" placeholder="Select state" data={indianStates} required searchable />
                    </div>
                  </div>

                  <div>
                    <h2 className="text-xl font-black text-hp-navy mb-4 border-b border-gray-100 pb-2">Delivery Type</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div onClick={() => setDeliveryType('standard')} className={cn("p-4 rounded-xl border-2 cursor-pointer transition-all", deliveryType === 'standard' ? "border-hp-blue bg-hp-light-blue/20" : "border-gray-100 hover:border-gray-200")}>
                        <div className="flex items-center justify-between mb-2">
                          <IconTruckDelivery size={24} className={deliveryType === 'standard' ? "text-hp-blue" : "text-gray-400"} />
                          <span className="font-black text-hp-navy">FREE</span>
                        </div>
                        <h4 className="font-bold text-sm text-hp-dark">Standard Delivery</h4>
                        <p className="text-xs text-hp-gray mt-1">Usually ships in 3-5 business days</p>
                      </div>
                      <div onClick={() => setDeliveryType('express')} className={cn("p-4 rounded-xl border-2 cursor-pointer transition-all", deliveryType === 'express' ? "border-hp-blue bg-hp-light-blue/20" : "border-gray-100 hover:border-gray-200")}>
                         <div className="flex items-center justify-between mb-2">
                          <IconTruckDelivery size={24} className={deliveryType === 'express' ? "text-hp-blue" : "text-gray-400"} />
                          <span className="font-black text-hp-navy">+₹199</span>
                        </div>
                        <h4 className="font-bold text-sm text-hp-dark">Express Delivery</h4>
                        <p className="text-xs text-hp-gray mt-1">Guaranteed delivery within 1-2 days</p>
                      </div>
                    </div>
                  </div>

                  <Button onClick={handleNext} size="xl" radius="md" color="#0096D6" className="w-full font-bold shadow-lg shadow-hp-blue/20 mt-4 h-14">
                    Continue to Payment
                  </Button>
                </div>
              )}

              {/* STEP 2: PAYMENT OVERVIEW */}
              {activeStep === 1 && (
                <div className="flex flex-col gap-6 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-2 bg-green-50 p-3 rounded-lg border border-green-100 text-green-700">
                     <IconShieldCheck size={20} />
                     <span className="text-sm font-bold">256-bit SSL encrypted secure payment</span>
                  </div>

                  <h2 className="text-xl font-black text-hp-navy mb-2 border-b border-gray-100 pb-2">Select Payment Method</h2>

                  <Radio.Group value={paymentMethod} onChange={setPaymentMethod} className="space-y-4">
                    
                    {/* UPI Option */}
                    <div className={cn("border rounded-xl p-4 transition-all", paymentMethod === 'upi' ? "border-hp-blue bg-hp-light-blue/10" : "border-gray-200")}>
                      <Radio value="upi" label={<span className="font-bold text-hp-dark ml-2">UPI (GPay, PhonePe, Paytm)</span>} color="blue" />
                      {paymentMethod === 'upi' && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-4 mt-4 border-t border-gray-200 flex flex-col items-center gap-3">
                          <div className="w-32 h-32 bg-white border-2 border-gray-100 rounded-lg flex items-center justify-center relative p-2 overflow-hidden shadow-sm">
                            <IconQrcode size={100} stroke={1} className="text-hp-navy opacity-80" />
                          </div>
                          <span className="text-xs text-hp-gray font-semibold text-center">Scan QR code using any UPI app to safely complete your payment instantly.</span>
                        </motion.div>
                      )}
                    </div>

                    {/* Credit Card Option */}
                    <div className={cn("border rounded-xl p-4 transition-all", paymentMethod === 'card' ? "border-hp-blue bg-hp-light-blue/10" : "border-gray-200")}>
                      <Radio value="card" label={<span className="font-bold text-hp-dark ml-2">Credit / Debit Card</span>} color="blue" />
                      {paymentMethod === 'card' && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-4 mt-4 border-t border-gray-200 flex flex-col gap-4">
                           <TextInput label="Card Number" placeholder="0000 0000 0000 0000" maxLength={19} required />
                           <div className="grid grid-cols-2 gap-4">
                              <TextInput label="Valid Thru" placeholder="MM/YY" maxLength={5} required />
                              <TextInput label="CVV" placeholder="•••" maxLength={3} type="password" required />
                           </div>
                           <TextInput label="Name on Card" placeholder="John Doe" required />
                        </motion.div>
                      )}
                    </div>

                    {/* EMI */}
                    <div className={cn("border rounded-xl p-4 transition-all", paymentMethod === 'emi' ? "border-hp-blue bg-hp-light-blue/10" : "border-gray-200")}>
                      <Radio value="emi" label={<span className="font-bold text-hp-dark ml-2">EMI / Installments</span>} color="blue" />
                      {paymentMethod === 'emi' && (
                         <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-4 mt-4 border-t border-gray-200">
                           <Select label="Select Bank" placeholder="Pick your credit card bank" data={["HDFC Bank", "ICICI Bank", "SBI", "Axis Bank", "Kotak Mahindra"]} className="mb-4" />
                           <Select label="EMI Tenure" placeholder="Select months" data={["3 Months - No Cost EMI", "6 Months - No Cost EMI", "9 Months (Standard)", "12 Months (Standard)"]} />
                         </motion.div>
                      )}
                    </div>

                    <div className={cn("border rounded-xl p-4 transition-all", paymentMethod === 'cod' ? "border-hp-blue bg-hp-light-blue/10" : "border-gray-200")}>
                      <Radio value="cod" label={<span className="font-bold text-hp-dark ml-2">Cash on Delivery</span>} color="blue" />
                    </div>

                  </Radio.Group>

                  <div className="flex gap-4 mt-6">
                    <Button onClick={() => setActiveStep(0)} variant="subtle" color="gray" className="font-bold h-14">Back</Button>
                    <Button onClick={handleNext} size="xl" radius="md" color="#0096D6" className="w-full font-bold shadow-lg shadow-hp-blue/20 h-14">
                       Place Order • ₹{total.toLocaleString("en-IN")}
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 3: SUCCESS OVERVIEW */}
              {activeStep === 2 && finalOrder && (
                <div className="flex flex-col items-center text-center bg-white p-8 sm:p-12 rounded-3xl border border-gray-100 shadow-sm">
                  
                  {/* Circle Draw Animation */}
                  <motion.svg className="w-24 h-24 mb-6" viewBox="0 0 50 50">
                    <motion.circle cx="25" cy="25" r="20" fill="none" stroke="#2ECC71" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: "easeOut" }} />
                    <motion.path d="M15 25 L22 32 L35 17" fill="none" stroke="#2ECC71" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }} />
                  </motion.svg>

                  <h1 className="text-3xl font-black text-hp-navy mb-2">Order Confirmed!</h1>
                  <p className="text-hp-gray mb-8">Thank you. Your order has been placed securely and will be processed immediately.</p>

                  <div className="w-full max-w-md bg-gray-50 border border-gray-100 rounded-2xl p-6 text-left mb-8 flex flex-col gap-4">
                    <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                      <span className="text-sm font-semibold text-hp-gray">Order Number:</span>
                      <span className="font-black text-hp-navy uppercase tracking-wider">#{finalOrder.number}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                      <span className="text-sm font-semibold text-hp-gray flex items-center gap-2"><IconTruckDelivery size={18} /> Expected Delivery:</span>
                      <span className="font-bold text-hp-blue">{finalOrder.deliveryDate}</span>
                    </div>
                    <div>
                      <span className="block text-sm font-semibold text-hp-gray mb-3 pb-2 border-b border-gray-200">Items ({finalOrder.items.length}):</span>
                      {finalOrder.items.map((it: { product: { name: string; price: number }; quantity: number }, i: number) => (
                        <div key={i} className="flex justify-between text-sm mb-2">
                           <span className="font-bold text-hp-dark line-clamp-1 flex-1 pr-4">{it.quantity}x {it.product.name}</span>
                           <span className="font-semibold text-hp-gray">₹{(it.product.price * it.quantity).toLocaleString("en-IN")}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                     <Button component={Link} href="/products" size="lg" radius="md" color="#0096D6" className="flex-1 font-bold shadow-lg shadow-hp-blue/20">
                        Continue Shopping
                     </Button>
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>

        {/* L: Sticky Sidebar (Always visible context summary except heavily obscured on mobile) */}
        {activeStep < 2 && (
          <div className="hidden lg:block lg:col-span-5 relative">
            <div className="sticky top-8 bg-gray-50 rounded-3xl border border-gray-200/60 p-6 sm:p-8 flex flex-col gap-6">
              
              <h2 className="text-lg font-black text-hp-navy border-b border-gray-200 pb-4 flex items-center gap-2"><IconReceipt2 size={24} /> Order Summary </h2>
              
              <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-200">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className="relative w-16 h-16 rounded-xl bg-white border border-gray-100 overflow-hidden shrink-0">
                      <Image src={item.product.image} alt={item.product.name} fill className="object-cover p-1" />
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-gray-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-sm border border-white">
                        {item.quantity}
                      </div>
                    </div>
                    <div className="flex-1">
                      <span className="block text-xs font-bold text-hp-navy line-clamp-2 leading-tight">{item.product.name}</span>
                      <span className="text-xs text-hp-gray font-semibold">₹{item.product.price.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 py-4 border-y border-gray-200">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-hp-gray font-semibold">Subtotal</span>
                  <span className="text-hp-dark font-bold">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-hp-gray font-semibold">Delivery</span>
                  <span className="text-hp-dark font-bold capitalize">{deliveryType === 'express' ? `+₹${deliveryStr}` : 'FREE'}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-hp-gray font-semibold">GST Tax (18%)</span>
                  <span className="text-hp-dark font-bold">₹{gst.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-2">
                <span className="text-hp-navy font-bold">Total</span>
                <span className="text-2xl font-black text-hp-navy">₹{total.toLocaleString("en-IN")}</span>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
