'use client'

import Link from 'next/link'

export function Welcome() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-8">
        <div className="space-y-6">
          <div className="flex justify-center">
            <div className="w-24 h-24 bg-gradient-to-r from-solar-400 to-energy-500 rounded-full flex items-center justify-center">
              <span className="text-4xl">☀️</span>
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900">
            Welcome to <span className="text-solar-600">HelioShard</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The future of renewable energy trading is here. Connect your wallet to start earning Points for your solar energy and trading in our decentralized marketplace.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="card text-center">
            <div className="w-16 h-16 bg-solar-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔋</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Points System</h3>
            <p className="text-gray-600">
              Earn 1 Point for every 1 kWh of surplus solar energy. Farm points for future token airdrops.
            </p>
          </div>

          <div className="card text-center">
            <div className="w-16 h-16 bg-energy-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔄</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Escrow Marketplace</h3>
            <p className="text-gray-600">
              Trade energy securely with escrow protection. Points are locked until delivery is confirmed.
            </p>
          </div>

          <div className="card text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎨</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">NFT Receipts</h3>
            <p className="text-gray-600">
              Get unique NFT receipts for every energy transaction. Perfect for DeSci research and collection.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">
            Ready to join the solar revolution?
          </h2>
          <p className="text-gray-600">
            Connect your wallet to start earning Points and trading energy
          </p>
          <div className="flex justify-center space-x-4">
            <a href="/depin" className="btn-primary">
              Learn About DePIN
            </a>
            <a href="/marketplace" className="btn-outline">
              Explore Marketplace
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-solar-600">1 kWh</div>
            <div className="text-gray-600">= 1 Point</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-energy-600">0 Gas</div>
            <div className="text-gray-600">Shardeum Network</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">100%</div>
            <div className="text-gray-600">Renewable Energy</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">24/7</div>
            <div className="text-gray-600">Trading Available</div>
          </div>
        </div>
      </div>
    </div>
  )
} 