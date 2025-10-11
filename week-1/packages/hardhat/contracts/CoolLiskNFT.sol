// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

import { ERC721 } from "@openzeppelin/contracts/token/ERC721/ERC721.sol";

contract CoolLiskNFT is ERC721 {
	uint256 private _tokenIdCounter;

	constructor() ERC721("Cool Lisk Badge", "CLB") {}

	function mint(address to) public {
		uint256 tokenId = _tokenIdCounter;
		_tokenIdCounter++;
		_mint(to, tokenId);
	}

	function totalSupply() public view returns (uint256) {
		return _tokenIdCounter;
	}
}
