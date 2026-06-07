'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight, Star, Users, Trophy, Award, Play, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/navbar'

export default function HomePage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' as const },
    },
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 noise">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl opacity-20" />
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[#061536]">
          <Image
            src="/stadium-pitch.png"
            alt="Hadaf Stadium"
            fill
            className="object-cover opacity-35"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061536] via-[#061536]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061536]/90 via-transparent to-[#061536]/90" />
        </div>

        <motion.div
          className="mx-auto max-w-5xl text-center z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-8 inline-block">
            <div className="glass px-6 py-3 rounded-full border border-[#d4af37]/30">
              <span className="text-sm font-semibold text-[#d4af37]">⚽ ENGINEERED FOR EXCELLENCE</span>
            </div>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mb-8 font-heading text-6xl sm:text-8xl font-bold leading-tight tracking-tight"
          >
            <span className="gold-text block">FORGE THE</span>
            <span className="text-[#f8fafc] block">FUTURE OF FOOTBALL</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mx-auto mb-12 max-w-3xl text-lg text-[#94a3b8] leading-relaxed"
          >
            World-class coaching. Championship methodology. Elite player development. Transform your game at Hadaf Pro Academy.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/training">
              <Button size="lg" className="bg-gradient-to-r from-[#d4af37] to-[#f4e4c1] text-[#0a0e27] font-bold gap-2 hover:shadow-2xl hover:shadow-[#d4af37]/50 transition-all duration-300 hover:scale-105">
                Explore Programs
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button size="lg" variant="outline" className="border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37]/10 transition-all duration-300 gap-2">
                <Play className="h-4 w-4" />
                Watch Demo
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-20 grid grid-cols-3 gap-4 sm:gap-8"
          >
            {[
              { label: 'Active Players', value: '5,000+' },
              { label: 'Programs', value: '50+' },
              { label: 'Success Rate', value: '92%' },
            ].map((stat, i) => (
              <div key={i} className="group">
                <div className="text-2xl sm:text-3xl font-bold text-[#d4af37] group-hover:text-[#f4e4c1] transition-colors duration-300">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-[#9ca3af] mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Academy Bento Grid */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16 text-center"
          >
            <h2 className="font-heading text-5xl font-bold mb-4 text-[#f5f5f5]">
              <span className="gold-text">Why Hadaf</span> Academy?
            </h2>
            <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
              Everything you need to become a professional footballer
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Trophy,
                title: 'Elite Coaching Staff',
                description: 'Learn from international coaches with 20+ years experience',
              },
              {
                icon: Users,
                title: 'Competitive Community',
                description: 'Train alongside ambitious players from around the world',
              },
              {
                icon: Award,
                title: 'Proven Methodology',
                description: '92% of our players progress to professional leagues',
              },
              {
                icon: Star,
                title: 'Performance Analytics',
                description: 'Track your progress with detailed video analysis and metrics',
              },
              {
                icon: ArrowRight,
                title: 'Career Pathways',
                description: 'Direct connections to professional scouts and clubs',
              },
              {
                icon: Play,
                title: 'Flexible Learning',
                description: 'Train at your own pace with live and on-demand sessions',
              },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="group glass rounded-xl p-8 hover-lift"
                >
                  <div className="mb-4 inline-block p-3 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/30 group-hover:bg-[#d4af37]/20 transition-colors duration-300">
                    <Icon className="h-6 w-6 text-[#d4af37]" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#f5f5f5] mb-2 group-hover:text-[#d4af37] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-[#9ca3af] text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1a2344]">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16 text-center"
          >
            <h2 className="font-heading text-5xl font-bold mb-4 text-[#f5f5f5]">
              <span className="gold-text">Premium</span> Programs
            </h2>
            <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
              Specialized training designed for different football positions and skill levels
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                title: 'Advanced Striker Techniques',
                coach: 'Ahmed Hassan',
                players: '234',
                rating: 4.9,
                price: '$199',
                image: '/striker.png',
              },
              {
                title: 'Defensive Mastery',
                coach: 'Mohamed Samir',
                players: '189',
                rating: 4.8,
                price: '$179',
                image: '/defender.png',
              },
              {
                title: 'Midfield Control',
                coach: 'Fatima Al-Rashid',
                players: '267',
                rating: 4.9,
                price: '$189',
                image: '/midfielder.png',
              },
            ].map((program, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="group glass rounded-xl overflow-hidden hover-lift"
              >
                <div className="relative h-48 bg-[#0b1f3f] overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#d4af37]/0 group-hover:bg-[#d4af37]/10 transition-colors duration-300" />
                </div>
                <div className="p-8">
                  <h3 className="font-heading text-xl font-bold text-[#f5f5f5] mb-2 group-hover:text-[#d4af37] transition-colors duration-300">
                    {program.title}
                  </h3>
                  <p className="text-[#9ca3af] text-sm mb-6 font-medium">Coach: {program.coach}</p>
                  <div className="flex items-center justify-between mb-6 pb-6 border-b border-[#1a2344]">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-[#d4af37] text-[#d4af37]" />
                      <span className="text-sm font-bold text-[#f5f5f5]">{program.rating}</span>
                      <span className="text-xs text-[#9ca3af]">({program.players} players)</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-2xl font-bold text-[#d4af37]">{program.price}</span>
                    <Button size="sm" className="bg-[#d4af37] text-[#0a0e27] font-bold hover:bg-[#f4e4c1] transition-all duration-300">
                      Enroll
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-16 text-center"
          >
            <Link href="/training">
              <Button size="lg" className="bg-gradient-to-r from-[#d4af37] to-[#f4e4c1] text-[#0a0e27] font-bold hover:shadow-2xl hover:shadow-[#d4af37]/50 transition-all duration-300 hover:scale-105 gap-2">
                View All Programs
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1a2344]">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16 text-center"
          >
            <h2 className="font-heading text-5xl font-bold mb-4 text-[#f5f5f5]">
              <span className="gold-text">Success</span> Stories
            </h2>
            <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
              Real transformations from our players
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                name: 'Hassan Al-Razouki',
                role: 'Professional Forward',
                comment: 'The training program transformed my game completely. I went from local league to top-tier professional within 18 months.',
                rating: 5,
              },
              {
                name: 'Layla Noor',
                role: 'National Team Captain',
                comment: 'Hadaf Academy gave me the tactical knowledge and physical conditioning I needed to compete at the highest level.',
                rating: 5,
              },
              {
                name: 'Karim Adel',
                role: 'Midfielder, European Club',
                comment: 'The personalized coaching and video analysis helped me fix technical weaknesses I didn\'t even know I had.',
                rating: 5,
              },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="glass rounded-xl p-8 hover-lift"
              >
                <div className="mb-6 flex gap-1">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star
                      key={j}
                      className="h-5 w-5 fill-[#d4af37] text-[#d4af37]"
                    />
                  ))}
                </div>
                <p className="text-[#9ca3af] italic mb-6 leading-relaxed">{`"${testimonial.comment}"`}</p>
                <div className="border-t border-[#1a2344] pt-6">
                  <p className="font-bold text-[#d4af37]">{testimonial.name}</p>
                  <p className="text-sm text-[#9ca3af] font-medium">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-4xl"
        >
          <div className="glass rounded-2xl p-12 sm:p-16 text-center border-[#d4af37]/20 border relative overflow-hidden">
            <div className="absolute inset-0 -z-10">
              <Image
                src="/stadium-pitch.png"
                alt="CTA Background"
                fill
                className="object-cover opacity-15"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061536] via-[#061536]/80 to-transparent" />
            </div>

            <h2 className="font-heading text-5xl font-bold mb-6 text-[#f5f5f5]">
              Ready to <span className="gold-text">Elevate</span> Your Game?
            </h2>
            <p className="text-[#9ca3af] text-lg mb-10 leading-relaxed">
              Join thousands of elite players perfecting their craft. Your journey to professional football starts here.
            </p>
            <Link href="/sign-up">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#d4af37] to-[#f4e4c1] text-[#0a0e27] font-bold hover:shadow-2xl hover:shadow-[#d4af37]/50 transition-all duration-300 hover:scale-105 gap-2"
              >
                Start Your Training
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1a2344] py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {[
              {
                title: 'Programs',
                links: ['Training', 'Coaches', 'Pricing'],
              },
              {
                title: 'Academy',
                links: ['About', 'Blog', 'Contact'],
              },
              {
                title: 'Legal',
                links: ['Privacy', 'Terms', 'Cookies'],
              },
              {
                title: 'Support',
                links: ['FAQ', 'Help Center', 'Contact'],
              },
            ].map((section, i) => (
              <div key={i}>
                <h4 className="font-bold text-[#d4af37] text-sm mb-6">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link, j) => (
                    <li key={j}>
                      <Link href="#" className="text-[#9ca3af] hover:text-[#d4af37] transition-colors duration-300 text-sm">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-[#1a2344] pt-8 text-center text-[#9ca3af] text-sm">
            <p>&copy; 2026 Hadaf Pro Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
