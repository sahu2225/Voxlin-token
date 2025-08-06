# VoxLink Token (VLT) - Hardhat Deployment Environment

A complete Hardhat-based smart contract deployment environment for the VoxLink Token (VLT), a BEP20-compatible token built on Ethereum.

## 📋 Overview

VoxLink Token (VLT) is a BEP20 standard token with the following specifications:
- **Name**: VoxLink Token
- **Symbol**: VLT
- **Decimals**: 18
- **Total Supply**: 10,000 VLT
- **Standard**: BEP20 (ERC20 compatible)

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation

1. **Clone and setup the project:**
   ```bash
   git clone <your-repo-url>
   cd hardhat-deployment-env
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   copy .env.example .env
   ```
   
   Edit `.env` file with your actual values:
   ```env
   SEPOLIA_URL=https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID
   PRIVATE_KEY=your_private_key_here
   ETHERSCAN_API_KEY=your_etherscan_api_key_here
   ```

## 🔧 Development Commands

### Compile Contracts
```bash
npm run compile
```

### Run Tests
```bash
# Run all tests
npm run test

# Run VLT-specific tests
npx hardhat test test/VLT.test.js

# Run with gas reporting
REPORT_GAS=true npm run test
```

### Local Development
```bash
# Start local Hardhat node (keep running in terminal 1)
npm run node

# Deploy to localhost (in terminal 2)
npm run deploy:localhost
```

## 🌐 Network Deployment

### Localhost Deployment
1. Start the local node:
   ```bash
   npm run node
   ```

2. Deploy the contract:
   ```bash
   npm run deploy:localhost
   ```

### Sepolia Testnet Deployment
1. Ensure you have Sepolia ETH in your wallet
2. Configure your `.env` file with Sepolia URL and private key
3. Deploy:
   ```bash
   npm run deploy:sepolia
   ```

### Mainnet Deployment
⚠️ **Warning**: Only deploy to mainnet after thorough testing!

1. Update `hardhat.config.js` with mainnet configuration
2. Ensure sufficient ETH for gas fees
3. Deploy with caution

## 📁 Project Structure

```
├── contracts/
│   ├── vlt.sol              # VoxLink Token contract
│   └── SimpleStorage.sol    # Example contract
├── scripts/
│   └── deploy.js           # Deployment script
├── test/
│   ├── VLT.test.js         # VLT token tests
│   └── SimpleStorage.test.js # Example tests
├── hardhat.config.js       # Hardhat configuration
├── package.json           # Dependencies and scripts
├── .env.example          # Environment variables template
└── README.md            # This file
```

## 🧪 Testing

The project includes comprehensive tests for the VLT token:

- **Deployment Tests**: Verify correct initialization
- **Transfer Tests**: Test token transfers and events
- **Allowance Tests**: Test approval and transferFrom functionality
- **Ownership Tests**: Verify owner-only functions

Run tests with:
```bash
npm run test
```

## 📊 Contract Features

### VoxLink Token Features
- ✅ BEP20/ERC20 standard compliance
- ✅ Ownable functionality
- ✅ Mint/Burn capabilities
- ✅ Transfer and approval mechanisms
- ✅ Event emissions for transparency

### Security Features
- ✅ Zero address checks
- ✅ Overflow protection (Solidity 0.8.24)
- ✅ Allowance validation
- ✅ Owner-only functions

## 🔍 Contract Verification

After deployment, verify your contract on Etherscan:

```bash
npx hardhat verify --network sepolia <CONTRACT_ADDRESS>
```

## 📝 Deployment Output Example

```
Deploying contracts with the account: 0x1234...5678
Account balance: 1000000000000000000
VoxLink Token (VLT) deployed to: 0xabcd...ef01
Token name: VoxLink Token
Token symbol: VLT
Total supply: 10000.0 VLT
Deployer balance: 10000.0 VLT
```

## 🛠 Troubleshooting

### Common Issues

1. **Compilation Errors**
   - Ensure Solidity version matches (0.8.24)
   - Check for syntax errors in contracts

2. **Deployment Failures**
   - Verify network configuration
   - Ensure sufficient ETH for gas fees
   - Check private key format (no 0x prefix in .env)

3. **Test Failures**
   - Run `npm run compile` before testing
   - Ensure all dependencies are installed

### Gas Optimization

The contract is optimized with:
- Compiler optimization enabled (200 runs)
- Efficient storage patterns
- Minimal external calls

## 🔐 Security Considerations

- Never commit your `.env` file
- Use hardware wallets for mainnet deployments
- Audit contracts before mainnet deployment
- Test thoroughly on testnets first

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📞 Support

For questions or issues:
- Create an issue in the repository
- Check existing documentation
- Review test files for usage examples