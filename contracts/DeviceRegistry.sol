// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";

/**
 * @title HelioShard Device Registry
 * @dev Registry for DePIN solar meter devices
 */
contract DeviceRegistry is Ownable, ReentrancyGuard {
    using ECDSA for bytes32;

    event DeviceRegistered(string indexed deviceId, address indexed owner, string location);
    event EnergyReadingSubmitted(
        string indexed deviceId,
        address indexed owner,
        uint256 energy,
        uint256 timestamp
    );

    struct Device {
        address owner;
        string location;
        uint256 totalEnergyReported;
        uint256 lastReadingTimestamp;
        bool exists;
    }

    mapping(string => Device) public devices;
    mapping(address => string[]) public userDevices;
    mapping(address => uint256) public userTotalEnergy;
    
    uint256 public totalDevices;
    uint256 public totalEnergyReported;
    
    uint256 public constant MAX_DEVICES_PER_USER = 10;
    uint256 public constant MIN_ENERGY = 0.1 * 1e18; // 0.1 kWh in wei
    uint256 public constant MAX_ENERGY = 1000 * 1e18; // 1000 kWh in wei

    modifier validEnergy(uint256 energy) {
        require(energy >= MIN_ENERGY && energy <= MAX_ENERGY, "Invalid energy amount");
        _;
    }

    modifier deviceExists(string memory deviceId) {
        require(devices[deviceId].exists, "Device not registered");
        _;
    }

    modifier deviceOwner(string memory deviceId) {
        require(devices[deviceId].owner == msg.sender, "Not device owner");
        _;
    }

    constructor() Ownable(msg.sender) {}

    /**
     * @dev Register a new solar meter device
     * @param deviceId Unique device identifier
     * @param location Geographic location of the device
     */
    function registerDevice(string memory deviceId, string memory location)
        external
        nonReentrant
    {
        require(bytes(deviceId).length > 0, "Device ID cannot be empty");
        require(bytes(location).length > 0, "Location cannot be empty");
        require(!devices[deviceId].exists, "Device already exists");
        require(userDevices[msg.sender].length < MAX_DEVICES_PER_USER, "Max devices per user reached");

        devices[deviceId] = Device({
            owner: msg.sender,
            location: location,
            totalEnergyReported: 0,
            lastReadingTimestamp: 0,
            exists: true
        });

        userDevices[msg.sender].push(deviceId);
        totalDevices++;

        emit DeviceRegistered(deviceId, msg.sender, location);
    }

    /**
     * @dev Submit energy reading from a registered device
     * @param deviceId Device identifier
     * @param energy Energy reading in wei
     * @param timestamp Timestamp of the reading
     * @param signature Signature from the device owner
     */
    function submitEnergyReading(
        string memory deviceId,
        uint256 energy,
        uint256 timestamp,
        bytes memory signature
    )
        external
        deviceExists(deviceId)
        deviceOwner(deviceId)
        validEnergy(energy)
        nonReentrant
    {
        require(timestamp <= block.timestamp, "Timestamp cannot be in the future");
        require(timestamp > devices[deviceId].lastReadingTimestamp, "Timestamp must be newer");

        // Verify signature (simplified for prototype)
        // In production, you'd verify against the device's public key
        bytes32 messageHash = keccak256(abi.encodePacked(deviceId, energy, timestamp));
        bytes32 ethSignedMessageHash = messageHash.toEthSignedMessageHash();
        address signer = ethSignedMessageHash.recover(signature);
        
        require(signer == msg.sender, "Invalid signature");

        // Update device stats
        devices[deviceId].totalEnergyReported += energy;
        devices[deviceId].lastReadingTimestamp = timestamp;
        
        // Update user stats
        userTotalEnergy[msg.sender] += energy;
        totalEnergyReported += energy;

        emit EnergyReadingSubmitted(deviceId, msg.sender, energy, timestamp);
    }

    /**
     * @dev Get device information
     * @param deviceId Device identifier
     * @return Device struct
     */
    function getDevice(string memory deviceId) external view returns (Device memory) {
        require(devices[deviceId].exists, "Device not registered");
        return devices[deviceId];
    }

    /**
     * @dev Get user's devices
     * @param user User address
     * @return Array of device IDs
     */
    function getUserDevices(address user) external view returns (string[] memory) {
        return userDevices[user];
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
     * @return Total devices, Total energy reported
     */
    function getGlobalStats() external view returns (uint256, uint256) {
        return (totalDevices, totalEnergyReported);
    }

    /**
     * @dev Check if device is registered
     * @param deviceId Device identifier
     * @return True if device exists
     */
    function isDeviceRegistered(string memory deviceId) external view returns (bool) {
        return devices[deviceId].exists;
    }

    /**
     * @dev Get device count for a user
     * @param user User address
     * @return Number of devices owned by user
     */
    function getUserDeviceCount(address user) external view returns (uint256) {
        return userDevices[user].length;
    }
} 