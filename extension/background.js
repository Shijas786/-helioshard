// HelioShard DePIN Extension - Background Service Worker
class HelioShardDePIN {
  constructor() {
    this.isActive = false;
    this.dataCollectionInterval = null;
    this.connectedWallet = null;
    this.devices = [];
    this.points = 0;
    this.networkStatus = 'offline';
    
    this.init();
  }

  async init() {
    console.log('🌞 HelioShard DePIN Extension Initialized');
    
    // Load saved state
    await this.loadState();
    
    // Set up message listeners
    this.setupMessageListeners();
    
    // Check network status
    this.checkNetworkStatus();
    
    // Start data collection if active
    if (this.isActive) {
      this.startDataCollection();
    }
  }

  async loadState() {
    try {
      const result = await chrome.storage.local.get([
        'isActive',
        'connectedWallet',
        'devices',
        'points',
        'networkStatus'
      ]);
      
      this.isActive = result.isActive || false;
      this.connectedWallet = result.connectedWallet || null;
      this.devices = result.devices || [];
      this.points = result.points || 0;
      this.networkStatus = result.networkStatus || 'offline';
      
      console.log('State loaded:', { isActive: this.isActive, devices: this.devices.length });
    } catch (error) {
      console.error('Error loading state:', error);
    }
  }

  async saveState() {
    try {
      await chrome.storage.local.set({
        isActive: this.isActive,
        connectedWallet: this.connectedWallet,
        devices: this.devices,
        points: this.points,
        networkStatus: this.networkStatus
      });
    } catch (error) {
      console.error('Error saving state:', error);
    }
  }

