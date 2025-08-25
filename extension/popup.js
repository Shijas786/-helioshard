// HelioShard DePIN Extension - Popup JavaScript
class HelioShardPopup {
  constructor() {
    this.status = null;
    this.init();
  }

  async init() {
    console.log('🌞 HelioShard Popup Initialized');
    
    // Get initial status
    await this.updateStatus();
    
    // Set up event listeners
    this.setupEventListeners();
    
    // Set up message listener for notifications
    this.setupMessageListener();
    
    // Update UI every 5 seconds
    setInterval(() => this.updateStatus(), 5000);
  }

  async updateStatus() {
    try {
      const response = await chrome.runtime.sendMessage({ action: 'getStatus' });
      this.status = response;
      this.updateUI();
    } catch (error) {
      console.error('Error getting status:', error);
    }
  }

  updateUI() {
    if (!this.status) return;

    // Update wallet connection
    this.updateWalletUI();
    
    // Update stats
    this.updateStats();
    
    // Update data collection toggle
    this.updateToggleUI();
    
    // Update network status
    this.updateNetworkStatus();
    
    // Update activity list
    this.updateActivityList();
  }

  updateWalletUI() {
    const walletAddress = document.getElementById('walletAddress');
    const connectBtn = document.getElementById('connectBtn');
    
    if (this.status.connectedWallet) {
      walletAddress.textContent = `${this.status.connectedWallet.slice(0, 6)}...${this.status.connectedWallet.slice(-4)}`;
      connectBtn.textContent = 'Connected';
      connectBtn.classList.add('connected');
      connectBtn.onclick = () => this.disconnectWallet();
    } else {
      walletAddress.textContent = 'Not Connected';
      connectBtn.textContent = 'Connect Wallet';
      connectBtn.classList.remove('connected');
      connectBtn.onclick = () => this.connectWallet();
    }
  }

  updateStats() {
    // Update points
    document.getElementById('pointsValue').textContent = this.status.points || 0;
    
    // Update devices count
    document.getElementById('devicesValue').textContent = this.status.devices?.length || 0;
    
    // Calculate total energy
    const totalEnergy = this.status.devices?.reduce((sum, device) => sum + (device.totalEnergy || 0), 0) || 0;
    document.getElementById('energyValue').textContent = totalEnergy.toFixed(1);
  }

  updateToggleUI() {
    const toggle = document.getElementById('dataCollectionToggle');
    const toggleStatus = document.getElementById('toggleStatus');
    
    toggle.checked = this.status.isActive;
    
    if (this.status.isActive) {
      toggleStatus.textContent = 'Active';
      toggleStatus.classList.add('active');
    } else {
      toggleStatus.textContent = 'Inactive';
      toggleStatus.classList.remove('active');
    }
  }

  updateNetworkStatus() {
    const statusDot = document.querySelector('.status-dot');
    const statusText = document.querySelector('.status-text');
    
    if (this.status.networkStatus === 'online') {
      statusDot.classList.add('online');
      statusText.textContent = 'Online';
    } else {
      statusDot.classList.remove('online');
      statusText.textContent = 'Offline';
    }
  }

  updateActivityList() {
    const activityList = document.getElementById('activityList');
    
    if (!this.status.devices || this.status.devices.length === 0) {
      activityList.innerHTML = `
        <div class="activity-item">
          <span class="activity-icon">🔌</span>
          <span class="activity-text">No devices connected</span>
        </div>
      `;
      return;
    }

    // Show recent device readings
    const recentReadings = this.status.devices
      .filter(device => device.lastReading)
      .sort((a, b) => new Date(b.lastReading.timestamp) - new Date(a.lastReading.timestamp))
      .slice(0, 3);

    if (recentReadings.length === 0) {
      activityList.innerHTML = `
        <div class="activity-item">
          <span class="activity-icon">📊</span>
          <span class="activity-text">No recent readings</span>
        </div>
      `;
      return;
    }

    activityList.innerHTML = recentReadings.map(reading => `
      <div class="activity-item">
        <span class="activity-icon">⚡</span>
        <span class="activity-text">
          ${reading.energy.toFixed(2)} kWh from ${reading.deviceId.slice(-4)}
        </span>
      </div>
    `).join('');
  }

  setupEventListeners() {
    // Data collection toggle
    document.getElementById('dataCollectionToggle').addEventListener('change', (e) => {
      this.toggleDataCollection(e.target.checked);
    });

    // Add device button
    document.getElementById('addDeviceBtn').addEventListener('click', () => {
      this.showAddDeviceModal();
    });

    // Collect data button
    document.getElementById('collectDataBtn').addEventListener('click', () => {
      this.collectData();
    });

    // Claim rewards button
    document.getElementById('claimRewardsBtn').addEventListener('click', () => {
      this.claimRewards();
    });

    // Open dashboard button
    document.getElementById('openDashboardBtn').addEventListener('click', () => {
      this.openDashboard();
    });

    // Settings button
    document.getElementById('settingsBtn').addEventListener('click', () => {
      this.openSettings();
    });

    // Modal events
    this.setupModalEvents();
  }

