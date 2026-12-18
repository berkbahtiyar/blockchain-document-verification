# Proofdesk — SEN0401

Open frontend/index.html with VS Code Live Server in a browser with MetaMask.
Alternatively run python -m http.server 8000 --bind 127.0.0.1 from the project root and open http://127.0.0.1:8000/frontend/.

Use Ethereum Sepolia only. The fixed contract in contract.js is 0xffB5aec4CEC91A5fc040A13312b0Ce1bA2933Aa6. Check the explorer link before registering. PDF hashing works locally without a wallet. Reading a record uses the connected provider without signing. Registration requires the original deployer account and Sepolia test gas.

1. Select tests/original-1.pdf. Check the SHA-256 against tests/hashes.txt.
2. Verify before registering. If absent, register once and confirm in MetaMask.
3. Download the JSON-LD receipt immediately after confirmation. Changing file, refreshing or starting another check clears the temporary receipt.
4. Verify the original and modified copy. Repeat with pair 2. Only register originals.

