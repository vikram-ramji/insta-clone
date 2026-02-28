import Post from "../components/Post";
import "../style/feed.scss";
import { usePost } from "../hooks/usePost";
import { useEffect } from "react";
import Nav from "../../shared/components/Nav";
import UserPanel from "../../users/components/UserPanel";

const Feed = () => {
  const { feed, handleGetFeed } = usePost();

  useEffect(() => {
    handleGetFeed();
  }, []);

  return (
    <main className="feed-page">
      <Nav />
      <div className="feed-container">
        <UserPanel />
        <div className="feed">
          <div className="posts">
            {feed.map((post) => (
              <Post key={post._id} post={post} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Feed;
