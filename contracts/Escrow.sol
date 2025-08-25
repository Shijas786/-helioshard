// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "./Points.sol";

/**
 * @title HelioShard Escrow
 * @dev Escrow contract for energy trading with Points
 */
contract Escrow is Ownable, ReentrancyGuard {
    event ListingCreated(uint256 indexed listingId, address indexed seller, uint256 energy, uint256 pointsPrice);
    event DealCreated(uint256 indexed dealId, uint256 indexed listingId, address indexed buyer, uint256 energy, uint256 pointsAmount);
    event DealCompleted(uint256 indexed dealId, address indexed seller);
    event DealCancelled(uint256 indexed dealId, address indexed buyer);
    event ListingExpired(uint256 indexed listingId);

    Points public pointsContract;
    
    struct Listing {
        address seller;
        uint256 energy;
        uint256 pointsPrice;
        uint256 totalSold;
        uint256 expiryTime;
        bool active;
    }
    
    struct Deal {
        uint256 listingId;
        address buyer;
        address seller;
        uint256 energy;
        uint256 pointsAmount;
        uint256 createdAt;
        uint256 expiryTime;
        bool completed;
        bool cancelled;
    }
    
    Listing[] public listings;
    Deal[] public deals;
    
    uint256 public constant LISTING_DURATION = 30 days;
    uint256 public constant DEAL_DURATION = 7 days;
    uint256 public constant MIN_ENERGY = 1 * 1e18; // 1 kWh in wei
    uint256 public constant MAX_ENERGY = 1000 * 1e18; // 1000 kWh in wei

    modifier validEnergy(uint256 energy) {
        require(energy >= MIN_ENERGY && energy <= MAX_ENERGY, "Invalid energy amount");
        _;
    }

    modifier validPrice(uint256 price) {
        require(price > 0, "Price must be greater than 0");
        _;
    }

    modifier listingExists(uint256 listingId) {
        require(listingId < listings.length, "Listing does not exist");
        _;
    }

    modifier dealExists(uint256 dealId) {
        require(dealId < deals.length, "Deal does not exist");
        _;
    }

    modifier listingActive(uint256 listingId) {
        require(listings[listingId].active, "Listing is not active");
        require(listings[listingId].expiryTime > block.timestamp, "Listing has expired");
        _;
    }

    modifier dealActive(uint256 dealId) {
        require(!deals[dealId].completed, "Deal is already completed");
        require(!deals[dealId].cancelled, "Deal is already cancelled");
        require(deals[dealId].expiryTime > block.timestamp, "Deal has expired");
        _;
    }

    constructor(address _pointsContract) Ownable(msg.sender) {
        pointsContract = Points(_pointsContract);
    }

    /**
     * @dev Create a new energy listing
     * @param energy Energy amount in wei
     * @param pointsPrice Price per kWh in points
     */
    function createListing(uint256 energy, uint256 pointsPrice)
        external
        validEnergy(energy)
        validPrice(pointsPrice)
        nonReentrant
    {
        uint256 totalCost = energy * pointsPrice / 1e18;
        require(pointsContract.getPointsBalance(msg.sender) >= totalCost, "Insufficient points");
        
        // Burn points to lock them in escrow
        pointsContract.burnPoints(msg.sender, totalCost);
        
        uint256 listingId = listings.length;
        listings.push(Listing({
            seller: msg.sender,
            energy: energy,
            pointsPrice: pointsPrice,
            totalSold: 0,
            expiryTime: block.timestamp + LISTING_DURATION,
            active: true
        }));
        
        emit ListingCreated(listingId, msg.sender, energy, pointsPrice);
    }

    /**
     * @dev Purchase energy from a listing
     * @param listingId ID of the listing to purchase from
     * @param energy Amount of energy to purchase in wei
     */
    function purchaseEnergy(uint256 listingId, uint256 energy)
        external
        listingExists(listingId)
        listingActive(listingId)
        validEnergy(energy)
        nonReentrant
    {
        Listing storage listing = listings[listingId];
        require(listing.energy - listing.totalSold >= energy, "Insufficient energy available");
        
        uint256 pointsCost = energy * listing.pointsPrice / 1e18;
        require(pointsContract.getPointsBalance(msg.sender) >= pointsCost, "Insufficient points");
        
        // Burn buyer's points
        pointsContract.burnPoints(msg.sender, pointsCost);
        
        // Update listing
        listing.totalSold += energy;
        if (listing.totalSold >= listing.energy) {
            listing.active = false;
        }
        
        // Create deal
        uint256 dealId = deals.length;
        deals.push(Deal({
            listingId: listingId,
            buyer: msg.sender,
            seller: listing.seller,
            energy: energy,
            pointsAmount: pointsCost,
            createdAt: block.timestamp,
            expiryTime: block.timestamp + DEAL_DURATION,
            completed: false,
            cancelled: false
        }));
        
        emit DealCreated(dealId, listingId, msg.sender, energy, pointsCost);
    }

    /**
     * @dev Complete a deal (seller confirms delivery)
     * @param dealId ID of the deal to complete
     */
    function completeDeal(uint256 dealId)
        external
        dealExists(dealId)
        dealActive(dealId)
        nonReentrant
    {
        Deal storage deal = deals[dealId];
        require(msg.sender == deal.seller, "Only seller can complete deal");
        
        deal.completed = true;
        
        // Mint points to seller
        pointsContract.mintPointsForEnergy(deal.seller, deal.pointsAmount * 1e18);
        
        emit DealCompleted(dealId, deal.seller);
    }

    /**
     * @dev Cancel a deal (buyer cancels if no delivery)
     * @param dealId ID of the deal to cancel
     */
    function cancelDeal(uint256 dealId)
        external
        dealExists(dealId)
        dealActive(dealId)
        nonReentrant
    {
        Deal storage deal = deals[dealId];
        require(msg.sender == deal.buyer, "Only buyer can cancel deal");
        
        deal.cancelled = true;
        
        // Refund points to buyer
        pointsContract.mintPointsForEnergy(deal.buyer, deal.pointsAmount * 1e18);
        
        emit DealCancelled(dealId, deal.buyer);
    }

    /**
     * @dev Expire old deals and listings
     */
    function expireDeals() external {
        uint256 expiredCount = 0;
        
        // Expire old deals
        for (uint256 i = 0; i < deals.length; i++) {
            if (!deals[i].completed && !deals[i].cancelled && deals[i].expiryTime <= block.timestamp) {
                deals[i].cancelled = true;
                pointsContract.mintPointsForEnergy(deals[i].buyer, deals[i].pointsAmount * 1e18);
                expiredCount++;
            }
        }
        
        // Expire old listings
        for (uint256 i = 0; i < listings.length; i++) {
            if (listings[i].active && listings[i].expiryTime <= block.timestamp) {
                listings[i].active = false;
                emit ListingExpired(i);
            }
        }
        
        if (expiredCount > 0) {
            // Refund remaining energy to seller
            for (uint256 i = 0; i < listings.length; i++) {
                if (!listings[i].active && listings[i].energy > listings[i].totalSold) {
                    uint256 remainingEnergy = listings[i].energy - listings[i].totalSold;
                    uint256 refundAmount = remainingEnergy * listings[i].pointsPrice / 1e18;
                    if (refundAmount > 0) {
                        pointsContract.mintPointsForEnergy(listings[i].seller, refundAmount * 1e18);
                    }
                }
            }
        }
    }

    /**
     * @dev Get listing information
     * @param listingId ID of the listing
     * @return Listing struct
     */
    function getListing(uint256 listingId) external view returns (Listing memory) {
        require(listingId < listings.length, "Listing does not exist");
        return listings[listingId];
    }

    /**
     * @dev Get deal information
     * @param dealId ID of the deal
     * @return Deal struct
     */
    function getDeal(uint256 dealId) external view returns (Deal memory) {
        require(dealId < deals.length, "Deal does not exist");
        return deals[dealId];
    }

    /**
     * @dev Get user's listings
     * @param user User address
     * @return Array of listing IDs
     */
    function getUserListings(address user) external view returns (uint256[] memory) {
        uint256 count = 0;
        for (uint256 i = 0; i < listings.length; i++) {
            if (listings[i].seller == user) {
                count++;
            }
        }
        
        uint256[] memory userListings = new uint256[](count);
        uint256 index = 0;
        for (uint256 i = 0; i < listings.length; i++) {
            if (listings[i].seller == user) {
                userListings[index] = i;
                index++;
            }
        }
        
        return userListings;
    }

    /**
     * @dev Get count of active listings
     * @return Number of active listings
     */
    function getActiveListingsCount() external view returns (uint256) {
        uint256 count = 0;
        for (uint256 i = 0; i < listings.length; i++) {
            if (listings[i].active && listings[i].expiryTime > block.timestamp) {
                count++;
            }
        }
        return count;
    }
} 