import { ethers } from "ethers";

/**
 * Connects to the user's wallet and retrieves the wallet address.
 */
export async function connectWallet() {
  if (typeof window.ethereum === "undefined") {
    throw new Error("MetaMask is not installed");
  }

  const accounts = await window.ethereum.request({
    method: "eth_requestAccounts",
  });
  return accounts[0];
}

/**
 * Signs a message using the user's wallet.
 * @param {string} walletAddress - The wallet address of the user.
 * @param {string} message - The message to sign.
 * @returns {Promise<string>} - The signature.
 */
export async function signMessage(walletAddress, message) {
  if (typeof window.ethereum === "undefined") {
    throw new Error("MetaMask is not installed");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = provider.getSigner();

  const currentAddress = await signer.getAddress();
  if (currentAddress.toLowerCase() !== walletAddress.toLowerCase()) {
    throw new Error("Connected wallet does not match the provided address");
  }

  const signature = await signer.signMessage(message);
  return signature;
}
