import React, {useState} from 'react'
export default function BookingModal({resort, guests, onClose}){
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [message, setMessage] = useState('')
  const handleSubmit = (e) => {
    e.preventDefault()
    const booking = {resort: resort.name, name, date, guests}
    // For demo we just log and close
    console.log('Booking:', booking)
    alert('Booking saved locally — check console.')
    onClose()
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black opacity-40" onClick={onClose}></div>
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg mx-4 p-6">
        <h3 className="text-xl font-bold mb-2">Book: {resort.name}</h3>
        <p className="text-sm text-gray-500 mb-4">{resort.location} · {resort.features.join(', ')}</p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm font-medium">Full name</label>
            <input required value={name} onChange={e=>setName(e.target.value)} className="mt-1 w-full border rounded-lg px-3 py-2"/>
          </div>
          <div>
            <label className="block text-sm font-medium">Arrival date</label>
            <input required type="date" value={date} onChange={e=>setDate(e.target.value)} className="mt-1 w-full border rounded-lg px-3 py-2"/>
          </div>
          <div>
            <label className="block text-sm font-medium">Message (optional)</label>
            <textarea value={message} onChange={e=>setMessage(e.target.value)} className="mt-1 w-full border rounded-lg px-3 py-2"/>
          </div>
          <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-gray-600">Total: <span className="font-semibold">${resort.price}</span></div>
            <div className="flex gap-2">
              <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Confirm</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
