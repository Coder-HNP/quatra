import fs from 'fs'
import path from 'path'
import Head from 'next/head'
import Layout from '../../components/Layout'
import ProductCard from '../../components/ProductCard'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Products({products}:{products:any[]}){
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <Layout title="Products">
      <Head>
        <title>Products | Quatra Innovations</title>
        <meta name="description" content="Explore Quatra Innovations' rugged IoT solutions including LensClear automated CCTV lens cleaning and FutureSensor environmental monitoring. Built for industrial environments." />
        <meta name="keywords" content="LensClear, FutureSensor, IoT products, CCTV cleaning, automated lens cleaning, rugged IoT devices, industrial sensors, smart surveillance products" />
        <meta name="author" content="Quatra Innovations" />
        <meta property="og:title" content="Products | Quatra Innovations" />
        <meta property="og:description" content="Rugged IoT solutions designed for industrial environments. Built to last, engineered for excellence." />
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
              Explore Our Solutions
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              Rugged IoT solutions designed for industrial environments. Built to last, engineered for excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container py-20 bg-gradient-to-b from-white to-dark-50">
        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {products.map(p=> <ProductCard key={p.slug} p={p} />)}
        </motion.div>
      </section>

      {/* LensClear Video Section */}
      <section className="container py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-extrabold text-dark-800 mb-4">
              LensClear Cleaning Cycle Demo
            </h2>
            <p className="text-xl text-dark-600 max-w-2xl mx-auto">
              Watch LensClear in action as it automatically detects and cleans CCTV lenses to maintain crystal-clear surveillance footage.
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-dark-900">
            <video
              controls
              className="w-full h-auto"
              poster="/images/lensclear-video-poster.jpg"
            >
              <source src="/videos/lensclear-demo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="container py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-12 text-center text-white"
        >
          <h2 className="text-4xl font-extrabold mb-4">
            Ready to See Our Products in Action?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Request a demo and experience how our rugged IoT solutions can transform your operations.
          </p>
          <Link href="/contact" className="btn-secondary bg-white text-primary-600 hover:bg-primary-50 border-white">
            Request Demo
          </Link>
        </motion.div>
      </section>
    </Layout>
  )
}

export async function getStaticProps(){
  const dataDir = path.join(process.cwd(), 'data')
  const products = JSON.parse(fs.readFileSync(path.join(dataDir, 'products.json'),'utf8'))
  return {props:{products}}
}
