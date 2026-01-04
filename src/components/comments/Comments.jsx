import { useContext, useState } from "react";
import "./comments.scss";
import { AuthContext } from "../../context/authContext";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { makeRequset } from "../../axios";
import moment from "moment";
import SendIcon from "@mui/icons-material/Send";
const Comments = ({ postId }) => {
  const [desc, setDesc] = useState("");
  const { currentUser } = useContext(AuthContext);

  // Fetch comments
  const { isLoading, error, data } = useQuery({
    queryKey: ["comments", postId],
    queryFn: () =>
      makeRequset.get(`/api/comments?postId=${postId}`).then((res) => res.data),
  });

  const queryClient = useQueryClient();

  // Mutation for adding comments
  const mutation = useMutation({
    mutationFn: (newComment) => makeRequset.post("/api/comments", newComment),
    onSuccess: () => {
      queryClient.invalidateQueries(["comments", postId]);
    },
  });

  const handleClick = (e) => {
    e.preventDefault();
    if (desc.trim()) {
      mutation.mutate({ desc, postId });
      setDesc("");
    }
  };

  return (
    <div className="comments">
      <div className="write">
        <img src={currentUser.profilePic} alt="User Avatar" />
        <input
          type="text"
          placeholder="Write a comment..."
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <button onClick={handleClick}>
          <SendIcon />
        </button>
      </div>
      {isLoading
        ? "Loading..."
        : error
          ? "Something went wrong!"
          : data.map((comment) => (
              <div className="comment" key={comment._id}>
                <img src={comment.userId.profilePic} alt="Commenter Avatar" />
                <div className="info">
                  <span>{comment.userId.name}</span>
                  <p>{comment.desc}</p>
                </div>
                <span className="date">
                  {moment(comment.createdAt).fromNow()}
                </span>
              </div>
            ))}
    </div>
  );
};

export default Comments;
