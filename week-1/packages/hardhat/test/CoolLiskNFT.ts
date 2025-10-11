import { expect } from "chai";
import { ethers } from "hardhat";
import { CoolLiskNFT } from "../typechain-types";

describe("CoolLiskNFT", function () {
  let coolLiskNFT: CoolLiskNFT;
  before(async () => {
    const [owner] = await ethers.getSigners();
    const coolLiskNFTFactory = await ethers.getContractFactory("CoolLiskNFT");
    coolLiskNFT = (await coolLiskNFTFactory.deploy({
      from: owner.address,
    })) as CoolLiskNFT;
    await coolLiskNFT.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should have the right name on deploy", async function () {
      expect(await coolLiskNFT.name()).to.equal("Cool Lisk Badge");
    });

    it("Should have the right symbol on deploy", async function () {
      expect(await coolLiskNFT.symbol()).to.equal("CLB");
    });
  });
});
