import "./navbar.scss";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import WbSunnyOutlinedIcon from "@mui/icons-material/WbSunnyOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { DarkModeContext } from "../../context/darkModeContext";
import { AuthContext } from "../../context/authContext";
import WalletIcon from "@mui/icons-material/Wallet";
import LogoutIcon from "@mui/icons-material/Logout";
import CheckCircleIcon from "@mui/icons-material/CheckCircle"; // Check icon
import CancelIcon from "@mui/icons-material/Cancel"; // X icon
import Notifications from "../notifications/Notifications";
const Navbar = () => {
  const { toggle, darkMode } = useContext(DarkModeContext);
  const { currentUser, register, logout } = useContext(AuthContext);
  const [connected, setConnected] = useState(false); // Manage connection state
  const [notificationsOpen, setOpenNotifications] = useState(false); // Manage notifications state
  const navigate = useNavigate();

  const handleInteractionAlert = () => {
    alert("Please connect your wallet to interact with this post.");
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const registeredUser = await register();
      if (registeredUser) {
        setConnected(true); // Update connection state to true
        navigate("/"); // Redirect after successful registration
      } else {
        setConnected(false); // Reset connection state if registration failed
      }
    } catch (err) {
      console.error("Registration failed:", err);
    }
  };

  const handleLogout = async () => {
    setConnected(false); // Reset connection state on logout
    await logout();
  };

  return (
    <div className="navbar">
      <div className="left">
        <Link to="/" style={{ textDecoration: "none" }}>
          <span>tokentalk</span>
        </Link>
        <LogoutIcon onClick={handleLogout} />

        {darkMode ? (
          <WbSunnyOutlinedIcon onClick={toggle} />
        ) : (
          <DarkModeOutlinedIcon onClick={toggle} />
        )}

        <div className="wallet">
          <WalletIcon
            onClick={handleRegister}
            style={{
              fontSize: 24, // Set a consistent size for the wallet icon
            }}
          />
          {/* Display red X or green check mark based on currentUser */}
          <span
            className={`wallet-status ${currentUser ? "connected" : "disconnected"}`}
          >
            {currentUser ? (
              <CheckCircleIcon style={{ color: "green", fontSize: 16 }} />
            ) : (
              <CancelIcon style={{ color: "red", fontSize: 16 }} />
            )}
          </span>
        </div>

        <div className="search">
          <SearchOutlinedIcon />
          <input type="text" placeholder="Search..." />
        </div>
      </div>
      <div className="right">
        <PersonOutlinedIcon />
        <GridViewOutlinedIcon />
        <HomeOutlinedIcon />
        <NotificationsOutlinedIcon
          onClick={() => setOpenNotifications(!notificationsOpen)}
        />
        {notificationsOpen && (
          <Notifications setOpenNotifications={setOpenNotifications} />
        )}

        <EmailOutlinedIcon />
        <div className="user">
          {currentUser && (
            <Link to={`/profile/${currentUser._id}`}>
              <img
                src={
                  currentUser.profilePic ||
                  "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png"
                }
                alt="Profile"
              />
            </Link>
          )}
          <span>{currentUser?.username || "Guest"}</span>
        </div>
      </div>
    </div>
  );
};
export default Navbar;
