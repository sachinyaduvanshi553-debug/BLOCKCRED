const { expect } = require("chai");
const hre = require("hardhat");

describe("BlockCred", function () {
  let blockCred;
  let admin;
  let issuer;
  let student;
  let verifier;

  beforeEach(async function () {
    [admin, issuer, student, verifier] = await hre.ethers.getSigners();
    const BlockCred = await hre.ethers.getContractFactory("BlockCred");
    blockCred = await BlockCred.deploy();
  });

  it("Should set the correct admin", async function () {
    expect(await blockCred.admin()).to.equal(admin.address);
  });

  it("Should add an issuer", async function () {
    await blockCred.addIssuer(issuer.address);
    expect(await blockCred.isIssuer(issuer.address)).to.be.true;
  });

  it("Should allow issuer to issue a certificate", async function () {
    await blockCred.addIssuer(issuer.address);
    const hash = hre.ethers.id("cert-1");
    const cid = "QmTest123";

    await expect(blockCred.connect(issuer).issueCertificate(student.address, hash, cid))
      .to.emit(blockCred, "CertificateIssued")
      .withArgs(hash, student.address, issuer.address);

    const cert = await blockCred.certificates(hash);
    expect(cert.studentAddress).to.equal(student.address);
    expect(cert.ipfsCID).to.equal(cid);
    expect(cert.status).to.equal(0); // Active
  });

  it("Should allow issuer or admin to revoke a certificate", async function () {
    await blockCred.addIssuer(issuer.address);
    const hash = hre.ethers.id("cert-2");
    await blockCred.connect(issuer).issueCertificate(student.address, hash, "cid2");

    await expect(blockCred.connect(issuer).revokeCertificate(hash))
      .to.emit(blockCred, "CertificateRevoked")
      .withArgs(hash);

    const cert = await blockCred.certificates(hash);
    expect(cert.status).to.equal(1); // Revoked
  });

  it("Should not allow non-issuers to issue certificates", async function () {
    const hash = hre.ethers.id("cert-3");
    await expect(blockCred.connect(student).issueCertificate(student.address, hash, "cid3"))
      .to.be.revertedWith("Only verified issuers can perform this action");
  });
});
