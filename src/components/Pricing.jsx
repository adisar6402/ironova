import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

export default function Pricing() {
  const [ref, isInView] = useInView()

  const items = [
    { name: 'Shirt', price: 400 },
    { name: 'Trouser', price: 400 },
    { name: 'Senator', price: 600 },
    { name: 'Suit (2-piece)', price: 1200 },
    { name: 'Agbada', price: 1500 }
  ]

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  }

  return (
    <section ref={ref} className="py-12 px-4 bg-gray-light">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-dark mb-4">Transparent Pricing</h2>
          <p className="text-xl text-gray-600">No hidden fees, just excellent service</p>
        </motion.div>

        <motion.div
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          {items.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ backgroundColor: '#f3f4f6', paddingLeft: 32 }}
              className="px-8 py-6 border-b border-gray-200 last:border-b-0 flex items-center justify-between cursor-pointer transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <span className="text-emerald-dark text-2xl">→</span>
                <span className="text-lg font-semibold text-gray-dark">{item.name}</span>
              </div>
              <span className="text-2xl font-bold text-emerald-dark">₦{item.price}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-8"
        >
          <p className="text-gray-600 text-lg">
            <span className="font-bold text-emerald-dark">Free Pickup</span> on 10+ items
          </p>
        </motion.div>
      </div>
    </section>
  )
}