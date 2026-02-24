import { useState } from 'react'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Pricing from './components/Pricing'
import TrustSection from './components/TrustSection'
import Footer from './components/Footer'
import OrderModal from './components/OrderModal'
import ConfirmationModal from './components/ConfirmationModal'
import StickyBookButton from './components/StickyBookButton'

export default function App() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false)
  const [orderData, setOrderData] = useState(null)

  const openOrderModal = () => setIsOrderModalOpen(true)
  const closeOrderModal = () => setIsOrderModalOpen(false)

  const handleOrderSubmit = (data) => {
    setOrderData(data)
    setIsOrderModalOpen(false)
    setIsConfirmationOpen(true)
  }

  const closeConfirmation = () => setIsConfirmationOpen(false)

  return (
    <div className="flex flex-col min-h-screen bg-white">
      
      {/* Main content grows to take all available space */}
      <main className="flex-grow">
        <Hero onBookClick={openOrderModal} />
        <HowItWorks />
        <Pricing />
        <TrustSection />
      </main>

      {/* Footer sticks to bottom if page content is short */}
      <Footer phoneNumber="08023155814" />

      {/* Modals */}
      {isOrderModalOpen && (
        <OrderModal
          isOpen={isOrderModalOpen}
          onClose={closeOrderModal}
          onSubmit={handleOrderSubmit}
        />
      )}

      {isConfirmationOpen && (
        <ConfirmationModal
          isOpen={isConfirmationOpen}
          onClose={closeConfirmation}
          orderData={orderData}
        />
      )}

      {/* Sticky book button */}
      <StickyBookButton onClick={openOrderModal} />
    </div>
  )
}