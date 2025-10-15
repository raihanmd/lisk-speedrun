## Lisk Speedrun Challenge ✨

Learning blockchain development on Lisk across progressive weekly goals.

## Table of Contents

- [Lisk Speedrun Challenge ✨](#lisk-speedrun-challenge-)
- [Table of Contents](#table-of-contents)
- [Week 1 — ERC20 \& ERC721](#week-1--erc20--erc721)
- [Week 2 — Frontend Integration](#week-2--frontend-integration)
- [Week 3 — Contract Events \& Transaction History](#week-3--contract-events--transaction-history)
- [Week 4 — Contract Events \& Transaction History](#week-4--contract-events--transaction-history)
- [Week 5 — NFT Marketplace](#week-5--nft-marketplace)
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

## Week 3 — Contract Events & Transaction History

Summary

- 📜 Built an **Events Page** to display live on-chain activity.
- 🧩 Displayed ERC20 token transfers and ERC721 mint/transfer events.
- 🔎 Added simple filters and tab-based navigation.
- ⚡ Integrated real-time event updates with `useScaffoldEventHistory`.
- 🌍 Deployed updated frontend to **Vercel** with `/events` route.

What I did

1. Created a new page `/events` using React + TypeScript.
2. Used the `useScaffoldEventHistory` hook to fetch and listen to contract events from Lisk Sepolia.
3. Added tab switching between ERC20 and ERC721 event views.
4. Displayed data in a table (from, to, amount/tokenId, block, tx link).
5. Deployed the live version to Vercel and verified real-time updates.

Why this week was great

- It’s the first time seeing **contract logs visualized in real time**.
- Learned how to consume blockchain event data efficiently.
- Improved the UI for users to explore **transaction history** directly.

---

## Week 4 — Contract Events & Transaction History

Summary

Week 4 was all about **making smart contracts smarter** and **users lazier** (in a good way 😎).  
We integrated **real-time oracle price feeds** for ETH & BTC and implemented **ERC-4337 gasless Smart Wallets**, so users can interact with dApps without paying gas.

What I Did

- Built a **PriceFeed contract** using RedStone Pull for live crypto prices 🔮
- Created a **frontend page** to display ETH & BTC prices with auto-refresh every 30 seconds
- Integrated **thirdweb Smart Wallets** for fully gasless NFT minting ⛽
- Demoed existing **MyNFT/MyToken contracts** with zero modifications

Why This Week Was Great

- Users can see **live prices** without leaving the dApp 📊
- **Mint NFTs for $0 gas**
- ERC-4337 proves your old contracts can **level up** without touching a line of code
- Learned the magic behind **oracles + account abstraction**, basically Web3 wizardry 🧙‍♂️✨

---

## Week 5 — NFT Marketplace

Summary

This week focused on building a fully functional **NFT Marketplace** on **Lisk Sepolia**, combining all previous challenges (ERC721, event listeners, oracle integration) into a single on-chain app.

What I Did

- Developed `NFTMarketplace.sol` with listing, buying, and canceling logic
- Integrated **RedStone Oracle** for real-time ETH → USD price conversion
- Built marketplace frontend using **Next.js + Scaffold-Lisk hooks**
- Verified contract and tested full flow (mint → list → buy → cancel)

Why This Week Was Great

- It felt like everything from past weeks came full circle — now I can _mint, view, and even trade_ NFTs directly on one site.
- Seeing real-time USD prices on my NFTs was surprisingly satisfying.
- The marketplace works smoothly, gas-efficient, and no escrow needed. ⚡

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
