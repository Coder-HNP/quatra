import fs from 'fs'
import path from 'path'
import Head from 'next/head'
import Layout from '../components/Layout'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Home({products, posts}:{products:any[], posts:any[]}){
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
    <Layout>
      <Head>
        <title>Quatra Innovations — Indian Rugged Innovations for the World</title>
        <meta name="description" content="Smart surveillance starts with clarity. Quatra Innovations delivers rugged IoT solutions including LensClear automated CCTV lens cleaning system. Indian engineering excellence for global markets." />
        <meta name="keywords" content="IoT solutions, smart surveillance, CCTV lens cleaning, LensClear, rugged IoT, industrial automation, Indian innovation, smart infrastructure, automated cleaning, surveillance technology" />
        <meta name="author" content="Quatra Innovations" />
        <meta property="og:title" content="Quatra Innovations — Indian Rugged Innovations for the World" />
        <meta property="og:description" content="Smart surveillance starts with clarity. Rugged IoT solutions designed for industrial environments." />
        <meta property="og:type" content="website" />
      </Head>
      <Hero />
      
      {/* Products Section */}
      <section className="container py-20 bg-gradient-to-b from-white to-dark-50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-dark-800 mb-4">
            Our Innovative Products
          </h2>
          <p className="text-xl text-dark-600 max-w-3xl mx-auto">
            Rugged, reliable IoT solutions designed for industrial environments
          </p>
        </motion.div>
        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {products.map(p=> <ProductCard key={p.slug} p={p} />)}
        </motion.div>
        <div className="text-center mt-12">
          <Link href="/products" className="btn-secondary">
            View All Products
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-header py-20">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
              Ready to Transform Your Surveillance?
            </h2>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto mb-8">
              Experience the power of automated lens cleaning with LensClear. Request a demo today and see the difference.
            </p>
            <Link href="/contact" className="btn-secondary bg-white text-primary-600 hover:bg-primary-50 border-white">
              Request Demo
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="container py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-dark-800 mb-4">
            Latest Insights
          </h2>
          <p className="text-xl text-dark-600 max-w-3xl mx-auto">
            Stay updated with the latest in IoT and smart surveillance technology
          </p>
        </motion.div>
        <motion.div
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {posts.map((post, index) => (
            <motion.article
              key={post.slug}
              className="card-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <h3 className="font-bold text-2xl text-dark-800 mb-3 group-hover:text-primary-600 transition-colors">
                {post.title}
              </h3>
              <p className="text-dark-600 text-base leading-relaxed mb-4">
                {post.excerpt}
              </p>
              <Link
                href={`/resources/${post.slug}`}
                className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold transition-colors duration-200"
              >
                Read more →
              </Link>
            </motion.article>
          ))}
        </motion.div>
        <div className="text-center mt-12">
          <Link href="/resources" className="btn-secondary">
            View All Resources
          </Link>
        </div>
      </section>
    </Layout>
  )
}

export async function getStaticProps(){
  const dataDir = path.join(process.cwd(), 'data')
  const products = JSON.parse(fs.readFileSync(path.join(dataDir, 'products.json'),'utf8'))
  const posts = JSON.parse(fs.readFileSync(path.join(dataDir, 'posts.json'),'utf8'))
  return {props:{products, posts}}
}
