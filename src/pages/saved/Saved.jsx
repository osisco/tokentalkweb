import { useContext } from "react";
import { AuthContext } from "../../context/authContext";

const Saved = () => {
  const { currentUser } = useContext(AuthContext);

  return currentUser?.saved?.map((post) => (
    <div className="content">
      <p>{post.content}</p>
      {post.image && <img src={post.image} alt="Post Content" />}
    </div>
  ));
};
export default Saved;
