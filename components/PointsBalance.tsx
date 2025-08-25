'use client'

import { useState, useEffect } from 'react'

export function PointsBalance() {
  const [points, setPoints] = useState(0)
  const [totalEarned, setTotalEarned] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching points data
    const timer = setTimeout(() => {
      setPoints(1250)
      setTotalEarned(2500)
      setIsLoading(false)
    }, 1000)
    
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="card">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Points Balance</h3>
      
      <div className="space-y-4">
        <div className="text-center">
          <div className="text-3xl font-bold text-solar-600">{points.toLocaleString()}</div>
          <div className="text-sm text-gray-600">Current Points</div>
        </div>
        
        <div className="text-center">
          <div className="text-lg font-medium text-gray-700">{totalEarned.toLocaleString()}</div>
          <div className="text-sm text-gray-600">Total Points Earned</div>
        </div>
        
        <div className="pt-4 border-t border-gray-200">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Points per kWh:</span>
            <span className="font-medium">1.0</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Energy reported:</span>
            <span className="font-medium">{totalEarned} kWh</span>
          </div>
        </div>
      </div>
      
      <div className="mt-4 p-3 bg-solar-50 rounded-lg">
        <div className="text-sm text-solar-700">
          💡 <strong>Pro tip:</strong> Points can be converted to tokens in future airdrops!
        </div>
      </div>
    </div>
  )
} 