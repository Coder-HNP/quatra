import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Hero(){
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <video autoPlay muted loop playsInline className="absolute z-10 w-auto min-w-full min-h-full max-w-none object-cover">
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900/80 via-dark-800/70 to-dark-900/80 z-20 flex items-center justify-center">
        <motion.div
          className="container text-white text-center relative z-30"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight tracking-tight mb-6"
            variants={itemVariants}
          >
            <span className="bg-gradient-to-r from-white via-primary-200 to-white bg-clip-text text-transparent">
              Indian Rugged Innovations
            </span>
            <br />
            <span className="text-white">for the World</span>
          </motion.h1>
          <motion.p
            className="mt-6 max-w-3xl mx-auto text-xl md:text-2xl opacity-90 font-light leading-relaxed"
            variants={itemVariants}
          >
            Smart surveillance starts with clarity. LensClear keeps CCTV lenses clean and cameras delivering reliable, crisp footage — automatically.
          </motion.p>
          <motion.div
            className="mt-12 flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6"
            variants={itemVariants}
          >
            <Link href="/contact" className="btn-primary">
              Request Demo
            </Link>
            <Link href="/products" className="btn-secondary text-white border-white hover:bg-white hover:text-primary-600">
              Explore Products
            </Link>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-white rounded-full flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div
            className="w-1.5 h-1.5 bg-white rounded-full mt-2"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
