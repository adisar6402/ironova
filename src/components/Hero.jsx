import { motion } from 'framer-motion'

export default function Hero({ onBookClick }) {
  const handleWhatsAppClick = () => {
    const message = "Hi Ironova! I'd like to book an ironing service. Can you help me?"
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/2348023155814?text=${encodedMessage}`, '_blank')
  }

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-emerald-dark via-emerald-dark to-green-700 text-white overflow-hidden flex flex-col items-center justify-center px-4 pt-20 pb-12">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-2xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
        >
          STOP IRONING.
          <br />
          START LIVING.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-xl md:text-2xl mb-8 text-green-50 font-light"
        >
          Next-Day Pickup & Delivery | Cash on Delivery | Free Pickup on 10+ Items
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
            whileTap={{ scale: 0.98 }}
            onClick={onBookClick}
            className="px-8 py-4 bg-white text-emerald-dark font-bold rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 text-lg"
          >
            Book an Order
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
            whileTap={{ scale: 0.98 }}
            onClick={handleWhatsAppClick}
            className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-emerald-dark transition-all duration-300 text-lg"
          >
            Chat on WhatsApp
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
          className="flex justify-center gap-12 text-4xl"
        >
          <div className="relative">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-6xl drop-shadow-lg"
            >
              👕
            </motion.div>
          </div>
          <div className="relative">
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="text-6xl drop-shadow-lg"
            >
              🔥
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-white text-3xl"
        >
          ↓
        </motion.div>
      </motion.div>
    </section>
  )
}
