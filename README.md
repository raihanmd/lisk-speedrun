## Lisk Speedrun Challenge ✨

Learning blockchain development on Lisk across progressive weekly goals.

## Table of Contents

- [Lisk Speedrun Challenge ✨](#lisk-speedrun-challenge-)
- [Table of Contents](#table-of-contents)
- [Week 1 — ERC20 \& ERC721](#week-1--erc20--erc721)
- [Week 2 — Frontend Integration](#week-2--frontend-integration)
- [Quick commands](#quick-commands)
- [Notes on verification](#notes-on-verification)
- [Thanks](#thanks)

---

## Week 1 — ERC20 & ERC721

Summary

- 💻 Set up the dev environment (repo workspace uses Hardhat)
- 🪙 Built and deployed an ERC20 token (in my example: `CoolLiskToken.sol`)
- 🎨 Created and verified an ERC721 NFT (in my example: `CoolLiskNFT.sol`)
- 🔍 Verified both contracts with automated verification

What I did

1. Initialize project and workspace using the Hardhat package
2. Implemented `CoolLiskToken.sol` (ERC20 example) and `CoolLiskNFT.sol` (ERC721 example).
3. Deployed to Lisk Sepolia and stored deployment artifacts under `packages/hardhat/deployments/liskSepolia`.

Why this week was great

- The workflow is familiar to EVM developers while tailored for Lisk testnets.
- Contract verification automated via Etherscan-like services using an API key.

---

## Week 2 — Frontend Integration

Summary

- 🌐 Integrated deployed smart contracts into a frontend app.
- ⚡ Connected ERC20 + ERC721 contracts with **Next.js** frontend.
- 👛 Implemented wallet connection (Rabby / RainbowKit).
- 💰 Displayed balances and token transfer functionality for ERC20.
- 🖼️ Enabled NFT minting and gallery display for ERC721.
- 🚀 Deployed the full dApp to **Vercel**, connected to **Lisk Sepolia Testnet**.

What I did

1. Built a simple dApp using Next.js that interacts with both smart contracts.
2. Connected wallet providers and configured the app to use **Lisk Sepolia** RPC.
3. Displayed live ERC20 token balances and enabled token transfers.
4. Integrated minting logic for ERC721 and rendered owned NFTs on the UI.
5. Deployed the frontend to **Vercel**, making it publicly accessible.

Why this week was great

- It bridged the gap between backend (smart contracts) and frontend.
- Seeing live on-chain interactions on **Lisk Sepolia** was rewarding.
- The scaffold approach made experimenting with dApp structure intuitive.

---

## Quick commands

Run these from the repository root.

Compile (Hardhat):

```bash
yarn compile
```

Run tests for contracts:

```bash
yarn test
```

Start a local Hardhat node:

```bash
yarn chain
```

Deploy contracts (interactive deploy script in the Hardhat workspace):

```bash
yarn deploy
```

---

## Notes on verification

- The Hardhat workspace includes a `verify` script and support for Etherscan-like verification (`hardhat etherscan-verify`). On Lisk Sepolia (Blockscout) you can verify contracts by providing the same compiler settings and constructor arguments used during deployment. See `packages/hardhat/hardhat.config.ts` and the deployed artifacts in `packages/hardhat/deployments/liskSepolia` for exact values.

---

## Thanks

Big thanks to @LiskSEA and the community on Telegram for help and resources.

<!-- ---

## Future weeks (template)

Use this template to add following weeks. Add a TOC entry above and a corresponding section below.

### Week N — <short title>

- Goals
- What I did
- Notes / Links

--- -->
