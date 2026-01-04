import { makeRequset } from "../../axios";
import Post from "../post/Post";
import "./posts.scss";
import { useQuery } from "@tanstack/react-query";

const Posts = ({ userId }) => {
  // Use React Query to fetch data
  const { isLoading, error, data } = useQuery({
    queryKey: ["posts"], // Ensure userId is stable
    queryFn: () =>
      makeRequset.get("/api/posts", { params: { userId } }).then((res) => res.data),
  });

  // Render posts based on the state of the query
  if (isLoading) {
    return <div className="posts">Loading posts...</div>;
  }

  if (error) {
    return <div className="posts">Error loading posts. Please try again.</div>;
  }

  return (
    <div className="posts">
      {data && data.length > 0 ? (
        data.map((post) => <Post post={post} key={post._id} />)
      ) : (
        <p>No posts available.</p>
      )}
    </div>
  );
};

export default Posts;
