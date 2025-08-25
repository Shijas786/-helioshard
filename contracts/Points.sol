// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title HelioShard Points
 * @dev Points system for HelioShard dApp - pre-token for airdrop farming
 */
contract Points is Ownable, ReentrancyGuard {
    event PointsMinted(address indexed user, uint256 amount, uint256 energy);
    event PointsTransferred(address indexed from, address indexed to, uint256 amount);
    event PointsBurned(address indexed user, uint256 amount);

    mapping(address => uint256) public userPoints;
    mapping(address => uint256) public userTotalEnergy;
    
    uint256 public totalPointsEarned;
    uint256 public totalEnergyReported;
    
    uint256 public constant POINTS_PER_KWH = 1;
    uint256 public constant MAX_ENERGY_PER_READING = 1000 * 1e18; // 1000 kWh in wei

    modifier validEnergy(uint256 energy) {
        require(energy > 0 && energy <= MAX_ENERGY_PER_READING, "Invalid energy amount");
        _;
    }

    constructor() Ownable(msg.sender) {}

    /**
     * @dev Mint points for energy reported by DePIN devices
     * @param user Address to mint points for
     * @param energy Energy amount in wei (1 kWh = 1e18 wei)
     */
    function mintPointsForEnergy(address user, uint256 energy)
        external
        onlyOwner
        validEnergy(energy)
        nonReentrant
    {
        uint256 points = energy * POINTS_PER_KWH / 1e18;
        userPoints[user] += points;
        userTotalEnergy[user] += energy;
        
        totalPointsEarned += points;
        totalEnergyReported += energy;
        
        emit PointsMinted(user, points, energy);
    }

    /**
     * @dev Transfer points between users
     * @param to Recipient address
     * @param amount Amount of points to transfer
     */
    function transferPoints(address to, uint256 amount) external {
        require(userPoints[msg.sender] >= amount, "Insufficient points");
        require(to != address(0), "Invalid recipient");
        
        userPoints[msg.sender] -= amount;
        userPoints[to] += amount;
        
        emit PointsTransferred(msg.sender, to, amount);
    }

    /**
     * @dev Burn points (used by escrow contract)
     * @param user Address to burn points from
     * @param amount Amount of points to burn
     */
    function burnPoints(address user, uint256 amount) external onlyOwner {
        require(userPoints[user] >= amount, "Insufficient points");
        
        userPoints[user] -= amount;
        totalPointsEarned -= amount;
        
        emit PointsBurned(user, amount);
    }

    /**
     * @dev Get user's current points balance
     * @param user User address
     * @return Current points balance
     */
    function getPointsBalance(address user) external view returns (uint256) {
        return userPoints[user];
    }

    /**
     * @dev Get user's total energy reported
     * @param user User address
     * @return Total energy reported in wei
     */
    function getUserTotalEnergy(address user) external view returns (uint256) {
        return userTotalEnergy[user];
    }

    /**
     * @dev Get global statistics
     * @return Total points earned, Total energy reported
     */
    function getGlobalStats() external view returns (uint256, uint256) {
        return (totalPointsEarned, totalEnergyReported);
    }
} 