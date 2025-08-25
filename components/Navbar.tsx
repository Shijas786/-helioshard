'use client'

import Link from 'next/link'
import { ConnectButton } from './ConnectButton'

export function Navbar() {
  return (
    <nav className="bg-white shadow-lg border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-solar-400 to-energy-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">☀️</span>
            </div>
            <span className="text-xl font-bold text-gray-900">HelioShard</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-solar-600 transition-colors">
              Dashboard
            </Link>
            <Link href="/marketplace" className="text-gray-700 hover:text-solar-600 transition-colors">
              Marketplace
            </Link>
            <Link href="/leaderboard" className="text-gray-700 hover:text-solar-600 transition-colors">
              Leaderboard
            </Link>
            <Link href="/nfts" className="text-gray-700 hover:text-solar-600 transition-colors">
              NFT Receipts
            </Link>
            <Link href="/depin" className="text-gray-700 hover:text-solar-600 transition-colors">
              DePIN
            </Link>
          </div>

          {/* Wallet Connection */}
          <div className="flex items-center space-x-4">
            <ConnectButton />
          </div>
        </div>
      </div>
    </nav>
  )
} 