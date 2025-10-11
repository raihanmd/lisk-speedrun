import { expect } from "chai";
import { ethers } from "hardhat";
import { CoolLiskToken } from "../typechain-types";

describe("CoolLiskToken", function () {
  let coolLiskToken: CoolLiskToken;
  before(async () => {
    const [owner] = await ethers.getSigners();
    const coolLiskTokenFactory = await ethers.getContractFactory("CoolLiskToken");
    coolLiskToken = (await coolLiskTokenFactory.deploy({
      from: owner.address,
    })) as CoolLiskToken;
    await coolLiskToken.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should have the right name on deploy", async function () {
      expect(await coolLiskToken.name()).to.equal("Cool Lisk Token");
    });

    it("Should have the right symbol on deploy", async function () {
      expect(await coolLiskToken.symbol()).to.equal("CLT");
    });

    it("Should have the right max supply on deploy", async function () {
      expect(await coolLiskToken.totalSupply()).to.equal(ethers.parseEther("1000000"));
    });
  });
});
