// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title HelioShard Receipt NFT
 * @dev ERC721 NFT for energy transaction receipts
 */
contract ReceiptNFT is ERC721, ERC721URIStorage, Ownable {
    event ReceiptMinted(
        uint256 indexed tokenId,
        address indexed buyer,
        address indexed seller,
        uint256 energy,
        uint256 pointsAmount,
        string metadataURI
    );

    address public authorizedMinter;
    uint256 private _tokenIdCounter;

    modifier onlyAuthorizedMinter() {
        require(msg.sender == authorizedMinter, "Only authorized minter can mint");
        _;
    }

    constructor() ERC721("HelioShard Energy Receipt", "HER") Ownable(msg.sender) {}

    /**
     * @dev Set the authorized minter (Escrow contract)
     * @param minter Address of the authorized minter
     */
    function setAuthorizedMinter(address minter) external onlyOwner {
        authorizedMinter = minter;
    }

    /**
     * @dev Mint a new receipt NFT
     * @param buyer Address of the energy buyer
     * @param seller Address of the energy seller
     * @param energy Amount of energy in wei
     * @param pointsAmount Amount of points spent
     * @param metadataURI URI for the NFT metadata
     * @return tokenId The ID of the newly minted token
     */
    function mintReceipt(
        address buyer,
        address seller,
        uint256 energy,
        uint256 pointsAmount,
        string memory metadataURI
    ) external onlyAuthorizedMinter returns (uint256) {
        uint256 tokenId = _tokenIdCounter;
        _tokenIdCounter++;

        _safeMint(buyer, tokenId);
        _setTokenURI(tokenId, metadataURI);

        emit ReceiptMinted(tokenId, buyer, seller, energy, pointsAmount, metadataURI);

        return tokenId;
    }

    /**
     * @dev Get the total number of receipts minted
     * @return Total count of receipts
     */
    function totalSupply() external view returns (uint256) {
        return _tokenIdCounter;
    }

    // Override required functions
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function _burn(uint256 tokenId) internal override(ERC721, ERC721URIStorage) {
        super._burn(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
} 