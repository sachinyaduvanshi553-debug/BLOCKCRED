// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract BlockCred {
    address public admin;

    enum Status { Active, Revoked }

    struct Certificate {
        address studentAddress;
        bytes32 certificateHash;
        string ipfsCID;
        address issuerAddress;
        uint256 timestamp;
        Status status;
    }

    mapping(address => bool) public isIssuer;
    mapping(bytes32 => Certificate) public certificates;

    event IssuerAdded(address indexed issuer);
    event CertificateIssued(bytes32 indexed hash, address indexed student, address indexed issuer);
    event CertificateRevoked(bytes32 indexed hash);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }

    modifier onlyIssuer() {
        require(isIssuer[msg.sender], "Only verified issuers can perform this action");
        _;
    }

    constructor() {
        admin = msg.sender;
        isIssuer[msg.sender] = true; // Admin is issuer by default
    }

    function addIssuer(address _issuer) external onlyAdmin {
        isIssuer[_issuer] = true;
        emit IssuerAdded(_issuer);
    }

    function removeIssuer(address _issuer) external onlyAdmin {
        isIssuer[_issuer] = false;
    }

    function issueCertificate(
        address _student,
        bytes32 _hash,
        string calldata _cid
    ) external onlyIssuer {
        require(certificates[_hash].certificateHash == 0, "Certificate already exists");

        certificates[_hash] = Certificate({
            studentAddress: _student,
            certificateHash: _hash,
            ipfsCID: _cid,
            issuerAddress: msg.sender,
            timestamp: block.timestamp,
            status: Status.Active
        });

        emit CertificateIssued(_hash, _student, msg.sender);
    }

    function revokeCertificate(bytes32 _hash) external {
        Certificate storage cert = certificates[_hash];
        require(cert.certificateHash != 0, "Certificate does not exist");
        require(msg.sender == cert.issuerAddress || msg.sender == admin, "Not authorized to revoke");
        require(cert.status == Status.Active, "Already revoked");

        cert.status = Status.Revoked;
        emit CertificateRevoked(_hash);
    }

    function getCertificate(bytes32 _hash) external view returns (
        address studentAddress,
        string memory ipfsCID,
        address issuerAddress,
        uint256 timestamp,
        Status status
    ) {
        Certificate memory cert = certificates[_hash];
        require(cert.certificateHash != 0, "Certificate does not exist");
        
        return (
            cert.studentAddress,
            cert.ipfsCID,
            cert.issuerAddress,
            cert.timestamp,
            cert.status
        );
    }

    function verifyCertificate(bytes32 _hash) external view returns (bool isValid) {
        Certificate memory cert = certificates[_hash];
        return (cert.certificateHash != 0 && cert.status == Status.Active);
    }
}
