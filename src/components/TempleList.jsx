import { useState } from 'react'

function TempleList({ onBack, onNavigateToBooking, onCalendar }) {
  const [searchQuery, setSearchQuery] = useState('')

  const temples = [
    {
      id: 1,
      name: "Babu Amichand Panalal Adishwarji",
      image: "/temple1.jpg",
      status: { online: true, offline: true },
      distance: "2.3 km",
      timing: "8:00 am - 6:00 pm",
      address: "97 Ridge Rd, Walkeshwar, Malabar Hill, Mumbai"
    },
    {
      id: 2,
      name: "Shree Sankeshwar Parshwanath",
      image: "/temple2.jpg",
      status: { online: true, offline: true },
      distance: "6.1 km",
      timing: "9:00 am - 5:00 pm",
      address: "Suri Rajendra Tower,R.K.Singh Road, Andheri East"
    },
    {
      id: 3,
      name: "Shri Godiji Parshwanath",
      image: "/temple3.jpg",
      status: { online: true, offline: true },
      distance: "6.1 km",
      timing: "9:30 am - 5:00 pm",
      address: "Shri Godiji Parshvnath Jinalaya,Pydhonie, Mumbai"
    },
    {
      id: 4,
      name: "Shree Sankeshwar Parshwanath",
      image: "/temple4.jpg",
      status: { online: true, offline: true },
      distance: "6.1 km",
      timing: "7:00 am - 7:00 pm",
      address: "Gopal Bhuvan, Andheri Kurla Road, Andheri East"
    },
    {
      id: 5,
      name: "Shree Sankeshwar Parshwanath",
      image: "/temple5.jpg",
      status: { online: true, offline: true },
      distance: "6.1 km",
      timing: "8:00 am - 6:00 pm",
      address: "Gopal Bhuvan, Andheri Kurla Road, Andheri East"
    }
  ]

  const filteredTemples = temples.filter(temple =>
    temple.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    temple.address.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto">
      <div className="flex-1 pb-20">
        <div className="bg-white p-4 border-b border-gray-100">
          <div className="relative">
            <input
              type="text"
              placeholder="Search ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-12 py-3 border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="px-4 py-2 space-y-3">
          {filteredTemples.map((temple) => (
            <div key={temple.id} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
              <div className="flex gap-3">
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <div className="w-full h-full bg-gradient-to-br from-orange-200 to-orange-300 flex items-center justify-center">
                    <svg className="w-10 h-10 text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2L2 7v10c0 5.55 3.84 9.95 9 11 5.16-1.05 9-5.45 9-11V7l-10-5z"/>
                    </svg>
                  </div>
                </div>
                
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-medium text-gray-900 text-base leading-tight pr-2">{temple.name}</h3>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex-shrink-0 shadow-sm">
                      Open
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-1 mb-1">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="text-sm text-gray-600">Online</span>
                    <span className="inline-block w-2 h-2 bg-gray-400 rounded-full ml-3"></span>
                    <span className="text-sm text-gray-600">Offline</span>
                    <span className="text-sm text-gray-600 ml-2">• {temple.distance}</span>
                  </div>
                  
                  <div className="flex items-center gap-1 mb-2">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm text-gray-600">{temple.timing}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-1 mt-2 pl-23">
                <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm text-gray-600 leading-tight">{temple.address}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-200">
        <div className="flex justify-between items-center px-8 py-4">
          <button className="flex flex-col items-center space-y-1">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 8v-3a1 1 0 011-1h2a1 1 0 011 1v3M9 21h6" />
            </svg>
            <span className="text-xs text-green-600 font-medium">Mandir</span>
          </button>
          
          <button onClick={onNavigateToBooking} className="flex flex-col items-center space-y-1">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <span className="text-xs text-gray-400">Books</span>
          </button>
          
          <button 
            onClick={onCalendar}
            className="flex flex-col items-center space-y-1"
          >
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

export default TempleList
