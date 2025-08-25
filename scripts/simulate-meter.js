#!/usr/bin/env node

const { ethers } = require("hardhat");
require("dotenv").config();

/**
 * HelioShard DePIN Meter Simulation Script
 * Simulates rooftop solar meters reporting energy and minting points
 * 
 * Usage: node scripts/simulate-meter.js --owner 0xabc --energy 15
 *        node scripts/simulate-meter.js --device solar-panel-001 --energy 25.5
 */

async function main() {
    // Parse command line arguments
    const args = process.argv.slice(2);
    let ownerAddress, energy, deviceId, location;
    
    for (let i = 0; i < args.length; i += 2) {
        switch (args[i]) {
            case "--owner":
                ownerAddress = args[i + 1];
                break;
            case "--energy":
                energy = parseFloat(args[i + 1]);
                break;
            case "--device":
                deviceId = args[i + 1];
                break;
            case "--location":
                location = args[i + 1];
                break;
            case "--help":
                console.log(`
🌞 HelioShard DePIN Meter Simulation

Usage: node scripts/simulate-meter.js [options]

Options:
  --owner <address>    Wallet address to mint points for
  --energy <kWh>       Energy reading in kilowatt-hours
  --device <id>        Device identifier (optional)
  --location <place>   Geographic location (optional)
  --help              Show this help message

Examples:
  node scripts/simulate-meter.js --owner 0x123... --energy 15
  node scripts/simulate-meter.js --owner 0x456... --energy 25.5 --device solar-001 --location "San Francisco, CA"
                `);
                process.exit(0);
        }
    }
    
    // Validate required parameters
    if (!ownerAddress || !energy) {
        console.error("❌ Error: --owner and --energy are required parameters");
        console.log("💡 Use --help for usage information");
        process.exit(1);
    }
    
    if (energy <= 0 || energy > 1000) {
        console.error("❌ Error: Energy must be between 0.1 and 1000 kWh");
        process.exit(1);
    }
    
    // Validate address format
    if (!ethers.utils.isAddress(ownerAddress)) {
        console.error("❌ Error: Invalid Ethereum address format");
        process.exit(1);
    }
    
    console.log("🌞 HelioShard DePIN Meter Simulation");
    console.log("=====================================");
    console.log(`📱 Owner: ${ownerAddress}`);
    console.log(`⚡ Energy: ${energy} kWh`);
    console.log(`🔋 Points to mint: ${energy} (1 kWh = 1 Point)`);
    if (deviceId) console.log(`📱 Device ID: ${deviceId}`);
    if (location) console.log(`📍 Location: ${location}`);
    console.log("");
    
    try {
        // Connect to network
        const provider = new ethers.providers.JsonRpcProvider(process.env.SHARDEUM_RPC_URL || "https://api-unstable.shardeum.org");
        
        // Load deployment info
        let deploymentInfo;
        try {
            deploymentInfo = require("../deployment-info.json");
        } catch (error) {
            console.error("❌ Error: deployment-info.json not found. Please deploy contracts first.");
            process.exit(1);
        }
        
        // Load contracts
        const pointsContract = new ethers.Contract(
            deploymentInfo.contracts.Points,
            require("../artifacts/contracts/Points.sol/Points.json").abi,
            provider
        );
        
        const deviceRegistryContract = new ethers.Contract(
            deploymentInfo.contracts.DeviceRegistry,
            require("../artifacts/contracts/DeviceRegistry.sol/DeviceRegistry.json").abi,
            provider
        );
        
        // Check if we have a private key for signing
        if (!process.env.PRIVATE_KEY) {
            console.error("❌ Error: PRIVATE_KEY environment variable not set");
            console.log("💡 Set your private key in .env file to simulate meter readings");
            process.exit(1);
        }
        
        const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
        console.log(`🔑 Using wallet: ${wallet.address}`);
        
        // Check if owner matches wallet
        if (wallet.address.toLowerCase() !== ownerAddress.toLowerCase()) {
            console.log("⚠️  Warning: Wallet address doesn't match owner address");
            console.log("   This will still work but points will be minted to the wallet owner");
        }
        
        // Connect contracts with signer
        const pointsWithSigner = pointsContract.connect(wallet);
        const deviceRegistryWithSigner = deviceRegistryContract.connect(wallet);
        
        console.log("\n📊 Checking current state...");
        
        // Get current points balance
        const currentBalance = await pointsContract.getPointsBalance(ownerAddress);
        console.log(`💰 Current points balance: ${ethers.utils.formatEther(currentBalance)}`);
        
        // Get total energy reported
        const totalEnergy = await pointsContract.getUserTotalEnergy(ownerAddress);
        console.log(`⚡ Total energy reported: ${ethers.utils.formatEther(totalEnergy)} kWh`);
        
        // If device ID provided, register device first
        if (deviceId) {
            console.log(`\n📱 Registering device: ${deviceId}`);
            try {
                const locationStr = location || "Unknown Location";
                const registerTx = await deviceRegistryWithSigner.registerDevice(deviceId, locationStr);
                console.log("⏳ Waiting for device registration...");
                await registerTx.wait();
                console.log("✅ Device registered successfully!");
            } catch (error) {
                if (error.message.includes("already exists")) {
                    console.log("ℹ️  Device already registered");
                } else {
                    console.error("❌ Error registering device:", error.message);
                    process.exit(1);
                }
            }
        }
        
        // Simulate energy reading and mint points
        console.log(`\n⚡ Simulating energy reading: ${energy} kWh`);
        console.log("🔐 Creating signed message...");
        
        // Create a signed message simulating device signature
        const timestamp = Math.floor(Date.now() / 1000);
        const message = ethers.utils.solidityKeccak256(
            ["string", "uint256", "uint256"],
            [deviceId || "default-device", energy * 1e18, timestamp]
        );
        const signature = await wallet.signMessage(ethers.utils.arrayify(message));
        
        // Submit energy reading to device registry
        if (deviceId) {
            try {
                const readingTx = await deviceRegistryWithSigner.submitEnergyReading(
                    deviceId,
                    energy * 1e18, // Convert to wei
                    timestamp,
                    signature
                );
                console.log("⏳ Submitting energy reading to device registry...");
                await readingTx.wait();
                console.log("✅ Energy reading submitted to device registry!");
            } catch (error) {
                console.log("⚠️  Warning: Could not submit to device registry:", error.message);
                console.log("   Continuing with points minting...");
            }
        }
        
        // Mint points for energy
        console.log("⏳ Minting points for energy...");
        const mintTx = await pointsWithSigner.mintPointsForEnergy(ownerAddress, energy * 1e18);
        await mintTx.wait();
        console.log("✅ Points minted successfully!");
        
        // Get updated state
        console.log("\n📊 Updated state:");
        const newBalance = await pointsContract.getPointsBalance(ownerAddress);
        const newTotalEnergy = await pointsContract.getUserTotalEnergy(ownerAddress);
        
        console.log(`💰 New points balance: ${ethers.utils.formatEther(newBalance)}`);
        console.log(`⚡ New total energy: ${ethers.utils.formatEther(newTotalEnergy)} kWh`);
        console.log(`🎯 Points earned this session: ${energy}`);
        
        // Get global stats
        const [totalPoints, totalEnergyGlobal] = await pointsContract.getGlobalStats();
        console.log(`\n🌍 Global Statistics:`);
        console.log(`📊 Total points minted: ${ethers.utils.formatEther(totalPoints)}`);
        console.log(`⚡ Total energy reported: ${ethers.utils.formatEther(totalEnergyGlobal)} kWh`);
        
        console.log("\n🎉 DePIN simulation completed successfully!");
        console.log("💡 Points can now be used in the HelioShard marketplace");
        
    } catch (error) {
        console.error("❌ Simulation failed:", error.message);
        if (error.message.includes("insufficient funds")) {
            console.log("💡 Make sure your wallet has enough SHM for gas fees");
        }
        process.exit(1);
    }
}

// Handle unhandled promise rejections
process.on("unhandledRejection", (error) => {
    console.error("❌ Unhandled promise rejection:", error);
    process.exit(1);
});

main(); 