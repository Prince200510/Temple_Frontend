import { useState } from 'react'
import SignIn from './components/SignIn'
import OTPVerification from './components/OTPVerification'
import TempleList from './components/TempleList'
import MyBooking from './components/MyBooking'
import Calendar from './components/Calendar'

function App() {
  const [currentPage, setCurrentPage] = useState('signin')

  const handleGetVerificationCode = () => {
    setCurrentPage('otp')
  }

  const handleBackToSignIn = () => {
    setCurrentPage('signin')
  }

  const handleVerificationSuccess = () => {
    setCurrentPage('templelist')
  }

  const handleBackToOTP = () => {
    setCurrentPage('otp')
  }

  const handleNavigateToBooking = () => {
    setCurrentPage('mybooking')
  }

  const handleBackToTempleList = () => {
    setCurrentPage('templelist')
  }

  const handleNavigateToCalendar = () => {
    setCurrentPage('calendar')
  }

  const handleBackFromCalendar = () => {
    setCurrentPage('templelist')
  }

  return (
    <>
      {currentPage === 'signin' && (
        <SignIn onGetVerificationCode={handleGetVerificationCode} />
      )}
      {currentPage === 'otp' && (
        <OTPVerification 
          onBack={handleBackToSignIn} 
          onVerificationSuccess={handleVerificationSuccess}
        />
      )}
      {currentPage === 'templelist' && (
        <TempleList 
          onBack={handleBackToOTP} 
          onNavigateToBooking={handleNavigateToBooking}
          onCalendar={handleNavigateToCalendar}
        />
      )}
      {currentPage === 'mybooking' && (
        <MyBooking onBack={handleBackToTempleList} />
      )}
      {currentPage === 'calendar' && (
        <Calendar onBack={handleBackFromCalendar} />
      )}
    </>
  )
}

export default App
