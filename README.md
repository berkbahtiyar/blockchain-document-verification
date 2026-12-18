# Blockchain-Based Document Verification System

## Project Overview

Proofdesk is a simple blockchain-based document verification
application developed as a university project.

The application allows users to register and verify PDF
documents using the Ethereum Sepolia test network.

Instead of storing PDF files on the blockchain, the system
stores their SHA-256 hashes. This allows users to check
whether a document matches a previously registered file.

## Student Information

- Name: Berk Bahtiyar
- Student ID: 2200001070
- Course: SEN0401
- Department: Computer Engineering
- University: Istanbul Kültür University

## Project Objectives

- Verify the integrity of PDF documents.
- Detect changes in previously registered documents.
- Store document hashes on the blockchain.
- Provide a simple web-based user interface.
- Reduce the need for manual document verification.

## Technologies Used

| Technology | Purpose |
|------------|---------|
| Solidity | Smart contract development |
| Ethereum Sepolia | Blockchain test network |
| Remix IDE | Smart contract compilation and deployment |
| MetaMask | Wallet connection |
| HTML | Page structure |
| CSS | User interface design |
| JavaScript | Application logic |
| Ethers.js | Smart contract interaction |
| SHA-256 | Document hashing |
| GitHub | Version control and documentation |

## System Features

- MetaMask wallet connection
- PDF document selection
- SHA-256 hash generation
- Document hash registration
- Document verification
- Modified document detection
- Duplicate registration prevention
- JSON-LD receipt download

## How It Works

1. The user connects a MetaMask wallet.
2. The user selects a PDF document.
3. The application generates a SHA-256 hash.
4. The issuer registers the hash on the blockchain.
5. The smart contract stores the registration information.
6. A user can verify the document using the same application.
7. The application checks whether the hash exists.
8. The verification result is displayed.

## Smart Contract Information

- Network: Ethereum Sepolia
- Chain ID: 11155111
- Contract Address: `0xffB5aec4CEC91A5fc040A13312b0Ce1bA2933Aa6`

[View Smart Contract on Etherscan](https://sepolia.etherscan.io/address/0xffB5aec4CEC91A5fc040A13312b0Ce1bA2933Aa6)

## Project Structure

- `frontend/` - Web application source code.
- `tests/` - Test documents and test report.
-  `test-evidence/` - Test evidence screenshots.

## Installation and Usage

### Requirements

- Visual Studio Code
- Live Server extension
- Google Chrome with MetaMask
- Sepolia test ETH for document registration

### Running the Application

1. Download the repository as a ZIP file.
2. Extract the ZIP file.
3. Open the project folder in Visual Studio Code.
4. Open the frontend folder.
5. Right-click index.html.
6. Select Open with Live Server.
7. Connect MetaMask to the Sepolia test network.
8. Select a PDF document.
9. Register or verify the document.


## Testing

The application was tested using original and modified
PDF documents on the Sepolia test network.

The tests include:

- Wallet connection
- SHA-256 hash generation
- Document registration
- Original document verification
- Modified document verification
- Blockchain transaction confirmation

[View Test Report](tests/test-report.md)

## Privacy and Limitations

- PDF files are processed locally in the browser.
- Only document hashes are submitted to the blockchain.
- Registration requires Sepolia test ETH.
- Verification requires a blockchain connection.
- An unregistered document does not necessarily mean
  that the document has been modified.
- The application currently supports PDF files up to 10 MB.

## Future Improvements

- Support for additional file formats.
- Multiple authorized issuers.
- QR code-based document verification.
- Document registration history.

## Author

Berk Bahtiyar
