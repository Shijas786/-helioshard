// HelioShard DePIN Extension - Content Script
// This script runs on web pages and can detect solar-related content

console.log('🌞 HelioShard DePIN Extension loaded on:', window.location.hostname);

class HelioShardContentScript {
  constructor() {
    this.isActive = false;
    this.solarKeywords = [
      'solar', 'photovoltaic', 'pv', 'renewable energy', 'clean energy',
      'sustainability', 'green energy', 'rooftop solar', 'solar panel',
      'energy efficiency', 'carbon footprint', 'climate change'
    ];
    
    this.init();
  }

  init() {
    // Check if we should activate on this page
    this.checkPageRelevance();
    
    // Set up message listener
    this.setupMessageListener();
    
    // Set up page observer
    this.setupPageObserver();
  }

  checkPageRelevance() {
    const pageText = document.body.innerText.toLowerCase();
    const hasSolarContent = this.solarKeywords.some(keyword => 
      pageText.includes(keyword.toLowerCase())
    );
    
    if (hasSolarContent) {
      this.activateSolarMode();
    }
  }

  activateSolarMode() {
    this.isActive = true;
    console.log('🌞 Solar content detected! Activating HelioShard mode...');
    
    // Add HelioShard badge to the page
    this.addHelioShardBadge();
    
    // Look for potential solar data
    this.scanForSolarData();
  }

  addHelioShardBadge() {
    // Create floating badge
    const badge = document.createElement('div');
    badge.id = 'helioshard-badge';
    badge.innerHTML = `
      <div style="
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #f59e0b 0%, #10b981 100%);
        color: white;
        padding: 12px 16px;
        border-radius: 8px;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        font-size: 14px;
        font-weight: 600;
        z-index: 10000;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
      ">
        <span>☀️</span>
        <span>HelioShard DePIN</span>
      </div>
    `;
    
    badge.addEventListener('click', () => {
      this.showSolarDataModal();
    });
    
    document.body.appendChild(badge);
  }

  scanForSolarData() {
    // Look for potential solar energy data on the page
    const potentialData = this.extractPotentialData();
    
    if (potentialData.length > 0) {
      console.log('🌞 Potential solar data found:', potentialData);
      
      // Store data for potential use
      chrome.storage.local.set({
        [`pageData_${window.location.hostname}`]: {
          url: window.location.href,
          timestamp: new Date().toISOString(),
          data: potentialData
        }
      });
    }
  }

