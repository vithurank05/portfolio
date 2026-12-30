
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";

import { navigationItems } from "../data/navigation";
import type { SectionId } from "../types/navigation";

// Properties accepted by the mobile menu
interface MobileMenuProps {
  isOpen: boolean;
  activeSection: SectionId;
  onClose: () => void;
}

// Responsive mobile navigation menu
export function MobileMenu({
  isOpen,
  activeSection,
  onClose,
}: MobileMenuProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          id="mobile-menu"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.25,
            ease: "easeInOut",
          }}
          className="overflow-hidden border-t border-border bg-background lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-7xl px-6 py-4"
          >
            <ul className="flex flex-col gap-1">
              {navigationItems.map((item) => {
                const isActive =
                  activeSection === item.id;

                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={onClose}
                      aria-current={
                        isActive ? "location" : undefined
                      }
                      className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                        isActive
                          ? "bg-accent/10 text-accent"
                          : "text-muted hover:bg-surface hover:text-foreground"
                      }`}
                    >
                      {item.label}

                      {isActive && (
                        <ChevronRight
                          size={16}
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
