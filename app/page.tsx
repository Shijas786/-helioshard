'use client'

import React, { useState, useEffect } from 'react'
import { useAccount, useDisconnect } from 'wagmi'
import { ConnectButton } from '../components/ConnectButton'

export default function HomePage() {
  const { address, isConnected } = useAccount()
  const [activeTab, setActiveTab] = useState('overview')
  const [mounted, setMounted] = useState(false)

  // Prevent hydration mismatch by only rendering after mount
  useEffect(() => {
    setMounted(true)
  }, [])

  // Show loading state during hydration
  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-[80vh]">
        <div className="text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-solar-400 to-energy-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">☀️</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">HelioShard</h1>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isConnected) {
    return (
      <div className="flex items-center justify-center min-h-[80vh]">
        <div className="max-w-md w-full mx-auto p-8">
          {/* Logo and Brand */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-solar-400 to-energy-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">☀️</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">HelioShard</h1>
            <p className="text-gray-600">DePIN Solar Energy Network</p>
          </div>

          {/* Login Card */}
          <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 text-center">
              Connect Your Wallet
            </h2>
            <p className="text-gray-600 text-center mb-6">
              Connect your wallet to access the HelioShard DePIN network and start earning rewards.
            </p>
            
            <div className="space-y-4">
              <ConnectButton />
              
              <div className="text-center">
                <p className="text-sm text-gray-500">
                  Don't have a wallet?{' '}
                  <a href="https://metamask.io" target="_blank" rel="noopener noreferrer" className="text-solar-600 hover:text-solar-700">
                    Get MetaMask
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Extension Download */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500 mb-2">Download the HelioShard Extension</p>
            <button className="btn-primary">
              Download Extension
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Connected Dashboard (similar to Grass)
  return (
    <div className="space-y-6">
      {/* User Status Bar */}
      <div className="bg-white rounded-lg shadow p-4 border border-gray-200">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-solar-400 to-energy-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">☀️</span>
            </div>
            <span className="text-xl font-bold text-gray-900">HelioShard Dashboard</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              {address?.slice(0, 6)}...{address?.slice(-4)}
            </span>
            <button
              onClick={() => useDisconnect().disconnect()}
              className="text-sm text-red-600 hover:text-red-700"
            >
              Disconnect
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="bg-white border border-gray-200 rounded-lg">
        <div className="flex space-x-8 px-6">
          {[
            { id: 'overview', name: 'Overview', icon: '📊' },
            { id: 'earnings', name: 'Earnings', icon: '💰' },
            { id: 'devices', name: 'Devices', icon: '🔌' },
            { id: 'network', name: 'Network', icon: '🌐' },
            { id: 'settings', name: 'Settings', icon: '⚙️' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-solar-500 text-solar-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <div>
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-solar-100 rounded-full flex items-center justify-center">
                      <span className="text-solar-600 text-lg">☀️</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Total Energy</p>
                    <p className="text-2xl font-semibold text-gray-900">0 kWh</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 text-lg">💰</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Points Earned</p>
                    <p className="text-2xl font-semibold text-gray-900">0</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 text-lg">🔌</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Active Devices</p>
                    <p className="text-2xl font-semibold text-gray-900">0</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-purple-600 text-lg">🌐</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Network Status</p>
                    <p className="text-2xl font-semibold text-green-600">Online</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Extension Status */}
            <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Extension Status</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="text-sm text-gray-600">HelioShard Extension Active</span>
                </div>
                <button className="btn-primary">
                  Open Extension
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <span className="text-2xl mr-3">🔌</span>
                  <div className="text-left">
                    <p className="font-medium text-gray-900">Add Device</p>
                    <p className="text-sm text-gray-500">Connect solar meter</p>
                  </div>
                </button>
                
                <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <span className="text-2xl mr-3">📊</span>
                  <div className="text-left">
                    <p className="font-medium text-gray-900">View Analytics</p>
                    <p className="text-sm text-gray-500">Energy production data</p>
                  </div>
                </button>
                
                <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <span className="text-2xl mr-3">💰</span>
                  <div className="text-left">
                    <p className="font-medium text-gray-900">Claim Rewards</p>
                    <p className="text-sm text-gray-500">Collect your points</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'earnings' && (
          <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Earnings Dashboard</h3>
            <p className="text-gray-500">Earnings data will be displayed here once the extension is connected.</p>
          </div>
        )}

        {activeTab === 'devices' && (
          <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Connected Devices</h3>
            <p className="text-gray-500">Device management will be available through the browser extension.</p>
          </div>
        )}

        {activeTab === 'network' && (
          <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Network Status</h3>
            <p className="text-gray-500">Network information and DePIN status will be shown here.</p>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Settings</h3>
            <p className="text-gray-500">Extension settings and preferences can be configured here.</p>
          </div>
        )}
      </div>
    </div>
  )
} 