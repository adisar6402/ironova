import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ConfirmationModal({ isOpen, onClose, orderData }) {
  useEffect(() => {
    if (isOpen && orderData) {
      const totalItems = orderData.shirts + orderData.trousers + orderData.senators + orderData.suits + orderData.agbadas
      const totalPrice = (
        orderData.shirts * 400 +
        orderData.trousers * 400 +
        orderData.senators * 600 +
        orderData.suits * 1200 +
        orderData.agbadas * 1500
      )

      const message = `Hi Ironova! I just placed an order:\n\n👕 Shirts: ${orderData.shirts}\n👖 Trousers: ${orderData.trousers}\n🪡 Senators: ${orderData.senators}\n🧥 Suits: ${orderData.suits}\n👘 Agbadas: ${orderData.agbadas}\n\nTotal Items: ${totalItems}\nTotal Amount: ₦${totalPrice}\n\nPickup Date: ${orderData.pickupDate}\nPickup Time: ${orderData.pickupTime}\n\nDelivery Address: ${orderData.address}\n\nThank you!`

      const encodedMessage = encodeURIComponent(message)
      const timer = setTimeout(() => {
        window.open(`https://wa.me/2348023155814?text=${encodedMessage}`, '_blank')
      }, 1500)

      return () => clearTimeout(timer)
    }
  }, [isOpen, orderData])

  const calculateTotal = () => {
    if (!orderData) return 0
    return (
      orderData.shirts * 400 +
      orderData.trousers * 400 +
      orderData.senators * 600 +
      orderData.suits * 1200 +
      orderData.agbadas * 1500
    )
  }

  const totalItems = orderData ? (orderData.shirts + orderData.trousers + orderData.senators + orderData.suits + orderData.agbadas) : 0

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                className="mb-6"
              >
                <div className="text-6xl mb-4">✓</div>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-4xl inline-block"
                >
                  🎉
                </motion.div>
              </motion.div>

              <h2 className="text-3xl font-bold text-gray-dark mb-2">Order Confirmed!</h2>
              <p className="text-gray-600 mb-6">Your order has been received</p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gray-light p-6 rounded-lg mb-6 text-left"
              >
                <h3 className="font-bold text-gray-dark mb-4">Order Summary</h3>
                <div className="space-y-2 text-sm mb-4">
                  {orderData?.shirts > 0 && <p>👕 Shirts: <span className="font-semibold">{orderData.shirts}</span></p>}
                  {orderData?.trousers > 0 && <p>👖 Trousers: <span className="font-semibold">{orderData.trousers}</span></p>}
                  {orderData?.senators > 0 && <p>🪡 Senators: <span className="font-semibold">{orderData.senators}</span></p>}
                  {orderData?.suits > 0 && <p>🧥 Suits: <span className="font-semibold">{orderData.suits}</span></p>}
                  {orderData?.agbadas > 0 && <p>👘 Agbadas: <span className="font-semibold">{orderData.agbadas}</span></p>}
                </div>

                <div className="border-t border-gray-300 pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Items:</span>
                    <span className="font-bold text-emerald-dark">{totalItems}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Amount:</span>
                    <span className="font-bold text-emerald-dark text-lg">₦{calculateTotal()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Pickup Date:</span>
                    <span className="font-semibold">{orderData?.pickupDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Pickup Time:</span>
                    <span className="font-semibold capitalize">{orderData?.pickupTime}</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-emerald-dark/10 border border-emerald-dark/30 p-4 rounded-lg mb-6 text-sm"
              >
                <p className="text-gray-700">
                  <span className="font-bold text-emerald-dark">📱 WhatsApp</span> will open in a moment to confirm your order
                </p>
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="w-full bg-emerald-dark text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors"
              >
                Done
              </motion.button>

              <button
                onClick={onClose}
                className="w-full mt-3 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
