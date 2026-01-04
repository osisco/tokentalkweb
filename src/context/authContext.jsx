import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { makeRequset } from "../axios";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null,
  );

  // Multi-wallet support
  const [connectedWallets, setConnectedWallets] = useState(
    JSON.parse(localStorage.getItem("wallets")) || [],
  );

  // Auto-refresh interval (e.g., every 10 minutes)
  useEffect(() => {
    const interval = setInterval(() => {
      if (currentUser) refreshUser();
    }, 600000);
    return () => clearInterval(interval);
  }, [currentUser]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const redirectUrl = params.get("redirectUrl");

    if (redirectUrl) {
      (async () => {
        try {
          const accounts = await window.ethereum.request({
            method: "eth_requestAccounts",
          });
          const walletAddress = accounts[0];
          if (walletAddress) login(walletAddress);
        } catch (err) {
          console.error("Failed to reconnect wallet:", err);
        }
      })();
    }
  }, []);

  const refreshUser = async () => {
    try {
      const response = await makeRequset.get(`/api/users/find/${currentUser._id}`);
      const updatedUser = response.data;
      setCurrentUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
    } catch (error) {
      console.error("Failed to refresh user data:", error);
    }
  };

  const login = async (walletAddress) => {
    try {
      const res = await axios.post(
        "http://localhost:8800/api/auth/register",
        walletAddress,
        { withCredentials: true },
      );
      const user = res.data;
      setCurrentUser(user);
      localStorage.setItem("user", JSON.stringify(user));

      // Add to connected wallets
      const updatedWallets = [...connectedWallets, walletAddress];
      setConnectedWallets(updatedWallets);
      localStorage.setItem("wallets", JSON.stringify(updatedWallets));
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  const register = async () => {
    try {
      const walletAddress = await connectWallet();
      const message = `Sign this message to verify ownership of the wallet: ${walletAddress}`;
      const signature = await signMessage(walletAddress, message);
      const name = `user${Date.now()}`;
      const username = `user${Date.now()}`;
      const response = await axios.post(
        "http://localhost:8800/api/auth/register",
        { walletAddress, username, name },
        { withCredentials: true },
      );
      const registeredUser = response.data;
      setCurrentUser(registeredUser);
      localStorage.setItem("user", JSON.stringify(registeredUser));
      return registeredUser;
    } catch (err) {
      console.error("Registration failed:", err);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("user");
  };

  const connectWallet = async () => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile && !window.ethereum) {
      const dappUrl = "https://tokentalk.online";
      const metamaskDeepLink = `https://metamask.app.link/dapp/${dappUrl}`;
      window.location.href = metamaskDeepLink;
      return;
    }
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        return accounts[0];
      } catch (err) {
        console.error("Wallet connection failed:", err);
        throw err;
      }
    } else {
      console.error("MetaMask is not installed!");
      alert("Please install MetaMask to continue.");
    }
  };

  const signMessage = async (walletAddress, message) => {
    const signature = await window.ethereum.request({
      method: "personal_sign",
      params: [message, walletAddress],
    });
    return signature;
  };

  const updateCurrentUser = (updatedUser) => {
    setCurrentUser((prev) => ({ ...prev, ...updatedUser }));
  };

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(currentUser));
    localStorage.setItem("wallets", JSON.stringify(connectedWallets));
  }, [currentUser, connectedWallets]);

  // Wallet event listeners
  useEffect(() => {
    const handleAccountsChanged = (accounts) => {
      if (accounts.length > 0) {
        login(accounts[0]);
      } else {
        logout();
      }
    };

    const handleDisconnect = () => {
      console.warn("Wallet disconnected");
      logout();
    };

    if (window.ethereum) {
      window.ethereum.on("accountsChanged", handleAccountsChanged);
      window.ethereum.on("disconnect", handleDisconnect);
    }
    
    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
        window.ethereum.removeListener("disconnect", handleDisconnect);
      }
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        register,
        setCurrentUser,
        login,
        logout,
        refreshUser,
        updateCurrentUser,
        connectedWallets,
        connectWallet,
        signMessage,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
