import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

export default function TrustSection() {
  const [ref, isInView] = useInView()

  const badges = [
    { icon: '⚡', title: '24-Hour Turnaround', subtitle: 'Same day to next day service' },
    { icon: '💳', title: 'Cash on Delivery', subtitle: 'Pay when we deliver' },
    { icon: '🆓', title: 'Free Pickup', subtitle: 'On orders of 10+ items' },
    { icon: '📍', title: 'Serving Mararaba', subtitle: '& nearby areas in Nasarawa' }
  ]

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  }

  return (
    <section ref={ref} className="py-12 px-4 bg-white">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-dark mb-4">Why Choose Ironova?</h2>
        <p className="text-xl text-gray-600">Premium service you can trust</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {badges.map((badge, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            whileHover={{ scale: 1.08, y: -4 }}
            className="bg-gradient-to-br from-gray-light to-white p-6 rounded-xl text-center border border-gray-200 hover:border-emerald-dark transition-all duration-300 cursor-pointer"
          >
            <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }} className="text-5xl mb-4">
              {badge.icon}
            </motion.div>
            <h3 className="text-xl font-bold text-gray-dark mb-2">{badge.title}</h3>
            <p className="text-gray-600">{badge.subtitle}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}