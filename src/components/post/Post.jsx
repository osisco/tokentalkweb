import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkAddedIcon from "@mui/icons-material/BookmarkAdded";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import FavoriteOutlinedIcon from "@mui/icons-material/FavoriteOutlined";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import RedeemIcon from "@mui/icons-material/Redeem";
import TextsmsOutlinedIcon from "@mui/icons-material/TextsmsOutlined";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import moment from "moment";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { makeRequset } from "../../axios";
import { AuthContext } from "../../context/authContext";
import Comments from "../comments/Comments";
import "./post.scss";
import Gift from "../gift/Gift";

const Post = ({ post }) => {
  const { currentUser } = useContext(AuthContext);
  const [commentOpen, setCommentOpen] = useState(false);
  const [openGift, setOpenGift] = useState(false);
  const { data: likes, isLoading: likesLoading } = useQuery({
    queryKey: ["likes", post._id],
    queryFn: () =>
      makeRequset.get(`/api/likes?postId=${post._id}`).then((res) => res.data),
  });

  const queryClient = useQueryClient();

  const toggleLikeMutation = useMutation({
    mutationFn: () => makeRequset.post("/api/likes", { postId: post._id }),
    onSuccess: () => {
      queryClient.invalidateQueries(["likes", post._id]);
    },
  });

  const toggleSaveMutation = useMutation({
    mutationFn: () => {
      makeRequset.post("/api/users/saved", {
        userId: currentUser._id,
        postId: post._id,
      });
      setSaved((prev) => !prev);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["users/saved", post._id]);
    },
  });

  const [saved, setSaved] = useState(currentUser?.saved?.includes(post._id));

  const sendNotificationMutation = useMutation({
    mutationFn: () =>
      makeRequset.post("/api/notifications", {
        postId: post._id,
        userId: currentUser._id,
        action: "like",
        recipientId: post.user._id, // Notify the post owner
      }),
    onSuccess: () => {
      queryClient.invalidateQueries(["notifications"]);
    },
  });

  const handleInteractionAlert = () => {
    alert("Please connect your account to interact with this post.");
  };

  return (
    <div className="post">
      <div className="container">
        <div className="user">
          <div className="userInfo">
            <Link to={`/profile/${post.user._id}`}>
              <img
                src={post.user.profilePic}
                alt="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png"
              />
            </Link>
            <div className="details">
              <Link
                to={`/profile/${post.user._id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <span className="name">{post.user.name}</span>
              </Link>
              <span className="date">{moment(post.createdAt).fromNow()}</span>
            </div>
          </div>
          <MoreHorizIcon />
        </div>
        <div className="content">
          <p>{post.content}</p>
          {post.image && <img src={post.image} alt="" />}
        </div>
        <div className="buttomBar">
          <div className="info">
            <div
              className="item"
              onClick={() => {
                if (currentUser) {
                  toggleLikeMutation.mutate();
                  sendNotificationMutation.mutate(); // Trigger the mutation
                } else {
                  handleInteractionAlert();
                }
              }}
            >
              {likes?.some((like) => like.userId === currentUser?._id) ? (
                <FavoriteOutlinedIcon style={{ color: "red" }} />
              ) : (
                <FavoriteBorderOutlinedIcon />
              )}
              {likes?.length || 0}
            </div>
            <div
              className="item"
              onClick={
                currentUser
                  ? () => setCommentOpen(!commentOpen)
                  : handleInteractionAlert
              }
            >
              <TextsmsOutlinedIcon />
            </div>
            <div
              className="item"
              onClick={
                currentUser ? () => setOpenGift(true) : handleInteractionAlert
              }
            >
              <RedeemIcon />
            </div>
          </div>

          <div className="savediv">
            <div
              className="item2"
              onClick={
                currentUser
                  ? () => toggleSaveMutation.mutate()
                  : handleInteractionAlert
              }
            >
              {saved ? <BookmarkAddedIcon /> : <BookmarkIcon />}
            </div>
          </div>
        </div>
        {commentOpen && <Comments postId={post._id} />}
        {openGift && <Gift setOpenGift={setOpenGift} />}
      </div>
    </div>
  );
};

export default Post;
