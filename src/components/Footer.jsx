import React from 'react'
export default function Footer(){
  return (
    <footer className="bg-white border-t mt-8">
      <div className="container mx-auto px-4 py-6 text-sm text-gray-600 flex items-center justify-between">
        <div>© {new Date().getFullYear()} AlpineStay. All rights reserved.</div>
        <div className="flex gap-3">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  )
}
