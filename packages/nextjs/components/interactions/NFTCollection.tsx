"use client";

import { useState } from "react";
import { useAccount } from "wagmi";
import { Address } from "~~/components/scaffold-eth";
import { useScaffoldContractRead, useScaffoldContractWrite } from "~~/hooks/scaffold-eth";
import { notification } from "~~/utils/scaffold-eth";

export const NFTCollection = () => {
  const { address: connectedAddress } = useAccount();
  const [mintToAddress, setMintToAddress] = useState("");
  const [isMinting, setIsMinting] = useState(false);

  const { data: nftName, isLoading: nftNameLoading } = useScaffoldContractRead({
    contractName: "CoolLiskNFT",
    functionName: "name",
  });

  const { data: nftSymbol, isLoading: nftSymbolLoading } = useScaffoldContractRead({
    contractName: "CoolLiskNFT",
    functionName: "symbol",
  });

  const { data: totalSupply, isLoading: totalSupplyLoading } = useScaffoldContractRead({
    contractName: "CoolLiskNFT",
    functionName: "totalSupply",
  });

  const { data: userBalance, isLoading: userBalanceLoading } = useScaffoldContractRead({
    contractName: "CoolLiskNFT",
    functionName: "balanceOf",
    args: [connectedAddress as `0x${string}`],
  });

  const { writeAsync: writeCoolLiskNFTAsync } = useScaffoldContractWrite({
    contractName: "CoolLiskNFT",
    functionName: "mint",
    args: [(mintToAddress as `0x${string}`) || (connectedAddress as `0x${string}`)],
  });

  const isHeaderLoading = nftNameLoading || nftSymbolLoading || !nftName || !nftSymbol;
  const isTotalSupplyLoading = totalSupplyLoading || totalSupply == null;
  const isUserBalanceLoading = userBalanceLoading || userBalance == null;

  const handleMint = async () => {
    const targetAddress = mintToAddress || connectedAddress;
    if (!targetAddress) {
      notification.error("Please connect wallet or specify address");
      return;
    }
    setIsMinting(true);
    try {
      await writeCoolLiskNFTAsync({
        args: [targetAddress as `0x${string}`],
      });
      notification.success("NFT minted successfully!");
      setMintToAddress("");
    } catch (error) {
      console.error("Mint failed:", error);
      notification.error("Minting failed. Please try again.");
    } finally {
      setIsMinting(false);
    }
  };

  if (!connectedAddress) {
    return (
      <div className="card w-96 bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">NFT Collection</h2>
          <p>Please connect your wallet to view and mint NFTs</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card w-96 bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">
          {isHeaderLoading ? (
            <div className="skeleton w-2/3 h-8" />
          ) : (
            <>
              {nftName} ({nftSymbol})
            </>
          )}
        </h2>

        <div className="stats">
          <div className="stat">
            <div className="stat-title">Total Minted</div>
            {isTotalSupplyLoading ? (
              <div className="skeleton w-20 h-9 mx-auto" />
            ) : (
              <div className="stat-value text-secondary">{totalSupply.toString()}</div>
            )}
          </div>
          <div className="stat">
            <div className="stat-title">You Own</div>
            {isUserBalanceLoading ? (
              <div className="skeleton w-20 h-9 mx-auto" />
            ) : (
              <div className="stat-value text-accent">{userBalance.toString()}</div>
            )}
          </div>
        </div>

        <div className="form-control w-full max-w-xs">
          <label className="label">
            <span className="label-text">Mint to address (leave empty for yourself)</span>
          </label>
          <input
            type="text"
            placeholder="0x... or leave empty"
            className="input input-bordered w-full max-w-xs"
            value={mintToAddress}
            onChange={e => setMintToAddress(e.target.value)}
            disabled={isMinting}
          />
        </div>

        <div className="card-actions justify-end">
          <button className="btn btn-primary" onClick={handleMint} disabled={isMinting}>
            {isMinting ? "Minting..." : "Mint NFT"}
          </button>
        </div>

        <div className="text-sm text-gray-600">
          <Address address={connectedAddress} />
        </div>
      </div>
    </div>
  );
};
