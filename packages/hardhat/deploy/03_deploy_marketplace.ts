import { DeployFunction } from "hardhat-deploy/types";
import { HardhatRuntimeEnvironment } from "hardhat/types";

const deployNFTMarketplace: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy, get } = hre.deployments;

  // Get the deployed coolLiskNFT contract address
  const coolLiskNFT = await get("CoolLiskNFT");

  await deploy("NFTMarketplace", {
    from: deployer,
    args: [coolLiskNFT.address],
    log: true,
    autoMine: true,
  });
};

export default deployNFTMarketplace;
deployNFTMarketplace.tags = ["NFTMarketplace"];
