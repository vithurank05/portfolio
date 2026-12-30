
import {
  motion,
  useReducedMotion,
} from "framer-motion";

import type { Variants } from "framer-motion";

import {
  ArrowRight,
  Mail,
  ChevronDown,
} from "lucide-react";

import { profile } from "../data/profile";
import { HeroBackground } from "../components/HeroBackground";
import { SocialLinks } from "../components/SocialLinks";

// Main hero section
export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  // Controls the sequence of entrance animations
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  // Animation applied to individual hero elements
  const itemVariants: Variants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col justify-center overflow-hidden"
    >

      {/* Decorative background */}
      <HeroBackground />

      {/* Main hero content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-28 pt-20 sm:px-8 lg:px-12">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >

          {/* Availability indicator */}
          {profile.availability.isAvailable && (
            <motion.div
              variants={itemVariants}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-2 text-xs font-medium text-muted sm:text-sm"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-green-500"
              />

              {profile.availability.message}
            </motion.div>
          )}

          {/* Introduction */}
          <motion.p
            variants={itemVariants}
            className="mb-3 font-mono text-base font-medium text-accent sm:text-lg"
          >
            Hello, I'm
          </motion.p>

          {/* Full name */}
          <motion.h1
            id="hero-heading"
            variants={itemVariants}
            className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {profile.fullName}
            <span className="text-accent">.</span>
          </motion.h1>

          {/* Professional title */}
          <motion.h2
            variants={itemVariants}
            className="mt-4 text-xl font-semibold tracking-tight text-accent sm:text-2xl md:text-3xl"
          >
            {profile.title}
          </motion.h2>

          {/* Personal description */}
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.description}
          </motion.p>

          {/* Call-to-action buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >

            <motion.a
              href="#projects"
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -2 }
              }
              whileTap={
                shouldReduceMotion
                  ? undefined
                  : { scale: 0.98 }
              }
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-hover dark:text-background"
            >
              Explore Projects

              <ArrowRight
                size={19}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -2 }
              }
              whileTap={
                shouldReduceMotion
                  ? undefined
                  : { scale: 0.98 }
              }
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-border bg-surface px-6 py-3 font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Mail size={19} aria-hidden="true" />

              Contact Me
            </motion.a>

          </motion.div>

          {/* Social media links */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-muted">
              Connect with me
            </span>

            <SocialLinks />
          </motion.div>

        </motion.div>
      </div>

      {/* Scroll indicator — navigates to About Me */}
      <a
        href="#about"
        aria-label="Scroll to About Me section"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-accent"
      >
        <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-widest">
          Scroll to explore
        </span>

        <ChevronDown
          size={22}
          aria-hidden="true"
          className="text-accent"
        />
      </a>

    </section>
  );
}
