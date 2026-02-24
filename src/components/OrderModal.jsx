import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function OrderModal({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    shirts: 0,
    trousers: 0,
    senators: 0,
    suits: 0,
    agbadas: 0,
    pickupDate: '',
    pickupTime: 'morning'
  })

  const [errors, setErrors] = useState({})

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleQuantityChange = (item, delta) => {
    setFormData(prev => ({
      ...prev,
      [item]: Math.max(0, prev[item] + delta)
    }))
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required'
    if (!formData.address.trim()) newErrors.address = 'Address is required'
    if (!formData.pickupDate) newErrors.pickupDate = 'Pickup date is required'

    const totalItems = formData.shirts + formData.trousers + formData.senators + formData.suits + formData.agbadas
    if (totalItems === 0) newErrors.items = 'Please select at least one item'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  const totalItems = formData.shirts + formData.trousers + formData.senators + formData.suits + formData.agbadas
  const isFreePickup = totalItems >= 10

  const calculateTotal = () => {
    return (
      formData.shirts * 400 +
      formData.trousers * 400 +
      formData.senators * 600 +
      formData.suits * 1200 +
      formData.agbadas * 1500
    )
  }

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
            className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4"
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-emerald-dark text-white px-6 py-4 flex justify-between items-center">
                <h2 className="text-2xl font-bold">Book Your Order</h2>
                <motion.button
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="text-2xl"
                >
                  ✕
                </motion.button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-dark mb-2">Full Name</label>
                    <motion.input
                      whileFocus={{ boxShadow: '0 0 0 3px rgba(11, 110, 79, 0.1)' }}
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-dark focus:outline-none transition-colors"
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-dark mb-2">Phone Number</label>
                    <motion.input
                      whileFocus={{ boxShadow: '0 0 0 3px rgba(11, 110, 79, 0.1)' }}
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-dark focus:outline-none transition-colors"
                      placeholder="08023155814"
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-dark mb-2">Delivery Address</label>
                  <motion.textarea
                    whileFocus={{ boxShadow: '0 0 0 3px rgba(11, 110, 79, 0.1)' }}
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-dark focus:outline-none transition-colors resize-none"
                    rows="3"
                    placeholder="Enter your full address"
                  />
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-dark mb-4">Select Items</h3>
                  <div className="space-y-3">
                    {[
                      { key: 'shirts', label: 'Shirt', price: 400 },
                      { key: 'trousers', label: 'Trouser', price: 400 },
                      { key: 'senators', label: 'Senator', price: 600 },
                      { key: 'suits', label: 'Suit (2-piece)', price: 1200 },
                      { key: 'agbadas', label: 'Agbada', price: 1500 }
                    ].map(item => (
                      <div key={item.key} className="flex items-center justify-between bg-gray-light p-4 rounded-lg">
                        <span className="font-semibold text-gray-dark">{item.label} - ₦{item.price}</span>
                        <div className="flex items-center gap-3">
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            type="button"
                            onClick={() => handleQuantityChange(item.key, -1)}
                            className="bg-emerald-dark text-white w-8 h-8 rounded-lg font-bold hover:bg-green-700"
                          >
                            -
                          </motion.button>
                          <span className="w-8 text-center font-bold text-lg">{formData[item.key]}</span>
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            type="button"
                            onClick={() => handleQuantityChange(item.key, 1)}
                            className="bg-emerald-dark text-white w-8 h-8 rounded-lg font-bold hover:bg-green-700"
                          >
                            +
                          </motion.button>
                        </div>
                      </div>
                    ))}
                  </div>
                  {errors.items && <p className="text-red-500 text-sm mt-2">{errors.items}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-dark mb-2">Pickup Date</label>
                    <motion.input
                      whileFocus={{ boxShadow: '0 0 0 3px rgba(11, 110, 79, 0.1)' }}
                      type="date"
                      name="pickupDate"
                      value={formData.pickupDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-dark focus:outline-none transition-colors"
                    />
                    {errors.pickupDate && <p className="text-red-500 text-sm mt-1">{errors.pickupDate}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-dark mb-2">Pickup Time</label>
                    <motion.select
                      whileFocus={{ boxShadow: '0 0 0 3px rgba(11, 110, 79, 0.1)' }}
                      name="pickupTime"
                      value={formData.pickupTime}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-dark focus:outline-none transition-colors"
                    >
                      <option value="morning">Morning (8 AM - 12 PM)</option>
                      <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                      <option value="evening">Evening (4 PM - 6 PM)</option>
                    </motion.select>
                  </div>
                </div>

                <div className="bg-emerald-dark/10 p-4 rounded-lg">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-dark">Total Items:</span>
                    <span className="font-bold text-emerald-dark">{totalItems}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-dark">Total Amount:</span>
                    <span className="font-bold text-emerald-dark">₦{calculateTotal()}</span>
                  </div>
                  {isFreePickup && (
                    <div className="text-emerald-dark font-bold text-sm mt-3 flex items-center gap-2">
                      <span>✓ Free Pickup Qualified!</span>
                    </div>
                  )}
                  <p className="text-xs text-gray-600 mt-3">Payment via Cash on Delivery</p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(11, 110, 79, 0.3)' }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-emerald-dark text-white font-bold py-4 rounded-lg hover:bg-green-700 transition-colors text-lg"
                >
                  Confirm Order
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
