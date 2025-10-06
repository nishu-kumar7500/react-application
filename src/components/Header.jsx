import React from 'react'
export default function Header({query, setQuery, guests, setGuests}){
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-2xl font-bold text-indigo-600">Alpine<span className="text-gray-800">Stay</span></div>
          <nav className="hidden md:flex gap-4 text-gray-600">
            <a href="#" className="hover:text-indigo-600">Resorts</a>
            <a href="#" className="hover:text-indigo-600">Experiences</a>
            <a href="#" className="hover:text-indigo-600">Offers</a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search resorts" className="border rounded-lg px-3 py-2 w-44"/>
          <select value={guests} onChange={e=>setGuests(Number(e.target.value))} className="border rounded-lg px-3 py-2">
            <option value={1}>1 guest</option>
            <option value={2}>2 guests</option>
            <option value={3}>3 guests</option>
            <option value={4}>4 guests</option>
          </select>
          <button className="hidden md:inline-block bg-indigo-600 text-white px-4 py-2 rounded-lg">Sign in</button>
        </div>
      </div>
    </header>
  )
}
