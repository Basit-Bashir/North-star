"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ActionIcon } from "@mantine/core";
import { IconArrowUp } from "@tabler/icons-react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Toggle explicitly natively when scrolling > 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-6 right-6 z-[40]"
        >
          <ActionIcon
            onClick={scrollToTop}
            size={48}
            radius="xl"
            color="#002D72"
            variant="filled"
            className="shadow-xl shadow-hp-navy/20"
          >
            <IconArrowUp size={24} stroke={2.5} />
          </ActionIcon>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
