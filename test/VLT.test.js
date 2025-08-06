const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("VoxLink Token (VLT)", function () {
  let vlt;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    
    const VLT = await ethers.getContractFactory("VoxLink_Token");
    vlt = await VLT.deploy();
    await vlt.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the correct name and symbol", async function () {
      expect(await vlt.name()).to.equal("VoxLink Token");
      expect(await vlt.symbol()).to.equal("VLT");
    });

    it("Should set the correct decimals", async function () {
      expect(await vlt.decimals()).to.equal(18);
    });

    it("Should mint initial supply to deployer", async function () {
      const totalSupply = await vlt.totalSupply();
      const ownerBalance = await vlt.balanceOf(owner.address);
      
      expect(totalSupply).to.equal(ethers.parseEther("10000"));
      expect(ownerBalance).to.equal(totalSupply);
    });

    it("Should set the deployer as owner", async function () {
      expect(await vlt.owner()).to.equal(owner.address);
    });
  });

  describe("Transfers", function () {
    it("Should transfer tokens between accounts", async function () {
      const transferAmount = ethers.parseEther("100");
      
      await vlt.transfer(addr1.address, transferAmount);
      
      expect(await vlt.balanceOf(addr1.address)).to.equal(transferAmount);
      expect(await vlt.balanceOf(owner.address)).to.equal(
        ethers.parseEther("9900")
      );
    });

    it("Should emit Transfer event", async function () {
      const transferAmount = ethers.parseEther("50");
      
      await expect(vlt.transfer(addr1.address, transferAmount))
        .to.emit(vlt, "Transfer")
        .withArgs(owner.address, addr1.address, transferAmount);
    });
  });

  describe("Allowances", function () {
    it("Should approve and transfer from", async function () {
      const approveAmount = ethers.parseEther("200");
      const transferAmount = ethers.parseEther("100");
      
      await vlt.approve(addr1.address, approveAmount);
      await vlt.connect(addr1).transferFrom(owner.address, addr2.address, transferAmount);
      
      expect(await vlt.balanceOf(addr2.address)).to.equal(transferAmount);
      expect(await vlt.allowance(owner.address, addr1.address)).to.equal(
        approveAmount - transferAmount
      );
    });
  });
});