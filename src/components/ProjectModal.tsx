
import {
  useEffect,
  useId,
  useRef,
} from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { X } from "lucide-react";

import { ProjectDetails } from "./ProjectDetails";

import {
  projectModalVariants,
  projectTransitions,
  reducedMotionVariants,
} from "../utils/projectMotion";

import type {
  EnrichedProject,
} from "../types/github";

// ==================================================
// Component properties
// ==================================================

interface ProjectModalProps {
  project: EnrichedProject;
  isLoading?: boolean;
  onClose: () => void;
}

// ==================================================
// Project details modal
// ==================================================

export function ProjectModal({
  project,
  isLoading = false,
  onClose,
}: ProjectModalProps) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const closeButtonRef =
    useRef<HTMLButtonElement>(null);

  const titleId = useId();

  const shouldReduceMotion =
    useReducedMotion();

  // ==================================================
  // Animation configuration
  // ==================================================

  const variants = shouldReduceMotion
    ? reducedMotionVariants
    : projectModalVariants;

  const transition = shouldReduceMotion
    ? projectTransitions.reduced
    : projectTransitions.normal;

  // ==================================================
  // Modal lifecycle and focus management
  // ==================================================

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow =
      document.body.style.overflow;

    const previousPaddingRight =
      document.body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth -
      document.documentElement.clientWidth;

    const currentPaddingRight =
      Number.parseFloat(
        window.getComputedStyle(
          document.body,
        ).paddingRight,
      ) || 0;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight =
        `${currentPaddingRight + scrollbarWidth}px`;
    }

    closeButtonRef.current?.focus({
      preventScroll: true,
    });

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow =
        previousOverflow;

      document.body.style.paddingRight =
        previousPaddingRight;

      if (previousFocus?.isConnected) {
        previousFocus.focus({
          preventScroll: true,
        });
      }
    };
  }, []);

  // ==================================================
  // Modal layout
  // ==================================================

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-modal="true"
      onCancel={(event) => {
        event.preventDefault();

        onClose();
      }}
      onClick={(event) => {
        if (
          event.target === event.currentTarget
        ) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh_-_1rem)] w-[calc(100%_-_1rem)] max-w-4xl overflow-x-hidden overflow-y-auto overscroll-contain rounded-xl border border-border bg-background p-0 text-foreground shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm sm:max-h-[92dvh] sm:w-[calc(100%_-_3rem)] sm:rounded-2xl"
    >
      <motion.div
        variants={variants}
        initial={
          shouldReduceMotion
            ? false
            : "hidden"
        }
        animate="visible"
        transition={transition}
        className="min-w-0"
      >
        {/* Sticky modal navigation */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-border bg-background/95 px-5 py-3 backdrop-blur-md sm:px-8">
          <div className="min-w-0">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
              Project Details
            </p>

            <p className="mt-1 truncate text-sm font-medium text-foreground">
              {project.title}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <X
              size={21}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Project case study */}
        <ProjectDetails
          project={project}
          isLoading={isLoading}
          titleId={titleId}
        />

        {/* Modal footer */}
        <div className="flex justify-end border-t border-border px-5 py-5 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <X
              size={16}
              aria-hidden="true"
            />

            Close Project
          </button>
        </div>
      </motion.div>
    </dialog>
  );
}
