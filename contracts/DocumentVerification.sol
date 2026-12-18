// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract DocumentVerification {

    address public immutable issuer;

    mapping(bytes32 => uint256) private registeredAt;

    event DocumentRegistered(
        bytes32 indexed documentHash,
        address indexed registeredBy,
        uint256 timestamp
    );

    constructor() {
        issuer = msg.sender;
    }

    function registerDocument(bytes32 documentHash) external {

        require(msg.sender == issuer, "Only issuer");

        require(documentHash != bytes32(0), "Invalid hash");

        require(
            registeredAt[documentHash] == 0,
            "Already registered"
        );

        registeredAt[documentHash] = block.timestamp;

        emit DocumentRegistered(
            documentHash,
            msg.sender,
            block.timestamp
        );
    }

    function verifyDocument(bytes32 documentHash)
        external
        view
        returns (bool)
    {
        return registeredAt[documentHash] != 0;
    }

    function getDocumentInfo(bytes32 documentHash)
        external
        view
        returns (address registeredBy, uint256 timestamp)
    {
        timestamp = registeredAt[documentHash];

        registeredBy = timestamp == 0
            ? address(0)
            : issuer;
    }
}
