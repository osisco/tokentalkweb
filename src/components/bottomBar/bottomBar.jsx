import "./bottomBar.scss";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { DarkModeContext } from "../../context/darkModeContext";
import { AuthContext } from "../../context/authContext";

const BottomBar = () => {
  const { darkMode } = useContext(DarkModeContext);
  const { currentUser } = useContext(AuthContext);

  return (
    <div className="bottombar">
      <Link to="/">
        <HomeOutlinedIcon />
      </Link>
      <GridViewOutlinedIcon />
      <NotificationsOutlinedIcon />
      <EmailOutlinedIcon />
      <Link to={`/profile/${currentUser?._id}`}>
        <PersonOutlinedIcon />
      </Link>
    </div>
  );
};

export default BottomBar;
