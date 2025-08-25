const { ethers } = require("hardhat");

async function main() {
    console.log("🚀 Deploying HelioShard contracts to Shardeum Unstablenet...");
    
    // Get deployer account
    const [deployer] = await ethers.getSigners();
    console.log("📝 Deploying contracts with account:", deployer.address);
    console.log("💰 Account balance:", (await deployer.getBalance()).toString());
    
    // Deploy Points contract first
    console.log("\n📊 Deploying Points contract...");
    const Points = await ethers.getContractFactory("Points");
    const pointsContract = await Points.deploy();
    await pointsContract.deployed();
    console.log("✅ Points contract deployed to:", pointsContract.address);
    
    // Deploy ReceiptNFT contract
    console.log("\n🎨 Deploying ReceiptNFT contract...");
    const ReceiptNFT = await ethers.getContractFactory("ReceiptNFT");
    const receiptNFTContract = await ReceiptNFT.deploy();
    await receiptNFTContract.deployed();
    console.log("✅ ReceiptNFT contract deployed to:", receiptNFTContract.address);
    
    // Deploy Escrow contract
    console.log("\n🔒 Deploying Escrow contract...");
    const Escrow = await ethers.getContractFactory("Escrow");
    const escrowContract = await Escrow.deploy(pointsContract.address);
    await escrowContract.deployed();
    console.log("✅ Escrow contract deployed to:", escrowContract.address);
    
    // Deploy DeviceRegistry contract
    console.log("\n📱 Deploying DeviceRegistry contract...");
    const DeviceRegistry = await ethers.getContractFactory("DeviceRegistry");
    const deviceRegistryContract = await DeviceRegistry.deploy();
    await deviceRegistryContract.deployed();
    console.log("✅ DeviceRegistry contract deployed to:", deviceRegistryContract.address);
    
    // Set up contract permissions
    console.log("\n🔗 Setting up contract permissions...");
    
    // Set escrow as authorized minter for ReceiptNFT
    const setMinterTx = await receiptNFTContract.setAuthorizedMinter(escrowContract.address);
    await setMinterTx.wait();
    console.log("✅ Escrow contract set as authorized minter for ReceiptNFT");
    
    // Set escrow as authorized to burn points
    const setEscrowAuthTx = await pointsContract.transferOwnership(escrowContract.address);
    await setEscrowAuthTx.wait();
    console.log("✅ Escrow contract authorized to burn points");
    
    console.log("\n🎉 All contracts deployed successfully!");
    console.log("\n📋 Contract Addresses:");
    console.log("Points:", pointsContract.address);
    console.log("ReceiptNFT:", receiptNFTContract.address);
    console.log("Escrow:", escrowContract.address);
    console.log("DeviceRegistry:", deviceRegistryContract.address);
    
    console.log("\n🔧 Next steps:");
    console.log("1. Update frontend configuration with contract addresses");
    console.log("2. Test contracts on Shardeum Unstablenet");
    console.log("3. Run simulation scripts");
    
    // Save deployment info
    const deploymentInfo = {
        network: "shardeum-unstablenet",
        deployer: deployer.address,
        contracts: {
            Points: pointsContract.address,
            ReceiptNFT: receiptNFTContract.address,
            Escrow: escrowContract.address,
            DeviceRegistry: deviceRegistryContract.address
        },
        timestamp: new Date().toISOString(),
        chainId: 8080
    };
    
    const fs = require("fs");
    fs.writeFileSync(
        "deployment-info.json",
        JSON.stringify(deploymentInfo, null, 2)
    );
    console.log("\n💾 Deployment info saved to deployment-info.json");
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("❌ Deployment failed:", error);
        process.exit(1);
    }); 