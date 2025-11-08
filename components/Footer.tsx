import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FaWhatsapp, FaEnvelope, FaPhone } from 'react-icons/fa'
import { motion } from 'framer-motion'

export default function Footer(){
  return (
    <footer className="bg-dark-800 text-white mt-16">
      {/* Main footer content */}
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company info with logo */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center space-x-3 mb-4">
              <div className="relative w-12 h-12">
                <Image
                  src="/images/quatra-logo.png"
                  alt="Quatra Innovations Logo"
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <h3 className="text-2xl font-extrabold text-white">Quatra Innovations</h3>
            </Link>
            <p className="text-dark-300 text-base leading-relaxed mb-4">
              Smart surveillance starts with clarity, powered by innovative solutions for a safer world.
            </p>
            
            {/* Partner Logos Section */}
            <div className="mt-6 mb-6">
              <p className="text-sm text-dark-400 mb-3 font-semibold">Our Partners</p>
              <div className="flex flex-wrap items-center gap-4">
                <div className="relative h-10 w-24 opacity-80 hover:opacity-100 transition-opacity">
                  <Image
                    src="/images/partners/startup-india.png"
                    alt="Startup India"
                    width={96}
                    height={40}
                    className="object-contain"
                  />
                </div>
                <div className="relative h-10 w-24 opacity-80 hover:opacity-100 transition-opacity">
                  <Image
                    src="/images/partners/lora.png"
                    alt="LoRa Alliance"
                    width={96}
                    height={40}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex space-x-4 mt-6">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors duration-200"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-lg" />
              </a>
              <a
                href="mailto:admin@quatrainnovations.com"
                className="w-10 h-10 bg-primary-600 hover:bg-primary-700 rounded-full flex items-center justify-center transition-colors duration-200"
                aria-label="Email"
              >
                <FaEnvelope className="text-lg" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Products</h4>
            <ul className="mt-2 space-y-3 text-base">
              <li>
                <Link href="/products" className="text-dark-300 hover:text-primary-400 transition-colors duration-200">
                  LensClear
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-dark-300 hover:text-primary-400 transition-colors duration-200">
                  FutureSensor
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-dark-300 hover:text-primary-400 transition-colors duration-200">
                  All Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Resources</h4>
            <ul className="mt-2 space-y-3 text-base">
              <li>
                <Link href="/resources" className="text-dark-300 hover:text-primary-400 transition-colors duration-200">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-dark-300 hover:text-primary-400 transition-colors duration-200">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-dark-300 hover:text-primary-400 transition-colors duration-200">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Contact</h4>
            <ul className="mt-2 space-y-3 text-base">
              <li className="flex items-center space-x-2 text-dark-300">
                <FaEnvelope className="text-primary-400" />
                <a href="mailto:admin@quatrainnovations.com" className="hover:text-primary-400 transition-colors duration-200">
                  admin@quatrainnovations.com
                </a>
              </li>
              <li className="flex items-center space-x-2 text-dark-300">
                <FaPhone className="text-primary-400" />
                <span>+91 98765 43210</span>
              </li>
              <li className="pt-2">
                <Link href="/contact" className="btn-primary text-sm py-2 px-6">
                  Request Demo
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Partnership credits */}
      <div className="border-t border-dark-700 py-6">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-dark-300">
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-white">Proudly supported by:</span>
              </div>
              <div className="flex items-center space-x-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 bg-dark-700 rounded-lg border border-saffron-500/30"
                >
                  <span className="text-saffron-400 font-semibold">Startup India</span>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 bg-dark-700 rounded-lg border border-primary-500/30"
                >
                  <span className="text-primary-400 font-semibold">LoRa Alliance Partner</span>
                </motion.div>
              </div>
            </div>
            <div className="text-center md:text-right text-sm text-dark-400">
              © {new Date().getFullYear()} Quatra Innovations Pvt Ltd. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
