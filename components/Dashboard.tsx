'use client'

import { useAccount } from 'wagmi'
import { useState, useEffect } from 'react'
import { PointsBalance } from './PointsBalance'
import { EnergyMeter } from './EnergyMeter'
import { ActiveListings } from './ActiveListings'
import { RecentDeals } from './RecentDeals'
import { QuickActions } from './QuickActions'

export function Dashboard() {
  const { address } = useAccount()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-solar-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Welcome back, {address?.slice(0, 6)}...{address?.slice(-4)}! ☀️
        </h1>
        <p className="text-gray-600">
          Manage your solar energy, trade in the marketplace, and track your Points
        </p>
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Main Dashboard Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Points and Energy */}
        <div className="lg:col-span-1 space-y-6">
          <PointsBalance />
          <EnergyMeter />
        </div>

        {/* Right Column - Listings and Deals */}
        <div className="lg:col-span-2 space-y-6">
          <ActiveListings />
          <RecentDeals />
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="card text-center">
          <div className="text-2xl font-bold text-solar-600">0</div>
          <div className="text-gray-600">Active Listings</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-energy-600">0</div>
          <div className="text-gray-600">Pending Deals</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-purple-600">0</div>
          <div className="text-gray-600">NFT Receipts</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600">0 kWh</div>
          <div className="text-gray-600">Total Energy Traded</div>
        </div>
      </div>
    </div>
  )
} 