# Test Report

## 1. Project Information

- Project: Blockchain-Based Document Verification System
- Application: Proofdesk
- Student: Berk Bahtiyar
- Student ID: 2200001070
- Course: SEN0401

## 2. Test Environment

- Programming Languages: Solidity, JavaScript
- Frontend: HTML, CSS, JavaScript
- Blockchain Network: Ethereum Sepolia
- Wallet: MetaMask
- Development Environment: Remix IDE, Visual Studio Code
- Blockchain Library: Ethers.js
- Hash Algorithm: SHA-256

## 3. Smart Contract

Contract Address:

0xffB5aec4CEC91A5fc040A13312b0Ce1bA2933Aa6

## 4. Test Objectives

The purpose of these tests is to verify that the application
can generate document hashes, register documents on the
blockchain and verify document integrity.

## 5. Test Cases

### TC-01: Wallet Connection

- Action: Connect MetaMask to the application.
- Expected Result: The wallet connects successfully.
- Actual Result: The wallet address is displayed.
- Status: PASS

### TC-02: Document Hash Generation

- Action: Select a PDF document.
- Expected Result: A SHA-256 hash is generated.
- Actual Result: The document hash is displayed.
- Status: PASS

### TC-03: Document Registration

- Action: Register a PDF document using the issuer wallet.
- Expected Result: The document hash is stored on Sepolia.
- Actual Result: The registration transaction is confirmed.
- Status: PASS

### TC-04: Original Document Verification

- Action: Verify the previously registered PDF.
- Expected Result: The application displays Registered.
- Actual Result: The application displays Registered.
- Status: PASS

### TC-05: Modified Document Verification

- Action: Verify a modified version of the original PDF.
- Expected Result: The application displays Not Registered.
- Actual Result: The modified document hash is not found.
- Status: PASS

### TC-06: Blockchain Transaction Confirmation

- Action: Check the registration transaction on Etherscan.
- Expected Result: The transaction status is successful.
- Actual Result: Etherscan displays a successful transaction.
- Status: PASS

### TC-07: Unauthorized Wallet Registration

- Action: Connect a second MetaMask account and attempt to register a PDF document.
- Expected Result: The application prevents unauthorized accounts from registering documents.
- Actual Result: The application displayed "Only the issuer wallet can register." and prevented the registration.
- Status: PASS

### TC-08: JSON-LD Receipt Generation

- Action: Register a PDF document and click the Download JSON-LD receipt button.
- Expected Result: A JSON-LD receipt containing document and blockchain registration information is downloaded.
- Actual Result: The receipt was successfully downloaded and contained the document hash, issuer address and transaction information.
- Status: PASS

## 6. Test Summary

| Metric | Result |
|--------|--------|
| Total Tests | 8 |
| Passed | 8 |
| Failed | 0 |
| Success Rate | 100% |

## 7. Test Evidence

- [Wallet Connection](https://github.com/berkbahtiyar/blockchain-document-verification/blob/main/test-evidence/01-wallet-connected.png)
- [Hash Generation](https://github.com/berkbahtiyar/blockchain-document-verification/blob/main/test-evidence/02-hash-generation.png)
- [Registration](https://github.com/berkbahtiyar/blockchain-document-verification/blob/main/test-evidence/03-document-registration.png)
- [Verification](https://github.com/berkbahtiyar/blockchain-document-verification/blob/main/test-evidence/04-document-verification.png)
- [Modified Document](https://github.com/berkbahtiyar/blockchain-document-verification/blob/main/test-evidence/05-modified-document.png)
- [Etherscan](https://github.com/berkbahtiyar/blockchain-document-verification/blob/main/test-evidence/06-etherscan.png)
- [Unauthorized Wallet Registration](https://github.com/berkbahtiyar/blockchain-document-verification/blob/main/test-evidence/07-unauthorized-wallet.png)
- [JSON-LD Receipt Generation](https://github.com/berkbahtiyar/blockchain-document-verification/blob/main/test-evidence/original1_jsonld-receipt.jsonld)

## 8. Conclusion

The tested functions worked as expected. The application
successfully registered and verified document hashes on
the Sepolia test network.

A modified document produced a different hash and was
not recognized as the registered document.

The original PDF files remained on the user's device.
Only document hashes were submitted for registration.
