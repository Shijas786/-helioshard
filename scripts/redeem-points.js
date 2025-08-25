#!/usr/bin/env node

const { ethers } = require("hardhat");
require("dotenv").config();

/**
 * HelioShard Points Redemption Script
 * Completes energy deals and mints NFT receipts
 */

async function main() {
    console.log("🎁 HelioShard Points Redemption Script");
    console.log("=====================================");
    
    // Parse command line arguments
    const args = process.argv.slice(2);
    let action, dealId, listingId;
    
    for (let i = 0; i < args.length; i += 2) {
        switch (args[i]) {
            case "--action":
                action = args[i + 1];
                break;
            case "--deal":
                dealId = parseInt(args[i + 1]);
                break;
            case "--listing":
                listingId = parseInt(args[i + 1]);
                break;
            case "--help":
                console.log(`
🎁 HelioShard Points Redemption Script

Usage: node scripts/redeem-points.js [options]

Actions:
  complete    Complete a deal (seller confirms energy delivery)
  cancel      Cancel a deal (buyer cancels if no delivery)
  list        List user's active deals
  info        Get deal information
  mint        Mint NFT receipt for completed deal

Examples:
  node scripts/redeem-points.js --action complete --deal 0
  node scripts/redeem-points.js --action cancel --deal 1
  node scripts/redeem-points.js --action list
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
        
        const receiptNFTContract = new ethers.Contract(
            deploymentInfo.contracts.ReceiptNFT,
            require("../artifacts/contracts/ReceiptNFT.sol/ReceiptNFT.json").abi,
            provider
        );
        
        if (!process.env.PRIVATE_KEY) {
            console.error("❌ Error: PRIVATE_KEY environment variable not set");
            process.exit(1);
        }
        
        const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
        console.log(`🔑 Using wallet: ${wallet.address}`);
        
        const escrowWithSigner = escrowContract.connect(wallet);
        const receiptNFTWithSigner = receiptNFTContract.connect(wallet);
        
        switch (action) {
            case "complete":
                if (dealId === undefined) {
                    console.error("❌ Error: --deal is required for complete action");
                    process.exit(1);
                }
                await completeDeal(escrowWithSigner, dealId);
                break;
                
            case "cancel":
                if (dealId === undefined) {
                    console.error("❌ Error: --deal is required for cancel action");
                    process.exit(1);
                }
                await cancelDeal(escrowWithSigner, dealId);
                break;
                
            case "list":
                await listUserDeals(escrowContract, wallet.address);
                break;
                
            case "info":
                if (dealId === undefined) {
                    console.error("❌ Error: --deal is required for info action");
                    process.exit(1);
                }
                await getDealInfo(escrowContract, dealId);
                break;
                
            case "mint":
                if (dealId === undefined) {
                    console.error("❌ Error: --deal is required for mint action");
                    process.exit(1);
                }
                await mintReceipt(receiptNFTWithSigner, escrowContract, dealId);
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

async function completeDeal(escrowContract, dealId) {
    console.log(`\n✅ Completing deal...`);
    console.log(`📋 Deal ID: ${dealId}`);
    
    try {
        const deal = await escrowContract.getDeal(dealId);
        console.log(`👤 Buyer: ${deal.buyer}`);
        console.log(`👤 Seller: ${deal.seller}`);
        console.log(`⚡ Energy: ${Number(deal.energy) / 1e18} kWh`);
        console.log(`💰 Points: ${Number(deal.pointsAmount) / 1e18}`);
        
        if (deal.completed) {
            console.log("ℹ️  Deal is already completed");
            return;
        }
        
        if (deal.cancelled) {
            console.log("ℹ️  Deal is cancelled");
            return;
        }
        
        const tx = await escrowContract.completeDeal(dealId);
        console.log("⏳ Completing deal...");
        const receipt = await tx.wait();
        
        console.log("✅ Deal completed successfully!");
        console.log("💡 Points transferred to seller");
        console.log("🎨 NFT receipt can now be minted");
        
    } catch (error) {
        console.error("❌ Error completing deal:", error.message);
        process.exit(1);
    }
}

async function cancelDeal(escrowContract, dealId) {
    console.log(`\n❌ Cancelling deal...`);
    console.log(`📋 Deal ID: ${dealId}`);
    
    try {
        const deal = await escrowContract.getDeal(dealId);
        console.log(`👤 Buyer: ${deal.buyer}`);
        console.log(`👤 Seller: ${deal.seller}`);
        console.log(`⚡ Energy: ${Number(deal.energy) / 1e18} kWh`);
        console.log(`💰 Points: ${Number(deal.pointsAmount) / 1e18}`);
        
        if (deal.completed) {
            console.log("ℹ️  Deal is already completed");
            return;
        }
        
        if (deal.cancelled) {
            console.log("ℹ️  Deal is already cancelled");
            return;
        }
        
        const tx = await escrowContract.cancelDeal(dealId);
        console.log("⏳ Cancelling deal...");
        const receipt = await tx.wait();
        
        console.log("✅ Deal cancelled successfully!");
        console.log("💡 Points refunded to buyer");
        
    } catch (error) {
        console.error("❌ Error cancelling deal:", error.message);
        process.exit(1);
    }
}

async function listUserDeals(escrowContract, userAddress) {
    console.log(`\n📋 User Deals`);
    console.log(`==============`);
    console.log(`User: ${userAddress}`);
    
    try {
        // Get user's listings
        const userListings = await escrowContract.getUserListings(userAddress);
        console.log(`\n📝 User's Listings: ${userListings.length}`);
        
        for (const listingId of userListings) {
            try {
                const listing = await escrowContract.getListing(listingId);
                console.log(`\n📋 Listing #${listingId}:`);
                console.log(`⚡ Energy: ${Number(listing.energy) / 1e18} kWh`);
                console.log(`💰 Price: ${Number(listing.pointsPrice) / 1e18} points/kWh`);
                console.log(`📦 Sold: ${Number(listing.totalSold) / 1e18} kWh`);
                console.log(`⏰ Expires: ${new Date(Number(listing.expiryTime) * 1000).toLocaleString()}`);
            } catch (error) {
                continue;
            }
        }
        
        // Get deals where user is buyer or seller
        console.log(`\n🔍 Searching for user's deals...`);
        let dealCount = 0;
        
        // This is a simplified search - in production you'd have indexed queries
        for (let i = 0; i < 100; i++) {
            try {
                const deal = await escrowContract.getDeal(i);
                if (deal.buyer === userAddress || deal.seller === userAddress) {
                    dealCount++;
                    console.log(`\n📋 Deal #${i}:`);
                    console.log(`👤 Buyer: ${deal.buyer}`);
                    console.log(`👤 Seller: ${deal.seller}`);
                    console.log(`⚡ Energy: ${Number(deal.energy) / 1e18} kWh`);
                    console.log(`💰 Points: ${Number(deal.pointsAmount) / 1e18}`);
                    console.log(`✅ Completed: ${deal.completed ? "Yes" : "No"}`);
                    console.log(`❌ Cancelled: ${deal.cancelled ? "Yes" : "No"}`);
                    console.log(`⏰ Expires: ${new Date(Number(deal.expiryTime) * 1000).toLocaleString()}`);
                }
            } catch (error) {
                continue;
            }
        }
        
        if (dealCount === 0) {
            console.log("No deals found for this user");
        }
        
    } catch (error) {
        console.error("❌ Error listing deals:", error.message);
    }
}

async function getDealInfo(escrowContract, dealId) {
    console.log(`\n📋 Deal Information`);
    console.log(`====================`);
    console.log(`Deal ID: ${dealId}`);
    
    try {
        const deal = await escrowContract.getDeal(dealId);
        
        console.log(`👤 Buyer: ${deal.buyer}`);
        console.log(`👤 Seller: ${deal.seller}`);
        console.log(`⚡ Energy: ${Number(deal.energy) / 1e18} kWh`);
        console.log(`💰 Points: ${Number(deal.pointsAmount) / 1e18}`);
        console.log(`✅ Completed: ${deal.completed ? "Yes" : "No"}`);
        console.log(`❌ Cancelled: ${deal.cancelled ? "Yes" : "No"}`);
        console.log(`⏰ Created: ${new Date(Number(deal.createdAt) * 1000).toLocaleString()}`);
        console.log(`⏰ Expires: ${new Date(Number(deal.expiryTime) * 1000).toLocaleString()}`);
        
        if (deal.completed) {
            console.log(`\n🎉 This deal is completed!`);
            console.log(`💡 NFT receipt can be minted`);
        } else if (deal.cancelled) {
            console.log(`\n❌ This deal is cancelled`);
        } else {
            console.log(`\n⏳ This deal is pending`);
            if (deal.expiryTime < Math.floor(Date.now() / 1000)) {
                console.log(`⚠️  Deal has expired`);
            }
        }
        
    } catch (error) {
        console.error("❌ Error getting deal info:", error.message);
        process.exit(1);
    }
}

async function mintReceipt(receiptNFTContract, escrowContract, dealId) {
    console.log(`\n🎨 Minting NFT Receipt...`);
    console.log(`📋 Deal ID: ${dealId}`);
    
    try {
        const deal = await escrowContract.getDeal(dealId);
        
        if (!deal.completed) {
            console.error("❌ Error: Deal must be completed before minting receipt");
            process.exit(1);
        }
        
        console.log(`👤 Buyer: ${deal.buyer}`);
        console.log(`👤 Seller: ${deal.seller}`);
        console.log(`⚡ Energy: ${Number(deal.energy) / 1e18} kWh`);
        console.log(`💰 Points: ${Number(deal.pointsAmount) / 1e18}`);
        
        // Create metadata URI (simplified for prototype)
        const metadata = {
            name: `HelioShard Energy Receipt #${dealId}`,
            description: `Energy transaction receipt for ${Number(deal.energy) / 1e18} kWh`,
            image: "https://ipfs.io/ipfs/QmHelioShardEnergyReceipt",
            attributes: [
                {
                    trait_type: "Energy",
                    value: `${Number(deal.energy) / 1e18} kWh`
                },
                {
                    trait_type: "Points",
                    value: Number(deal.pointsAmount) / 1e18
                },
                {
                    trait_type: "Transaction Type",
                    value: "Energy Purchase"
                },
                {
                    trait_type: "DeSci Dataset",
                    value: "QmHelioShardEnergyData"
                }
            ]
        };
        
        const metadataURI = `data:application/json;base64,${Buffer.from(JSON.stringify(metadata)).toString('base64')}`;
        
        const tx = await receiptNFTContract.mintReceipt(
            deal.buyer,
            deal.seller,
            deal.energy,
            deal.pointsAmount,
            metadataURI
        );
        
        console.log("⏳ Minting NFT receipt...");
        const receipt = await tx.wait();
        
        const event = receipt.events?.find(e => e.event === "ReceiptMinted");
        if (event) {
            const tokenId = event.args.tokenId;
            console.log("✅ NFT receipt minted successfully!");
            console.log(`🎨 Token ID: ${tokenId}`);
            console.log(`👤 Owner: ${deal.buyer}`);
            console.log(`🔗 Metadata: ${metadataURI.substring(0, 100)}...`);
        }
        
    } catch (error) {
        console.error("❌ Error minting receipt:", error.message);
        process.exit(1);
    }
}

process.on("unhandledRejection", (error) => {
    console.error("❌ Unhandled promise rejection:", error);
    process.exit(1);
});

main(); 