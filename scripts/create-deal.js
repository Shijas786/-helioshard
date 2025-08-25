#!/usr/bin/env node

const { ethers } = require("hardhat");
require("dotenv").config();

/**
 * HelioShard Deal Creation Script
 * Demonstrates creating energy listings and purchasing energy with points
 */

async function main() {
    console.log("🔋 HelioShard Deal Creation Script");
    console.log("==================================");
    
    // Parse command line arguments
    const args = process.argv.slice(2);
    let action, energy, price, listingId;
    
    for (let i = 0; i < args.length; i += 2) {
        switch (args[i]) {
            case "--action":
                action = args[i + 1];
                break;
            case "--energy":
                energy = parseFloat(args[i + 1]);
                break;
            case "--price":
                price = parseFloat(args[i + 1]);
                break;
            case "--listing":
                listingId = parseInt(args[i + 1]);
                break;
            case "--help":
                console.log(`
🔋 HelioShard Deal Creation Script

Usage: node scripts/create-deal.js [options]

Actions:
  create    Create a new energy listing
  buy       Purchase energy from a listing
  list      List all active listings
  info      Get listing information

Examples:
  node scripts/create-deal.js --action create --energy 50 --price 2
  node scripts/create-deal.js --action buy --listing 0 --energy 25
                `);
                process.exit(0);
        }
    }
    
    if (!action) {
        console.error("❌ Error: --action is required");
        process.exit(1);
    }
    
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
        const escrowContract = new ethers.Contract(
            deploymentInfo.contracts.Escrow,
            require("../artifacts/contracts/Escrow.sol/Escrow.json").abi,
            provider
        );
        
        const pointsContract = new ethers.Contract(
            deploymentInfo.contracts.Points,
            require("../artifacts/contracts/Points.sol/Points.json").abi,
            provider
        );
        
        if (!process.env.PRIVATE_KEY) {
            console.error("❌ Error: PRIVATE_KEY environment variable not set");
            process.exit(1);
        }
        
        const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
        console.log(`🔑 Using wallet: ${wallet.address}`);
        
        const escrowWithSigner = escrowContract.connect(wallet);
        const pointsWithSigner = pointsContract.connect(wallet);
        
        const pointsBalance = await pointsContract.getPointsBalance(wallet.address);
        console.log(`💰 Current points balance: ${ethers.utils.formatEther(pointsBalance)}`);
        
        switch (action) {
            case "create":
                if (!energy || !price) {
                    console.error("❌ Error: --energy and --price are required for create action");
                    process.exit(1);
                }
                await createListing(escrowWithSigner, energy, price, pointsBalance);
                break;
                
            case "buy":
                if (listingId === undefined || !energy) {
                    console.error("❌ Error: --listing and --energy are required for buy action");
                    process.exit(1);
                }
                await buyEnergy(escrowWithSigner, listingId, energy, pointsBalance);
                break;
                
            case "list":
                await listAllListings(escrowContract);
                break;
                
            case "info":
                if (listingId === undefined) {
                    console.error("❌ Error: --listing is required for info action");
                    process.exit(1);
                }
                await getListingInfo(escrowContract, listingId);
                break;
                
            default:
                console.error(`❌ Error: Unknown action '${action}'`);
                process.exit(1);
        }
        
    } catch (error) {
        console.error("❌ Script failed:", error.message);
        process.exit(1);
    }
}

async function createListing(escrowContract, energy, price, pointsBalance) {
    console.log(`\n📝 Creating energy listing...`);
    console.log(`⚡ Energy: ${energy} kWh`);
    console.log(`💰 Price: ${price} points/kWh`);
    console.log(`💵 Total cost: ${energy * price} points`);
    
    if (pointsBalance < energy * price * 1e18) {
        console.error("❌ Error: Insufficient points to cover listing");
        process.exit(1);
    }
    
    try {
        const tx = await escrowContract.createListing(
            energy * 1e18,
            price * 1e18
        );
        
        console.log("⏳ Creating listing...");
        const receipt = await tx.wait();
        
        const event = receipt.events?.find(e => e.event === "ListingCreated");
        if (event) {
            const listingId = event.args.listingId;
            console.log(`✅ Listing created successfully!`);
            console.log(`📋 Listing ID: ${listingId}`);
        }
        
    } catch (error) {
        console.error("❌ Error creating listing:", error.message);
        process.exit(1);
    }
}

