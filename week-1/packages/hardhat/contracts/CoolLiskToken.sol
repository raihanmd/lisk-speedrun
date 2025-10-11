// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

import { ERC20 } from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract CoolLiskToken is ERC20 {
	uint256 public constant MAX_SUPPLY = 1000000e18;

	constructor() ERC20("Cool Lisk Token", "CLT") {
		_mint(msg.sender, MAX_SUPPLY);
	}
}
