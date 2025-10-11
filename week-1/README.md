🚀 Week 1 of Lisk Speedrun — Completed! 🎉

Join Southeast Asia's premier Web3 onboarding challenge! Master blockchain development on Lisk in 6 progressive weeks, from your first smart contract to advanced DeFi applications.

This week I focused on Deploying & Verifying Smart Contracts — a hands-on intro that walked through building, deploying and verifying both an ERC20 and an ERC721 on Lisk Sepolia.

What I did

- 💻 Set up the dev environment (repo workspace uses Hardhat)
- 🪙 Built and deployed an ERC20 token (example: `CoolLiskToken.sol`)
- 🎨 Created and verified an ERC721 NFT (example: `CoolLiskNFT.sol`)
- 🔍 Verified both contracts with automated verification

Why this week was great

- The workflow is familiar to EVM devs while being tailored for Lisk testnets.
- Contract verification with automated via etherscan with API_KEY.

Quick commands (run from repository root)

Start a local Hardhat node:

```bash
yarn chain
```

Deploy contracts (interactive deploy script in the Hardhat workspace):

```bash
yarn deploy
```

Run tests for contracts:

```bash
yarn test
```

Compile (Hardhat):

```bash
yarn compile
```

Notes on verification

- The Hardhat workspace includes a `verify` script and support for Etherscan-like verification (`hardhat etherscan-verify`). On Lisk Sepolia Blockscout you can verify contracts by providing the same compiler settings and constructor arguments used during deployment. See `packages/hardhat/hardhat.config.ts` and the deployed JSON artifacts in `packages/hardhat/deployments/liskSepolia` for exact values.

Thanks

Big thanks to @LiskSEA and the community on Telegram for the help and resources.

Next stop: Week 2 — can’t wait to dive deeper into building on Lisk!

#Lisk #SpeedrunLisk #Web3 #SmartContracts #EVM #NextJS #BlockchainDevelopment