  setupMessageListeners() {
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      console.log('Message received:', request);
      
      switch (request.action) {
        case 'getStatus':
          sendResponse(this.getStatus());
          break;
          
        case 'toggleDataCollection':
          this.toggleDataCollection();
          sendResponse({ success: true, isActive: this.isActive });
          break;
          
        case 'connectWallet':
          this.connectWallet(request.address);
          sendResponse({ success: true, wallet: this.connectedWallet });
          break;
          
        case 'disconnectWallet':
          this.disconnectWallet();
          sendResponse({ success: true });
          break;
          
        case 'addDevice':
          this.addDevice(request.device);
          sendResponse({ success: true, devices: this.devices });
          break;
          
        case 'removeDevice':
          this.removeDevice(request.deviceId);
          sendResponse({ success: true, devices: this.devices });
          break;
          
        case 'collectData':
          this.collectData();
          sendResponse({ success: true });
          break;
          
        case 'claimRewards':
          this.claimRewards();
          sendResponse({ success: true, points: this.points });
          break;
          
        default:
          sendResponse({ error: 'Unknown action' });
      }
      
      return true; // Keep message channel open for async response
    });
  }

  getStatus() {
    return {
      isActive: this.isActive,
      connectedWallet: this.connectedWallet,
      devices: this.devices,
      points: this.points,
      networkStatus: this.networkStatus,
      lastDataCollection: this.lastDataCollection
    };
  }

  async toggleDataCollection() {
    this.isActive = !this.isActive;
    
    if (this.isActive) {
      this.startDataCollection();
    } else {
      this.stopDataCollection();
    }
    
    await this.saveState();
    this.updateBadge();
    
    console.log('Data collection:', this.isActive ? 'started' : 'stopped');
  }

  startDataCollection() {
    if (this.dataCollectionInterval) {
      clearInterval(this.dataCollectionInterval);
    }
    
    // Collect data every 5 minutes
    this.dataCollectionInterval = setInterval(() => {
      this.collectData();
    }, 5 * 60 * 1000);
    
    // Initial collection
    this.collectData();
  }

  stopDataCollection() {
    if (this.dataCollectionInterval) {
      clearInterval(this.dataCollectionInterval);
      this.dataCollectionInterval = null;
    }
  }

  async collectData() {
    if (!this.isActive || this.devices.length === 0) {
      return;
    }
    
    try {
      console.log('Collecting DePIN data...');
      
      // Simulate data collection from devices
      const collectedData = [];
      
      for (const device of this.devices) {
        // Simulate solar energy reading
        const energyReading = this.simulateEnergyReading(device);
        collectedData.push(energyReading);
        
        // Update device stats
        device.lastReading = energyReading;
        device.totalEnergy += energyReading.energy;
      }
      
      // Calculate points earned
      const totalEnergy = collectedData.reduce((sum, reading) => sum + reading.energy, 0);
      const pointsEarned = totalEnergy; // 1 kWh = 1 point
      
      this.points += pointsEarned;
      this.lastDataCollection = new Date().toISOString();
      
      // Save to blockchain (simulated)
      await this.submitToBlockchain(collectedData, pointsEarned);
      
      // Update storage
      await this.saveState();
      this.updateBadge();
      
      console.log(`Data collected: ${totalEnergy.toFixed(2)} kWh, ${pointsEarned} points earned`);
      
      // Notify popup
      this.notifyPopup('dataCollected', { data: collectedData, pointsEarned });
      
    } catch (error) {
      console.error('Error collecting data:', error);
    }
  }

  simulateEnergyReading(device) {
    // Simulate realistic solar energy production
    const now = new Date();
    const hour = now.getHours();
    
    // Solar production curve (peak at noon)
    let productionFactor = 0;
    if (hour >= 6 && hour <= 18) {
      const peakHour = 12;
      const distanceFromPeak = Math.abs(hour - peakHour);
      productionFactor = Math.max(0, 1 - (distanceFromPeak / 6));
    }
    
    // Add some randomness
    const randomFactor = 0.8 + Math.random() * 0.4; // 0.8 to 1.2
    
    const energy = (device.capacity * productionFactor * randomFactor) / 24; // Daily capacity divided by 24 hours
    
    return {
      deviceId: device.id,
      timestamp: now.toISOString(),
      energy: Math.max(0, energy),
      location: device.location,
      type: 'solar'
    };
  }

  async submitToBlockchain(data, pointsEarned) {
    if (!this.connectedWallet) {
      console.log('No wallet connected, skipping blockchain submission');
      return;
    }
    
    try {
      // Simulate blockchain submission
      console.log('Submitting to Shardeum blockchain...');
      
      // In a real implementation, this would:
      // 1. Sign the data with the wallet
      // 2. Submit to smart contract
      // 3. Wait for confirmation
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Data submitted to blockchain successfully');
      
    } catch (error) {
      console.error('Error submitting to blockchain:', error);
    }
  }

  connectWallet(address) {
    this.connectedWallet = address;
    this.saveState();
    console.log('Wallet connected:', address);
  }

  disconnectWallet() {
    this.connectedWallet = null;
    this.saveState();
    console.log('Wallet disconnected');
  }

  addDevice(deviceData) {
    const device = {
      id: Date.now().toString(),
      name: deviceData.name,
      type: deviceData.type || 'solar',
      capacity: deviceData.capacity || 5, // kW
      location: deviceData.location || 'Unknown',
      addedAt: new Date().toISOString(),
      lastReading: null,
      totalEnergy: 0
    };
    
    this.devices.push(device);
    this.saveState();
    
    console.log('Device added:', device);
  }

  removeDevice(deviceId) {
    this.devices = this.devices.filter(d => d.id !== deviceId);
    this.saveState();
    
    console.log('Device removed:', deviceId);
  }

  async claimRewards() {
    if (this.points <= 0) {
      console.log('No points to claim');
      return;
    }
    
    try {
      console.log(`Claiming ${this.points} points...`);
      
      // Simulate blockchain transaction
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const claimedPoints = this.points;
      this.points = 0;
      
      await this.saveState();
      this.updateBadge();
      
      console.log(`Successfully claimed ${claimedPoints} points`);
      
      // Notify popup
      this.notifyPopup('rewardsClaimed', { points: claimedPoints });
      
    } catch (error) {
      console.error('Error claiming rewards:', error);
    }
  }

  async checkNetworkStatus() {
    try {
      // Check Shardeum network status
      const response = await fetch('https://api-unstable.shardeum.org', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          method: 'eth_blockNumber',
          params: [],
          id: 1
        })
      });
      
      if (response.ok) {
        this.networkStatus = 'online';
      } else {
        this.networkStatus = 'offline';
      }
    } catch (error) {
      this.networkStatus = 'offline';
    }
    
    await this.saveState();
    this.updateBadge();
  }

  updateBadge() {
    if (this.points > 0) {
      chrome.action.setBadgeText({ text: this.points.toString() });
      chrome.action.setBadgeBackgroundColor({ color: '#10b981' });
    } else {
      chrome.action.setBadgeText({ text: '' });
    }
  }

  notifyPopup(type, data) {
    chrome.runtime.sendMessage({
      action: 'popupNotification',
      type: type,
      data: data
    }).catch(() => {
      // Popup might not be open, ignore error
    });
  }
}

// Initialize the extension
const helioShard = new HelioShardDePIN();

// Handle extension installation
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('HelioShard DePIN Extension installed');
    
    // Set default settings
    chrome.storage.local.set({
      isActive: false,
      devices: [],
      points: 0,
      networkStatus: 'offline'
    });
  }
});

// Handle extension startup
chrome.runtime.onStartup.addListener(() => {
  console.log('HelioShard DePIN Extension started');
}); 