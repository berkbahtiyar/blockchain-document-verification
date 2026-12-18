"use strict";
const el = id => document.getElementById(id);
const explorer = el("explorer");
explorer.href = "https://sepolia.etherscan.io/address/" + CONTRACT_ADDRESS;
explorer.textContent = CONTRACT_ADDRESS + " ↗";
const wallet = window.ethereum;
let hash, busy = false, receipt;

function show(title, message) {
  el("status").textContent = title;
  el("info").textContent = message;
}
function reset() {
  el("tx").hidden = el("receipt").hidden = true;
  receipt = null;
  show(hash ? "Ready to verify" : "Awaiting document", "Select Verify to check the current registry.");
}
function updateWallet(accounts) {
  el("wallet").textContent = accounts[0] ? "Wallet: " + accounts[0] : "";
  el("connect").textContent = accounts[0] ? "Wallet connected" : "Connect wallet";
}
if (wallet?.on) {
  wallet.on("accountsChanged", updateWallet);
  wallet.on("chainChanged", () => location.reload());
}

// Keep the selected PDF fixed while a request is pending.
async function run(action) {
  if (busy) return;
  busy = true;
  const controls = document.querySelectorAll("button,input");
  controls.forEach(c => c.disabled = true);
  try { await action(); }
  catch (error) {
    const message = error.code === "ACTION_REJECTED" || error.code === 4001
      ? "Wallet request cancelled." : error.reason || error.shortMessage || error.message;
    show("Action failed", message);
  } finally {
    controls.forEach(c => c.disabled = false);
    busy = false;
  }
}

async function selectPDF(file) {
  if (!file) return;
  hash = null;
  reset();
  el("name").textContent = file.name;
  el("hash").textContent = "—";
  if (!/\.pdf$/i.test(file.name) || !file.size || file.size > 10000000)
    throw Error("Choose a non-empty PDF up to 10 MB.");
  const bytes = await file.arrayBuffer();
  if (new TextDecoder().decode(bytes.slice(0,5)) !== "%PDF-")
    throw Error("Missing PDF header.");
  hash = ethers.hexlify(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)));
  el("hash").textContent = hash;
  reset();
}
el("file").onchange = e => {
  const file = e.target.files[0];
  e.target.value = "";
  run(() => selectPDF(file));
};
el("drop").ondragover = e => e.preventDefault();
el("drop").ondrop = e => {
  e.preventDefault();
  run(() => selectPDF(e.dataTransfer.files[0]));
};

async function connect() {
  if (!wallet) throw Error("Open this page in a browser with MetaMask.");
  const accounts = await wallet.request({method: "eth_requestAccounts"});
  updateWallet(accounts);
  if (BigInt(await wallet.request({method:"eth_chainId"})) !== 11155111n)
    throw Error("Switch MetaMask to Ethereum Sepolia and try again.");
  return new ethers.BrowserProvider(wallet, 11155111, {cacheTimeout:-1});
}
el("connect").onclick = () => run(async () => {
  await connect();
  show("Wallet connected", "Ethereum Sepolia");
});

async function processDocument(write) {
  reset();
  if (!hash) throw Error("Choose a PDF first.");
  const target = ethers.getAddress(CONTRACT_ADDRESS);
  show("Checking registry…", "Waiting for Sepolia.");
  const provider = await connect();
  if (await provider.getCode(target) === "0x") throw Error("No contract at this Sepolia address.");
  const contract = new ethers.Contract(target, ABI, provider);
  const issuer = await contract.issuer();
  const exists = await contract.verifyDocument(hash);
  if (!write && !exists) {
    show("Not Registered", "No matching fingerprint in this contract. This alone does not prove tampering.");
    return;
  }
  if (write) {
    const signer = await provider.getSigner();
    if (await signer.getAddress() !== issuer) throw Error("Only the issuer wallet can register.");
    if (exists) throw Error("Already registered. Use Verify instead.");
    show("Approve in MetaMask", "Check the contract address and network.");
    const tx = await contract.connect(signer).registerDocument(hash);
    el("tx").href = "https://sepolia.etherscan.io/tx/" + tx.hash;
    el("tx").hidden = false;
    show("Pending confirmation", "Keep this page open.");
    const confirmed = await tx.wait();
    const event = confirmed.logs.find(l => l.address === target && l.fragment?.name === "DocumentRegistered" && l.args.documentHash === hash);
    if (!event) throw Error("Registration event missing. Check the transaction.");
    const time = new Date(Number(event.args.timestamp)*1000).toISOString();
    receipt = {
      "@context": {prov:"http://www.w3.org/ns/prov#", "@vocab":"urn:proofdesk:"},
      "@type":"prov:Entity", sha256:hash, issuerAddress:issuer, contractAddress:target,
      chainId:11155111, transactionHash:tx.hash, timestamp:time,
      "prov:wasGeneratedBy":{"@type":"prov:Activity","@id":el("tx").href,
        "prov:wasAssociatedWith":{"@type":"prov:Agent","@id":"urn:eth:"+issuer}}
    };
    el("receipt").hidden = false;
    show("Registered", "Download the receipt before changing the file or verifying.\n"+time);
    return;
  }
  const info = await contract.getDocumentInfo(hash);
  show("Registered", "Issuer: "+info.registeredBy+"\n"+new Date(Number(info.timestamp)*1000).toISOString());
}
el("verify").onclick = () => run(() => processDocument(false));
el("register").onclick = () => run(() => processDocument(true));
el("receipt").onclick = () => {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([JSON.stringify(receipt,null,2)],{type:"application/ld+json"}));
  link.download = "receipt-"+hash.slice(2,14)+".jsonld";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 3000);
};
