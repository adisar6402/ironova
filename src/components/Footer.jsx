import { motion } from 'framer-motion'

export default function Footer({ phoneNumber }) {
  const currentYear = new Date().getFullYear()

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`
  }

  const handleWhatsApp = () => {
    const message = "Hi Ironova! I'd like to inquire about your ironing service."
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/2348023155814?text=${encodedMessage}`, '_blank')
  }

  return (
    <footer className="bg-gray-dark text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-emerald-dark mb-4">Ironova</h3>
            <p className="text-gray-300 text-sm mb-4">
              Premium ironing service in Mararaba, Nasarawa. Pressed to Perfection.
            </p>
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCall}
                className="bg-emerald-dark hover:bg-green-700 px-4 py-2 rounded-lg text-white font-semibold transition-colors"
              >
                Call
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWhatsApp}
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-white font-semibold transition-colors"
              >
                WhatsApp
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-xl font-bold mb-6">Operating Hours</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li><span className="font-semibold">Monday - Friday:</span> 8:00 AM - 6:00 PM</li>
              <li><span className="font-semibold">Saturday:</span> 9:00 AM - 4:00 PM</li>
              <li><span className="font-semibold">Sunday:</span> Closed</li>
              <li className="text-xs text-gray-400 mt-4">*Same-day service until 3:00 PM</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-xl font-bold mb-6">Contact</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li>
                <span className="font-semibold">Phone:</span>
                <motion.button
                  whileHover={{ color: '#0B6E4F' }}
                  onClick={handleCall}
                  className="block mt-1 hover:text-emerald-dark transition-colors"
                >
                  {phoneNumber}
                </motion.button>
              </li>
              <li>
                <span className="font-semibold">Location:</span>
                <p className="mt-1">Mararaba, Nasarawa State, Nigeria</p>
              </li>
              <li>
                <span className="font-semibold">Service Area:</span>
                <p className="mt-1">Mararaba & nearby areas</p>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm"
        >
          <p>&copy; {currentYear} Ironova. All rights reserved. Pressed to Perfection.</p>
        </motion.div>
      </div>
    </footer>
  )
}
