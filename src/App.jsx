import React, {useState} from 'react'
import Header from './components/Header'
import ResortCard from './components/ResortCard'
import BookingModal from './components/BookingModal'
import Footer from './components/Footer'
import resorts from './data/resorts'

export default function App(){
  const [selected, setSelected] = useState(null)
  const [query, setQuery] = useState('')
  const [guests, setGuests] = useState(2)
  const filtered = resorts.filter(r => r.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header query={query} setQuery={setQuery} guests={guests} setGuests={setGuests} />
      <main className="container mx-auto px-4 py-8 flex-1">
        <h2 className="text-3xl font-extrabold mb-4">Explore Mountain Resorts</h2>
        <p className="text-gray-600 mb-6">Handpicked premium resorts with stunning views and excellent amenities.</p>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(r => (
            <ResortCard key={r.id} resort={r} onBook={() => setSelected(r)} />
          ))}
        </div>
      </main>
      <Footer />
      {selected && <BookingModal resort={selected} guests={guests} onClose={() => setSelected(null)} />}
    </div>
  )
}
