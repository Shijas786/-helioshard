'use client'

import { useState, useEffect } from 'react'

interface Listing {
  id: number
  seller: string
  energy: number
  price: number
  available: number
  expires: string
}

export function ActiveListings() {
  const [listings, setListings] = useState<Listing[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching listings
    const timer = setTimeout(() => {
      setListings([
        {
          id: 0,
          seller: '0x1234...5678',
          energy: 100,
          price: 2,
          available: 75,
          expires: '2024-01-15'
        },
        {
          id: 1,
          seller: '0x8765...4321',
          energy: 50,
          price: 1.5,
          available: 50,
          expires: '2024-01-20'
        }
      ])
      setIsLoading(false)
    }, 1000)
    
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="card">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            <div className="h-20 bg-gray-200 rounded"></div>
            <div className="h-20 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Active Listings</h3>
        <span className="text-sm text-gray-600">{listings.length} listings</span>
      </div>
      
      {listings.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <span className="text-2xl mb-2 block">📋</span>
          <p>No active listings found</p>
          <p className="text-sm">Be the first to list your solar energy!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {listings.map((listing) => (
            <div key={listing.id} className="border border-gray-200 rounded-lg p-4 hover:border-solar-300 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-700">#{listing.id}</span>
                  <span className="text-xs text-gray-500">by {listing.seller}</span>
                </div>
                <span className="text-xs text-gray-500">Expires: {listing.expires}</span>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mb-3">
                <div className="text-center">
                  <div className="text-lg font-semibold text-energy-600">{listing.energy} kWh</div>
                  <div className="text-xs text-gray-600">Total Energy</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-solar-600">{listing.price} pts</div>
                  <div className="text-xs text-gray-600">Price per kWh</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-green-600">{listing.available} kWh</div>
                  <div className="text-xs text-gray-600">Available</div>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <button className="flex-1 btn-secondary text-sm py-2">
                  Buy Energy
                </button>
                <button className="flex-1 btn-outline text-sm py-2">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="mt-4 text-center">
        <button className="btn-outline">
          View All Listings
        </button>
      </div>
    </div>
  )
} 