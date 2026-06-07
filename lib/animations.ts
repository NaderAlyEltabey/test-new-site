'use client'

/**
 * Count-up animation helper for numbers
 * Animates from 0 to target value over duration
 */
export function useCountUp(target: number, duration: number = 2000) {
  return {
    initial: 0,
    animate: target,
    transition: {
      duration: duration / 1000,
      ease: 'easeOut',
    },
  }
}

/**
 * Magnetic button behavior - follows cursor movement
 * Returns mouse position data for use in motion components
 */
export function getMagneticPosition(
  clientX: number,
  clientY: number,
  elementRect: DOMRect,
  strength: number = 0.3
) {
  const centerX = elementRect.left + elementRect.width / 2
  const centerY = elementRect.top + elementRect.height / 2
  
  const distance = Math.hypot(clientX - centerX, clientY - centerY)
  const magneticRadius = 100
  
  if (distance < magneticRadius) {
    const angle = Math.atan2(clientY - centerY, clientX - centerX)
    const moveX = Math.cos(angle) * (magneticRadius - distance) * strength
    const moveY = Math.sin(angle) * (magneticRadius - distance) * strength
    
    return { x: moveX, y: moveY }
  }
  
  return { x: 0, y: 0 }
}

/**
 * Parallax scroll effect
 * Returns Y offset based on scroll progress
 */
export function getParallaxOffset(scrollY: number, speed: number = 0.5) {
  return scrollY * speed
}

/**
 * Spotlight follow effect
 * Updates CSS variable for spotlight position tracking
 */
export function updateSpotlightPosition(clientX: number, clientY: number) {
  if (typeof window !== 'undefined') {
    document.documentElement.style.setProperty('--mouse-x', `${clientX}px`)
    document.documentElement.style.setProperty('--mouse-y', `${clientY}px`)
  }
}

/**
 * Staggered animation timing
 * Returns delay for each child in sequence
 */
export const getStaggerDelay = (index: number, delay: number = 0.1) => ({
  delay: index * delay,
})

/**
 * Letter stagger animation variants
 * For animating text letter by letter
 */
export const letterVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.5,
    },
  }),
}

/**
 * Container and item animation variants
 */
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
}

/**
 * Hover animation variants
 */
export const hoverVariants = {
  initial: { scale: 1 },
  hover: { scale: 1.05 },
  tap: { scale: 0.95 },
}
