# 🌞 HelioShard - Web3 DePIN Browser Extension + Website System

A revolutionary **Web3 browser extension + website system** for DePIN (Decentralized Physical Infrastructure) solar energy data collection and rewards, built on Shardeum blockchain. Similar to [Grass](https://app.grass.io/), HelioShard combines a browser extension for data collection with a web dashboard for management and analytics.

## 🏗️ **Architecture Overview**

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Website      │    │  Browser        │    │  Shardeum      │
│   (Dashboard)  │◄──►│  Extension      │◄──►│  Blockchain    │
│                │    │  (Data Collection)│    │                │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

### **1. Website (HelioShard.com)**
- **Authentication Portal**: Wallet connection and user management
- **Dashboard Interface**: Clean, modern UI similar to Grass
- **Extension Download**: Easy installation and setup
- **Analytics & Reports**: Energy production insights and rewards tracking

### **2. Browser Extension**
- **DePIN Data Collection**: Automatic solar energy data gathering
- **Device Management**: Add and monitor solar devices
- **Real-time Processing**: Live data collection and blockchain submission
- **Rewards System**: Points earning and claiming

### **3. Smart Contracts (Shardeum)**
- **Points System**: Reward distribution and management
- **Device Registry**: On-chain device tracking
- **Data Storage**: Immutable energy data storage
- **Escrow System**: Secure reward claiming

## ✨ **Key Features**

### 🔌 **DePIN (Decentralized Physical Infrastructure)**
- **Automatic Data Collection**: Collects solar energy data every 5 minutes
- **Device Simulation**: Realistic solar production algorithms
- **Geographic Optimization**: Location-based solar calculations
- **Real-time Monitoring**: Live device status and performance tracking

### 💰 **Rewards & Points System**
- **1 kWh = 1 Point**: Direct energy-to-points conversion
- **Automatic Distribution**: Points calculated and distributed in real-time
- **Secure Claiming**: One-click reward claiming with escrow protection
- **Leaderboard System**: Gamified competition for top contributors

### 🌐 **Web3 Integration**
- **Wallet Connection**: MetaMask, Coinbase Wallet, and more
- **Shardeum Network**: Built for Shardeum Unstablenet (Chain ID: 8080)
- **Smart Contracts**: Automated reward distribution and data verification
- **Decentralized Storage**: All data stored securely on blockchain

### 🎨 **User Experience**
- **Grass-like Interface**: Clean, intuitive design inspired by Grass
- **Responsive Design**: Works seamlessly on all devices
- **Real-time Updates**: Live data synchronization and notifications
- **Easy Management**: Simple device and wallet management

## 🚀 **Quick Start**

### **1. Install Browser Extension**

#### **Chrome/Edge/Brave**
```bash
# Clone repository
git clone <repository-url>
cd SolarShard/extension

# Load extension
# 1. Open chrome://extensions/
# 2. Enable "Developer mode"
# 3. Click "Load unpacked"
# 4. Select the extension folder
```

#### **Firefox**
```bash
# 1. Open about:debugging#/runtime/this-firefox
# 2. Click "Load Temporary Add-on"
# 3. Select manifest.json from extension folder
```

### **2. Access Web Dashboard**
```bash
# Start the website
npm run dev

# Open http://localhost:3000
# Connect wallet and start earning!
```

### **3. Configure Devices**
1. **Connect Wallet**: Link your Web3 wallet
2. **Add Solar Device**: Configure capacity and location
3. **Enable Collection**: Toggle data collection on
4. **Start Earning**: Collect points automatically

## 🛠️ **Technology Stack**

### **Frontend (Website)**
- **Next.js 14**: Modern React framework
- **Tailwind CSS**: Utility-first styling
- **Wagmi + Viem**: Web3 integration
- **TypeScript**: Type-safe development

### **Browser Extension**
- **Manifest V3**: Latest Chrome extension standard
- **Service Workers**: Background data processing
- **Chrome APIs**: Storage, messaging, and permissions
- **Modern JavaScript**: ES6+ features and async/await

### **Blockchain (Shardeum)**
- **Solidity**: Smart contract development
- **Hardhat**: Development and testing framework
- **Ethers.js**: Blockchain interaction
- **Shardeum Unstablenet**: Scalable testnet

## 📊 **How It Works**

### **Data Collection Flow**
```
Solar Device → Extension → Processing → Blockchain → Rewards
     ↓              ↓          ↓           ↓         ↓
   Energy      Data      Verification   Storage   Points
   Reading   Collection    & Signing    (IPFS)   Distribution
```

### **Solar Production Algorithm**
- **Time-based**: Peak production at solar noon (12 PM)
- **Seasonal**: Adjusts for seasonal variations
- **Geographic**: Considers location-based solar patterns
- **Realistic**: Includes weather and environmental factors

### **Rewards Distribution**
1. **Data Collection**: Extension collects energy readings
2. **Verification**: Data is verified and signed
3. **Blockchain Submission**: Data submitted to Shardeum
4. **Points Calculation**: 1 kWh = 1 Point
5. **Distribution**: Points distributed immediately
6. **Storage**: All data stored immutably on blockchain

## 🔧 **Development Setup**

### **Prerequisites**
- Node.js 18+
- npm or yarn
- Chrome/Firefox browser
- MetaMask or compatible wallet
- Shardeum Unstablenet SHM tokens

### **Installation**
```bash
# Clone repository
git clone <repository-url>
cd SolarShard

# Install dependencies
npm install

# Compile smart contracts
npm run compile

# Deploy to Shardeum Unstablenet
npm run deploy

# Start development server
npm run dev
```

### **Environment Variables**
```bash
# Create .env file
cp env.example .env

# Configure your settings
SHARDEUM_RPC_URL=https://api-unstable.shardeum.org
PRIVATE_KEY=your_private_key_here
```

## 🌍 **Network Configuration**

### **Shardeum Unstablenet**
- **Chain ID**: 8080
- **Network**: Shardeum Unstablenet (Smart Contract Testnet)
- **RPC URL**: https://api-unstable.shardeum.org
- **Explorer**: https://explorer-unstable.shardeum.org/
- **Currency**: SHM (Shardeum)

### **Smart Contract Addresses**
After deployment, contract addresses will be saved to `deployment-info.json`:
- **Points Contract**: Manages reward distribution
- **Device Registry**: Tracks registered devices
- **Data Storage**: Stores energy readings
- **Escrow System**: Secure reward claiming

## 📱 **Usage Examples**

### **Basic Extension Usage**
```javascript
// Connect wallet
await chrome.runtime.sendMessage({ action: 'connectWallet', address: '0x...' });

// Add device
await chrome.runtime.sendMessage({
  action: 'addDevice',
  device: { name: 'Rooftop Solar', capacity: 5, location: 'San Francisco' }
});

// Enable data collection
await chrome.runtime.sendMessage({ action: 'toggleDataCollection' });

// Claim rewards
await chrome.runtime.sendMessage({ action: 'claimRewards' });
```

### **Website Integration**
```typescript
// Connect wallet
const { connect, connectors } = useConnect();
const { address, isConnected } = useAccount();

// View dashboard
if (isConnected) {
  // Show user dashboard with stats
  // Points, devices, energy production
}
```

## 🚧 **Development Roadmap**

### **Phase 1: Core Extension (Current)**
- ✅ Basic extension structure
- ✅ Data collection simulation
- ✅ Points system
- ✅ Device management
- ✅ Wallet integration

### **Phase 2: Enhanced Features**
- 🔄 Real device integration
- 🔄 Advanced analytics
- 🔄 Community features
- 🔄 Mobile companion app

### **Phase 3: Advanced DePIN**
- 🔄 Mesh network communication
- 🔄 AI-powered optimization
- 🔄 Carbon credit tracking
- 🔄 Grid integration partnerships

## 🤝 **Contributing**

We welcome contributions! Please see our contributing guidelines:

1. **Fork the repository**
2. **Create a feature branch**
3. **Make your changes**
4. **Submit a pull request**

### **Development Guidelines**
- Follow existing code style
- Add tests for new features
- Update documentation
- Ensure security best practices

## 🔒 **Security Features**

### **Data Privacy**
- **Local Processing**: All data processing happens locally
- **Encrypted Storage**: Sensitive data is encrypted
- **Permission Control**: Minimal required permissions
- **No Tracking**: No user behavior tracking

### **Blockchain Security**
- **Smart Contract Verification**: All transactions are verified
- **Wallet Integration**: Secure wallet connection
- **Data Integrity**: Immutable data storage on blockchain
- **Audit Trail**: Complete transaction history

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 **Acknowledgments**

- **Grass Team**: For inspiration in DePIN architecture
- **Shardeum Team**: For scalable blockchain infrastructure
- **DePIN Community**: For guidance and best practices
- **Open Source Contributors**: For amazing tools and libraries

## 📞 **Support**

- **Documentation**: [Project Wiki]
- **Issues**: [GitHub Issues]
- **Discord**: [Community Server]
- **Email**: [Contact Email]

---

**🌞 Powering the future of renewable energy with DePIN technology! ⚡**

*Built with ❤️ for the Shardeum ecosystem* 