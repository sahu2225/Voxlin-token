const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  
  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", (await deployer.provider.getBalance(deployer.address)).toString());

  // Deploy VLT contract
  const VLT = await ethers.getContractFactory("VoxLink_Token");
  const vlt = await VLT.deploy();

  await vlt.waitForDeployment();
  
  const contractAddress = await vlt.getAddress();
  console.log("VoxLink Token (VLT) deployed to:", contractAddress);
  
  // Verify the deployment
  const name = await vlt.name();
  const symbol = await vlt.symbol();
  const totalSupply = await vlt.totalSupply();
  const deployerBalance = await vlt.balanceOf(deployer.address);
  
  console.log("Token name:", name);
  console.log("Token symbol:", symbol);
  console.log("Total supply:", ethers.formatEther(totalSupply), "VLT");
  console.log("Deployer balance:", ethers.formatEther(deployerBalance), "VLT");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });