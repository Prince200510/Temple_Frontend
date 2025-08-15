import { useState } from 'react'

function Calendar({ onBack }) {
  const [showAddEventModal, setShowAddEventModal] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(8) // September (0-indexed)
  const [currentYear, setCurrentYear] = useState(2021)
  const [eventForm, setEventForm] = useState({
    name: '',
    note: '',
    address: '',
    date: '',
    time: ''
  })

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  // Sample events
  const events = [
    {
      id: 1,
      date: 8,
      time: '10:00am to 12:00pm',
      title: 'Pratikraman',
      location: 'Ain Park Residency, Nr. Prem Mandir, Mumbai'
    },
    {
      id: 2,
      date: 10,
      time: '9:00am to 10:30am',
      title: 'Samvatsari',
      location: 'Ain Park Residency, Nr. Prem Mandir, Mumbai'
    }
  ]

  const generateCalendarDays = () => {
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1)
    const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0)
    const firstDayWeekday = firstDayOfMonth.getDay()
    const daysInMonth = lastDayOfMonth.getDate()
    
    const days = []
    
    // Previous month's last days
    const prevMonth = new Date(currentYear, currentMonth, 0)
    const prevMonthDays = prevMonth.getDate()
    const startDay = firstDayWeekday === 0 ? 6 : firstDayWeekday - 1
    
    for (let i = startDay - 1; i >= 0; i--) {
      days.push({
        day: prevMonthDays - i,
        isCurrentMonth: false,
        isToday: false
      })
    }
    
    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = day === 2 // September 2nd is highlighted in design
      days.push({
        day,
        isCurrentMonth: true,
        isToday,
        hasEvent: events.some(event => event.date === day)
      })
    }
    
    // Next month's first days
    const remainingDays = 42 - days.length
    for (let day = 1; day <= remainingDays; day++) {
      days.push({
        day,
        isCurrentMonth: false,
        isToday: false
      })
    }
    
    return days
  }

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear(currentYear - 1)
    } else {
      setCurrentMonth(currentMonth - 1)
    }
  }

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear(currentYear + 1)
    } else {
      setCurrentMonth(currentMonth + 1)
    }
  }

  const handleAddEvent = () => {
    // Add event logic here
    console.log('Adding event:', eventForm)
    setShowAddEventModal(false)
    setEventForm({ name: '', note: '', address: '', date: '', time: '' })
  }

  const calendarDays = generateCalendarDays()

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto relative">
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white p-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-1">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-lg font-medium text-gray-900">Calendar</h1>
          </div>
        </div>

        {/* Calendar Content */}
        <div className="p-4">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button onClick={handlePrevMonth} className="p-2">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="text-center">
              <div className="text-xl font-medium text-gray-900">{months[currentMonth]}</div>
              <div className="text-sm text-gray-500">{currentYear}</div>
            </div>
            <button onClick={handleNextMonth} className="p-2">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Events List - Above Calendar */}
          <div className="space-y-3 mb-6">
            {events.map((event) => (
              <div key={event.id} className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="text-sm text-gray-600 mb-1">
                      {event.date} Sep 25 | {event.time}
                    </div>
                    <h3 className="font-medium text-gray-900 mb-1">{event.title}</h3>
                    <p className="text-sm text-gray-600">{event.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Days of Week */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {daysOfWeek.map((day) => (
              <div key={day} className="text-center text-sm text-gray-500 py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 mb-20">
            {calendarDays.map((dayObj, index) => (
              <div
                key={index}
                className={`
                  relative h-12 flex items-center justify-center text-sm
                  ${dayObj.isCurrentMonth ? 'text-gray-900' : 'text-gray-300'}
                  ${dayObj.isToday ? 'bg-green-600 text-white rounded-full' : ''}
                `}
              >
                {dayObj.day}
                {dayObj.hasEvent && !dayObj.isToday && (
                  <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-gray-400 rounded-full"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Add Event Button - Fixed at bottom */}
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-10">
          <button
            onClick={() => setShowAddEventModal(true)}
            className="bg-green-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add Event
          </button>
        </div>
      </div>

      {/* Add Event Modal */}
      {showAddEventModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50">
          <div className="bg-white rounded-t-3xl w-full max-w-md p-6 space-y-4">
            {/* Modal Handle */}
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4"></div>

            {/* Event Name */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Event name</label>
              <input
                type="text"
                placeholder="Enter your event name"
                value={eventForm.name}
                onChange={(e) => setEventForm({ ...eventForm, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Note */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Note</label>
              <textarea
                placeholder="Type the note here..."
                value={eventForm.note}
                onChange={(e) => setEventForm({ ...eventForm, note: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Address</label>
              <input
                type="text"
                placeholder="Enter your address"
                value={eventForm.address}
                onChange={(e) => setEventForm({ ...eventForm, address: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Date</label>
              <input
                type="date"
                placeholder="Select date"
                value={eventForm.date}
                onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-500"
              />
            </div>

            {/* Time */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Time</label>
              <input
                type="time"
                placeholder="Select time"
                value={eventForm.time}
                onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-500"
              />
            </div>

            {/* Add Button */}
            <button
              onClick={handleAddEvent}
              className="w-full bg-green-600 text-white py-3 rounded-xl font-medium mt-6"
            >
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Calendar
