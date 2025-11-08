import Link from 'next/link'
import Image from 'next/image'
import React, { useState, Fragment } from 'react'
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react'
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai'
import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'

export default function Navbar(){
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md fixed top-0 left-0 right-0 z-50 border-b border-dark-100">
      <div className="container flex items-center justify-between h-20">
        <Link href="/" className="flex items-center space-x-3 group">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-12 h-12"
          >
            <Image
              src="/images/quatra-logo.png"
              alt="Quatra Innovations Logo"
              width={48}
              height={48}
              className="object-contain"
              priority
            />
          </motion.div>
          <span className="text-xl font-bold text-dark-800 group-hover:text-primary-600 transition-colors">
            Quatra Innovations
          </span>
        </Link>
        
        <nav className="hidden md:flex space-x-8 items-center">
          <Link href="/products" className="text-dark-700 hover:text-primary-600 transition-colors duration-200 text-base font-medium relative group">
            Products
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link href="/resources" className="text-dark-700 hover:text-primary-600 transition-colors duration-200 text-base font-medium relative group">
            Resources
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link href="/about" className="text-dark-700 hover:text-primary-600 transition-colors duration-200 text-base font-medium relative group">
            About
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link href="/contact" className="text-dark-700 hover:text-primary-600 transition-colors duration-200 text-base font-medium relative group">
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <a
            href="https://wa.me/919629531300"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-green-600 hover:text-green-700 transition-colors duration-200 text-base font-medium"
          >
            <FaWhatsapp className="text-xl" />
            <span>WhatsApp</span>
          </a>
          <Link href="/contact" className="btn-primary">
            Request Demo
          </Link>
        </nav>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <Menu as="div" className="relative inline-block text-left">
            <div>
              <MenuButton
                className="inline-flex justify-center w-full rounded-md border border-dark-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-dark-700 hover:bg-dark-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-primary-500"
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? (
                  <AiOutlineClose className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <AiOutlineMenu className="h-6 w-6" aria-hidden="true" />
                )}
              </MenuButton>
            </div>

            <Transition
              show={isOpen}
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <MenuItems
                static
                className="origin-top-right absolute right-0 mt-2 w-64 rounded-lg shadow-xl bg-white ring-1 ring-black ring-opacity-5 focus:outline-none border border-dark-100"
              >
                <div className="py-2">
                  <MenuItem>
                    {({ active }) => (
                      <Link href="/products" className={`${active ? 'bg-primary-50 text-primary-600' : 'text-dark-700'} block px-4 py-3 text-base font-medium`}>Products</Link>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ active }) => (
                      <Link href="/resources" className={`${active ? 'bg-primary-50 text-primary-600' : 'text-dark-700'} block px-4 py-3 text-base font-medium`}>Resources</Link>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ active }) => (
                      <Link href="/about" className={`${active ? 'bg-primary-50 text-primary-600' : 'text-dark-700'} block px-4 py-3 text-base font-medium`}>About</Link>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ active }) => (
                      <Link href="/contact" className={`${active ? 'bg-primary-50 text-primary-600' : 'text-dark-700'} block px-4 py-3 text-base font-medium`}>Contact</Link>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ active }) => (
                      <a
                        href="https://wa.me/919876543210"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${active ? 'bg-green-50 text-green-700' : 'text-green-600'} flex items-center space-x-2 block px-4 py-3 text-base font-medium`}
                      >
                        <FaWhatsapp className="text-xl" />
                        <span>WhatsApp</span>
                      </a>
                    )}
                  </MenuItem>
                  <div className="px-4 py-2 border-t border-dark-100 mt-2">
                    <Link href="/contact" className="btn-primary w-full text-center block">
                      Request Demo
                    </Link>
                  </div>
                </div>
              </MenuItems>
            </Transition>
          </Menu>
        </div>
      </div>
    </header>
  )
}
