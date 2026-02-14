import type { Variants, Transition } from 'framer-motion';

/**
 * Centralized Framer Motion animation variants.
 * Lightweight and optimized for mobile devices.
 */

// Default transition — smooth and fast
export const defaultTransition: Transition = {
    duration: 0.4,
    ease: [0.25, 0.1, 0.25, 1.0],
};

// Fade in from invisible
export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: defaultTransition,
    },
};

// Slide up with fade
export const slideUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: defaultTransition,
    },
};

// Slide in from left
export const slideInLeft: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
        opacity: 1,
        x: 0,
        transition: defaultTransition,
    },
};

// Slide in from right
export const slideInRight: Variants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
        opacity: 1,
        x: 0,
        transition: defaultTransition,
    },
};

// Scale up with fade
export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: defaultTransition,
    },
};

// Stagger container for child animations
export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.05,
        },
    },
};

// Stagger child item (use inside staggerContainer)
export const staggerItem: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: defaultTransition,
    },
};

// Viewport settings for scroll-triggered animations
export const viewportOnce = {
    once: true,
    margin: '-50px' as const,
};
