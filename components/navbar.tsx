'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Academy', href: '#academy' },
    { label: 'Teams', href: '#teams' },
    { label: 'Programs', href: '/training' },
    { label: 'Contact', href: '/contact' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <>
      <motion.nav
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass py-3 border-b border-[#d4af37]/20'
            : 'bg-transparent py-6'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <Image
                  src="/hadaf-logo.png"
                  alt="Hadaf Pro Academy Logo"
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain"
                  priority
                />
              </motion.div>
              <span className="gold-text text-lg font-bold hidden sm:inline">
                HADAF
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <motion.div
                  key={link.href}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                >
                  <Link
                    href={link.href}
                    className="text-[#f8fafc] hover:text-[#d4af37] transition-colors duration-300 text-sm font-medium"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="flex items-center gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  render={<Link href="/sign-up" />}
                  nativeButton={false}
                  className="hidden sm:inline-flex bg-[#d4af37] text-[#061536] font-bold hover:bg-[#f4c430] shadow-lg hover:shadow-gold"
                >
                  Join Academy
                </Button>
              </motion.div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-[#f8fafc] hover:text-[#d4af37] transition-colors"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        className="fixed inset-0 top-16 z-30 md:hidden bg-[#061536]/95 backdrop-blur-xl"
        initial={{ opacity: 0, y: -10 }}
        animate={
          isMobileMenuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }
        }
        transition={{ duration: 0.3 }}
        style={{ pointerEvents: isMobileMenuOpen ? 'auto' : 'none' }}
      >
        <motion.div
          className="p-6 space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate={isMobileMenuOpen ? 'visible' : 'hidden'}
        >
          {navLinks.map((link) => (
            <motion.div key={link.href} variants={itemVariants}>
              <Link
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-[#f8fafc] hover:text-[#d4af37] transition-colors py-3 text-lg"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
          <motion.div variants={itemVariants}>
            <Button
              render={<Link href="/sign-up" />}
              nativeButton={false}
              className="w-full bg-[#d4af37] text-[#061536] font-bold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Join Academy
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  )
}