async function buyEnergy(escrowContract, listingId, energy, pointsBalance) {
    console.log(`\n🛒 Purchasing energy...`);
    console.log(`📋 Listing ID: ${listingId}`);
    console.log(`⚡ Energy: ${energy} kWh`);
    
    try {
        const listing = await escrowContract.getListing(listingId);
        const totalCost = energy * Number(listing.pointsPrice) / 1e18;
        
        console.log(`💰 Price per kWh: ${Number(listing.pointsPrice) / 1e18} points`);
        console.log(`💵 Total cost: ${totalCost} points`);
        
        if (pointsBalance < totalCost * 1e18) {
            console.error("❌ Error: Insufficient points to purchase energy");
            process.exit(1);
        }
        
        const tx = await escrowContract.purchaseEnergy(listingId, energy * 1e18);
        console.log("⏳ Purchasing energy...");
        const receipt = await tx.wait();
        
        const event = receipt.events?.find(e => e.event === "DealCreated");
        if (event) {
            const dealId = event.args.dealId;
            console.log(`✅ Energy purchased successfully!`);
            console.log(`📋 Deal ID: ${dealId}`);
        }
        
    } catch (error) {
        console.error("❌ Error purchasing energy:", error.message);
        process.exit(1);
    }
}

async function listAllListings(escrowContract) {
    console.log(`\n📋 Active Energy Listings`);
    console.log(`===========================`);
    
    try {
        const activeCount = await escrowContract.getActiveListingsCount();
        console.log(`Total active listings: ${activeCount}`);
        
        if (activeCount === 0) {
            console.log("No active listings found");
            return;
        }
        
        for (let i = 0; i < Math.min(activeCount, 10); i++) {
            try {
                const listing = await escrowContract.getListing(i);
                if (listing.active && listing.expiryTime > Math.floor(Date.now() / 1000)) {
                    console.log(`\n📋 Listing #${i}:`);
                    console.log(`👤 Seller: ${listing.seller}`);
                    console.log(`⚡ Energy: ${Number(listing.energy) / 1e18} kWh`);
                    console.log(`💰 Price: ${Number(listing.pointsPrice) / 1e18} points/kWh`);
                    console.log(`📦 Available: ${(Number(listing.energy) - Number(listing.totalSold)) / 1e18} kWh`);
                }
            } catch (error) {
                continue;
            }
        }
        
    } catch (error) {
        console.error("❌ Error listing listings:", error.message);
    }
}

async function getListingInfo(escrowContract, listingId) {
    console.log(`\n📋 Listing Information`);
    console.log(`=======================`);
    console.log(`Listing ID: ${listingId}`);
    
    try {
        const listing = await escrowContract.getListing(listingId);
        
        console.log(`👤 Seller: ${listing.seller}`);
        console.log(`⚡ Total Energy: ${Number(listing.energy) / 1e18} kWh`);
        console.log(`💰 Price: ${Number(listing.pointsPrice) / 1e18} points/kWh`);
        console.log(`📦 Available: ${(Number(listing.energy) - Number(listing.totalSold)) / 1e18} kWh`);
        console.log(`✅ Active: ${listing.active ? "Yes" : "No"}`);
        
    } catch (error) {
        console.error("❌ Error getting listing info:", error.message);
        process.exit(1);
    }
}

process.on("unhandledRejection", (error) => {
    console.error("❌ Unhandled promise rejection:", error);
    process.exit(1);
});

main(); 