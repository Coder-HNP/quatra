import fs from 'fs'
import path from 'path'
import Layout from '../../components/Layout'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Product({product}:{product:any}){
  if(!product) return <Layout><div className="container py-12 text-center text-red-500 font-bold">Product not found</div></Layout>
  
  return (
    <Layout title={product.title}>
      {/* Hero Section */}
      <section className="gradient-header py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">{product.title}</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed mb-8">{product.description}</p>
            <Link href="/contact" className="btn-secondary bg-white text-primary-600 hover:bg-primary-50 border-white inline-block">
              Request Demo
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Features */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="card"
          >
            <h3 className="text-3xl font-bold text-dark-800 mb-6 flex items-center">
              <span className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center text-white mr-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              Key Features
            </h3>
            <ul className="space-y-4">
              {product.features.map((f:string, i:number) => (
                <motion.li
                  key={i}
                  className="flex items-start space-x-3 text-lg text-dark-700"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <span className="text-primary-500 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span>{f}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Specifications */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="card"
          >
            <h3 className="text-3xl font-bold text-dark-800 mb-6 flex items-center">
              <span className="w-10 h-10 bg-gradient-to-br from-saffron-500 to-saffron-600 rounded-lg flex items-center justify-center text-white mr-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </span>
              Technical Specifications
            </h3>
            <div className="bg-dark-50 rounded-lg p-6">
              <dl className="space-y-4">
                {Object.entries(product.specs).map(([key, value]: [string, any], i: number) => (
                  <motion.div
                    key={key}
                    className="flex justify-between items-center py-2 border-b border-dark-200 last:border-0"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <dt className="text-dark-700 font-semibold capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}:
                    </dt>
                    <dd className="text-dark-800 font-medium">{value}</dd>
                  </motion.div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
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
            Interested in {product.title}?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Request a demo to see how {product.title} can transform your operations.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/contact" className="btn-secondary bg-white text-primary-600 hover:bg-primary-50 border-white">
              Request Demo
            </Link>
            <Link href="/products" className="btn-secondary bg-transparent text-white border-white hover:bg-white/10">
              View All Products
            </Link>
          </div>
        </motion.div>
      </section>
    </Layout>
  )
}

export async function getStaticPaths(){
  const dataDir = path.join(process.cwd(), 'data')
  const products = JSON.parse(fs.readFileSync(path.join(dataDir, 'products.json'),'utf8'))
  const paths = products.map((p:any)=>({params:{slug:p.slug}}))
  return {paths, fallback:false}
}

export async function getStaticProps({params}:{params:any}){
  const dataDir = path.join(process.cwd(), 'data')
  const products = JSON.parse(fs.readFileSync(path.join(dataDir, 'products.json'),'utf8'))
  const product = products.find((p:any)=>p.slug===params.slug) || null
  return {props:{product}}
}
