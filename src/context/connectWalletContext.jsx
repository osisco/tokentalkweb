import { ethers } from "https://cdnjs.cloudflare.com/ajax/libs/ethers/6.7.0/ethers.min.js";
import { abi, contractAddress } from "./constantsContext"; // we need the original adress and abi

export async function connectWallet() {
  // we wrapped everything in a function to be able to call it whenever we want

  if (typeof window.ethereum !== "undefined") {
    // this works if we have metamask installed to our browser
    await window.ethereum.request({ method: "eth_requestAccounts" }); // this makes the metamask window pop up and connect it to our website
  }
}

export async function fund() {
  const ethAmount = "11";
  console.log(`Funding with ${ethAmount}`);
  if (typeof window.ethereum !== "undefined") {
    //we need these fuor elements to send any transaction
    // provider / connection to the blockchain0.
    // 0 0..3333333333333333333333333333333333333333333333333333333333333333333333333333333333333++...............
    // 
    // +-tamask
    const signer = provider.getSigner(); // this returns whatever wallet that started the contract
    const contract = new ethers.Contract(contractAddress, abi, signer); // we get the contract by getting the abi and the address, which we get from a file we create and call constants,
    const transactionResponse = await contract.fund({
      value: ethers.utils.parseEther(ethAmount),
    });
  }
}
