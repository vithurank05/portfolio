
import { useEffect, useState } from "react";
import { navigationItems } from "../data/navigation";
import type { SectionId } from "../types/navigation";

// Detect the currently visible portfolio section
export function useActiveSection() {
  const [activeSection, setActiveSection] =
    useState<SectionId>("about");

  useEffect(() => {
    let animationFrame: number | null = null;

    function updateActiveSection() {
      // Detection point based on viewport height
      const detectionPoint = window.innerHeight * 0.3;

      let currentSection: SectionId = "about";

      // Find the last section that has passed the detection point
      for (const item of navigationItems) {
        const section = document.getElementById(item.id);

        if (!section) continue;

        const rect = section.getBoundingClientRect();

        if (rect.top <= detectionPoint) {
          currentSection = item.id;
        }
      }

      // Ensure the final section is selected at the bottom
      const documentHeight =
        document.documentElement.scrollHeight;

      const isAtBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          documentHeight - 5;

      if (isAtBottom) {
        const lastSection =
          navigationItems[navigationItems.length - 1];

        if (lastSection) {
          currentSection = lastSection.id;
        }
      }

      setActiveSection((previous) =>
        previous === currentSection
          ? previous
          : currentSection
      );
    }

    // Limit updates to one per animation frame
    function handleViewportChange() {
      if (animationFrame !== null) return;

      animationFrame = window.requestAnimationFrame(() => {
        updateActiveSection();
        animationFrame = null;
      });
    }

    // Detect the initial section
    updateActiveSection();

    window.addEventListener(
      "scroll",
      handleViewportChange,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      handleViewportChange
    );

    // Clean up listeners when the component unmounts
    return () => {
      window.removeEventListener(
        "scroll",
        handleViewportChange
      );

      window.removeEventListener(
        "resize",
        handleViewportChange
      );

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return activeSection;
}

