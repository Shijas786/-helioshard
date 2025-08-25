'use client'

import Link from 'next/link'

export function QuickActions() {
  return (
    <div className="card">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/depin" className="flex flex-col items-center p-4 bg-solar-50 rounded-lg hover:bg-solar-100 transition-colors">
          <span className="text-2xl mb-2">📱</span>
          <span className="text-sm font-medium text-solar-700">Submit Energy</span>
          <span className="text-xs text-solar-600">Report solar reading</span>
        </Link>
        
        <Link href="/marketplace" className="flex flex-col items-center p-4 bg-energy-50 rounded-lg hover:bg-energy-100 transition-colors">
          <span className="text-2xl mb-2">🛒</span>
          <span className="text-sm font-medium text-energy-700">Buy Energy</span>
          <span className="text-xs text-energy-600">Purchase with points</span>
        </Link>
        
        <Link href="/marketplace" className="flex flex-col items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
          <span className="text-2xl mb-2">📋</span>
          <span className="text-sm font-medium text-purple-700">Sell Energy</span>
          <span className="text-xs text-purple-600">Create listing</span>
        </Link>
        
        <Link href="/nfts" className="flex flex-col items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
          <span className="text-2xl mb-2">🎨</span>
          <span className="text-sm font-medium text-green-700">View NFTs</span>
          <span className="text-xs text-green-600">Energy receipts</span>
        </Link>
      </div>
    </div>
  )
} 