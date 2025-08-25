'use client'

import { useState } from 'react'

export function EnergyMeter() {
  const [energy, setEnergy] = useState('')
  const [deviceId, setDeviceId] = useState('')
  const [location, setLocation] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!energy || !deviceId) return

    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setEnergy('')
    
    // Show success message
    alert(`Successfully reported ${energy} kWh from device ${deviceId}!`)
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Energy Meter</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="deviceId" className="block text-sm font-medium text-gray-700 mb-1">
            Device ID
          </label>
          <input
            type="text"
            id="deviceId"
            value={deviceId}
            onChange={(e) => setDeviceId(e.target.value)}
            placeholder="solar-panel-001"
            className="input-field"
            required
          />
        </div>
        
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
            Location (optional)
          </label>
          <input
            type="text"
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="San Francisco, CA"
            className="input-field"
          />
        </div>
        
        <div>
          <label htmlFor="energy" className="block text-sm font-medium text-gray-700 mb-1">
            Energy Reading (kWh)
          </label>
          <input
            type="number"
            id="energy"
            value={energy}
            onChange={(e) => setEnergy(e.target.value)}
            placeholder="15.5"
            min="0.1"
            max="1000"
            step="0.1"
            className="input-field"
            required
          />
        </div>
        
        <button
          type="submit"
          disabled={isSubmitting || !energy || !deviceId}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Energy Reading'}
        </button>
      </form>
      
      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <div className="text-sm text-blue-700">
          📱 <strong>DePIN:</strong> This simulates a solar meter reporting energy data to the blockchain.
        </div>
      </div>
    </div>
  )
} 