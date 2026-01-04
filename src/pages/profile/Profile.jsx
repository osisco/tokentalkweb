import "./profile.scss";
import FacebookTwoToneIcon from "@mui/icons-material/FacebookTwoTone";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import PinterestIcon from "@mui/icons-material/Pinterest";
import TwitterIcon from "@mui/icons-material/Twitter";
import PlaceIcon from "@mui/icons-material/Place";
import EditIcon from "@mui/icons-material/Edit";
import AddBoxIcon from "@mui/icons-material/AddBox";
import DoneIcon from "@mui/icons-material/Done";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import LanguageIcon from "@mui/icons-material/Language";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Posts from "../../components/posts/Posts";
import { makeRequset } from "../../axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/authContext";
import { useContext, useState } from "react";
import Update from "../../components/update/Update";

const Profile = () => {
  const [openUpdate, setOpenUpdate] = useState(false);
  const navigate = useNavigate();
  const { currentUser } = useContext(AuthContext);
  const userId = useLocation().pathname.split("/")[2];

  // Make sure currentUser exists before accessing _id
  if (!currentUser) {
    return <div>Please log in to view the profile</div>;
  }

  const { data, isLoading } = useQuery({
    queryKey: ["user", userId],
    queryFn: () =>
      makeRequset.get(`/api/users/find/${userId}`).then((res) => res.data),
  });

  const { data: relationshipData, isLoading: rIsLoading } = useQuery({
    queryKey: ["relationship"],
    queryFn: () =>
      makeRequset
        .get(`/api/relationships?followedUserId=${userId}`)
        .then((res) => res.data),
  });

  const queryClient = useQueryClient();

  const toggleRelationMutation = useMutation({
    mutationFn: (following) => {
      if (following) {
        return makeRequset.delete(`/api/relationships?userId=${userId}`);
      }
      return makeRequset.post("/api/relationships", { userId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["relationship"]);
    },
  });

  const handleFollow = () => {
    // Check if currentUser is defined before using _id
    if (currentUser && currentUser._id) {
      toggleRelationMutation.mutate(relationshipData.includes(currentUser._id));
    } else {
      console.error("Current user is not defined.");
    }
  };

  const handleSaved = async (e) => {
    e.preventDefault();
  };

  return (
    <div className="profile">
      {isLoading || rIsLoading ? (
        "Loading..."
      ) : (
        <>
          <div className="images">
            <img
              src={
                data.coverPic ||
                "https://flowbite.com/docs/images/examples/image-3@2x.jpg"
              }
              alt="cover"
              className="cover"
            />
            <img
              src={
                data.profilePic ||
                "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png"
              }
              alt="profile"
              className="profilePic"
            />
          </div>
          <div className="profileContainer">
            <div className="uInfo">
              <div className="left"></div>
              <div className="center">
                <span>{data.name}</span>
                <div className="info">
                  <div className="item">
                    <PlaceIcon />
                    <span>{data.location || "Location not specified"}</span>
                  </div>
                  <div className="item">
                    <LanguageIcon />
                    <span>{data.website || "No website"}</span>
                  </div>
                </div>
                <div className="buttons">
                  {userId === currentUser._id ? (
                    <button onClick={() => setOpenUpdate(true)}>
                      <EditIcon />
                    </button>
                  ) : (
                    <button onClick={handleFollow}>
                      {relationshipData?.includes(currentUser._id) ? (
                        <AddBoxIcon />
                      ) : (
                        <DoneIcon />
                      )}
                    </button>
                  )}
                  {userId === currentUser._id ? (
                    <button onClick={() => setOpenUpdate(true)}>
                      <ChatBubbleOutlineIcon />
                    </button>
                  ) : (
                    <button>
                      <ChatBubbleOutlineIcon />
                    </button>
                  )}
                </div>
              </div>
              <div className="right">
                <MoreVertIcon />
              </div>
            </div>
            <Posts userId={userId} />
          </div>
        </>
      )}
      {openUpdate && data && (
        <Update setOpenUpdate={setOpenUpdate} user={data} />
      )}
    </div>
  );
};

export default Profile;
