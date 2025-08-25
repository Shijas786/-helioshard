'use client'

import React, { useState, useEffect, useRef } from 'react'
import { useConnect, useAccount, useDisconnect } from 'wagmi'

export function ConnectButton() {
  const { connect, connectors, isLoading, pendingConnector } = useConnect()
  const { address, isConnected } = useAccount()
  const { disconnect } = useDisconnect()
  const [mounted, setMounted] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  // Handle click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  if (!mounted) {
    return (
      <div className="relative">
        <button className="btn-primary">
          Connect Wallet
        </button>
      </div>
    )
  }

  // If wallet is connected, show account info and disconnect button
  if (isConnected && address) {
    return (
      <div className="relative" ref={dropdownRef}>
        <button 
          className="btn-primary"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          {address.slice(0, 6)}...{address.slice(-4)}
        </button>
        
        {/* Dropdown menu for connected wallet */}
        {showDropdown && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
            <div className="px-4 py-2 text-sm text-gray-700 border-b border-gray-100">
              Connected: {address.slice(0, 8)}...{address.slice(-6)}
            </div>
            <button
              onClick={() => {
                disconnect()
                setShowDropdown(false)
              }}
              className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
            >
              Disconnect
            </button>
          </div>
        )}
      </div>
    )
  }

  // If wallet is not connected, show connect options
  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        className="btn-primary"
        onClick={() => setShowDropdown(!showDropdown)}
      >
        Connect Wallet
      </button>
      
      {/* Dropdown menu for wallet options */}
      {showDropdown && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
          {connectors.map((connector) => (
            <button
              key={connector.id}
              onClick={() => {
                connect({ connector })
                setShowDropdown(false)
              }}
              disabled={connector.ready === false}
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {connector.name}
              {connector.ready === false && ' (unsupported)'}
              {isLoading && connector.id === pendingConnector?.id && ' (connecting...)'}
            </button>
          ))}
        </div>
      )}
    </div>
  )
} 