
import { motion, useReducedMotion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

import { profile } from "../data/profile";

// Available social media links
const socialLinks = [
  {
    label: "GitHub",
    href: profile.social.github,
    icon: FaGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    href: profile.social.linkedin,
    icon: FaLinkedin,
    external: true,
  },
  {
    label: "Email",
    href: profile.social.email
      ? `mailto:${profile.social.email}`
      : "",
    icon: Mail,
    external: false,
  },
];

// Reusable social links component
export function SocialLinks() {
  const shouldReduceMotion = useReducedMotion();

  // Only display configured social links
  const availableLinks = socialLinks.filter(
    (link) => link.href.trim() !== ""
  );

  if (availableLinks.length === 0) {
    return null;
  }

  return (
    <ul
      aria-label="Social links"
      className="flex flex-wrap items-center gap-3"
    >
      {availableLinks.map((link) => {
        const Icon = link.icon;

        return (
          <li key={link.label}>
            <motion.a
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={
                link.external
                  ? "noopener noreferrer"
                  : undefined
              }
              aria-label={
                link.external
                  ? `${link.label} (opens in a new tab)`
                  : link.label
              }
              title={link.label}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -3, scale: 1.05 }
              }
              whileTap={
                shouldReduceMotion
                  ? undefined
                  : { scale: 0.95 }
              }
              transition={{
                duration: 0.2,
                ease: "easeOut",
              }}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors duration-200 hover:border-accent hover:bg-accent/10 hover:text-accent"
            >
              <Icon size={20} aria-hidden="true" />
            </motion.a>
          </li>
        );
      })}
    </ul>
  );
}
