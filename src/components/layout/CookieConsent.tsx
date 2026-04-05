"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Notification } from "@mantine/core";
import { IconCookie } from "@tabler/icons-react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show if not previously accepted locally mapping simple checks
    const consent = localStorage.getItem("hp-cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("hp-cookie-consent", "true");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50, transition: { duration: 0.2 } }}
          className="fixed bottom-4 sm:bottom-6 left-4 right-4 sm:left-auto sm:right-6 z-50 max-w-sm w-full"
        >
          <div className="bg-white p-5 rounded-2xl shadow-2xl border border-gray-100 flex flex-col gap-4">
             <div className="flex items-start gap-3">
               <IconCookie className="text-amber-500 shrink-0 mt-0.5" />
               <div className="flex-1">
                 <h4 className="text-hp-navy font-bold text-sm mb-1">Your Privacy</h4>
                 <p className="text-xs text-hp-gray leading-relaxed font-semibold">
                   We use cookies to personalize content, perfectly tailor our platform, and keep you securely logged in. 
                 </p>
               </div>
             </div>
             <div className="flex gap-2 justify-end">
                <Button variant="subtle" color="gray" size="xs" className="font-bold" onClick={() => setVisible(false)}>Decline</Button>
                <Button color="#0096D6" size="xs" radius="md" className="font-bold shadow-md shadow-hp-blue/20" onClick={handleAccept}>Accept Cookies</Button>
             </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
