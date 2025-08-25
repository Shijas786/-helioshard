'use client'

import { useState, useEffect } from 'react'

interface Deal {
  id: number
  buyer: string
  seller: string
  energy: number
  points: number
  status: 'pending' | 'completed' | 'cancelled'
  createdAt: string
}

export function RecentDeals() {
  const [deals, setDeals] = useState<Deal[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching deals
    const timer = setTimeout(() => {
      setDeals([
        {
          id: 0,
          buyer: '0xabcd...efgh',
          seller: '0x1234...5678',
          energy: 25,
          points: 50,
          status: 'completed',
          createdAt: '2024-01-10'
        },
        {
          id: 1,
          buyer: '0x8765...4321',
          seller: '0xabcd...efgh',
          energy: 15,
          points: 30,
          status: 'pending',
          createdAt: '2024-01-12'
        }
      ])
      setIsLoading(false)
    }, 1000)
    
    return () => clearTimeout(timer)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100'
      case 'pending':
        return 'text-yellow-600 bg-yellow-100'
      case 'cancelled':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  if (isLoading) {
    return (
      <div className="card">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            <div className="h-16 bg-gray-200 rounded"></div>
            <div className="h-16 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Recent Deals</h3>
        <span className="text-sm text-gray-600">{deals.length} deals</span>
      </div>
      
      {deals.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <span className="text-2xl mb-2 block">🤝</span>
          <p>No deals found</p>
          <p className="text-sm">Start trading energy to see your deals here!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {deals.map((deal) => (
            <div key={deal.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-solar-300 transition-colors">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-1">
                  <span className="text-sm font-medium text-gray-700">#{deal.id}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(deal.status)}`}>
                    {deal.status}
                  </span>
                </div>
                
                <div className="text-sm text-gray-600">
                  <span className="font-medium">{deal.buyer}</span> → <span className="font-medium">{deal.seller}</span>
                </div>
                
                <div className="text-xs text-gray-500">
                  {deal.energy} kWh • {deal.points} points • {deal.createdAt}
                </div>
              </div>
              
              <div className="flex space-x-2">
                <button className="btn-outline text-xs py-1 px-2">
                  View
                </button>
                {deal.status === 'completed' && (
                  <button className="btn-secondary text-xs py-1 px-2">
                    Mint NFT
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="mt-4 text-center">
        <button className="btn-outline">
          View All Deals
        </button>
      </div>
    </div>
  )
} 