  setupModalEvents() {
    const modal = document.getElementById('addDeviceModal');
    const closeBtn = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelAdd');
    const form = document.getElementById('deviceForm');

    closeBtn.addEventListener('click', () => this.hideAddDeviceModal());
    cancelBtn.addEventListener('click', () => this.hideAddDeviceModal());

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.addDevice();
    });

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        this.hideAddDeviceModal();
      }
    });
  }

  async connectWallet() {
    try {
      // In a real implementation, this would integrate with MetaMask or other wallets
      // For now, we'll simulate connecting with a demo address
      const demoAddress = '0x' + '1234567890abcdef'.repeat(4);
      
      const response = await chrome.runtime.sendMessage({
        action: 'connectWallet',
        address: demoAddress
      });
      
      if (response.success) {
        await this.updateStatus();
        this.showNotification('Wallet connected successfully!', 'success');
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
      this.showNotification('Failed to connect wallet', 'error');
    }
  }

  async disconnectWallet() {
    try {
      const response = await chrome.runtime.sendMessage({
        action: 'disconnectWallet'
      });
      
      if (response.success) {
        await this.updateStatus();
        this.showNotification('Wallet disconnected', 'info');
      }
    } catch (error) {
      console.error('Error disconnecting wallet:', error);
    }
  }

  async toggleDataCollection(checked) {
    try {
      const response = await chrome.runtime.sendMessage({
        action: 'toggleDataCollection'
      });
      
      if (response.success) {
        await this.updateStatus();
        const message = checked ? 'Data collection started' : 'Data collection stopped';
        this.showNotification(message, 'success');
      }
    } catch (error) {
      console.error('Error toggling data collection:', error);
      this.showNotification('Failed to toggle data collection', 'error');
    }
  }

  async addDevice() {
    const name = document.getElementById('deviceName').value;
    const capacity = parseFloat(document.getElementById('deviceCapacity').value);
    const location = document.getElementById('deviceLocation').value;

    if (!name || !capacity || !location) {
      this.showNotification('Please fill in all fields', 'error');
      return;
    }

    try {
      const response = await chrome.runtime.sendMessage({
        action: 'addDevice',
        device: { name, capacity, location }
      });
      
      if (response.success) {
        await this.updateStatus();
        this.hideAddDeviceModal();
        this.showNotification('Device added successfully!', 'success');
        
        // Reset form
        document.getElementById('deviceForm').reset();
      }
    } catch (error) {
      console.error('Error adding device:', error);
      this.showNotification('Failed to add device', 'error');
    }
  }

  async collectData() {
    try {
      const response = await chrome.runtime.sendMessage({
        action: 'collectData'
      });
      
      if (response.success) {
        this.showNotification('Data collection initiated', 'info');
        // Update status after a short delay to show new data
        setTimeout(() => this.updateStatus(), 2000);
      }
    } catch (error) {
      console.error('Error collecting data:', error);
      this.showNotification('Failed to collect data', 'error');
    }
  }

  async claimRewards() {
    if (!this.status.points || this.status.points <= 0) {
      this.showNotification('No points to claim', 'info');
      return;
    }

    try {
      const response = await chrome.runtime.sendMessage({
        action: 'claimRewards'
      });
      
      if (response.success) {
        await this.updateStatus();
        this.showNotification(`${response.points} points claimed successfully!`, 'success');
      }
    } catch (error) {
      console.error('Error claiming rewards:', error);
      this.showNotification('Failed to claim rewards', 'error');
    }
  }

  openDashboard() {
    chrome.tabs.create({ url: 'https://helioshard.com' });
  }

  openSettings() {
    chrome.runtime.openOptionsPage();
  }

  showAddDeviceModal() {
    document.getElementById('addDeviceModal').classList.add('show');
  }

  hideAddDeviceModal() {
    document.getElementById('addDeviceModal').classList.remove('show');
  }

  setupMessageListener() {
    chrome.runtime.onMessage.addListener((message) => {
      if (message.action === 'popupNotification') {
        this.handlePopupNotification(message.type, message.data);
      }
    });
  }

  handlePopupNotification(type, data) {
    switch (type) {
      case 'dataCollected':
        this.showNotification(`${data.pointsEarned} points earned from data collection!`, 'success');
        break;
      case 'rewardsClaimed':
        this.showNotification(`${data.points} points claimed successfully!`, 'success');
        break;
      default:
        console.log('Unknown notification type:', type);
    }
    
    // Update status to reflect changes
    this.updateStatus();
  }

  showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
      color: white;
      padding: 12px 20px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 500;
      z-index: 10000;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      transform: translateX(100%);
      transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }
}

// Initialize popup when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new HelioShardPopup();
}); 