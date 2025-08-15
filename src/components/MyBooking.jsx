import { useState } from 'react'

function MyBooking({ onBack }) {
  const bookings = [
    {
      id: 1,
      priestName: "Rajendra Jain",
      age: 32,
      services: ["Snatra Puja", "Sindhi"],
      experience: "13 Years of Exp",
      timing: "8:00am - 6:00pm",
      phone: "990 470 3101",
      location: "Prerna Sadan,Shantinath Jain Temple, Mumbai",
      rating: 4.3,
      image: "/priest1.jpg",
      status: "Booked | 5 July 25",
      isRecent: true
    },
    {
      id: 2,
      priestName: "Rajendra Jain",
      age: 32,
      services: ["Snatra Puja", "Sindhi"],
      experience: "13 Years of Exp",
      timing: "9:00am - 6:00pm",
      phone: "990 470 3101",
      location: "Prerna Sadan,Shantinath Jain Temple, Mumbai",
      rating: 4.0,
      image: "/priest2.jpg",
      status: "Booked | 23 June 25",
      isRecent: false
    },
    {
      id: 3,
      priestName: "Rajendra Jain",
      age: 32,
      services: ["Snatra Puja", "Sindhi"],
      experience: "13 Years of Exp",
      timing: "8:30am - 5:00pm",
      phone: "990 470 3101",
      location: "Prerna Sadan,Shantinath Jain Temple, Mumbai",
      rating: 4.1,
      image: "/priest3.jpg",
      status: "Booked | 15 June 25",
      isRecent: false
    },
    {
      id: 4,
      priestName: "Rajendra Jain",
      age: 32,
      services: ["Snatra Puja", "Sindhi"],
      experience: "13 Years of Exp",
      timing: "8:00am - 9:00pm",
      phone: "990 470 3101",
      location: "Prerna Sadan,Shantinath Jain Temple, Mumbai",
      rating: 4.5,
      image: "/priest4.jpg",
      status: "Booked | 3 June 25",
      isRecent: false
    }
  ]

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasPartialStar = rating % 1 !== 0
    const partialValue = rating % 1

    // Full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <svg key={i} className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      )
    }

    // Partial star if rating has decimal
    if (hasPartialStar) {
      stars.push(
        <div key="partial" className="relative w-3 h-3">
          {/* Background empty star */}
          <svg className="absolute w-3 h-3 text-gray-300 fill-current" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          {/* Partial filled star */}
          <div 
            className="absolute top-0 left-0 overflow-hidden"
            style={{ width: `${partialValue * 100}%` }}
          >
            <svg className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
        </div>
      )
    }

    // Empty stars to complete 5 stars
    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <svg key={`empty-${i}`} className="w-3 h-3 text-gray-300 fill-current" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      )
    }

    return stars
  }

  const recentBooking = bookings.find(booking => booking.isRecent)
  const previousBookings = bookings.filter(booking => !booking.isRecent)

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto">
      <div className="flex-1 pb-20">
        {/* Header */}
        <div className="bg-white p-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-1">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-lg font-semibold text-gray-900">My Booking</h1>
          </div>
        </div>

        <div className="px-4 py-4 space-y-4">
          {/* Current Booking */}
          {recentBooking && (
            <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
              <div className="flex gap-3">
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 relative">
                  <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                    <svg className="w-10 h-10 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                  </div>
                  {/* Rating overlay on image */}
                  <div className="absolute bottom-1 left-1 right-1 bg-white/90 backdrop-blur-sm rounded px-1 py-0.5 flex items-center justify-center gap-0.5">
                    <div className="flex items-center gap-0.5">
                      {renderStars(recentBooking.rating)}
                      <span className="text-xs font-medium text-gray-900 ml-0.5">{recentBooking.rating}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-medium text-gray-900 text-base leading-tight">
                      {recentBooking.priestName} | {recentBooking.age} Years
                    </h3>
                    <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-lg text-sm font-medium flex-shrink-0">
                      {recentBooking.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-1 mb-2">
                    <span className="text-sm text-gray-600">• {recentBooking.services.join(" • ")}</span>
                    <span className="text-sm text-gray-600">• {recentBooking.experience}</span>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm text-gray-600">{recentBooking.timing}</span>
                    <svg className="w-4 h-4 text-gray-400 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-sm text-gray-600">{recentBooking.phone}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-1 mt-2 pl-23">
                <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm text-gray-600 leading-tight">{recentBooking.location}</span>
              </div>
            </div>
          )}

          {/* Previously booked section */}
          <div>
            <h2 className="text-base font-medium text-gray-900 mb-3">Previously booked</h2>
            <div className="space-y-3">
              {previousBookings.map((booking) => (
                <div key={booking.id} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
                  <div className="flex gap-3">
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 relative">
                      <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                        <svg className="w-10 h-10 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                        </svg>
                      </div>
                      {/* Rating overlay on image */}
                      <div className="absolute bottom-1 left-1 right-1 bg-white/90 backdrop-blur-sm rounded px-1 py-0.5 flex items-center justify-center gap-0.5">
                        <div className="flex items-center gap-0.5">
                          {renderStars(booking.rating)}
                          <span className="text-xs font-medium text-gray-900 ml-0.5">{booking.rating}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="font-medium text-gray-900 text-base leading-tight">
                          {booking.priestName} | {booking.age} Years
                        </h3>
                        <span className="bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg text-sm font-medium flex-shrink-0">
                          {booking.status}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-1 mb-2">
                        <span className="text-sm text-gray-600">• {booking.services.join(" • ")}</span>
                        <span className="text-sm text-gray-600">• {booking.experience}</span>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm text-gray-600">{booking.timing}</span>
                        <svg className="w-4 h-4 text-gray-400 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span className="text-sm text-gray-600">{booking.phone}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-1 mt-2 pl-23">
                    <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm text-gray-600 leading-tight">{booking.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-200">
        <div className="flex justify-between items-center px-8 py-4">
          <button className="flex flex-col items-center space-y-1">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 8v-3a1 1 0 011-1h2a1 1 0 011 1v3M9 21h6" />
            </svg>
            <span className="text-xs text-gray-400">Mandir</span>
          </button>
          
          <button className="flex flex-col items-center space-y-1">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <span className="text-xs text-green-600 font-medium">Booking</span>
          </button>
          
          <button className="flex flex-col items-center space-y-1">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-gray-400">Calendar</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default MyBooking
