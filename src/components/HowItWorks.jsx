import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

export default function HowItWorks() {
  const [ref, isInView] = useInView()

  const steps = [
    { icon: '📍', title: 'Drop-Off or Schedule Pickup', description: 'Schedule a pickup or drop off your items. Free pickup on 10+ items!' },
    { icon: '✨', title: 'We Professionally Press Your Clothes', description: 'Expert ironing with premium finishing for a flawless look' },
    { icon: '🚚', title: 'Next-Day Delivery Guaranteed', description: 'Fresh, perfectly pressed clothes delivered right to your door' },
  ]

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  }

  return (
    <section ref={ref} className="py-12 px-4 bg-white">
      <div className="max-w-6xl mx-auto text-center mb-8">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-dark mb-4">How It Works</h2>
        <p className="text-xl text-gray-600">Simple, seamless, and stress-free</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            whileHover={{ y: -4 }}
            className="bg-gray-light p-6 rounded-xl text-center cursor-pointer transition-all duration-300 hover:bg-gradient-to-br hover:from-emerald-dark hover:to-green-600 hover:text-white group"
          >
            <motion.div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">{step.icon}</motion.div>
            <h3 className="text-2xl font-bold mb-2 text-gray-dark group-hover:text-white transition-colors">{step.title}</h3>
            <p className="text-gray-600 group-hover:text-green-50 transition-colors">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}