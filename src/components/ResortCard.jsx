import React from 'react'
export default function ResortCard({resort, onBook}){
  return (
    <article className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <div className="h-44 md:h-56 w-full overflow-hidden">
        <img src={resort.image} alt={resort.name} className="w-full h-full object-cover"/>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold">{resort.name}</h3>
            <p className="text-sm text-gray-500">{resort.location}</p>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold">${resort.price}/night</div>
            <div className="text-xs text-gray-500">{resort.rating} ★</div>
          </div>
        </div>
        <p className="mt-3 text-gray-600 text-sm">{resort.features.join(' · ')}</p>
        <div className="mt-4 flex gap-3">
          <button onClick={onBook} className="flex-1 bg-indigo-600 text-white py-2 rounded-lg">Book now</button>
          <button className="px-3 py-2 border rounded-lg">Details</button>
        </div>
      </div>
    </article>
  )
}
