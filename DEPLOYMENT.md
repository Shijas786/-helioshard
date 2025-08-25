# 🚀 HelioShard dApp Deployment Guide

This guide will walk you through deploying the HelioShard dApp to Shardeum Unstablenet (Smart Contract Testnet).

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- MetaMask or compatible Web3 wallet
- Shardeum Unstablenet SHM tokens for gas fees
- Git repository cloned locally

## 🔧 Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
```bash
cp env.example .env
```

Edit `.env` file with your configuration:
```bash
# Shardeum Unstablenet RPC (Smart Contract Testnet)
SHARDEUM_RPC_URL=https://api-unstable.shardeum.org

# Your private key for deploying contracts
PRIVATE_KEY=your_private_key_here

# Optional: Custom RPC URL for local development
LOCAL_RPC_URL=http://127.0.0.1:8545
```

### 3. Get Testnet Tokens
Visit [Shardeum Faucet](https://faucet.shardeum.org/) to get testnet SHM tokens for gas fees.

## 🏗️ Smart Contract Deployment

### 1. Compile Contracts
```bash
npm run compile
```

### 2. Deploy to Shardeum Unstablenet
```bash
npm run deploy
```

This will deploy all contracts and save deployment information to `deployment-info.json`.

### 3. Verify Deployment
Check the deployment output and verify contracts on [Shardeum Explorer](https://explorer-unstable.shardeum.org/).

## 🧪 Testing

### 1. Test DePIN Simulation
```bash
# Simulate solar meter reading
node scripts/simulate-meter.js --owner 0x123... --energy 15

# With device registration
node scripts/simulate-meter.js --owner 0x123... --energy 25.5 --device solar-001 --location "San Francisco, CA"
```

### 2. Test Energy Trading
```bash
# Create energy listing
node scripts/create-deal.js --action create --energy 50 --price 2

# Buy energy
node scripts/create-deal.js --action buy --listing 0 --energy 25

# List active listings
node scripts/create-deal.js --action list
```

### 3. Test Deal Management
```bash
# Complete deal (seller)
node scripts/redeem-points.js --action complete --deal 0

# Cancel deal (buyer)
node scripts/redeem-points.js --action cancel --deal 1

# Mint NFT receipt
node scripts/redeem-points.js --action mint --deal 0
```

## 🌐 Frontend Deployment

### 1. Build for Production
```bash
npm run build
```

### 2. Start Production Server
```bash
npm start
```

### 3. Deploy to Vercel (Optional)
```bash
npm install -g vercel
vercel
```

## 🔍 Verification

### 1. Contract Verification
```bash
# Verify on Shardeum Explorer (if supported)
npx hardhat verify --network shardeumUnstablenet <contract-address>
```

### 2. Test All Functions
- ✅ Wallet connection
- ✅ Points minting
- ✅ Energy listings
- ✅ Deal creation
- ✅ NFT minting

## 🐛 Troubleshooting

### Common Issues

#### 1. Insufficient Gas
```bash
Error: insufficient funds for gas
```
**Solution**: Get more SHM tokens from the faucet.

#### 2. Network Connection Issues
```bash
Error: network error
```
**Solution**: Check RPC URL and network configuration.

#### 3. Contract Deployment Failures
```bash
Error: contract creation failed
```
**Solution**: Verify private key and gas settings.

### Debug Commands
```bash
# Check network status
npx hardhat console --network shardeumUnstablenet

# Verify contract bytecode
npx hardhat run scripts/verify-deployment.js --network shardeumUnstablenet

# Check contract state
npx hardhat console --network shardeumUnstablenet
```

## 📊 Monitoring

### 1. Contract Events
Monitor contract events for:
- Points minting
- Energy listings
- Deal creation/completion
- NFT minting

### 2. Network Statistics
- Gas usage
- Transaction success rates
- Contract interactions

### 3. User Activity
- Active users
- Points distribution
- Energy trading volume

## 🔄 Updates

### 1. Contract Upgrades
```bash
# Deploy new contracts
npm run deploy

# Update frontend configuration
# Update deployment-info.json references
```

### 2. Frontend Updates
```bash
# Pull latest changes
git pull origin main

# Install new dependencies
npm install

# Rebuild and restart
npm run build
npm start
```

## 🚀 Next Steps

### 1. Mainnet Preparation
- Audit smart contracts
- Token launch preparation
- Community building
- Marketing strategy

### 2. Feature Development
- Advanced analytics
- Mobile app
- API development
- Integration partnerships

### 3. Community Engagement
- Documentation updates
- User feedback collection
- Bug bounty programs
- Developer workshops

## 📞 Support

- **GitHub Issues**: [Repository Issues]
- **Documentation**: [Project Wiki]
- **Community**: [Discord Server]
- **Email**: [Contact Email]

---

**Happy Deploying! 🌞⚡** 