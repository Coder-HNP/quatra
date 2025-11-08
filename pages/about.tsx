import fs from 'fs'
import path from 'path'
import Head from 'next/head'
import Layout from '../components/Layout'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function About({team}:{team:any[]}){
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <Layout title="About">
      <Head>
        <title>About Us | Quatra Innovations</title>
        <meta name="description" content="Learn about Quatra Innovations, dedicated to delivering cutting-edge smart infrastructure and IoT solutions with a focus on reliable and crystal-clear surveillance systems." />
        <meta name="keywords" content="Quatra Innovations, IoT company, smart infrastructure, surveillance technology, Indian IoT startup, industrial automation company, smart city solutions" />
        <meta name="author" content="Quatra Innovations" />
        <meta property="og:title" content="About Us | Quatra Innovations" />
        <meta property="og:description" content="Quatra Innovations is dedicated to delivering cutting-edge smart infrastructure and IoT solutions for a safer and more connected world." />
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
              About Quatra Innovations
            </h1>
            <p className="text-xl text-primary-100 max-w-4xl mx-auto leading-relaxed">
              Quatra Innovations is dedicated to delivering cutting-edge smart infrastructure and IoT solutions, 
              with a primary focus on ensuring reliable and crystal-clear surveillance systems for a safer and more connected world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="container py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl font-bold text-dark-800 mb-6">Our Mission</h2>
          <p className="text-lg text-dark-600 leading-relaxed mb-8">
            We believe in creating rugged, reliable IoT solutions that work in the harshest environments. 
            Our products are designed with Indian engineering excellence, built to withstand extreme conditions 
            while delivering world-class performance.
          </p>
          <p className="text-lg text-dark-600 leading-relaxed">
            From automated CCTV lens cleaning to smart environmental sensors, we're building the infrastructure 
            that powers the cities of tomorrow.
          </p>
        </motion.div>
      </section>

      {/* Leadership Section */}
      <section className="bg-dark-50 py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-dark-800 mb-4">
              Meet Our Leadership
            </h2>
            <p className="text-xl text-dark-600 max-w-3xl mx-auto">
              Passionate innovators driving the future of IoT and smart infrastructure
            </p>
          </motion.div>
          
          <motion.div
            className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {team.map((m:any, index:number) => (
              <motion.div
                key={m.name}
                className="card text-center group"
                variants={itemVariants}
                whileHover={{ y: -8 }}
              >
                <div className="mb-6">
                  {m.photo ? (
                    <motion.img
                      src={m.photo}
                      alt={m.name}
                      className="w-32 h-32 object-cover rounded-full shadow-lg mx-auto mb-4 group-hover:shadow-xl transition-shadow"
                      whileHover={{ scale: 1.05 }}
                    />
                  ) : (
                    <div className="w-32 h-32 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full shadow-lg mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold">
                      {m.name.charAt(0)}
                    </div>
                  )}
                </div>
                <h3 className="font-bold text-2xl text-dark-800 mb-2">{m.name}</h3>
                <p className="text-primary-600 text-lg font-semibold mb-4">{m.role}</p>
                <p className="text-dark-600 text-sm leading-relaxed">{m.bio}</p>
                {m.linkedin && (
                  <div className="mt-4">
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                    >
                      LinkedIn →
                    </a>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold text-dark-800 mb-6">
            Want to Learn More?
          </h2>
          <p className="text-lg text-dark-600 mb-8 max-w-2xl mx-auto">
            Get in touch with us to discuss how Quatra Innovations can help transform your surveillance infrastructure.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/contact" className="btn-primary">
              Request Demo
            </Link>
            <Link href="/products" className="btn-secondary">
              View Products
            </Link>
          </div>
        </motion.div>
      </section>
    </Layout>
  )
}

export async function getStaticProps(){
  const dataDir = path.join(process.cwd(), 'data')
  const team = JSON.parse(fs.readFileSync(path.join(dataDir,'team.json'),'utf8'))
  return {props:{team}}
}
