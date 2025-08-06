const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("SimpleStorage", function () {
  let simpleStorage;
  let owner;
  let addr1;

  beforeEach(async function () {
    [owner, addr1] = await ethers.getSigners();
    
    const SimpleStorage = await ethers.getContractFactory("SimpleStorage");
    simpleStorage = await SimpleStorage.deploy(100);
    await simpleStorage.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the initial value", async function () {
      expect(await simpleStorage.get()).to.equal(100);
    });
  });

  describe("Storage", function () {
    it("Should store and retrieve a value", async function () {
      await simpleStorage.set(42);
      expect(await simpleStorage.get()).to.equal(42);
    });

    it("Should emit DataStored event", async function () {
      await expect(simpleStorage.set(123))
        .to.emit(simpleStorage, "DataStored")
        .withArgs(123, owner.address);
    });
  });
});