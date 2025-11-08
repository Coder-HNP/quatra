import fs from 'fs'
import path from 'path'
import Head from 'next/head'
import Layout from '../../components/Layout'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Resources({posts}:{posts:any[]}){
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
    <Layout title="Resources">
      <Head>
        <title>Resources & Insights | Quatra Innovations</title>
        <meta name="description" content="Stay updated with the latest insights on IoT, smart surveillance, and industrial automation from Quatra Innovations. Learn about LensClear, smart infrastructure, and more." />
        <meta name="keywords" content="IoT insights, smart surveillance blog, industrial automation resources, LensClear case studies, IoT technology articles, smart city solutions, surveillance technology news" />
        <meta name="author" content="Quatra Innovations" />
        <meta property="og:title" content="Resources & Insights | Quatra Innovations" />
        <meta property="og:description" content="Stay updated with the latest in IoT, smart surveillance, and industrial automation." />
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
              Resources & Insights
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              Stay updated with the latest in IoT, smart surveillance, and industrial automation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="container py-20">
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
              className="card-hover group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>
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
                Read more
                <motion.span
                  className="ml-2"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </Link>
            </motion.article>
          ))}
        </motion.div>

        {posts.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-dark-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-dark-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-dark-800 mb-2">No resources yet</h3>
            <p className="text-dark-600">Check back soon for updates and insights.</p>
          </motion.div>
        )}
      </section>

      {/* CTA Section */}
      <section className="container pb-20">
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
  const dataDir = path.join(process.cwd(),'data')
  const posts = JSON.parse(fs.readFileSync(path.join(dataDir,'posts.json'),'utf8'))
  return {props:{posts}}
}
