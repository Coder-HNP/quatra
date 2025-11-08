import {useState} from 'react'
import Head from 'next/head'
import Layout from '../components/Layout'
import { motion } from 'framer-motion'
import { FaWhatsapp, FaEnvelope, FaPhone } from 'react-icons/fa'
import Link from 'next/link'

export default function Contact(){
  const [status,setStatus] = useState<string | null>(null)
  const handleSubmit = async (e:any)=>{
    e.preventDefault()
    setStatus('sending')
    const form = new FormData(e.target)
    const formData = {
      name: form.get('name'),
      email: form.get('email'),
      org: form.get('org'),
      message: form.get('message')
    }
    
    // Show alert with form data
    alert(`Thank you for your interest!\n\nYour message has been submitted:\n\nName: ${formData.name}\nEmail: ${formData.email}\nOrganization: ${formData.org || 'Not provided'}\nMessage: ${formData.message}\n\nWe will get back to you shortly!`)
    
    try {
      const res = await fetch('/api/contact', {method:'POST', body: form})
      if(res.ok) setStatus('sent')
      else setStatus('error')
    } catch (error) {
      setStatus('error')
    }
  }
  
  return (
    <Layout title="Contact">
      <Head>
        <title>Contact Us | Quatra Innovations</title>
        <meta name="description" content="Get in touch with Quatra Innovations. Request a demo, ask questions, or learn more about our rugged IoT solutions including LensClear automated CCTV lens cleaning." />
        <meta name="keywords" content="contact Quatra Innovations, request demo, IoT solutions contact, LensClear demo, surveillance technology inquiry, industrial IoT consultation" />
        <meta name="author" content="Quatra Innovations" />
        <meta property="og:title" content="Contact Us | Quatra Innovations" />
        <meta property="og:description" content="Have questions? Want to request a demo? We're here to help." />
        <meta property="og:type" content="website" />
      </Head>
      {/* Hero Section */}
      <section className="gradient-header py-20">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              Have questions? Want to request a demo? We're here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="container py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-dark-800 mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow-lg border border-dark-100">
              <label className="block text-base font-medium text-dark-700">
                Name
                <input
                  name="name"
                  required
                  className="mt-2 w-full border border-dark-300 p-3 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                  placeholder="Your full name"
                />
              </label>
              <label className="block text-base font-medium text-dark-700">
                Email
                <input
                  name="email"
                  type="email"
                  required
                  className="mt-2 w-full border border-dark-300 p-3 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                  placeholder="your.email@example.com"
                />
              </label>
              <label className="block text-base font-medium text-dark-700">
                Organization
                <input
                  name="org"
                  className="mt-2 w-full border border-dark-300 p-3 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                  placeholder="Your company name"
                />
              </label>
              <label className="block text-base font-medium text-dark-700">
                Message
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="mt-2 w-full border border-dark-300 p-3 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                  placeholder="Tell us about your requirements..."
                />
              </label>
              <button type="submit" className="btn-primary w-full">
                Send Message
              </button>
              {status === 'sending' && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-primary-600 font-medium mt-4"
                >
                  Sending…
                </motion.p>
              )}
              {status === 'sent' && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-green-600 font-medium mt-4"
                >
                  Message sent successfully! We will get back to you shortly.
                </motion.p>
              )}
              {status === 'error' && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-red-600 font-medium mt-4"
                >
                  Failed to send message. Please try again later.
                </motion.p>
              )}
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl font-bold text-dark-800 mb-6">Contact Information</h2>
              <p className="text-lg text-dark-600 mb-8">
                Reach out to us through any of these channels. We're always happy to help!
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              <motion.a
                href="mailto:admin@quatrainnovations.com"
                className="flex items-center space-x-4 p-6 bg-white rounded-xl shadow-lg border border-dark-100 hover:border-primary-300 hover:shadow-xl transition-all duration-300 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-14 h-14 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                  <FaEnvelope className="text-2xl text-primary-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="font-semibold text-dark-800 mb-1">Email</h3>
                  <p className="text-dark-600">admin@quatrainnovations.com</p>
                </div>
              </motion.a>

              <motion.a
                href="tel:+919876543210"
                className="flex items-center space-x-4 p-6 bg-white rounded-xl shadow-lg border border-dark-100 hover:border-primary-300 hover:shadow-xl transition-all duration-300 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-14 h-14 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                  <FaPhone className="text-2xl text-primary-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="font-semibold text-dark-800 mb-1">Phone</h3>
                  <p className="text-dark-600">+91 99127 49300</p>
                </div>
              </motion.a>

              <motion.a
                href="https://wa.me/919629531300"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-6 bg-white rounded-xl shadow-lg border border-dark-100 hover:border-green-500 hover:shadow-xl transition-all duration-300 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-500 transition-colors">
                  <FaWhatsapp className="text-2xl text-green-600 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="font-semibold text-dark-800 mb-1">WhatsApp</h3>
                  <p className="text-dark-600">Chat with us on WhatsApp</p>
                </div>
              </motion.a>
            </div>

            {/* Request Demo CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl p-8 text-white"
            >
              <h3 className="text-2xl font-bold mb-3">Ready to See Our Products?</h3>
              <p className="text-primary-100 mb-6">
                Request a demo and experience how our rugged IoT solutions can transform your operations.
              </p>
              <Link href="/contact" className="btn-secondary bg-white text-primary-600 hover:bg-primary-50 border-white inline-block">
                Request Demo
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  )
}
