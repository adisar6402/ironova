import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function StickyBookButton({ onClick }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
      transition={{ duration: 0.3 }}
      className="fixed bottom-6 md:bottom-8 left-4 md:left-auto md:right-8 z-30 md:hidden"
    >
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        className="w-16 h-16 bg-gradient-to-br from-emerald-dark to-green-600 text-white rounded-full shadow-2xl flex items-center justify-center font-bold text-2xl hover:shadow-emerald-dark/50 hover:shadow-2xl transition-all duration-300"
      >
        <motion.span
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          +
        </motion.span>
      </motion.button>
    </motion.div>
  )
}
