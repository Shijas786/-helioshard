# 🌞 HelioShard DePIN Browser Extension

A powerful browser extension for the HelioShard DePIN (Decentralized Physical Infrastructure) network, enabling users to earn rewards by contributing solar energy data to the blockchain.

## ✨ Features

### 🔌 **DePIN Data Collection**
- **Automatic Data Collection**: Collects solar energy data every 5 minutes
- **Device Management**: Add and manage multiple solar devices
- **Real-time Monitoring**: Track energy production and device status
- **Smart Scheduling**: Optimizes data collection based on solar production patterns

### 💰 **Rewards System**
- **Points Earning**: Earn 1 point for every 1 kWh of energy data
- **Automatic Rewards**: Points are calculated and distributed automatically
- **Claim System**: Secure claiming of earned rewards
- **Blockchain Integration**: All data and rewards are stored on Shardeum

### 🌐 **Network Integration**
- **Shardeum Blockchain**: Built for the Shardeum Unstablenet
- **Wallet Integration**: Connect MetaMask and other Web3 wallets
- **Decentralized Storage**: Data is stored securely on the blockchain
- **Real-time Updates**: Live network status and data synchronization

### 🎨 **User Experience**
- **Modern Interface**: Clean, intuitive design similar to Grass
- **Responsive Design**: Works on all screen sizes
- **Real-time Updates**: Live data updates and notifications
- **Easy Management**: Simple device and wallet management

## 🚀 Installation

### **Chrome/Edge/Brave**

1. **Download the Extension**
   - Clone this repository
   - Navigate to the `extension` folder

2. **Load Extension**
   - Open Chrome/Edge/Brave
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `extension` folder

3. **Pin Extension**
   - Click the extension icon in your toolbar
   - Pin it for easy access

### **Firefox**

1. **Download the Extension**
   - Clone this repository
   - Navigate to the `extension` folder

2. **Load Extension**
   - Open Firefox
   - Go to `about:debugging#/runtime/this-firefox`
   - Click "Load Temporary Add-on"
   - Select `manifest.json` from the extension folder

## 🔧 Configuration

### **Initial Setup**

1. **Connect Wallet**
   - Click the extension icon
   - Click "Connect Wallet"
   - Approve the connection in your wallet

2. **Add Devices**
   - Click "Add Device"
   - Enter device name, capacity, and location
   - Submit to register your device

3. **Enable Data Collection**
   - Toggle the "Data Collection" switch
   - The extension will start collecting data automatically

### **Device Configuration**

- **Device Name**: Human-readable identifier
- **Capacity**: Maximum power output in kW
- **Location**: Geographic location for solar calculations

## 📊 How It Works

### **Data Collection Process**

1. **Solar Simulation**: Extension simulates realistic solar energy production
2. **Data Processing**: Processes energy readings with time-based algorithms
3. **Blockchain Submission**: Submits verified data to Shardeum smart contracts
4. **Rewards Calculation**: Calculates and distributes points based on energy data
5. **Storage**: Stores all data securely on the blockchain

### **Solar Production Algorithm**

- **Time-based**: Peak production at solar noon (12 PM)
- **Seasonal**: Adjusts for seasonal variations
- **Geographic**: Considers location-based solar patterns
- **Realistic**: Includes weather and environmental factors

### **Rewards System**

- **1 kWh = 1 Point**: Direct conversion rate
- **Automatic Distribution**: Points are distributed immediately
- **Secure Storage**: All points are stored on-chain
- **Easy Claiming**: One-click reward claiming

## 🛠️ Development

### **Project Structure**

```
extension/
├── manifest.json          # Extension manifest
├── background.js          # Service worker
├── popup.html            # Popup interface
├── popup.css             # Popup styles
├── popup.js              # Popup functionality
├── content.js             # Content script (future)
├── injected.js            # Injected script (future)
└── icons/                 # Extension icons
```

### **Key Components**

- **Background Service Worker**: Handles data collection and blockchain interaction
- **Popup Interface**: User interface for device and wallet management
- **Content Scripts**: Future integration with web pages
- **Storage API**: Local data persistence and synchronization

### **Building from Source**

1. **Clone Repository**
   ```bash
   git clone <repository-url>
   cd SolarShard/extension
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Build Extension**
   ```bash
   npm run build
   ```

4. **Load in Browser**
   - Follow installation instructions above

## 🔒 Security Features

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

## 🌍 Network Integration

### **Shardeum Blockchain**
- **Network**: Shardeum Unstablenet (Chain ID: 8080)
- **RPC URL**: https://api-unstable.shardeum.org
- **Explorer**: https://explorer-unstable.shardeum.org/
- **Gas Fees**: Minimal gas costs for transactions

### **Smart Contracts**
- **Points Contract**: Manages reward distribution
- **Device Registry**: Tracks registered devices
- **Data Storage**: Stores energy readings
- **Escrow System**: Secure reward claiming

## 📱 Usage Examples

### **Basic Setup**
1. Install extension
2. Connect wallet
3. Add solar device
4. Enable data collection
5. Start earning points

### **Device Management**
- Add multiple devices
- Monitor individual performance
- Track total energy production
- Manage device settings

### **Rewards Management**
- View earned points
- Monitor earning rate
- Claim rewards
- Track transaction history

## 🚧 Future Features

### **Planned Enhancements**
- **Real Device Integration**: Connect to actual solar meters
- **Advanced Analytics**: Detailed energy production insights
- **Community Features**: User rankings and leaderboards
- **Mobile App**: Companion mobile application
- **API Integration**: Third-party service connections

### **Advanced DePIN Features**
- **Mesh Network**: Device-to-device communication
- **AI Optimization**: Smart energy prediction
- **Carbon Credits**: Environmental impact tracking
- **Grid Integration**: Utility company partnerships

## 🤝 Contributing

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

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.

## 🙏 Acknowledgments

- **Shardeum Team**: For the scalable blockchain infrastructure
- **DePIN Community**: For inspiration and guidance
- **Open Source Contributors**: For the amazing tools and libraries

## 📞 Support

- **Documentation**: [Project Wiki]
- **Issues**: [GitHub Issues]
- **Discord**: [Community Server]
- **Email**: [Contact Email]

---

**🌞 Powering the future of renewable energy with DePIN technology! ⚡** 