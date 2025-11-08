import Link from 'next/link'
import { motion } from 'framer-motion'

export default function ProductCard({p}:{p:any}){
  return (
    <motion.div
      className="card-hover group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
    >
      <div className="flex flex-col h-full">
        <div className="mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h3 className="font-bold text-2xl text-dark-800 group-hover:text-primary-600 transition-colors duration-300">{p.title}</h3>
        </div>
        <p className="text-dark-600 mt-3 leading-relaxed flex-grow">{p.short}</p>
        <div className="mt-6">
          <Link
            href={`/products/${p.slug}`}
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold transition-colors duration-200 group/link"
          >
            View details
            <motion.span
              className="ml-2"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