  extractPotentialData() {
    const data = [];
    
    // Look for numbers that could be energy values
    const energyPatterns = [
      /(\d+(?:\.\d+)?)\s*(?:kWh|kW|MW|GWh)/gi,
      /(\d+(?:\.\d+)?)\s*(?:watt|w|joule|j)/gi,
      /(\d+(?:\.\d+)?)\s*(?:solar|panel|array)/gi
    ];
    
    energyPatterns.forEach(pattern => {
      const matches = document.body.innerText.match(pattern);
      if (matches) {
        data.push(...matches);
      }
    });
    
    // Look for geographic locations
    const locationPatterns = [
      /([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*),\s*[A-Z]{2}/g,
      /([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*),\s*[A-Z][a-z]+/g
    ];
    
    locationPatterns.forEach(pattern => {
      const matches = document.body.innerText.match(pattern);
      if (matches) {
        data.push(...matches);
      }
    });
    
    return [...new Set(data)]; // Remove duplicates
  }

  showSolarDataModal() {
    // Create modal for solar data insights
    const modal = document.createElement('div');
    modal.id = 'helioshard-modal';
    modal.innerHTML = `
      <div style="
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        z-index: 10001;
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <div style="
          background: white;
          border-radius: 12px;
          padding: 24px;
          max-width: 500px;
          width: 90%;
          max-height: 80vh;
          overflow-y: auto;
        ">
          <div style="
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
          ">
            <h3 style="margin: 0; color: #1e293b;">🌞 HelioShard DePIN</h3>
            <button id="close-modal" style="
              background: none;
              border: none;
              font-size: 24px;
              cursor: pointer;
              color: #64748b;
            ">&times;</button>
          </div>
          
          <div style="margin-bottom: 20px;">
            <p style="color: #64748b; margin-bottom: 16px;">
              This page contains solar energy content. HelioShard can help you:
            </p>
            <ul style="color: #374151; margin-left: 20px;">
              <li>Collect solar energy data automatically</li>
              <li>Earn points for contributing to the DePIN network</li>
              <li>Track your solar production and rewards</li>
              <li>Join the renewable energy revolution</li>
            </ul>
          </div>
          
          <div style="
            background: #f8fafc;
            border-radius: 8px;
            padding: 16px;
            margin-bottom: 20px;
          ">
            <h4 style="margin: 0 0 12px 0; color: #1e293b;">Potential Data Found</h4>
            <div id="data-list" style="
              font-family: 'Monaco', 'Menlo', monospace;
              font-size: 12px;
              color: #64748b;
            ">Scanning...</div>
          </div>
          
          <div style="display: flex; gap: 12px;">
            <button id="open-extension" style="
              background: #10b981;
              color: white;
              border: none;
              padding: 12px 20px;
              border-radius: 6px;
              font-weight: 600;
              cursor: pointer;
              flex: 1;
            ">Open Extension</button>
            <button id="learn-more" style="
              background: white;
              color: #3b82f6;
              border: 1px solid #3b82f6;
              padding: 12px 20px;
              border-radius: 6px;
              font-weight: 600;
              cursor: pointer;
              flex: 1;
            ">Learn More</button>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listeners
    this.setupModalEvents(modal);
    
    // Populate data list
    this.populateDataList();
  }

  setupModalEvents(modal) {
    const closeBtn = modal.querySelector('#close-modal');
    const openExtensionBtn = modal.querySelector('#open-extension');
    const learnMoreBtn = modal.querySelector('#learn-more');
    
    closeBtn.addEventListener('click', () => {
      modal.remove();
    });
    
    openExtensionBtn.addEventListener('click', () => {
      // Open extension popup
      chrome.runtime.sendMessage({ action: 'openPopup' });
      modal.remove();
    });
    
    learnMoreBtn.addEventListener('click', () => {
      // Open HelioShard website
      window.open('https://helioshard.com', '_blank');
      modal.remove();
    });
    
    // Close on outside click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
  }

  async populateDataList() {
    const dataList = document.getElementById('data-list');
    if (!dataList) return;
    
    try {
      const result = await chrome.storage.local.get(`pageData_${window.location.hostname}`);
      const pageData = result[`pageData_${window.location.hostname}`];
      
      if (pageData && pageData.data.length > 0) {
        dataList.innerHTML = pageData.data.map(item => 
          `<div style="margin-bottom: 4px;">• ${item}</div>`
        ).join('');
      } else {
        dataList.innerHTML = 'No specific data detected';
      }
    } catch (error) {
      dataList.innerHTML = 'Error loading data';
    }
  }

  setupMessageListener() {
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.action === 'getPageData') {
        sendResponse({
          url: window.location.href,
          title: document.title,
          hasSolarContent: this.isActive,
          data: this.extractPotentialData()
        });
      }
    });
  }

  setupPageObserver() {
    // Watch for dynamic content changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          // Check if new content is relevant
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              const text = node.textContent || '';
              const hasSolarContent = this.solarKeywords.some(keyword => 
                text.toLowerCase().includes(keyword.toLowerCase())
              );
              
              if (hasSolarContent && !this.isActive) {
                this.activateSolarMode();
              }
            }
          });
        }
      });
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }
}

// Initialize content script
new HelioShardContentScript();

// Clean up on page unload
window.addEventListener('beforeunload', () => {
  const badge = document.getElementById('helioshard-badge');
  if (badge) badge.remove();
  
  const modal = document.getElementById('helioshard-modal');
  if (modal) modal.remove();
}); 