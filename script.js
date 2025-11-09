const contractAddress = "0xA1B4eD2906c48574cd79201C81FD917D9FB66f15";
const abi = [
  "function greeting() view returns (string)",
  "function setGreeting(string memory _greeting)"
];

async function connectWallet() {
  if (window.ethereum) {
    await window.ethereum.request({ method: "eth_requestAccounts" });
    alert("Dompet berhasil terhubung!");
  } else {
    alert("MetaMask tidak ditemukan. Silakan instal MetaMask terlebih dahulu.");
  }
}

async function showGreeting() {
  if (!window.ethereum) return alert("Hubungkan MetaMask dulu.");
  const provider = new ethers.providers.Web3Provider(window.ethereum);
  const contract = new ethers.Contract(contractAddress, abi, provider);
  const message = await contract.greeting();
  document.getElementById("greeting-text").innerText = message;
}

async function setNewGreeting() {
  if (!window.ethereum) return alert("Hubungkan MetaMask dulu.");
  const provider = new ethers.providers.Web3Provider(window.ethereum);
  const signer = provider.getSigner();
  const contract = new ethers.Contract(contractAddress, abi, signer);
  const newMessage = prompt("Tulis ucapan baru:");
  if (!newMessage) return;
  const tx = await contract.setGreeting(newMessage);
  alert("Menunggu konfirmasi transaksi...");
  await tx.wait();
  alert("Ucapan berhasil diubah!");
  showGreeting();
}
