"use client";

import { useAccount } from "wagmi";
import { Address } from "~~/components/scaffold-eth";
import { useScaffoldContractRead } from "~~/hooks/scaffold-eth";

export const TokenBalance = () => {
  const { address: connectedAddress } = useAccount();

  const { data: tokenBalance, isLoading: tokenBalanceLoading } = useScaffoldContractRead({
    contractName: "CoolLiskToken",
    functionName: "balanceOf",
    args: [connectedAddress as `0x${string}`],
  });

  const { data: tokenSymbol, isLoading: tokenSymbolLoading } = useScaffoldContractRead({
    contractName: "CoolLiskToken",
    functionName: "symbol",
  });

  const { data: tokenName, isLoading: tokenNameLoading } = useScaffoldContractRead({
    contractName: "CoolLiskToken",
    functionName: "name",
  });

  const isHeaderLoading = tokenNameLoading || tokenSymbolLoading || !tokenSymbol || !tokenName;

  if (!connectedAddress) {
    return (
      <div className="card w-96 bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">Token Balance</h2>
          <p>Please connect your wallet to view token balance</p>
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
              {tokenName} ({tokenSymbol})
            </>
          )}
        </h2>
        <div className="stats">
          <div className="stat">
            <div className="stat-title">Your Balance</div>
            {tokenBalanceLoading || tokenBalance == null ? (
              <div className="skeleton w-full h-10 my-2" />
            ) : (
              <div className="stat-value text-white">{(Number(tokenBalance) / 1e18).toFixed(4)}</div>
            )}
            {isHeaderLoading ? (
              <div className="skeleton start-desc w-10 h-5 mx-auto" />
            ) : (
              <>
                <div className="stat-desc">
                  {tokenSymbolLoading ? <div className="skeleton w-16 h-4" /> : tokenSymbol}
                </div>
              </>
            )}
          </div>
        </div>
        <div className="card-actions justify-end">
          <Address address={connectedAddress} />
        </div>
      </div>
    </div>
  );
};
